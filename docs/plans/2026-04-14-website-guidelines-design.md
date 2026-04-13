# Wytyczne projektowe — Strona Design K. Interior Studio

**Data:** 2026-04-14
**Projekt:** Strona Zarzycka (Design K. Interior Studio)
**Typ:** Portfolio + Oferta + Blog (statyczna HTML/CSS/JS)
**Język interfejsu:** Polski

---

## 1. Kontekst i cel

Strona studia projektowania wnętrz **Design K. Interior Studio**. Pełni trzy funkcje:

1. **Prezentacja portfolio** — 10 zrealizowanych projektów z case studies.
2. **Sprzedaż usług** — 4 pakiety z cennikiem i ścieżką kontaktową.
3. **Budowanie autorytetu** — blog/journal z treściami o designie wnętrz.

Estetyka: **editorial luxury / warm minimalism** — duża typografia serifowa, pełnoekranowe obrazy, ciepła naturalna paleta, bogata ale wyrafinowana interaktywność.

## 2. Grupa docelowa i ton

- Klient indywidualny szukający projektanta wnętrz (mieszkanie/dom, 50–200 m²).
- Klient komercyjny (salon, lokal gastronomiczny, biuro).
- **Ton komunikacji:** ciepły, pewny siebie, bez żargonu, pierwsza osoba („Projektuję…", „Pracuję z…"), krótkie zdania, emocjonalne nagłówki.

## 3. Stack technologiczny

- **Frontend:** statyczny HTML5, CSS3, vanilla JS (ES modules).
- **Animacje:** GSAP + ScrollTrigger (lekka alternatywa akceptowalna: Motion One).
- **Smooth scroll:** Lenis (opcjonalnie — tylko jeśli nie koliduje z GSAP ScrollTrigger).
- **Bez frameworka**, bez bundlera — pliki serwowane wprost, opcjonalnie `esbuild` do minifikacji.
- **Hosting:** Netlify / Cloudflare Pages / GitHub Pages.
- **Bez CMS** — blog jako ręcznie pisane pliki HTML w `/blog/`.

## 4. Struktura plików

```
Strona Zarzycka/
├── index.html                      # Strona główna
├── o-mnie.html
├── oferta.html
├── portfolio.html
├── kontakt.html
├── blog/
│   ├── index.html
│   └── <slug>.html                 # Posty
├── projekty/
│   ├── bezowa-bawialnia.html
│   ├── klasyka-w-kontrascie.html
│   ├── miekkie-formy.html
│   ├── orzech-i-biel.html
│   ├── pod-chmurka.html
│   ├── salon-beauty.html
│   ├── smash-burger-zgorzelec.html
│   ├── slonce-i-len.html
│   ├── wiatrolap-z-pejzazem.html
│   └── lazienka-noir.html
├── assets/
│   ├── css/
│   │   ├── tokens.css              # Zmienne design-systemu
│   │   ├── base.css                # Reset + typografia bazowa
│   │   ├── components.css          # Komponenty wielokrotnego użytku
│   │   └── pages.css               # Style specyficzne dla stron
│   ├── js/
│   │   ├── main.js
│   │   ├── reveal.js               # Scroll reveal (GSAP)
│   │   ├── transitions.js          # Page transitions
│   │   └── form.js                 # Walidacja formularza
│   ├── fonts/                      # Self-hosted woff2
│   └── images/
│       ├── projekty/               # Zoptymalizowane kopie z /Projekty
│       ├── logo/
│       ├── inspiracje/             # Jeśli używane na stronie
│       └── og/                     # Open Graph preview (1200×630)
├── robots.txt
├── sitemap.xml
├── _redirects                      # Netlify: pretty URLs
├── 404.html
└── docs/
    └── plans/                      # Ten dokument + plany implementacji
```

**URL scheme:** bez `.html` (przez `_redirects`/`.htaccess`). Przykład: `/portfolio`, `/projekty/orzech-i-biel`.

## 5. Design Tokens

### 5.1 Kolory (`--color-*`)

