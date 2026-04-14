# Design K. Interior Studio

Statyczna strona studia projektowania wnętrz — HTML/CSS/JS, bez frameworka i build stepu.

## Stack

- **HTML5, CSS3, vanilla JS** (ES modules)
- **GSAP + ScrollTrigger** (self-hosted w `assets/js/lib/`)
- **Fraunces** (variable serif) + **Inter** (sans) z Google Fonts CDN
- **Obrazy WebP** z JPEG fallback
- Bez bundlera, bez Node.js runtime — pliki serwowane wprost

## Struktura

```
├── index.html, 404.html, portfolio.html, oferta.html, o-mnie.html,
│   kontakt.html, polityka-prywatnosci.html
├── blog/            # Journal + 3 posty startowe
├── projekty/        # 10 case studies
├── assets/
│   ├── css/         # tokens / base / components / pages
│   ├── js/          # main, nav, reveal, form, share, portfolio-filter + lib/
│   ├── fonts/       # (puste — używamy Google Fonts CDN)
│   └── images/      # logo + projekty (/projekty/<slug>/<slug>-NN.webp)
├── docs/plans/      # wytyczne projektowe + plan implementacji
├── sitemap.xml, robots.txt
└── .nojekyll        # wyłącza Jekyll processing na GitHub Pages
```

## Uruchomienie lokalne

```bash
python -m http.server 8000
# albo
npx serve .
```

Otwórz http://localhost:8000/

## Deploy na GitHub Pages

1. Wypchnij do repo (`main` branch).
2. W **Settings → Pages**:
   - Source: **Deploy from a branch**
   - Branch: **main**, folder: **/ (root)**
   - Save
3. Strona dostępna pod `https://<user>.github.io/<repo>/` (lub custom domeny po CNAME).

Ścieżki wewnętrzne są **relatywne**, więc działa zarówno w roocie jak i na subpath.

## Deploy na dowolny statyczny serwer

Wystarczy skopiować całą zawartość repo (poza `docs/` i `scripts/`, jeśli chcesz oszczędzić miejsce) na dowolny statyczny hosting: Netlify, Cloudflare Pages, S3 + CloudFront, nginx, Apache.

## Co zostało do uzupełnienia

- [ ] Endpoint Formspree w `kontakt.html` (obecnie `TODO_ENDPOINT`)
- [ ] Realne dane kontaktowe w JSON-LD + footer + contact page (telefon, adres, email)
- [ ] Zdjęcie projektantki w `o-mnie.html` (obecnie placeholder)
- [ ] OG image: `assets/images/og/og-default.png` (obecnie puste)
- [ ] Polityka prywatności — konsultacja prawna
- [ ] URL produkcyjny w `sitemap.xml`, JSON-LD, canonical (obecnie `designk.pl`)

## Dokumentacja projektowa

Pełne wytyczne i plan implementacji: `docs/plans/`.
