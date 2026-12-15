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

  /* ---------- Pricing page: monthly / yearly prices ---------- */
  var billing = document.querySelector('[data-billing]');
  if (billing) {
    billing.addEventListener('click', function (e) {
      var b = e.target.closest('[data-period]');
      if (!b) return;
      var period = b.getAttribute('data-period');
      billing.querySelectorAll('[data-period]').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      document.querySelectorAll('[data-plans] [data-' + period + ']').forEach(function (el) { el.textContent = el.getAttribute('data-' + period); });
    });
  }

  /* ---------- Pricing page: one plan at a time in the table on phones ---------- */
  var tabs = document.querySelector('[data-compare-tabs]');
  var compare = document.querySelector('.pp-compare');
  if (tabs && compare) {
    tabs.addEventListener('click', function (e) {
      var t = e.target.closest('[data-col]');
      if (!t) return;
      tabs.querySelectorAll('[data-col]').forEach(function (x) { x.setAttribute('aria-pressed', String(x === t)); });
      compare.setAttribute('data-col', t.getAttribute('data-col'));
    });
  }
})();
