/* Prime Play pages: feature screenshots with numbered callouts.
   Hovering or focusing a numbered point lights its pin on the picture. */
(function () {
  /* ---------- Feature screenshots: light the matching pin ---------- */
  document.querySelectorAll('.fx').forEach(function (fx) {
    var items = fx.querySelectorAll('.fx-points li[data-pin]');
    function light(n) {
      fx.querySelectorAll('[data-pin]').forEach(function (el) { el.classList.toggle('on', el.getAttribute('data-pin') === n); });
    }
    items.forEach(function (li) {
      li.tabIndex = 0;
      var n = li.getAttribute('data-pin');
      li.addEventListener('mouseenter', function () { light(n); });
      li.addEventListener('focus', function () { light(n); });
      li.addEventListener('mouseleave', function () { light(null); });
      li.addEventListener('blur', function () { light(null); });
    });
  });
})();
