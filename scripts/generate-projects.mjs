// One-shot generator for 10 project case study pages.
// Usage: node scripts/generate-projects.mjs
import { writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');

const projects = [
  {
    slug: 'bezowa-bawialnia', name: 'Beżowa Bawialnia', count: 4, ext: 'jpg',
    type: 'Mieszkalne', year: '2024', location: 'Wrocław', area: '62 m²',
    intro_short: 'Kameralne mieszkanie w palecie ciepłych beżów, stworzone dla rodziny z dzieckiem.',
    p1: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Projekt powstał z potrzeby stworzenia wnętrza, które rośnie razem z rodziną — bez kompromisów dla estetyki. Pracowaliśmy nad rytmem dnia, ścieżkami ruchu i tym, jak dziecko bawi się w salonie, który wieczorem staje się przestrzenią dla dorosłych.',
    p2: 'Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ciepła paleta beżów, pudrowej bieli i jasnego drewna buduje tło dla miękkich, bezpiecznych form. Faktury są wybaczające — naturalne tkaniny, ceramika matowa, podłoga drewniana w jodełkę.',
    challenge: 'Ut enim ad minim veniam, quis nostrud exercitation. Połączyć funkcję pokoju dziecka z codziennym salonem rodziców, bez dzielenia metrażu na dwa światy.',
    solution: 'Duis aute irure dolor in reprehenderit. Modułowy system mebli, strefy dywanów i wbudowane skrytki na zabawki pozwoliły zachować porządek i spokój kompozycji.',
    result: 'Excepteur sint occaecat cupidatat non proident. Wnętrze, w którym wieczór z lampką wina i dzień z klockami dzielą tę samą przestrzeń bez kompromisów.'
  },
  {
    slug: 'klasyka-w-kontrascie', name: 'Klasyka w Kontraście', count: 3, ext: 'webp',
    type: 'Mieszkalne', year: '2023', location: 'Poznań', area: '95 m²',
    intro_short: 'Dialog między klasycznym detalem a nowoczesnym umeblowaniem w zabytkowej kamienicy.',
    p1: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Zabytkowa stolarka, wysokie sufity i sztukaterie stały się pretekstem do rozmowy z nowoczesnością. Zamiast odtwarzać epokę — zestawiliśmy ją z surowym minimalizmem.',
    p2: 'Sed do eiusmod tempor incididunt ut labore. Głęboki grafit na ścianach, mosiężne detale i lniane zasłony podkreślają architektoniczny kręgosłup mieszkania. Meble są współczesne, ale proporcje szanują historię wnętrza.',
    challenge: 'Ut enim ad minim veniam. Zachować charakter zabytkowej kamienicy i jednocześnie zaprojektować wnętrze dla osoby, która nie chce mieszkać w muzeum.',
    solution: 'Duis aute irure dolor in reprehenderit in voluptate. Kontrast stał się narzędziem — ciemna paleta tła, nowoczesne formy mebli i precyzyjnie dobrane oświetlenie.',
    result: 'Excepteur sint occaecat cupidatat non proident. Mieszkanie, które opowiada dwie epoki bez konfliktu między nimi.'
  },
  {
    slug: 'miekkie-formy', name: 'Miękkie Formy', count: 2, ext: 'webp',
    type: 'Mieszkalne', year: '2023', location: 'Warszawa', area: '58 m²',
    intro_short: 'Studium krzywizny: wnętrze bez prostych kątów, zbudowane wokół światła i oddechu.',
    p1: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Projekt rozpoczął się od jednego zdania klientki: „Chcę wnętrze, które mnie obejmuje". Krzywizny ścianek, zaokrąglone meble i łukowe przejścia zdefiniowały język całości.',
    p2: 'Sed do eiusmod tempor incididunt ut labore et dolore magna. Paleta oparta o jasne piaski, pudrową brzoskwinię i złamaną biel buduje miękkość wizualną. Światło dzienne pracuje na zakrzywionych powierzchniach jak na rzeźbie.',
    challenge: 'Ut enim ad minim veniam, quis nostrud. Zaprojektować wnętrze bez ostrych linii w przestrzeni, która z natury jest prostokątna.',
    solution: 'Duis aute irure dolor in reprehenderit. Zaokrąglone obudowy, łuki nadproża i wyspecjalizowana stolarka na wymiar zmiękczyły całą geometrię.',
    result: 'Excepteur sint occaecat cupidatat non proident, sunt in culpa. Mieszkanie, w którym nie ma na czym się zatrzymać wzrokiem — wszystko płynnie przechodzi jedno w drugie.'
  },
  {
    slug: 'orzech-i-biel', name: 'Orzech & Biel', count: 4, ext: 'webp',
    type: 'Mieszkalne', year: '2024', location: 'Wrocław', area: '110 m²',
    intro_short: 'Dwa materiały, jedna opowieść: amerykański orzech i mleczna biel jako kanwa dla codzienności.',
    p1: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Od początku wiadomo było, że to projekt o materiale. Amerykański orzech — fornirowany, litościwy dla światła, z widocznym usłojeniem — gra pierwsze skrzypce.',
    p2: 'Sed do eiusmod tempor incididunt. Biel jest drugim głosem: mat, gładź, lniana tkanina. Między nimi subtelne akcenty brunatu, terakoty w ceramice i grafitu w detalu metalowym. Nic więcej nie było potrzebne.',
    challenge: 'Ut enim ad minim veniam. Zbudować mieszkanie dla pary pracującej zdalnie — z dwoma miejscami pracy, które nie wyglądają jak biuro.',
    solution: 'Duis aute irure dolor in reprehenderit. Stanowiska pracy schowane w zabudowie z orzecha, zamykane panelami po godzinach. Wieczorem salon staje się salonem.',
    result: 'Excepteur sint occaecat cupidatat. Wnętrze, które pracuje rano i odpoczywa wieczorem — bez konieczności przemeblowania.'
  },
  {
    slug: 'pod-chmurka', name: 'Pod Chmurką', count: 2, ext: 'webp',
    type: 'Mieszkalne', year: '2022', location: 'Jelenia Góra', area: '78 m²',
    intro_short: 'Mieszkanie pod otwartym niebem — z akcentem na światło naturalne i niebieskie niuanse.',
    p1: 'Lorem ipsum dolor sit amet, consectetur adipiscing. Okna wychodzą na góry, a światło zmienia się trzy razy dziennie. Projekt musiał to światło przyjąć, nie przysłonić.',
    p2: 'Sed do eiusmod tempor incididunt ut labore. Paleta niebieskości, bieli i jasnego drewna pracuje z pogodą za oknem — w deszczu staje się cieplejsza, w słońcu chłodniejsza. Ściana za łóżkiem to gradient od turkusu po biel.',
    challenge: 'Ut enim ad minim veniam. Wnętrze, które reaguje na zmienną pogodę i nie męczy ani w pochmurny, ani w słoneczny dzień.',
    solution: 'Duis aute irure dolor. Wielowarstwowe oświetlenie sztuczne i wybór materiałów o zmiennej reflektancji pozwoliły wnętrzu „oddychać" z pogodą.',
    result: 'Excepteur sint occaecat cupidatat non proident. Mieszkanie, w którym okno jest bohaterem każdego pomieszczenia.'
  },
  {
    slug: 'salon-beauty', name: 'Salon Beauty', count: 3, ext: 'webp',
    type: 'Komercyjne', year: '2023', location: 'Zgorzelec', area: '95 m²',
    intro_short: 'Salon kosmetyczny w palecie pudrowych różów i mosiądzu — przestrzeń dla rytuału piękna.',
    p1: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Salon miał być miejscem, do którego klientka chce wracać — nie tylko po zabieg, ale po chwilę dla siebie. Projekt oparty jest na rytmie: wejście, oczekiwanie, rytuał, pożegnanie.',
    p2: 'Sed do eiusmod tempor incididunt ut labore. Pudrowe róże, kremowe beże i mosiądz budują kobiecość bez przesady. Materiały są trwałe i łatwe w utrzymaniu — tak wymaga branża — ale nie wyglądają na komercyjne.',
    challenge: 'Ut enim ad minim veniam. Pogodzić wymogi branży kosmetycznej (higiena, trwałość, oświetlenie zabiegowe) z wnętrzem, które nie wygląda jak gabinet.',
    solution: 'Duis aute irure dolor in reprehenderit. Dwa rodzaje oświetlenia — nastrojowe do recepcji, funkcjonalne do stanowisk. Zmywalne, ale szlachetne materiały.',
    result: 'Excepteur sint occaecat cupidatat. Salon z pełnym kalendarzem od pierwszego miesiąca po otwarciu.'
  },
  {
    slug: 'smash-burger-zgorzelec', name: 'Smash Burger w Zgorzelcu', count: 6, ext: 'webp',
    type: 'Komercyjne', year: '2024', location: 'Zgorzelec', area: '180 m²',
    intro_short: 'Lokal gastronomiczny w surowym industrialu — stal, cegła i neon, jedno menu, sto miejsc.',
    p1: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pomysł na lokal był prosty: dobry burger, szybko, w dobrym klimacie. Projekt zbudowany jest wokół tej prostoty — otwarta kuchnia, bar na środku, siedzenia dookoła.',
    p2: 'Sed do eiusmod tempor incididunt ut labore et dolore. Surowa cegła, czarna stal, cegły betonowe i neonowy akcent na elewacji wewnętrznej. Materiały pracują, nie udają — to lokal, który starzeje się pięknie.',
    challenge: 'Ut enim ad minim veniam. Obsłużyć duży ruch klientów przy zachowaniu klimatu kameralnego lokalu — nie kantyny.',
    solution: 'Duis aute irure dolor in reprehenderit. Strefowanie: bar dla szybkiego posiłku, długie stoły dla grup, loże dla par. Każda strefa ma inne oświetlenie.',
    result: 'Excepteur sint occaecat cupidatat non proident. Lokal, który w weekendy ma kolejki, a w tygodniu żyje stałymi klientami.'
  },
  {
    slug: 'slonce-i-len', name: 'Słońce & Len', count: 2, ext: 'webp',
    type: 'Mieszkalne', year: '2022', location: 'Warszawa', area: '72 m²',
    intro_short: 'Mieszkanie w naturalnych, słonecznych odcieniach — z lnem, drewnem i otwartą przestrzenią.',
    p1: 'Lorem ipsum dolor sit amet, consectetur adipiscing. Klientka przyszła z jednym zdjęciem pościeli lnianej i powiedziała: „Takie ma być moje mieszkanie". Zbudowaliśmy wokół tego całą paletę.',
    p2: 'Sed do eiusmod tempor. Miodowe drewno dębowe, złamana biel, naturalny len w zasłonach i poduszkach. Akcenty wiklinowe i ceramika ręcznie robiona. Wnętrze oddycha i pachnie.',
    challenge: 'Ut enim ad minim veniam. Zbudować atmosferę wakacji na co dzień, bez popadania w styl „śródziemnomorski" z katalogów.',
    solution: 'Duis aute irure dolor. Materiały naturalne, minimalna ilość mebli, dużo pustego miejsca i światło dzienne jako główny bohater.',
    result: 'Excepteur sint occaecat. Mieszkanie, w którym każde popołudnie jest wakacjami.'
  },
  {
    slug: 'wiatrolap-z-pejzazem', name: 'Wiatrołap z Pejzażem', count: 5, ext: 'webp',
    type: 'Mieszkalne', year: '2023', location: 'Jelenia Góra', area: '240 m²',
    intro_short: 'Dom pod miastem z wiatrołapem, który otwiera widok na dolinę — projekt od bramy po sypialnię.',
    p1: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Dom stoi na skarpie z widokiem na dolinę, więc projekt zaczął się od pytania: co widzisz, wchodząc? Wiatrołap zaprojektowano jako ramę dla tego widoku.',
    p2: 'Sed do eiusmod tempor incididunt. Naturalny kamień, ciepłe drewno, szkło i stal korten na detalach zewnętrznych. Wnętrze jest ciepłe, ale ma strukturę — to dom, który starzeje się z ogrodem.',
    challenge: 'Ut enim ad minim veniam, quis nostrud. Zaprojektować spójnie 240 m² na dwóch kondygnacjach plus strefę wejściową z widokiem.',
    solution: 'Duis aute irure dolor in reprehenderit. Jedna paleta materiałów na całym domu, różnicowana proporcjami w zależności od funkcji pomieszczenia.',
    result: 'Excepteur sint occaecat cupidatat non proident. Dom, w którym każde pomieszczenie ma widok, ale żadne nie rywalizuje z salonem.'
  },
  {
    slug: 'lazienka-noir', name: 'Łazienka Noir', count: 2, ext: 'webp',
    type: 'Mieszkalne', year: '2024', location: 'Warszawa', area: '8 m²',
    intro_short: 'Kameralna łazienka w ciemnej palecie — marmur, mosiądz i światło punktowe w tle mroku.',
    p1: 'Lorem ipsum dolor sit amet, consectetur adipiscing. 8 m², jedno okno, duża ambicja. Łazienka miała być czymś pomiędzy hotelowym SPA a wieczornym barem — intymna, ciemna, precyzyjna.',
    p2: 'Sed do eiusmod tempor. Czarny marmur ze smugą, mosiądz, głęboki grafit na ścianach i punktowe oświetlenie akcentowe. Lustro z podświetleniem daje ciepły blask.',
    challenge: 'Ut enim ad minim. Zaprojektować ciemne wnętrze w małej przestrzeni tak, żeby nie było klaustrofobiczne.',
    solution: 'Duis aute irure. Lustro na całą ścianę, precyzyjne oświetlenie warstwowe i jeden jasny akcent w postaci białego kamienia na podłodze.',
    result: 'Excepteur sint occaecat. Łazienka, w której codzienny prysznic staje się rytuałem.'
  }
];

// Ring order for prev/next
const ringOrder = [
  'bezowa-bawialnia',
  'klasyka-w-kontrascie',
  'miekkie-formy',
  'orzech-i-biel',
  'pod-chmurka',
  'salon-beauty',
  'slonce-i-len',
  'smash-burger-zgorzelec',
  'wiatrolap-z-pejzazem',
  'lazienka-noir'
];

const bySlug = Object.fromEntries(projects.map(p => [p.slug, p]));

function galleryHtml(p) {
  // p.count includes -01 (hero). Gallery starts at -02.
  const items = [];
  const n = p.count;
  // For 2 images: -02 full
  // For 3 images: -02 full, -03 full
  // For 4: -02 full, -03 half, -04 half
  // For 5: -02 full, -03 half, -04 half, -05 full
  // For 6: -02 full, -03 half, -04 half, -05 full, -06 full
  const layouts = [];
  if (n === 2) layouts.push(['full', 2]);
  else if (n === 3) { layouts.push(['full', 2]); layouts.push(['full', 3]); }
  else if (n === 4) { layouts.push(['full', 2]); layouts.push(['half', 3]); layouts.push(['half', 4]); }
  else if (n === 5) { layouts.push(['full', 2]); layouts.push(['half', 3]); layouts.push(['half', 4]); layouts.push(['full', 5]); }
  else if (n === 6) { layouts.push(['full', 2]); layouts.push(['half', 3]); layouts.push(['half', 4]); layouts.push(['full', 5]); layouts.push(['full', 6]); }

  for (const [kind, idx] of layouts) {
    const num = String(idx).padStart(2, '0');
    const cls = kind === 'full' ? 'project-gallery__item--full' : 'project-gallery__item--half';
    const w = kind === 'full' ? 1600 : 800;
    const h = kind === 'full' ? 1000 : 1000;
    const alt = kind === 'full' ? `${p.name} — widok ogólny` : `${p.name} — detal`;
    items.push(`          <figure class="project-gallery__item ${cls}" data-reveal-image>
            <img src="/assets/images/projekty/${p.slug}/${p.slug}-${num}.${p.ext}" alt="${alt}" width="${w}" height="${h}" loading="lazy">
          </figure>`);
  }
  return items.join('\n');
}

function pageHtml(p) {
  const idx = ringOrder.indexOf(p.slug);
  const prevSlug = ringOrder[(idx - 1 + ringOrder.length) % ringOrder.length];
  const nextSlug = ringOrder[(idx + 1) % ringOrder.length];
  const prev = bySlug[prevSlug];
  const next = bySlug[nextSlug];

  return `<!DOCTYPE html>
<html lang="pl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${p.name} — Design K. Interior Studio</title>
  <meta name="description" content="${p.name} — realizacja studia Design K. ${p.intro_short}">
  <meta property="og:title" content="${p.name} — Design K.">
  <meta property="og:description" content="${p.intro_short}">
  <meta property="og:image" content="/assets/images/projekty/${p.slug}/${p.slug}-01.${p.ext}">
  <meta property="og:type" content="article">
  <meta property="og:locale" content="pl_PL">
  <link rel="canonical" href="https://designk.pl/projekty/${p.slug}.html">
  <link rel="icon" href="/assets/images/logo/logo.png" type="image/png">

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;1,500&family=Inter:wght@400;500;600&display=swap&subset=latin,latin-ext">

  <link rel="stylesheet" href="/assets/css/tokens.css">
  <link rel="stylesheet" href="/assets/css/base.css">
  <link rel="stylesheet" href="/assets/css/components.css">
  <link rel="stylesheet" href="/assets/css/pages.css">
</head>
<body>
  <a href="#main" class="skip-link">Przejdź do treści</a>

  <header class="site-header" data-nav>
    <div class="site-header__inner container">
      <a href="/" class="site-header__logo" aria-label="Design K. Interior Studio — strona główna">
        <img src="/assets/images/logo/logo.png" alt="Design K. Interior Studio" width="120" height="48">
      </a>
      <nav class="site-nav" aria-label="Główna nawigacja">
        <ul class="site-nav__list">
          <li><a href="/o-mnie.html">O mnie</a></li>
          <li><a href="/portfolio.html">Portfolio</a></li>
          <li><a href="/oferta.html">Oferta</a></li>
          <li><a href="/blog/">Journal</a></li>
          <li><a href="/kontakt.html" class="btn btn-outline">Kontakt</a></li>
        </ul>
      </nav>
      <button class="site-nav__toggle" data-nav-toggle aria-expanded="false" aria-controls="mobile-menu" aria-label="Menu">
        <span></span><span></span>
      </button>
    </div>
    <div id="mobile-menu" class="mobile-menu" data-mobile-menu aria-hidden="true">
      <ul>
        <li><a href="/o-mnie.html">O mnie</a></li>
        <li><a href="/portfolio.html">Portfolio</a></li>
        <li><a href="/oferta.html">Oferta</a></li>
        <li><a href="/blog/">Journal</a></li>
        <li><a href="/kontakt.html">Kontakt</a></li>
      </ul>
    </div>
  </header>

  <main id="main">
    <!-- HERO full-bleed -->
    <section class="project-hero" data-hero-sentinel>
      <img src="/assets/images/projekty/${p.slug}/${p.slug}-01.${p.ext}" alt="${p.name} — widok główny" width="1920" height="1200" data-parallax>
      <div class="project-hero__overlay container">
        <p class="eyebrow">${p.type} · ${p.year}</p>
        <h1 class="project-hero__title">${p.name}</h1>
      </div>
    </section>

    <!-- META BAR -->
    <section class="project-meta section">
      <div class="container project-meta__grid">
        <div><span class="eyebrow">Lokalizacja</span><p>${p.location}</p></div>
        <div><span class="eyebrow">Rok</span><p>${p.year}</p></div>
        <div><span class="eyebrow">Metraż</span><p>${p.area}</p></div>
        <div><span class="eyebrow">Typ</span><p>${p.type}</p></div>
      </div>
    </section>

    <!-- INTRO PROSE -->
    <section class="project-intro section">
      <div class="container">
        <div class="prose" data-reveal>
          <p>${p.p1}</p>
          <p>${p.p2}</p>
        </div>
      </div>
    </section>

    <!-- GALLERY MIX -->
    <section class="project-gallery section">
      <div class="container">
        <div class="project-gallery__grid">
${galleryHtml(p)}
        </div>
      </div>
    </section>

    <!-- CHALLENGE / SOLUTION / RESULT -->
    <section class="project-story section section-alt">
      <div class="container project-story__grid">
        <article data-reveal>
          <p class="eyebrow">Wyzwanie</p>
          <p>${p.challenge}</p>
        </article>
        <article data-reveal>
          <p class="eyebrow">Rozwiązanie</p>
          <p>${p.solution}</p>
        </article>
        <article data-reveal>
          <p class="eyebrow">Rezultat</p>
          <p>${p.result}</p>
        </article>
      </div>
    </section>

    <!-- NAV prev/next -->
    <section class="project-nav section">
      <div class="container project-nav__inner">
        <a href="/projekty/${prev.slug}.html" class="project-nav__link">
          <span class="eyebrow">← Poprzedni</span>
          <span class="project-nav__title">${prev.name}</span>
        </a>
        <a href="/portfolio.html" class="btn btn-outline">Wszystkie</a>
        <a href="/projekty/${next.slug}.html" class="project-nav__link project-nav__link--right">
          <span class="eyebrow">Następny →</span>
          <span class="project-nav__title">${next.name}</span>
        </a>
      </div>
    </section>

    <!-- CTA banner -->
    <section class="cta-banner">
      <div class="container">
        <p class="eyebrow" style="color: var(--color-stone);">Zaczynamy?</p>
        <h2 class="cta-banner__title">Zaprojektujmy Twoje wnętrze.</h2>
        <a href="/kontakt.html" class="btn btn-primary">Umów bezpłatną konsultację</a>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <div class="container">
      <div class="site-footer__grid">
        <div>
          <img class="site-footer__logo" src="/assets/images/logo/logo-light.png" alt="Design K. Interior Studio">
          <p class="site-footer__tagline">Wnętrza ze znakiem K.</p>
        </div>
        <div>
          <h4>Nawigacja</h4>
          <ul>
            <li><a href="/o-mnie.html">O mnie</a></li>
            <li><a href="/portfolio.html">Portfolio</a></li>
            <li><a href="/oferta.html">Oferta</a></li>
            <li><a href="/blog/">Journal</a></li>
            <li><a href="/kontakt.html">Kontakt</a></li>
          </ul>
        </div>
        <div>
          <h4>Kontakt</h4>
          <ul>
            <li>kontakt@designk.pl</li>
            <li>+48 000 000 000</li>
            <li>Instagram / Pinterest</li>
          </ul>
        </div>
      </div>
      <div class="site-footer__bottom">
        <span>© 2026 Design K. Interior Studio</span>
        <span class="eyebrow" style="color: var(--color-stone);">INTERIOR STUDIO · EST. 2020</span>
      </div>
    </div>
  </footer>

  <script src="/assets/js/lib/gsap.min.js" defer></script>
  <script src="/assets/js/lib/ScrollTrigger.min.js" defer></script>
  <script type="module" src="/assets/js/main.js" defer></script>
</body>
</html>
`;
}

const outDir = join(root, 'projekty');
mkdirSync(outDir, { recursive: true });

for (const p of projects) {
  const file = join(outDir, `${p.slug}.html`);
  writeFileSync(file, pageHtml(p), 'utf8');
  console.log('wrote', file);
}
