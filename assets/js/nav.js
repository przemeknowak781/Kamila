// Sticky header scroll detection + mobile menu toggle
const header = document.querySelector('[data-nav]');
const heroObserver = new IntersectionObserver(
  ([entry]) => {
    if (!header) return;
    header.classList.toggle('is-scrolled', !entry.isIntersecting);
  },
  { threshold: 0, rootMargin: '-72px 0px 0px 0px' }
);

const hero = document.querySelector('[data-hero-sentinel]') || document.querySelector('main > :first-child');
if (hero && header) heroObserver.observe(hero);
else if (header) header.classList.add('is-scrolled');

const toggle = document.querySelector('[data-nav-toggle]');
const menu = document.querySelector('[data-mobile-menu]');
if (toggle && menu) {
  toggle.addEventListener('click', () => {
    const isOpen = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!isOpen));
    menu.setAttribute('aria-hidden', String(isOpen));
    document.body.style.overflow = isOpen ? '' : 'hidden';
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      toggle.click();
      toggle.focus();
    }
  });

  menu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      if (toggle.getAttribute('aria-expanded') === 'true') toggle.click();
    });
  });
}

export {};
