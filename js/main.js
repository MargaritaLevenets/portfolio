/* ==========================================================================
   main.js — motion and small behaviours for the whole site.
   Plain JavaScript, no build step. Lenis (js/lenis.min.js) is optional.

   What you can use in the HTML:
     data-words                text appears word by word (add data-dur=".4" to speed up)
     data-appear="up|rise|pop|hero|drop|fade"   block appears when scrolled into view
     data-rotate               cycles through its child <span>s (data-interval in ms)
     data-ticker               endless logo ticker
     data-nav                  header that drifts down at half the scroll speed
     data-copy-link            copies the page address to the clipboard
     data-roll="3|2|1"         value that rolls through the list and stops on the last item
     data-steps                numbered steps that fill with colour while scrolling
   ========================================================================== */
(function () {
  'use strict';

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var each = function (selector, fn) {
    Array.prototype.forEach.call(document.querySelectorAll(selector), fn);
  };

  /* ---------- Word-by-word text ------------------------------------------- */
  function splitWords(el) {
    var index = 0;
    (function walk(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (child) {
        if (child.nodeType === 3) {
          var frag = document.createDocumentFragment();
          child.textContent.split(/(\s+)/).forEach(function (part) {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
            var word = document.createElement('span');
            word.className = 'w';
            word.style.setProperty('--i', index++);
            word.textContent = part;
            frag.appendChild(word);
          });
          node.replaceChild(frag, child);
        } else if (child.nodeType === 1 && child.tagName !== 'BR') {
          walk(child);
        }
      });
    })(el);
    if (el.dataset.dur) el.style.setProperty('--dur', parseFloat(el.dataset.dur) + 's');
    el.classList.add('is-split');
  }
  each('[data-words]', splitWords);

  /* ---------- Reveal on scroll --------------------------------------------- */
  if ('IntersectionObserver' in window) {
    var reveal = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        reveal.unobserve(entry.target);
      });
    }, { threshold: 0 });
    each('[data-words], [data-appear]', function (el) { reveal.observe(el); });
  } else {
    each('[data-words], [data-appear]', function (el) { el.classList.add('is-in'); });
  }

  /* ---------- Marker highlight in testimonials ------------------------------ */
  if ('IntersectionObserver' in window) {
    var marker = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-marked');
        marker.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -25% 0px', threshold: 1 });
    each('.testimonial mark', function (el) { marker.observe(el); });
  } else {
    each('.testimonial mark', function (el) { el.classList.add('is-marked'); });
  }

  /* ---------- Rotating phrase ---------------------------------------------- */
  each('[data-rotate]', function (el) {
    var items = el.children;
    var current = 0;
    if (items.length < 2) return;
    items[0].classList.add('is-current');
    el.classList.add('is-ready');
    setInterval(function () {
      if (!el.offsetParent) return; // hidden at this screen size
      el.classList.add('is-out');
      setTimeout(function () {
        items[current].classList.remove('is-current');
        current = (current + 1) % items.length;
        items[current].classList.add('is-current');
        el.classList.remove('is-out');
      }, reduced ? 0 : 350);
    }, Number(el.dataset.interval) || 2000);
  });

  /* ---------- Logo ticker --------------------------------------------------- */
  each('[data-ticker]', function (el) {
    var track = el.querySelector('.ticker__track');
    var group = track && track.querySelector('.ticker__group');
    if (!group) return;
    if (reduced) { el.classList.add('is-static'); return; }

    function build() {
      var gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      var step = group.getBoundingClientRect().width + gap;
      if (!step) return;
      // enough copies to cover the visible width plus one full loop
      var copies = Math.ceil(el.clientWidth / step) + 1;
      while (track.children.length < copies) {
        var clone = group.cloneNode(true);
        clone.setAttribute('aria-hidden', 'true');
        track.appendChild(clone);
      }
      el.style.setProperty('--ticker-shift', -step + 'px');
      el.style.setProperty('--ticker-time', step / 50 + 's'); // 50px per second
      el.classList.add('is-running');
    }
    build();
    window.addEventListener('load', build);
    window.addEventListener('resize', build);
  });

  /* ---------- Header parallax ------------------------------------------------ */
  var nav = document.querySelector('[data-nav]');
  if (nav && !reduced) {
    var queued = false;
    var moveNav = function () {
      queued = false;
      nav.style.transform = 'translate3d(0,' + Math.min(window.scrollY, 400) * 0.5 + 'px,0)';
    };
    window.addEventListener('scroll', function () {
      if (!queued) { queued = true; requestAnimationFrame(moveNav); }
    }, { passive: true });
    moveNav();
  }

  /* ---------- Rolling values ------------------------------------------------- */
  if (!reduced && 'IntersectionObserver' in window) {
    var rollIn = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        rollIn.unobserve(entry.target);
      });
    }, { threshold: 0.6 });
    each('[data-roll]', function (el) {
      var values = el.dataset.roll.split('|');
      var col = document.createElement('span');
      col.className = 'roll__col';
      col.setAttribute('aria-hidden', 'true');
      col.style.setProperty('--n', values.length);
      // Rolling digits are drawn with CSS (::before { content: attr(data-v) }),
      // so they never become page text: screen readers, copy-paste and resume
      // scrapers only get the final value from the visually hidden span below.
      values.forEach(function (value) {
        var item = document.createElement('span');
        item.dataset.v = value;
        col.appendChild(item);
      });
      var final = document.createElement('span');
      final.className = 'sr-only';
      final.textContent = el.textContent.trim();
      el.textContent = '';
      el.appendChild(final);
      el.appendChild(col);
      el.classList.add('roll');
      rollIn.observe(el);
    });
  }

  /* ---------- Scroll stepper ------------------------------------------------- */
  each('[data-steps]', function (list) {
    var steps = Array.prototype.slice.call(list.children);
    var waiting = false;
    var update = function () {
      waiting = false;
      var line = window.innerHeight * 0.6; // steps switch on when they pass this height
      steps.forEach(function (step) {
        var num = step.firstElementChild.getBoundingClientRect();
        var rect = step.getBoundingClientRect();
        var fill = (line - num.bottom) / Math.max(rect.bottom - num.bottom, 1);
        step.classList.toggle('is-active', line >= num.top + num.height / 2);
        step.style.setProperty('--fill', Math.max(0, Math.min(1, fill)).toFixed(3));
      });
    };
    var request = function () {
      if (!waiting) { waiting = true; requestAnimationFrame(update); }
    };
    window.addEventListener('scroll', request, { passive: true });
    window.addEventListener('resize', request);
    update();
  });

  /* ---------- Smooth scrolling (tablet and desktop) -------------------------- */
  if (window.Lenis && !reduced && window.matchMedia('(min-width: 810px)').matches) {
    new window.Lenis({ duration: 1, autoRaf: true });
  }

  /* ---------- Copy link ------------------------------------------------------- */
  each('[data-copy-link]', function (el) {
    var label = el.textContent;
    el.addEventListener('click', function (event) {
      event.preventDefault();
      if (!navigator.clipboard) return;
      navigator.clipboard.writeText(window.location.href).then(function () {
        el.textContent = 'Link copied ✓';
        setTimeout(function () { el.textContent = label; }, 1600);
      }, function () {});
    });
  });

  /* ---------- Prototype caption → Checklist button connector ------------------- */
  /* Dashed line from the caption pill, up the band's margin left of the prototype, and
     across to the Checklist button. The button moves with screen width and content, so
     the path is measured from the live layout and redrawn when anything resizes. */
  each('.cs-proto', function (fig) {
    var frame = fig.querySelector('iframe');
    var cap = fig.querySelector('figcaption');
    var svg = fig.querySelector('.cs-proto__link');
    var band = fig.closest('.cs-band');
    if (!frame || !cap || !svg || !band) return;
    var path = svg.querySelector('path');
    var grad = svg.querySelector('linearGradient');
    var queued = 0;

    function draw() {
      queued = 0;
      var doc, btn;
      try { doc = frame.contentDocument; btn = doc && doc.getElementById('checklist-btn'); } catch (_) {}
      var f = fig.getBoundingClientRect(), fr = frame.getBoundingClientRect();
      var gutter = fr.left - band.getBoundingClientRect().left;
      if (!btn || gutter < 20 || !btn.offsetWidth) { svg.style.display = 'none'; return; }
      svg.style.display = '';
      svg.setAttribute('width', Math.ceil(f.width)); svg.setAttribute('height', Math.ceil(f.height));
      var b = btn.getBoundingClientRect(), c = cap.getBoundingClientRect();
      var left = fr.left - f.left;                    // prototype's left edge, in figure space
      var xg = left - gutter / 2;                      // vertical run, mid-margin
      var y0 = c.top - f.top + c.height / 2;           // caption's middle
      var yb = fr.top - f.top + b.top + b.height / 2;  // button's middle
      var x0 = c.left - f.left, xb = left + b.left - 6, r = 12;
      path.setAttribute('d', 'M' + x0 + ' ' + y0 + 'H' + (xg + r) + 'Q' + xg + ' ' + y0 + ' ' + xg + ' ' + (y0 - r) +
        'V' + (yb + r) + 'Q' + xg + ' ' + yb + ' ' + (xg + r) + ' ' + yb + 'H' + xb);
      // white over the dark band, the prototype's own teal once the line enters the light screen
      grad.setAttribute('x1', left - 1); grad.setAttribute('x2', left);
      grad.lastElementChild.setAttribute('stop-color', getComputedStyle(btn).backgroundColor);
    }
    function queue() { if (!queued) queued = requestAnimationFrame(draw); }

    var ro = window.ResizeObserver ? new ResizeObserver(queue) : null;
    function hook() {
      queue();
      try { if (ro && frame.contentDocument.body) ro.observe(frame.contentDocument.body); } catch (_) {}
    }
    if (ro) ro.observe(fig);
    frame.addEventListener('load', hook);
    if (frame.contentDocument && frame.contentDocument.readyState === 'complete') hook();
    window.addEventListener('resize', queue);
  });

  window.__siteReady = true;
})();
