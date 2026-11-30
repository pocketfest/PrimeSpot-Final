document.addEventListener('DOMContentLoaded', function () {
  const burger = document.getElementById('burger');
  const menu = document.getElementById('menu');
  if (!burger || !menu) return;

  function toggleMenu(open) {
    burger.classList.toggle('open', open);
    menu.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open);
  }

  burger.addEventListener('click', function (e) {
    e.stopPropagation();
    toggleMenu(!menu.classList.contains('open'));
  });
  menu.addEventListener('click', function () { toggleMenu(false); });
  document.addEventListener('click', function () { toggleMenu(false); });
});