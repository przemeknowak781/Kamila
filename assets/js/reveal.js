// Scroll reveal + parallax using GSAP ScrollTrigger (globals)
export function initReveal() {
  if (!window.gsap || !window.ScrollTrigger) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const { gsap, ScrollTrigger } = window;
  gsap.registerPlugin(ScrollTrigger);
  // Signal to CSS that JS reveal is active (enables initial hidden states)
  document.documentElement.classList.add('js-reveal-ready');

  // Block reveal: fade-up
  gsap.utils.toArray('[data-reveal]').forEach((el) => {
    gsap.fromTo(el,
      { opacity: 0, y: 24 },
      {
        opacity: 1, y: 0,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: { trigger: el, start: 'top 85%', once: true },
      }
    );
  });

  // Stagger reveal: children fade-up
  gsap.utils.toArray('[data-reveal-stagger]').forEach((el) => {
    gsap.fromTo(el.children,
      { opacity: 0, y: 24 },
      {
        opacity: 1, y: 0,
        duration: 0.8,
        stagger: 0.08,
        ease: 'power2.out',
        scrollTrigger: { trigger: el, start: 'top 85%', once: true },
      }
    );
  });

  // Image clip-path reveal
  gsap.utils.toArray('[data-reveal-image]').forEach((el) => {
    gsap.fromTo(el,
      { clipPath: 'inset(0 100% 0 0)' },
      {
        clipPath: 'inset(0 0% 0 0)',
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 90%', once: true },
      }
    );
  });

  // Parallax images (max 8%)
  gsap.utils.toArray('[data-parallax]').forEach((el) => {
    gsap.to(el, {
      yPercent: -8,
      ease: 'none',
      scrollTrigger: {
        trigger: el,
        scrub: true,
        start: 'top bottom',
        end: 'bottom top',
      },
    });
  });

  // Hero title per-word stagger (uses safe DOM methods; no innerHTML)
  gsap.utils.toArray('[data-hero-title]').forEach((el) => {
    const text = el.textContent.trim();
    const words = text.split(/\s+/);
    // Clear existing children safely
    while (el.firstChild) el.removeChild(el.firstChild);
    words.forEach((w, i) => {
      const outer = document.createElement('span');
      outer.className = 'word';
      const inner = document.createElement('span');
      inner.textContent = w;
      outer.appendChild(inner);
      el.appendChild(outer);
      if (i < words.length - 1) el.appendChild(document.createTextNode(' '));
    });
    gsap.fromTo(el.querySelectorAll('.word > span'),
      { yPercent: 100 },
      {
        yPercent: 0,
        duration: 1,
        stagger: 0.06,
        ease: 'power3.out',
        delay: 0.1,
      }
    );
  });
}
