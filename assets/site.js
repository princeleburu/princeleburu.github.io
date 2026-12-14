// Only collapse the mobile menu once scripting is available.
const menu = document.querySelector('.menu');
const closeMenu = () => menu.setAttribute('aria-expanded','false');
menu.addEventListener('click', () => menu.setAttribute('aria-expanded', String(menu.getAttribute('aria-expanded') !== 'true')));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    closeMenu(); menu.focus();
  }
});
document.addEventListener('click', event => { if (!menu.contains(event.target)) closeMenu(); });
document.addEventListener('focusin', event => { if (!event.target.closest('.site-header')) closeMenu(); });
window.addEventListener('pageshow', closeMenu);
document.documentElement.classList.add('js');
// Reveal sections just once. They are always visible without this enhancement.
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) if (entry.isIntersecting) {
      entry.target.classList.add('reveal'); observer.unobserve(entry.target);
    }
  }, {rootMargin:'0px 0px -24px'});
  document.querySelectorAll('.section,.research-band').forEach(section => observer.observe(section));
}