```css
/* Tła */
--color-bg:          #F5F0EB;   /* ciepły off-white — baza */
--color-bg-alt:      #EDE6DD;   /* sekcje alternatywne */
--color-cream:       #FAF6F1;   /* karty, formularze */

/* Tekst / ink */
--color-ink:         #2B1C16;   /* dark espresso — główny tekst */
--color-ink-soft:    #4A3B30;   /* secondary */
--color-ink-inverse: #F5F0EB;   /* tekst na ciemnym tle */

/* Akcenty */
--color-taupe:       #A69789;   /* ramki, dividers, meta */
--color-walnut:      #715844;   /* hover CTA, linki aktywne */
--color-stone:       #C7BDB4;   /* muted, tła kart ghost */

/* Linie i cienie */
--color-line:        rgba(43, 28, 22, 0.12);
--color-line-strong: rgba(43, 28, 22, 0.24);
--shadow-soft:       0 24px 48px -24px rgba(43, 28, 22, 0.18);
```

### 5.2 Typografia

- **Display / nagłówki:** `Cormorant Garamond` (400, 500, italic). Self-hosted woff2.
- **Body / UI:** `Inter` (400, 500, 600). Self-hosted woff2.
- **Fallback stack:** `Cormorant Garamond, Georgia, 'Times New Roman', serif` oraz `Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif`.

**Skala (fluid clamp):**
```css
--fs-display: clamp(3.5rem, 8vw, 7rem);      /* Hero */
--fs-h1:      clamp(2.5rem, 5vw, 4.5rem);
--fs-h2:      clamp(2rem, 3.5vw, 3rem);
--fs-h3:      clamp(1.375rem, 2vw, 1.75rem);
--fs-h4:      clamp(1.125rem, 1.5vw, 1.25rem);
--fs-body:    1.0625rem;      /* 17px */
--fs-small:   0.9375rem;      /* 15px */
--fs-eyebrow: 0.6875rem;      /* 11px */
```

**Reguły:**
- Nagłówki: `line-height: 1.05–1.15`, `letter-spacing: -0.01em`.
- Body: `line-height: 1.65`, `max-width: 65ch`.
- Eyebrow: `UPPERCASE`, `letter-spacing: 0.24em`, `font-weight: 500`.
- Nigdy nie używać `Cormorant Garamond` w rozmiarze < 20px.

### 5.3 Spacing (base 8px)

```css
--sp-1: 0.5rem;    /*  8px */
--sp-2: 1rem;      /* 16px */
--sp-3: 1.5rem;    /* 24px */
--sp-4: 2rem;      /* 32px */
--sp-5: 3rem;      /* 48px */
--sp-6: 4rem;      /* 64px */
--sp-7: 6rem;      /* 96px */
--sp-8: 8rem;      /* 128px */
--sp-9: 12rem;     /* 192px */
--sp-10: 16rem;    /* 256px — section-to-section */
```

Sekcje mają `padding-block: var(--sp-9)` (desktop), `var(--sp-6)` (mobile).

### 5.4 Grid i layout

- **Max-width strony:** `1440px`.
- **Grid:** 12 kolumn, gutter 24px (desktop) / 16px (mobile).
- **Content-width:** 1200px dla treści, 680px dla kolumny tekstu bloga.

### 5.5 Border-radius i linie

- `--radius-none: 0` — domyślnie dla sekcji i obrazów.
- `--radius-sm: 2px` — buttony.
- `--radius-full: 9999px` — awatar, pill.
- Linie zawsze 1px, kolor `--color-line`.

### 5.6 Motion tokens

```css
--ease-out:    cubic-bezier(0.33, 1, 0.68, 1);
--ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);
--dur-fast:    300ms;
--dur-base:    600ms;
--dur-slow:    1200ms;
```

**Reguły:**
- Respect `prefers-reduced-motion` — wyłącza stagger/parallax, pozostawia fade.
- Brak custom cursora.
- Parallax max 8% przesunięcia.

## 6. Breakpointy

```
--bp-sm:  640px
--bp-md:  768px
--bp-lg:  1024px
--bp-xl:  1280px
--bp-2xl: 1536px
```

Mobile-first. Hero — zawsze stacked na < md. Portfolio — 1 kolumna na < md, 2 na md, 3 asymetryczne na lg+.

## 7. Komponenty wielokrotnego użytku

