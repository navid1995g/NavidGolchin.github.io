'use strict';
const menuButton = document.querySelector('.menu-toggle');
const sidebar = document.querySelector('.sidebar');
const navLinks = [...document.querySelectorAll('.nav a')];
function closeMenu(returnFocus = false) {
  sidebar.classList.remove('is-open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.querySelector('.menu-label').textContent = 'Menu';
  if (returnFocus) menuButton.focus();
}
menuButton.addEventListener('click', () => {
  const open = !sidebar.classList.contains('is-open');
  sidebar.classList.toggle('is-open', open);
  if (open) sidebar.querySelector('.nav a.active')?.focus({preventScroll:true});
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.querySelector('.menu-label').textContent = open ? 'Close' : 'Menu';
});
sidebar.querySelectorAll('a').forEach(link => link.addEventListener('click', () => closeMenu()));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && sidebar.classList.contains('is-open')) closeMenu(true);
});
document.addEventListener('click', event => {
  if (!sidebar.contains(event.target) && !menuButton.contains(event.target)) closeMenu();
});
const mobileQuery = window.matchMedia('(max-width: 980px)');
mobileQuery.addEventListener('change', () => closeMenu());
if (document.body.classList.contains('home')) {
const sections = navLinks.map(link => document.querySelector(link.getAttribute('href')));
let framePending = false;
function updateNavigation() {
  const offset = mobileQuery.matches ? 88 : 110;
  let active = sections[0].id;
  for (const section of sections) if (section.getBoundingClientRect().top <= offset) active = section.id;
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 8) active = 'contact';
  navLinks.forEach(link => {
    const selected = link.getAttribute('href') === '#' + active;
    link.classList.toggle('active', selected);
    if (selected) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
  framePending = false;
}
window.addEventListener('scroll', () => {
  if (!framePending) { framePending = true; window.requestAnimationFrame(updateNavigation); }
}, { passive: true });
window.addEventListener('resize', updateNavigation);
window.addEventListener('load', updateNavigation);
updateNavigation();
document.getElementById('year').textContent = String(new Date().getFullYear());

}
document.addEventListener('focusin', event=>{
  if (mobileQuery.matches && !sidebar.contains(event.target) && !menuButton.contains(event.target)) closeMenu();
});
