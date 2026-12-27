'use strict';
const menu = document.querySelector('.mobile-menu');
const mobile = matchMedia('(max-width: 1023px)');
function syncMenu() { menu.open = !mobile.matches; }
syncMenu();
mobile.addEventListener('change', syncMenu);
menu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  if (mobile.matches) menu.open = false;
}));