| Komponent | Opis |
|---|---|
| **Navbar** | Sticky top. Transparent nad hero, cream po scroll (IntersectionObserver). Logo po lewej, 5 linków + CTA outline po prawej. Mobile: hamburger → fullscreen overlay. |
| **Footer** | 3 kolumny: logo+tagline, nawigacja, kontakt+social. Pasek z copyright + eyebrow. |
| **Button** | `.btn-primary` (ink/cream), `.btn-outline` (1px ink border), `.btn-ghost` (underline). Hover: `translateY(-2px)` + walnut. |
| **Eyebrow** | UPPERCASE tracked z dekoracyjną kreską: `— EYEBROW`. |
| **Project Card** | Obraz 4:5 + overlay gradient. Tytuł serif + meta tag. Hover: obraz `scale(1.04)`, fade-in dodatkowego opisu. |
| **Serif Display Block** | Editorial split 50/50: tytuł display + obraz obok. |
| **Marquee** | Nieskończona taśma nazw projektów, CSS-only animation, pauza na hover. |
| **Section Header** | Eyebrow + H2 + opcjonalny 1px divider. |
| **Form Field** | Underline-only (bez ramek), floating label, focus → walnut underline + aria-live dla błędów. |
| **Image Reveal** | Kontener z clip-path animacją przy wejściu w viewport. |
| **Package Card** | Numer (display) + tytuł serif + lista bullet + cena + CTA. |
| **Accordion** | FAQ. Plus/minus ikona, rozwija się smooth. |
| **Blog Card** | Eyebrow kategoria + tytuł serif + data + excerpt + „Czytaj →". |

## 8. Szczegóły poszczególnych stron

### 8.1 Strona główna (`/`)

1. **Hero** (full viewport) — split: lewa duży serif „WNĘTRZA ZE ZNAKIEM K." (per-word stagger fade-up), eyebrow „INTERIOR STUDIO · EST. 2020", 2 CTA. Prawa: duże zdjęcie 4:5 z slow zoom-in + 5% parallax.
2. **Marquee** — nazwy 10 projektów.
3. **Intro Split** — lewa obraz ze „Szkice", prawa duży serif manifest + bio + link.
4. **Selected Work** — grid asymetryczny (8/12 + 4/12 + 4/12 + 8/12), 4 wyróżnione projekty.
5. **Process** — 4 numerowane kroki (01 Rozmowa / 02 Koncepcja / 03 Projekt / 04 Realizacja).
6. **Pakiety teaser** — 3 karty z linkiem do `/oferta`.
7. **Journal teaser** — 3 najnowsze posty.
8. **CTA banner** — ciemne tło (`--color-ink`), „Zaczynamy?" + CTA kontakt.
9. **Footer**.

### 8.2 Portfolio (`/portfolio`)

- Hero tekstowy: eyebrow + H1 + krótki intro.
- Filtr po typie: **Wszystkie / Mieszkalne / Komercyjne**.
- Grid masonry-like 3-kolumnowy (asymetryczny), lazy load.
- Każda karta: hover reveal z nazwą projektu i typem.

### 8.3 Project Detail (`/projekty/<slug>`)

- Hero: jedno duże zdjęcie full-bleed + tytuł na nim lub pod.
- Metadane: **Lokalizacja · Rok · Metraż · Typ**.
- Intro tekstowy (max 65ch).
- Galeria mix: full-bleed, 2-col, 3-col — rytm wizualny.
- Sekcja „Wyzwanie / Rozwiązanie / Rezultat".
- Nawigacja „← Poprzedni · Wszystkie · Następny →".
- CTA do kontaktu.

### 8.4 Oferta (`/oferta`)

- Hero z eyebrow + H1 „Jak pracuję".
- 4 pakiety jako editorial sekcje (asymetryczne split): numer + tytuł serif + bullet-list + cena.
  - **Pakiet 1: Koncepcja Wnętrza** — 30 zł/m²
  - **Pakiet 2: Projekt Kompleksowy** — od 180 zł/m²
  - **Pakiet 3: Nadzór Autorski** — od 210 zł/m²
  - **Pakiet 4: Zmiany Lokatorskie** — wycena indywidualna
