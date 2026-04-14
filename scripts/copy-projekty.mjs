import fs from 'node:fs';
import path from 'node:path';

const SRC = 'c:/Users/Przemek/Desktop/Strona Zarzycka/Projekty';
const DST = 'c:/Users/Przemek/Desktop/Strona Zarzycka/assets/images/projekty';

const mapping = [
  { prefix: 'Beżowa Bawialnia', slug: 'bezowa-bawialnia' },
  { prefix: 'Klasyka w Kontraście', slug: 'klasyka-w-kontrascie' },
  { prefix: 'Miękkie Formy', slug: 'miekkie-formy' },
  { prefix: 'Orzech & Biel', slug: 'orzech-i-biel' },
  { prefix: 'Pod Chmurką', slug: 'pod-chmurka' },
  { prefix: 'Salon Beauty', slug: 'salon-beauty' },
  { prefix: 'Smash Burger w Zgorzelcu', slug: 'smash-burger-zgorzelec' },
  { prefix: 'Słońce & Len', slug: 'slonce-i-len' },
  { prefix: 'Wiatrołap z Pejzażem', slug: 'wiatrolap-z-pejzazem' },
  { prefix: 'Łazienka Noir', slug: 'lazienka-noir' },
];

const all = fs.readdirSync(SRC);

const report = {};

for (const { prefix, slug } of mapping) {
  // Match files starting with prefix followed by space and "(n)."
  const re = new RegExp('^' + prefix.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\s*\\((\\d+)\\)\\.(\\w+)$', 'i');
  const matches = all
    .map(f => {
      const m = f.match(re);
      return m ? { file: f, num: parseInt(m[1], 10), ext: m[2].toLowerCase() } : null;
    })
    .filter(Boolean)
    .sort((a, b) => a.num - b.num);

  const outDir = path.join(DST, slug);
  fs.mkdirSync(outDir, { recursive: true });

  let idx = 1;
  for (const m of matches) {
    const padded = String(idx).padStart(2, '0');
    const outName = `${slug}-${padded}.${m.ext}`;
    fs.copyFileSync(path.join(SRC, m.file), path.join(outDir, outName));
    idx++;
  }
  report[slug] = matches.length;
}

console.log(JSON.stringify(report, null, 2));
