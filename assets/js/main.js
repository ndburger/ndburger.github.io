/* Mobile nav, back-to-top, active nav link */
(function () {
  'use strict';
  var toggle = document.querySelector('.nav-toggle');
  var menu = document.querySelector('.mobile-nav');

  function setMenu(open) {
    toggle.classList.toggle('active', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    menu.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  }
  if (toggle && menu) {
    toggle.addEventListener('click', function () { setMenu(!menu.classList.contains('open')); });
    menu.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menu.classList.contains('open')) { setMenu(false); toggle.focus(); }
    });
  }

  var topBtn = document.querySelector('.back-to-top');
  if (topBtn) topBtn.addEventListener('click', function () { window.scrollTo(0, 0); });

  var links = Array.prototype.slice.call(document.querySelectorAll('.nav-links a[href^="#"]'));
  function onScroll() {
    if (topBtn) topBtn.classList.toggle('visible', window.scrollY > 700);
    links.forEach(function (a) {
      var r = document.querySelector(a.hash).getBoundingClientRect();
      a.classList.toggle('active', r.top <= 120 && r.bottom > 120);
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();
