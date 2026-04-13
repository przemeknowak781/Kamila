# Design K. Interior Studio — Website Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Zbudować statyczną stronę (HTML/CSS/JS) studia projektowania wnętrz Design K. — portfolio 10 projektów, 4 pakiety usług, blog, kontakt — zgodnie z wytycznymi z `docs/plans/2026-04-14-website-guidelines-design.md`.

**Architecture:** Mobile-first statyczny HTML5, vanilla JS (ES modules), GSAP + ScrollTrigger do animacji, self-hosted fonty, obrazy WebP + JPEG fallback. Bez bundlera, pliki serwowane wprost. Hosting docelowy: Netlify.

**Tech Stack:** HTML5 • CSS3 (custom properties + fluid typography) • Vanilla JS (ES modules) • GSAP 3 + ScrollTrigger • Cormorant Garamond + Inter (self-hosted woff2) • sharp/squoosh do optymalizacji obrazów.

**Adaptacja TDD:** Ponieważ to strona statyczna bez unit testów, „test" = weryfikacja w przeglądarce + Lighthouse audit + manualny checklist. Każdy task kończy się commitem po weryfikacji wizualnej.

---

## FAZA 0 — Setup projektu

### Task 0.1: Stworzenie struktury folderów

**Files:**
- Create: `assets/css/`, `assets/js/`, `assets/fonts/`, `assets/images/projekty/`, `assets/images/logo/`, `assets/images/og/`
- Create: `blog/`, `projekty/`
- Create: `.gitignore`

**Step 1:** Utworzyć wszystkie katalogi z listy powyżej.

**Step 2:** Utworzyć `.gitignore`:
```
.DS_Store
Thumbs.db
node_modules/
.env
.vscode/
*.log
/tmp/
```

**Step 3:** Commit:
```bash
git add .gitignore assets/ blog/ projekty/
git commit -m "chore: scaffold project directory structure"
```

### Task 0.2: Pobranie i konwersja fontów

**Files:**
- Create: `assets/fonts/Cormorant-Regular.woff2`, `Cormorant-Medium.woff2`, `Cormorant-MediumItalic.woff2`
- Create: `assets/fonts/Inter-Regular.woff2`, `Inter-Medium.woff2`, `Inter-SemiBold.woff2`

**Step 1:** Pobrać z Google Fonts / fontsource TTF dla:
- Cormorant Garamond: 400, 500, 500italic (latin + latin-ext subset)
- Inter: 400, 500, 600 (latin + latin-ext subset)

**Step 2:** Konwertować do woff2 przez `pyftsubset` lub online subsetter (zachować glyphy dla polskich znaków: ą ć ę ł ń ó ś ź ż + wersalikiΑ).

**Step 3:** Weryfikacja: otworzyć `https://wakamaifondue.com/`, wrzucić woff2, sprawdzić czy są polskie znaki.

**Step 4:** Commit:
```bash
git add assets/fonts/
git commit -m "chore: add self-hosted Cormorant Garamond and Inter woff2"
```

### Task 0.3: Logo w SVG + favicons

**Files:**
- Create: `assets/images/logo/logo.svg`
- Create: `assets/images/logo/logo-light.svg`
- Create: `favicon.ico`
- Create: `assets/images/logo/favicon-32.png`, `apple-touch-icon-180.png`
- Create: `assets/images/og/og-default.png`

**Step 1:** Otworzyć oryginalne logo `Logo/logo bez tła — kopia.png`, odtworzyć w Illustratorze / Figma jako SVG (prostokątna ramka + litera K + tekst „DESIGN" + „INTERIOR STUDIO").

**Step 2:** Eksport dwóch wariantów: dark (`#2B1C16` kolor) i light (`#F5F0EB`).

**Step 3:** Wygenerować favicony przez `realfavicongenerator.net`.

**Step 4:** Utworzyć OG image 1200×630 z logo + tagline „Design K. Interior Studio".

**Step 5:** Weryfikacja: otworzyć SVG w przeglądarce, sprawdzić ostrość i proporcje.

**Step 6:** Commit:
```bash
git add assets/images/logo/ favicon.ico assets/images/og/
git commit -m "chore: add SVG logo variants and favicons"
```

### Task 0.4: Optymalizacja obrazów projektów

**Files:**
- Create: `assets/images/projekty/<slug>/<slug>-{400w,800w,1200w,1920w}.webp`
- Create: `assets/images/projekty/<slug>/<slug>-1200w.jpg` (fallback)

