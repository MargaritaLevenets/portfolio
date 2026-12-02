/* Project accordion: hover / focus opens a panel; on touch tablets the first tap opens, the second follows the link. */
(function () {
  var acc = document.querySelector('[data-acc]');
  if (!acc) return;
  var items = acc.querySelectorAll('.acc__item');
  var wide = window.matchMedia('(min-width: 810px)');
  var touch = window.matchMedia('(hover: none)');
  function open(item) {
    items.forEach(function (el) { el.classList.toggle('is-open', el === item); });
  }
  items.forEach(function (item) {
    item.addEventListener('mouseenter', function () { if (wide.matches) open(item); });
    item.addEventListener('focus', function () { if (wide.matches) open(item); });
    // On touch tablets the first tap opens the panel, the second follows the link
    item.addEventListener('click', function (e) {
      if (wide.matches && touch.matches && !item.classList.contains('is-open')) {
        e.preventDefault();
        open(item);
      }
    });
  });
})();
