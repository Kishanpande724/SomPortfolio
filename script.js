// Mobile menu
const burger = document.querySelector('.burger');
const menu = document.getElementById('nav-menu');
if (burger) {
  burger.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  // Close menu on link click
  menu.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => menu.classList.remove('open'));
  });
}

// Year in footer
document.getElementById('year').textContent = new Date().getFullYear();