- Sekcja „Cennik" (tabela).
- FAQ akordeon (6–8 pytań: jak długo trwa projekt, jak wygląda współpraca zdalnie, co jeśli zmienię zdanie, itd.).
- CTA banner.

### 8.5 O mnie (`/o-mnie`)

- Duży portret projektantki (aspect 3:4, lewa kolumna).
- Manifest serif: „Wierzę, że…".
- Bio (2–3 akapity).
- Timeline / kamienie milowe.
- Filozofia pracy (3 wartości: np. Funkcja · Emocja · Detal).
- Narzędzia: SketchUp, ArchiCAD, V-Ray, Adobe Suite.
- CTA kontakt.

### 8.6 Blog (`/blog`)

- Hero: eyebrow + H1 „Journal" + krótki opis.
- Lista 2-kolumnowa: Blog Card.
- Paginacja (10 postów/strona).

### 8.7 Post (`/blog/<slug>`)

- Hero: eyebrow kategoria + tytuł display + meta (autor · data · czas czytania).
- Kolumna tekstu 680px, drop-cap pierwszej litery.
- Typografia editorial: pullquote, inline image, `<figure>` z `<figcaption>`.
- Share buttons (Facebook, Pinterest, link copy).
- „Powiązane wpisy" (3 karty).

### 8.8 Kontakt (`/kontakt`)

- Split 50/50: **lewa** formularz, **prawa** dane + mapa.
- Pola formularza:
  - Imię *
  - E-mail *
  - Telefon (opcjonalnie)
  - Metraż (m²) — number
  - Typ projektu — select (Mieszkanie / Dom / Lokal komercyjny / Inne)
  - Budżet — select (do 50 tys / 50–150 tys / 150–300 tys / 300+ tys / nie wiem)
  - Wiadomość * — textarea
  - Zgoda RODO (checkbox, wymagana)
- Walidacja inline + honeypot anti-spam.
- Submit → serwer FormSubmit.co / Formspree / Netlify Forms.
- Po sukcesie: toast + reset + event analytics.

### 8.9 404 (`/404`)

- Duży serif „404", eyebrow „Zgubiliśmy tę stronę", link powrotny.

## 9. System animacji

- **GSAP + ScrollTrigger** do głównych reveal.
- **Hero:** tytuł per-word `SplitText` + stagger 40ms, obrazy scale 1.08 → 1.
- **Sekcje:** `opacity: 0; y: 24px` → `opacity: 1; y: 0` (dur 800ms, ease-out), trigger 85% viewport.
- **Obrazy:** clip-path `inset(0 100% 0 0)` → `inset(0 0 0 0)` (dur 1200ms).
- **Marquee:** CSS-only `@keyframes marquee` linear, 40s.
- **Page transitions:** fade out cream overlay 300ms → nawigacja → fade in 500ms.
- **Hover buttons:** `translateY(-2px)` + color shift 300ms.
- **Reduced motion:** wszystko sprowadzone do prostego fade 200ms, brak parallax, brak stagger.

## 10. Dostępność (WCAG 2.1 AA)

- Kontrast: minimum 4.5:1 (tekst), 3:1 (UI).
- Focus visible: outline `2px solid var(--color-walnut)` z `offset: 2px`.
- Skip-link „Przejdź do treści".
- Semantic HTML5: `<header>`, `<main>`, `<nav>`, `<article>`, `<footer>`.
- Alt-texty dla wszystkich zdjęć (opisowe, nie "image").
- Formularz: `<label for>`, aria-required, aria-invalid, aria-describedby dla błędów, aria-live polite dla statusu submit.
- Nawigacja klawiaturą: Tab przechodzi przez wszystkie interaktywne elementy w logicznej kolejności.
- `lang="pl"` na `<html>`.

## 11. SEO

- **Meta per strona:** `<title>` (50–60 znaków), `<meta description>` (150–160 znaków).
- **Open Graph + Twitter Card** — obrazek 1200×630 per kluczowa strona.
- **JSON-LD:**
  - `LocalBusiness` (NAP, godziny, obszar działania) na każdej stronie.
  - `Service` na stronie `/oferta`.
  - `Article` + `BreadcrumbList` na postach bloga.
  - `CreativeWork` / `Project` na stronach projektów.