**Step 1:** Zainstalować narzędzie: `npm i -g @squoosh/cli` lub użyć `sharp`.

**Step 2:** Dla każdego z 10 projektów przygotować 4 warianty szerokości. Skrypt (`scripts/optimize-images.mjs`):

```javascript
import sharp from 'sharp';
import { readdir } from 'fs/promises';
import path from 'path';

const SIZES = [400, 800, 1200, 1920];
const QUALITY = 80;
const PROJECTS_SRC = 'C:/Users/Przemek/Desktop/Strona Zarzycka/Projekty';
const DEST = 'assets/images/projekty';

const slugify = (s) => s.toLowerCase()
  .replaceAll('ż', 'z').replaceAll('ł', 'l').replaceAll('ó', 'o')
  .replaceAll('ć', 'c').replaceAll('ń', 'n').replaceAll('ś', 's')
  .replaceAll('ź', 'z').replaceAll('ą', 'a').replaceAll('ę', 'e')
  .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// Iteracja po podfolderach /Projekty, generowanie wariantów WebP + JPEG fallback
```

**Step 3:** Uruchomić: `node scripts/optimize-images.mjs`.

**Step 4:** Weryfikacja: każdy obraz 1920w < 300KB, każdy 400w < 50KB.

**Step 5:** Commit (obrazy, nie skrypt jeszcze):
```bash
git add assets/images/projekty/
git commit -m "chore: optimize project images to webp + jpeg fallback"
```

---

## FAZA 1 — Design tokens i baza CSS

### Task 1.1: tokens.css

**Files:**
- Create: `assets/css/tokens.css`

**Step 1:** Wkleić cały blok tokenów z guidelines §5 (kolory, fluid typography, spacing, motion):

```css
:root {
  /* Tła */
  --color-bg: #F5F0EB;
  --color-bg-alt: #EDE6DD;
  --color-cream: #FAF6F1;
  /* ... cała paleta z §5.1 ... */

  /* Typografia */
  --font-display: 'Cormorant Garamond', Georgia, 'Times New Roman', serif;
  --font-body: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;

  --fs-display: clamp(3.5rem, 8vw, 7rem);
  --fs-h1: clamp(2.5rem, 5vw, 4.5rem);
  /* ... cała skala z §5.2 ... */

  /* Spacing */
  --sp-1: 0.5rem;
  /* ... cała skala z §5.3 ... */

  /* Radius */
  --radius-none: 0;
  --radius-sm: 2px;
  --radius-full: 9999px;

  /* Shadow */
  --shadow-soft: 0 24px 48px -24px rgba(43, 28, 22, 0.18);

  /* Motion */
  --ease-out: cubic-bezier(0.33, 1, 0.68, 1);
  --ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);
  --dur-fast: 300ms;
  --dur-base: 600ms;
  --dur-slow: 1200ms;

  /* Container */
  --container-max: 1440px;
  --content-max: 1200px;
  --prose-max: 680px;
}
```

**Step 2:** Weryfikacja: `head` jakiegoś szkieletowego HTML, `<div style="color: var(--color-ink); background: var(--color-bg);">` — czy renderuje kolory.

**Step 3:** Commit:
```bash
git add assets/css/tokens.css
git commit -m "feat(css): add design tokens (colors, typography, spacing, motion)"
```

### Task 1.2: base.css — reset + @font-face + podstawowa typografia

**Files:**
- Create: `assets/css/base.css`

**Step 1:** Dodać @font-face dla każdego wariantu woff2:
```css
@font-face {
  font-family: 'Cormorant Garamond';
  src: url('/assets/fonts/Cormorant-Regular.woff2') format('woff2');
  font-weight: 400;
  font-style: normal;
  font-display: swap;
}
/* ...pozostałe warianty... */
```

**Step 2:** Modern reset (opiera się na modern-normalize):
```css
*, *::before, *::after { box-sizing: border-box; }
* { margin: 0; }
html { -webkit-text-size-adjust: 100%; tab-size: 4; }
body {
  font-family: var(--font-body);
  font-size: var(--fs-body);
  line-height: 1.65;
  color: var(--color-ink);
  background: var(--color-bg);
  -webkit-font-smoothing: antialiased;
  text-rendering: optimizeLegibility;
}
img, picture, video, canvas, svg { display: block; max-width: 100%; }
h1, h2, h3, h4 {
  font-family: var(--font-display);
  font-weight: 500;
  line-height: 1.1;
  letter-spacing: -0.01em;
  color: var(--color-ink);
}
h1 { font-size: var(--fs-h1); }
h2 { font-size: var(--fs-h2); }
h3 { font-size: var(--fs-h3); }
a { color: inherit; text-decoration: none; }
button { font: inherit; cursor: pointer; background: none; border: none; color: inherit; }
input, textarea, select { font: inherit; color: inherit; }

.skip-link {
  position: absolute; left: -9999px;
  padding: var(--sp-2) var(--sp-3);
  background: var(--color-ink); color: var(--color-ink-inverse);
}
.skip-link:focus { left: var(--sp-2); top: var(--sp-2); z-index: 9999; }

.prose { max-width: var(--prose-max); }
.container { max-width: var(--container-max); margin-inline: auto; padding-inline: var(--sp-3); }
```

