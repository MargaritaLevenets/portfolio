// Exports css/tokens.css to tokens/tokens.json in the W3C Design Tokens
// (DTCG) format, which Tokens Studio for Figma and Style Dictionary can import.
// css/tokens.css stays the single source of truth; run this after editing it:
//
//   node tools/export-tokens.mjs
//
// No dependencies.

import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const css = readFileSync(join(root, 'css/tokens.css'), 'utf8');

// Only the first :root block holds the base values; later blocks are
// @supports / breakpoint overrides, exported separately below.
const block = (src) => src.slice(src.indexOf('{') + 1, src.indexOf('\n}'));
const base = block(css.slice(css.indexOf(':root {')));
const decls = (text) =>
  [...text.replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/--([\w-]+)\s*:\s*([^;]+);/g)]
    .map(([, name, value]) => [name, value.trim()]);

const groups = [
  ['color', /^(color-|bg|text$|muted$|accent$|line$|on-dark-|navy$|blue-tint$|forest$|charcoal$|sky$|pine$|mint$|lime$)/, 'color'],
  ['fontFamily', /^(serif|sans|inter)$/, 'fontFamily'],
  ['fontSize', /^(fs-|type-)/, 'dimension'],
  ['lineHeight', /^leading-/, 'number'],
  ['letterSpacing', /^tracking-/, 'dimension'],
  ['spacing', /^(space-|section-|band-inset)/, 'dimension'],
  ['radius', /^radius-/, 'dimension'],
  ['layout', /^(gutter|width-)/, 'dimension'],
  ['duration', /^dur-/, 'duration'],
  ['easing', /^(spring|spring-bouncy|ease-swap)$/, 'cubicBezier'],
];

// var(--x) → {group.x} so aliases survive the export
const groupOf = (name) => (groups.find(([, re]) => re.test(name)) || ['misc'])[0];
const toValue = (value, type) => {
  const ref = value.match(/^var\(--([\w-]+)\)$/);
  if (ref) return `{${groupOf(ref[1])}.${ref[1]}}`;
  if (type === 'cubicBezier') {
    const m = value.match(/cubic-bezier\(([^)]+)\)/);
    return m ? m[1].split(',').map(Number) : value;
  }
  if (type === 'fontFamily') return value.split(',').map((f) => f.trim().replace(/"/g, ''));
  if (type === 'number') return Number(value);
  return value;
};

const out = {
  $description: 'Rita Levenets Design System. Generated from css/tokens.css by tools/export-tokens.mjs. Do not edit by hand.',
};
for (const [name, value] of decls(base)) {
  const [group, , type] = groups.find(([, re]) => re.test(name)) || ['misc', null, 'string'];
  (out[group] ||= {})[name] = { $type: type, $value: toValue(value, type) };
}

// Responsive overrides
const bp = {};
for (const [label, query] of [['tablet', '(max-width: 1199.98px)'], ['phone', '(max-width: 809.98px)']]) {
  const at = css.indexOf(`@media ${query}`);
  if (at < 0) continue;
  const inner = css.slice(at);
  bp[label] = { $description: `Overrides at ${query}` };
  for (const [name, value] of decls(inner.slice(0, inner.indexOf('\n}') + 2))) {
    bp[label][name] = { $value: toValue(value, groupOf(name) === 'color' ? 'color' : 'dimension') };
  }
}
out.breakpoints = bp;

mkdirSync(join(root, 'tokens'), { recursive: true });
writeFileSync(join(root, 'tokens/tokens.json'), JSON.stringify(out, null, 2) + '\n');
const count = Object.values(out).reduce((n, g) => n + (typeof g === 'object' ? Object.keys(g).filter((k) => !k.startsWith('$')).length : 0), 0);
console.log(`tokens/tokens.json written (${count} entries)`);