- `sitemap.xml` generowany ręcznie po dodaniu strony/postu.
- `robots.txt`: `Allow: /`, wskazanie sitemap.
- Canonical URLs.
- Polskie URLs slug-case bez diakrytyków (`orzech-i-biel` zamiast `orzech-&-biel`).

## 12. Performance budget

- **Metryki cel:** LCP < 2.5s, CLS < 0.1, INP < 200ms.
- **JS bundle:** < 80 KB gzipped (GSAP ~35 KB + custom ~20 KB).
- **CSS:** krytyczny inline w `<head>` (~8 KB), reszta `media="print" onload`.
- **Fonty:** self-hosted woff2, `font-display: swap`, preload kluczowych wariantów.
- **Obrazy:**
  - Format: WebP (z JPEG fallback przez `<picture>`).
  - Max width: 1920px.
  - Jakość: 80.
  - `loading="lazy"` poza hero, `decoding="async"`.
  - `<img width height>` explicite (CLS).
  - `srcset` + `sizes` dla responsywności (rozmiary: 400, 800, 1200, 1920).
- **Preconnect** do ewentualnych zewnętrznych usług (mapy, formularz).

## 13. Przygotowanie assetów

### 13.1 Obrazy projektów

1. Skopiować z `/Projekty/` do `/assets/images/projekty/<slug>/`.
2. Zoptymalizować (Squoosh / sharp):
   - Wersje: `-400w.webp`, `-800w.webp`, `-1200w.webp`, `-1920w.webp` + JPEG fallback dla `-1200w`.
   - Obecne pliki do 3.8MB → target < 300KB na 1920px.
3. Nazewnictwo: `<slug>-01.webp`, `<slug>-02.webp`, …
4. Hero per projekt: `<slug>-hero.webp` (aspect 16:9 lub 4:5).

### 13.2 Logo

- `logo.svg` — wektor (odtworzyć z PNG, dark variant).
- `logo-light.svg` — na ciemnych tłach.
- `favicon.ico`, `favicon-32.png`, `apple-touch-icon-180.png`, `og-default.png`.

### 13.3 Inspiracje

Traktować jako mood-board **wewnętrzny** — NIE publikować na stronie (cudze prawa autorskie). Użyć wyłącznie jako referencji stylistycznej.

### 13.4 Szkice

Można wykorzystać na stronie `/o-mnie` lub w projektach jako element opowieści „od szkicu do realizacji". Wymagają zgody/podpisania autora jeśli ktoś inny je rysował.

## 14. Content guidelines

### 14.1 Zasady tekstu