**Step 3:** Dodać reduced-motion:
```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

**Step 4:** Commit:
```bash
git add assets/css/base.css
git commit -m "feat(css): add base styles, reset, and @font-face declarations"
```

### Task 1.3: Szablon bazowy HTML + 404.html

**Files:**
- Create: `404.html`
- Create: `templates/base.html` (referencyjny, nie publikowany)

**Step 1:** Napisać szablon bazowy zgodnie z guidelines §16 (kompletny boilerplate z meta, fontami preload, linkami do CSS, skip-link, header/main/footer placeholderami).

**Step 2:** 404.html — prosty kompletny dokument:
- Hero: duży serif `404`.
- Eyebrow: `ZGUBILIŚMY TĘ STRONĘ`.
- Przycisk `btn-primary`: „Wróć na stronę główną".

**Step 3:** Weryfikacja: otworzyć 404.html w przeglądarce, sprawdzić fonty i layout.

**Step 4:** Commit:
```bash
git add 404.html templates/
git commit -m "feat: add base HTML template and 404 page"
```

---

## FAZA 2 — Komponenty wspólne (CSS + JS)

### Task 2.1: components.css — scaffolding + buttons + eyebrow

**Files:**
- Create: `assets/css/components.css`

**Step 1:** Zaimplementować `.btn-primary`, `.btn-outline`, `.btn-ghost` zgodnie z §7:
```css
.btn {
  display: inline-flex; align-items: center; gap: var(--sp-1);
  padding: 14px 32px;
  font-size: 0.9375rem; font-weight: 500;
  letter-spacing: 0.04em;
  border-radius: var(--radius-sm);
  transition: transform var(--dur-fast) var(--ease-out),
              background-color var(--dur-fast) var(--ease-out),
              color var(--dur-fast) var(--ease-out);
}
.btn:hover { transform: translateY(-2px); }
.btn-primary { background: var(--color-ink); color: var(--color-ink-inverse); }
.btn-primary:hover { background: var(--color-walnut); }
.btn-outline { border: 1px solid var(--color-ink); color: var(--color-ink); }
.btn-outline:hover { background: var(--color-ink); color: var(--color-ink-inverse); }
.btn-ghost { text-decoration: underline; text-underline-offset: 4px; padding: 0; }
```

**Step 2:** Eyebrow:
```css
.eyebrow {
  display: inline-flex; align-items: center; gap: var(--sp-1);
  font-size: var(--fs-eyebrow);
  font-weight: 500;
  letter-spacing: 0.24em;
  text-transform: uppercase;
  color: var(--color-ink-soft);
}
.eyebrow::before { content: "—"; }
```

**Step 3:** Focus ring globalny:
```css
:focus-visible { outline: 2px solid var(--color-walnut); outline-offset: 2px; }
```

**Step 4:** Weryfikacja w 404.html — podmienić link na `<a class="btn btn-primary">`, sprawdzić wygląd + hover.

**Step 5:** Commit:
```bash
git add assets/css/components.css 404.html
git commit -m "feat(css): add button and eyebrow components"
```

### Task 2.2: Navbar

**Files:**
- Modify: `assets/css/components.css` (dopisać .site-header)
- Create: `assets/js/nav.js`
- Modify: `templates/base.html` (uzupełnić nav)

**Step 1:** HTML nav (do szablonu):
```html
<header class="site-header" data-nav>
  <div class="site-header__inner container">
    <a href="/" class="site-header__logo"><img src="/assets/images/logo/logo.svg" alt="Design K. Interior Studio" width="120" height="56"></a>
    <nav class="site-nav" aria-label="Główna nawigacja">
      <ul class="site-nav__list">
        <li><a href="/o-mnie">O mnie</a></li>
        <li><a href="/portfolio">Portfolio</a></li>
        <li><a href="/oferta">Oferta</a></li>
        <li><a href="/blog">Journal</a></li>
        <li><a href="/kontakt" class="btn btn-outline">Kontakt</a></li>
      </ul>
    </nav>
    <button class="site-nav__toggle" aria-expanded="false" aria-controls="mobile-menu" aria-label="Menu">
      <span></span><span></span>
    </button>
  </div>
  <div id="mobile-menu" class="mobile-menu" hidden><!-- duplikat linków w wersji mobile --></div>
</header>
```

**Step 2:** CSS: sticky, transparent → cream po scrollu (przez klasę `.is-scrolled`), hamburger → fullscreen overlay pod `< md`.

**Step 3:** `nav.js` (ES module):
- IntersectionObserver na pierwszym heroie — dodaje/usuwa `.is-scrolled` na `[data-nav]`.
- Toggle menu mobile: `aria-expanded`, focus trap, `Esc` zamyka.

**Step 4:** Weryfikacja: otworzyć 404.html, dodać `<header>`, zeskrolować — tło powinno zmienić się. Otworzyć DevTools mobile, kliknąć hamburger.

**Step 5:** Commit:
```bash
git add assets/css/components.css assets/js/nav.js templates/
git commit -m "feat(nav): add sticky navbar with mobile menu"
```

### Task 2.3: Footer

**Files:**
- Modify: `assets/css/components.css`
- Modify: `templates/base.html`

**Step 1:** HTML (3 kolumny + pasek dolny): logo+tagline / nav / kontakt+social. Dolny pasek: copyright + eyebrow.

**Step 2:** CSS: grid 1fr 1fr 1fr na desktop, 1fr na mobile, `background: var(--color-ink)`, `color: var(--color-ink-inverse)`.

**Step 3:** Weryfikacja wizualna.

**Step 4:** Commit:
```bash
git add assets/css/components.css templates/
git commit -m "feat(footer): add site footer"
```

### Task 2.4: Project Card

**Files:**
- Modify: `assets/css/components.css`

**Step 1:** CSS:
```css
.project-card { position: relative; overflow: hidden; background: var(--color-stone); }
.project-card__image { aspect-ratio: 4/5; width: 100%; object-fit: cover;
  transition: transform 1.2s var(--ease-out); }
.project-card:hover .project-card__image { transform: scale(1.04); }
.project-card__overlay {
  position: absolute; inset: 0;
  background: linear-gradient(to top, rgba(43,28,22,0.72) 0%, transparent 50%);
  padding: var(--sp-4); display: flex; flex-direction: column; justify-content: flex-end;
  color: var(--color-ink-inverse);
}
.project-card__title { font-size: var(--fs-h3); margin-bottom: var(--sp-1); }
.project-card__meta { font-size: var(--fs-small); opacity: 0.85; }
```

**Step 2:** Stworzyć statyczny test w pliku `_test_components.html` (tymczasowy) z 3 kartami, zweryfikować hover.

**Step 3:** Commit:
```bash
git add assets/css/components.css
git commit -m "feat(components): add project card with hover effect"
```

### Task 2.5: Marquee (CSS-only)

**Files:**
- Modify: `assets/css/components.css`

**Step 1:** CSS + HTML wzorzec:
```css
.marquee { overflow: hidden; border-block: 1px solid var(--color-line);
  padding-block: var(--sp-3); background: var(--color-bg); }