- Pisać w pierwszej osobie pojedynczej („Projektuję…", „Pracuję…").
- Krótkie zdania. Max 20 słów.
- Nagłówki emocjonalne, nie techniczne. Nie „Usługi" a „Jak pracuję".
- CTA aktywne: „Umów konsultację", „Zobacz projekt", „Zacznijmy".
- Brak słów-wypełniaczy („profesjonalny", „wysokiej jakości", „nowoczesny").
- Unikać anglicyzmów tam gdzie jest polski odpowiednik.

### 14.2 Mikrokopia

| Sytuacja | Tekst |
|---|---|
| Submit formularza | „Wyślij wiadomość" |
| Po sukcesie | „Dzięki. Odpowiem w ciągu 24h." |
| Błąd pola | „To pole jest wymagane" |
| Błąd e-mail | „Sprawdź adres e-mail" |
| CTA główne | „Umów bezpłatną konsultację" |
| 404 | „Zgubiliśmy tę stronę" |

### 14.3 Nazewnictwo projektów

Zachować istniejące polskie nazwy z charakterem:
- Beżowa Bawialnia, Klasyka w Kontraście, Miękkie Formy, Orzech & Biel, Pod Chmurką, Salon Beauty, Smash Burger w Zgorzelcu, Słońce & Len, Wiatrołap z Pejzażem, Łazienka Noir.

## 15. Naming conventions (kod)

- **Klasy CSS:** BEM-light — `.card`, `.card__title`, `.card--featured`.
- **Pliki CSS:** kebab-case.
- **JS:** camelCase dla zmiennych, PascalCase dla klas/konstruktorów.
- **Data-atrybuty:** `data-reveal`, `data-marquee`, `data-nav-toggle`.
- **IDs:** tylko tam gdzie potrzebne dla `<label for>` lub anchor link.

## 16. Struktura dokumentu HTML (szablon)

```html
<!DOCTYPE html>
<html lang="pl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>{{title}} — Design K. Interior Studio</title>
  <meta name="description" content="{{description}}">

  <meta property="og:title" content="{{title}}">
  <meta property="og:description" content="{{description}}">
  <meta property="og:image" content="/assets/images/og/{{og}}.png">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="pl_PL">

  <link rel="canonical" href="https://designk.pl{{path}}">
  <link rel="icon" href="/favicon.ico">
  <link rel="apple-touch-icon" href="/assets/images/logo/apple-touch-icon-180.png">

  <link rel="preload" href="/assets/fonts/Cormorant-Medium.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="/assets/fonts/Inter-Regular.woff2" as="font" type="font/woff2" crossorigin>

  <style>/* critical CSS inline */</style>
  <link rel="stylesheet" href="/assets/css/tokens.css">
  <link rel="stylesheet" href="/assets/css/base.css">
  <link rel="stylesheet" href="/assets/css/components.css">
  <link rel="stylesheet" href="/assets/css/pages.css">

  <script type="application/ld+json">
    { "@context": "https://schema.org", "@type": "LocalBusiness", ... }
  </script>
</head>
<body>
  <a href="#main" class="skip-link">Przejdź do treści</a>
  <header class="site-header">...</header>
  <main id="main">...</main>
  <footer class="site-footer">...</footer>

  <script type="module" src="/assets/js/main.js"></script>
</body>
</html>
```

## 17. Checklist wdrożenia

### Przed startem implementacji
- [ ] Fonty pobrane i skonwertowane do woff2 (subset latin + latin-ext dla polskich znaków).
- [ ] Logo wektorowe (SVG) — odtworzone z PNG.
- [ ] Obrazy projektów zoptymalizowane (pipeline: sharp/squoosh).
- [ ] Struktura folderów utworzona.

### Per strona
- [ ] Semantic HTML.
- [ ] Meta title + description + OG.
- [ ] JSON-LD odpowiedniego typu.
- [ ] Alt-texty na wszystkich `<img>`.
- [ ] Lighthouse audit (LCP < 2.5s, a11y 100, SEO 100).
- [ ] Test na mobile (iPhone SE, Pixel 7), tablet, desktop.
- [ ] Test z klawiaturą (Tab, Enter, Esc).
- [ ] Test z `prefers-reduced-motion`.

### Przed deployem
- [ ] `sitemap.xml` zaktualizowany.
- [ ] `robots.txt` gotowy.
- [ ] `_redirects` skonfigurowane (pretty URLs + 301 z legacy).
- [ ] Formularz kontaktowy: test end-to-end.
- [ ] Analytics (Plausible / GA4) — opcjonalnie, z bannerem cookies.
- [ ] 404 custom.
- [ ] RODO / polityka prywatności — link w footerze.

## 18. Nie-cele (YAGNI)

Świadomie poza scope'em wersji 1:
- CMS / panel administracyjny.
- Konta klientów / logowanie.
- E-commerce / płatności online.
- Wielojęzyczność (PL only).
- Dark mode.
- Custom cursor.
- Komentarze na blogu.
- Newsletter (można dodać później).
- Integracje z Pinterest / Instagram feed (statyczne linki wystarczą).

## 19. Roadmapa po MVP (opcjonalnie)

1. **Faza 2:** Newsletter (Mailerlite/ConvertKit), analytics event tracking.
2. **Faza 3:** Instagram feed live przez API, integracja Google Reviews.
3. **Faza 4:** Migracja bloga na Eleventy jeśli postów > 30.
4. **Faza 5:** Multilang (EN) jeśli pojawią się klienci zagraniczni.

---

**Status:** Projekt zatwierdzony. Następny krok: plan implementacyjny (`writing-plans` skill) → docs/plans/2026-04-14-website-implementation-plan.md.