.marquee__track {
  display: flex; gap: var(--sp-5);
  animation: marquee 40s linear infinite;
  width: max-content;
  font-family: var(--font-display);
  font-size: var(--fs-h2);
}
.marquee:hover .marquee__track { animation-play-state: paused; }
@keyframes marquee { to { transform: translateX(-50%); } }
```

**Step 2:** HTML duplikuje listę nazw projektów 2× w środku `.marquee__track` (żeby zapętlenie było bezszwowe).

**Step 3:** Weryfikacja w `_test_components.html`.

**Step 4:** Commit:
```bash
git add assets/css/components.css
git commit -m "feat(components): add CSS-only infinite marquee"
```

### Task 2.6: Form fields + Accordion + Package Card + Section Header + Blog Card

**Files:**
- Modify: `assets/css/components.css`

**Step 1:** Zaimplementować pozostałe komponenty z guidelines §7:
- `.field` — underline-only input, floating label (CSS: `input:placeholder-shown + label` trick), focus walnut underline.
- `.accordion` + `.accordion__item` — details/summary z custom ikona + smooth max-height.
- `.package-card` — numer (display 96px) + serif title + ul + cena + btn.
- `.section-header` — eyebrow + h2 + divider.
- `.blog-card` — eyebrow kategorii + h3 + meta + excerpt + link.

**Step 2:** Stworzyć `_test_components.html` z wszystkimi komponentami (sanity-check gallery).

**Step 3:** Commit:
```bash
git add assets/css/components.css _test_components.html
git commit -m "feat(components): add form, accordion, package, section, blog card"
```

---

## FAZA 3 — System animacji (JS)

### Task 3.1: GSAP + ScrollTrigger — setup

**Files:**
- Create: `assets/js/lib/gsap.min.js`, `assets/js/lib/ScrollTrigger.min.js`
- Create: `assets/js/main.js`

**Step 1:** Pobrać GSAP 3 + ScrollTrigger (z GreenSock CDN, wersja self-hosted):
```bash
curl -o assets/js/lib/gsap.min.js https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js
curl -o assets/js/lib/ScrollTrigger.min.js https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js
```

**Step 2:** `main.js`:
```js
import './nav.js';
import { initReveal } from './reveal.js';
import { initForm } from './form.js';

if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  initReveal();
}
initForm();
```

**Step 3:** Commit:
```bash
git add assets/js/
git commit -m "chore(js): add GSAP and main entry point"
```

### Task 3.2: reveal.js — scroll reveal

**Files:**
- Create: `assets/js/reveal.js`

**Step 1:**
```js
export function initReveal() {
  gsap.registerPlugin(ScrollTrigger);

  // Block reveal
  gsap.utils.toArray('[data-reveal]').forEach(el => {
    gsap.from(el, {
      opacity: 0, y: 24, duration: 0.8, ease: 'power2.out',
      scrollTrigger: { trigger: el, start: 'top 85%', once: true }
    });
  });

  // Image clip-path reveal
  gsap.utils.toArray('[data-reveal-image]').forEach(el => {
    gsap.from(el, {
      clipPath: 'inset(0 100% 0 0)',
      duration: 1.2, ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 85%', once: true }
    });
  });

  // Hero parallax (max 8%)
  gsap.utils.toArray('[data-parallax]').forEach(el => {
    gsap.to(el, {
      yPercent: -8,
      ease: 'none',
      scrollTrigger: { trigger: el, scrub: true, start: 'top top', end: 'bottom top' }
    });
  });
}
```

**Step 2:** Weryfikacja: dodać `data-reveal` do elementu w `_test_components.html`, zeskrolować, sprawdzić fade-up.

**Step 3:** Commit:
```bash
git add assets/js/reveal.js
git commit -m "feat(js): add scroll reveal with GSAP ScrollTrigger"
```

### Task 3.3: form.js — walidacja kontaktu

**Files:**
- Create: `assets/js/form.js`

**Step 1:** Walidacja client-side (HTML5 `required` + custom), submit przez `fetch` do Formspree/Netlify, success → toast, honeypot.

```js
export function initForm() {
  const form = document.querySelector('[data-contact-form]');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (form.querySelector('[name=website]').value) return; // honeypot

    const data = new FormData(form);
    const status = form.querySelector('[data-form-status]');
    status.textContent = 'Wysyłam…';
    status.setAttribute('aria-live', 'polite');

    try {
      const res = await fetch(form.action, {
        method: 'POST', body: data, headers: { 'Accept': 'application/json' }
      });
      if (res.ok) {
        form.reset();
        status.textContent = 'Dzięki. Odpowiem w ciągu 24h.';
      } else {
        status.textContent = 'Ups, coś poszło nie tak. Spróbuj ponownie.';
      }
    } catch {
      status.textContent = 'Sprawdź połączenie internetowe.';
    }
  });
}
```

**Step 2:** Commit:
```bash
git add assets/js/form.js
git commit -m "feat(js): add contact form with validation and submit"
```

---

## FAZA 4 — Strony

### Task 4.1: Strona główna (`index.html`)

**Files:**
- Create: `index.html`
- Modify: `assets/css/pages.css` (nowy plik lub dopisać sekcję `.home`)

**Step 1:** HTML w kolejności z guidelines §8.1 (hero split, marquee, intro split, selected work grid 8/4/4/8, process 4 steps, pakiety teaser, journal teaser, CTA banner).

**Step 2:** Wyróżnione projekty — wybrać 4 najlepsze z portfolio (np. Orzech & Biel, Łazienka Noir, Wiatrołap z Pejzażem, Smash Burger).

**Step 3:** Dodać `data-reveal` na sekcjach, `data-reveal-image` na głównych obrazach, `data-parallax` na hero image.

**Step 4:** Napisać CSS sekcji w `pages.css`:
```css
.home-hero { min-height: 100vh; display: grid; grid-template-columns: 1fr 1fr;
  align-items: center; gap: var(--sp-6); padding-top: 120px; }
.home-hero__title { font-size: var(--fs-display); }
.home-work__grid { display: grid; grid-template-columns: repeat(12, 1fr); gap: var(--sp-4); }
/* ... pozostałe sekcje ... */
```

**Step 5:** Weryfikacja: otworzyć w przeglądarce, test responsive (mobile/tablet/desktop), Lighthouse desktop (target: Performance > 90, a11y 100).

**Step 6:** Commit:
```bash
git add index.html assets/css/pages.css
git commit -m "feat(pages): add home page with hero, work, process, cta"
```

### Task 4.2: Portfolio (`portfolio.html`)

**Files:**
- Create: `portfolio.html`
- Modify: `assets/css/pages.css`
- Modify: `assets/js/main.js` (dopisać `portfolioFilter.js`)
- Create: `assets/js/portfolio-filter.js`

**Step 1:** HTML: hero tekstowy + filtr (3 przyciski: Wszystkie / Mieszkalne / Komercyjne) + grid 10 kart (`data-category="mieszkalne|komercyjne"`).

**Step 2:** Mapowanie projektów (dodać do kart):
- Mieszkalne: Beżowa Bawialnia, Klasyka w Kontraście, Miękkie Formy, Orzech & Biel, Pod Chmurką, Słońce & Len, Wiatrołap z Pejzażem, Łazienka Noir.
- Komercyjne: Salon Beauty, Smash Burger w Zgorzelcu.

**Step 3:** `portfolio-filter.js`:
```js
export function initPortfolioFilter() {
  const filters = document.querySelectorAll('[data-filter]');
  const cards = document.querySelectorAll('[data-category]');
  filters.forEach(f => f.addEventListener('click', () => {
    const cat = f.dataset.filter;
    filters.forEach(x => x.classList.toggle('is-active', x === f));
    cards.forEach(c => {
      c.hidden = cat !== 'all' && c.dataset.category !== cat;
    });
  }));
}
```

**Step 4:** CSS grid masonry-like 3-kolumnowy z wariantami (CSS grid-auto-flow dense).

**Step 5:** Weryfikacja: kliknąć filtry, sprawdzić animację filtra (opcjonalnie GSAP FLIP).

**Step 6:** Commit:
```bash
git add portfolio.html assets/js/portfolio-filter.js assets/css/pages.css
git commit -m "feat(pages): add portfolio with category filter"
```

### Task 4.3: Szablon Project Detail + 3 pierwsze projekty

**Files:**
- Create: `projekty/_template.html` (referencyjny)
- Create: `projekty/orzech-i-biel.html`, `lazienka-noir.html`, `wiatrolap-z-pejzazem.html`
- Modify: `assets/css/pages.css`

**Step 1:** Szablon case study zgodnie z §8.3: hero full-bleed, metadata bar (lokalizacja/rok/metraż/typ), intro prose, galeria mix, sekcja Wyzwanie/Rozwiązanie/Rezultat, nawigacja prev/next.

**Step 2:** Napisać treści dla 3 projektów (na podstawie nazw + zdjęć — krótki opis 2-3 akapity każdy).

**Step 3:** JSON-LD `CreativeWork` per projekt.

**Step 4:** Weryfikacja: otworzyć każdy projekt, sprawdzić galerię, nawigację prev/next.

**Step 5:** Commit:
```bash
git add projekty/
git commit -m "feat(projects): add template and 3 case studies"
```

### Task 4.4: Pozostałe 7 projektów

**Files:**
- Create: `projekty/bezowa-bawialnia.html`, `klasyka-w-kontrascie.html`, `miekkie-formy.html`, `pod-chmurka.html`, `salon-beauty.html`, `smash-burger-zgorzelec.html`, `slonce-i-len.html`

**Step 1:** Duplikować szablon dla każdego projektu, uzupełnić zdjęciami + treścią.

**Step 2:** Zaktualizować linki prev/next w każdym (kolejność cykliczna).

**Step 3:** Weryfikacja: przejść każdy projekt z klawiatury.

**Step 4:** Commit:
```bash
git add projekty/
git commit -m "feat(projects): add remaining 7 project case studies"
```

### Task 4.5: Oferta (`oferta.html`)

**Files:**
- Create: `oferta.html`
- Modify: `assets/css/pages.css`

**Step 1:** Hero + 4 pakiety jako editorial sekcje (asymetryczne split, numer + tytuł + ul + cena). Treść dokładnie z `Oferta/oferta.txt`.

**Step 2:** Tabela cennika.

**Step 3:** FAQ accordion — 8 pytań:
1. Jak długo trwa projekt?
2. Czy pracujesz zdalnie?
3. Co jeśli zmienię zdanie po zatwierdzeniu koncepcji?
4. Czy zamawiasz meble/materiały w moim imieniu?
5. Jak wygląda pierwszy kontakt?
6. Czy dojazd na pomiar jest płatny?
7. Co dostaję w cenie projektu kompleksowego?
8. Czy mogę zobaczyć Twoje realizacje na żywo?

**Step 4:** CTA banner na końcu.

**Step 5:** JSON-LD `Service`.

**Step 6:** Commit:
```bash
git add oferta.html assets/css/pages.css
git commit -m "feat(pages): add offer page with 4 packages and FAQ"
```

### Task 4.6: O mnie (`o-mnie.html`)

**Files:**
- Create: `o-mnie.html`

**Step 1:** Zgodnie z §8.5. Portret w lewej kolumnie (3:4), manifest serif w prawej, timeline, filozofia (3 wartości), narzędzia, CTA.

**Step 2:** Portret — placeholder jeśli brak zdjęcia projektantki; oznaczyć `TODO: dodać zdjęcie`.

**Step 3:** Commit:
```bash
git add o-mnie.html
git commit -m "feat(pages): add about page"
```

### Task 4.7: Blog index (`blog/index.html`) + szablon postu + 3 posty

**Files:**
- Create: `blog/index.html`
- Create: `blog/_template.html`
- Create: 3 przykładowe posty: `jak-wybrac-kolory-do-wnetrza.html`, `5-bledow-aranzacji-malej-lazienki.html`, `dlaczego-warto-zaczac-od-moodboardu.html`

**Step 1:** Lista bloga 2-kolumnowa z Blog Card.

**Step 2:** Szablon postu — wąska kolumna 680px, drop-cap (`.prose p:first-of-type::first-letter`), pullquote, figure/figcaption, share buttons (Facebook, Pinterest, copy link).

**Step 3:** Napisać 3 posty startowe (800-1200 słów każdy) zgodnie z guidelines §14 (pierwsza osoba, krótkie zdania, bez pustosłowia).

**Step 4:** JSON-LD `Article` per post.

**Step 5:** Commit:
```bash
git add blog/
git commit -m "feat(blog): add blog index, post template, and 3 starter posts"
```

### Task 4.8: Kontakt (`kontakt.html`)

**Files:**
- Create: `kontakt.html`

**Step 1:** Split 50/50: formularz + dane.

**Step 2:** Formularz zgodnie z §8.8: Imię, E-mail, Telefon, Metraż, Typ projektu (select), Budżet (select), Wiadomość, RODO checkbox, honeypot `<input name="website" hidden>`.

**Step 3:** Formspree endpoint w `action`: `action="https://formspree.io/f/{FORMSPREE_ID}"`. Uwaga: `TODO: wpisać realny endpoint`.

**Step 4:** Prawa kolumna: adres, e-mail, telefon, social, mapa (embed Google Maps lub OpenStreetMap `<iframe>`, lazy).

**Step 5:** Commit:
```bash
git add kontakt.html
git commit -m "feat(pages): add contact page with form"
```

---

## FAZA 5 — SEO, deploy, dokumentacja

### Task 5.1: sitemap.xml + robots.txt + _redirects

**Files:**
- Create: `sitemap.xml`
- Create: `robots.txt`
- Create: `_redirects`

**Step 1:** sitemap.xml z wszystkimi URL-ami (index, 5 głównych, 10 projektów, blog index + 3 posty = ~20 entries). Priority 1.0 / 0.8 / 0.6, changefreq weekly/monthly.

**Step 2:** robots.txt:
```
User-agent: *
Allow: /
Sitemap: https://designk.pl/sitemap.xml
```

**Step 3:** `_redirects` (Netlify):
```
/index.html      /              301
/o-mnie.html     /o-mnie        301
/portfolio.html  /portfolio     301
/oferta.html     /oferta        301
/kontakt.html    /kontakt       301
# ... dla każdej strony
/*               /404.html      404
```

**Step 4:** Commit:
```bash
git add sitemap.xml robots.txt _redirects
git commit -m "chore(seo): add sitemap, robots, and pretty URL redirects"
```

### Task 5.2: JSON-LD LocalBusiness globalnie

**Files:**
- Modify: wszystkie strony główne (inject w `<head>`)

**Step 1:** Przygotować blok JSON-LD dla `LocalBusiness`:
```json
{
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "Design K. Interior Studio",
  "description": "Studio projektowania wnętrz",
  "telephone": "TODO",
  "email": "TODO",
  "address": { "@type": "PostalAddress", "addressCountry": "PL", "addressLocality": "TODO" },
  "areaServed": "Polska",
  "image": "https://designk.pl/assets/images/og/og-default.png",
  "url": "https://designk.pl"
}
```

**Step 2:** Wkleić w `<head>` na każdej stronie (ręcznie, bo bez bundlera).

**Step 3:** Weryfikacja przez Google Rich Results Test.

**Step 4:** Commit:
```bash
git add *.html blog/ projekty/
git commit -m "feat(seo): add LocalBusiness JSON-LD to all pages"
```

### Task 5.3: Lighthouse audit i naprawy

**Step 1:** Uruchomić Lighthouse na każdej stronie (Chrome DevTools → Lighthouse, tryb desktop + mobile).

**Step 2:** Cele:
- Performance > 90 (mobile), > 95 (desktop)
- Accessibility: 100
- Best Practices: 100
- SEO: 100

**Step 3:** Typowe naprawy:
- `width`/`height` na `<img>` → brak CLS.
- `loading="lazy"` poza hero.
- Preload krytyczne fonty.
- Inline critical CSS (top ~8KB).
- `content-visibility: auto` na sekcjach poniżej fold.

**Step 4:** Commit per naprawa:
```bash
git commit -m "perf: add explicit image dimensions and lazy loading"
git commit -m "perf: inline critical CSS for above-fold"
git commit -m "a11y: fix color contrast in footer muted text"
```

### Task 5.4: Netlify deploy + domena

**Files:**
- Create: `netlify.toml`

**Step 1:** `netlify.toml`:
```toml
[build]
  publish = "."

[[headers]]
  for = "/assets/fonts/*"
  [headers.values]
    Cache-Control = "public, max-age=31536000, immutable"

[[headers]]
  for = "/assets/images/*"
  [headers.values]
    Cache-Control = "public, max-age=31536000, immutable"
```

**Step 2:** `git push`, w panelu Netlify podłączyć repo, deploy.

**Step 3:** Ustawić custom domenę (jeśli posiadana), HTTPS automatycznie.

**Step 4:** Commit:
```bash
git add netlify.toml
git commit -m "chore: add netlify configuration"
```

### Task 5.5: Finalna lista kontrolna

**Step 1:** Przejść checklistę z guidelines §17 punkt po punkcie.

**Step 2:** Test manualny:
- [ ] Wszystkie linki działają.
- [ ] Formularz kontaktowy wysyła się i przychodzi na mail.
- [ ] 404 działa poprawnie.
- [ ] Responsywność na 320px, 375px, 768px, 1024px, 1440px, 1920px.
- [ ] Test klawiaturą (Tab, Enter, Esc).
- [ ] `prefers-reduced-motion` wyłącza animacje.
- [ ] OG preview działa (Facebook Debugger).
- [ ] Rich Results Test nie wyświetla błędów JSON-LD.

**Step 3:** Commit final + tag:
```bash
git commit --allow-empty -m "chore: v1.0.0 release"
git tag v1.0.0
```

---

## Podsumowanie

- **Faza 0 (Setup):** 4 taski
- **Faza 1 (Tokens/base):** 3 taski
- **Faza 2 (Komponenty):** 6 tasków
- **Faza 3 (Animacje JS):** 3 taski
- **Faza 4 (Strony):** 8 tasków
- **Faza 5 (SEO/Deploy):** 5 tasków

**Razem: 29 tasków, ~60-80 commitów, szacowany czas: 40-60h pracy dewelopera.**

**Krytyczne zależności:**
- Task 0.2 (fonty) musi być przed 1.2.
- Task 0.4 (obrazy) musi być przed 4.1 (home).
- Task 2.1-2.6 muszą być przed 4.x (strony).
- Task 3.x mogą być równolegle z 4.x po 2.x.

**Możliwa paralelizacja:** Task 4.3 + 4.4 (projekty) można robić subagentami równolegle. Task 4.7 (blog posty) też.
