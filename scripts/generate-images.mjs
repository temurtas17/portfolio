// Favicon, apple-touch-icon ve sosyal medya paylaşım görsellerini (og-tr.png, og-en.png) üretir.
// Metin değişince yeniden çalıştırın: npm run images
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';

const root = new URL('../', import.meta.url);
const pub = (name) => fileURLToPath(new URL(`public/${name}`, root));
const font = (pkg, file) => readFile(fileURLToPath(new URL(`node_modules/@fontsource/${pkg}/files/${file}`, root)));

// Türkçe karakterler (ş, ğ, İ…) latin-ext alt kümesinde; her ikisini de yüklüyoruz.
// Satori aynı adlı fontlar arasında geri düşmediği için latin-ext'e ayrı ad verip yazı ailesine ekliyoruz.
const fonts = [];
for (const [subset, suffix] of [['latin', ''], ['latin-ext', ' Ext']]) {
  fonts.push(
    { name: `Fraunces${suffix}`, weight: 500, style: 'normal', data: await font('fraunces', `fraunces-${subset}-500-normal.woff`) },
    { name: `Fraunces${suffix}`, weight: 400, style: 'italic', data: await font('fraunces', `fraunces-${subset}-400-italic.woff`) },
    { name: `Inter${suffix}`, weight: 400, style: 'normal', data: await font('inter', `inter-${subset}-400-normal.woff`) },
    { name: `Mono${suffix}`, weight: 500, style: 'normal', data: await font('jetbrains-mono', `jetbrains-mono-${subset}-500-normal.woff`) },
  );
}
const family = (name) => `${name}, '${name} Ext'`;

const c = { bg: '#f7f6f2', ink: '#17181a', muted: '#6b6e75', line: '#e3e1da', accent: '#1b5d6e' };

// Satori JSX yerine düz nesne kabul ediyor: h('div', { style }, ...children)
const h = (type, props = {}, ...children) => ({ type, props: { ...props, children } });

const toPng = (svg, width) => new Resvg(svg, { fitTo: { mode: 'width', value: width } }).render().asPng();

// ---------- OG görselleri ----------
const og = {
  tr: {
    greet: 'Merhaba, ben Mustafa.',
    headline: 'Kamu kurumları için harita tabanlı yazılımlar geliştiriyorum.',
    role: 'Full Stack Yazılım Geliştirici · Ankara',
  },
  en: {
    greet: 'Hi, I’m Mustafa.',
    headline: 'I build map-based software for public institutions.',
    role: 'Full Stack Developer · Ankara',
  },
};

for (const [lang, text] of Object.entries(og)) {
  const svg = await satori(
    h(
      'div',
      {
        style: {
          // Satori dolguyu boyuta ekliyor: 1040 + 2×80 = 1200, 486 + 2×72 = 630
          width: 1040,
          height: 486,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px 80px',
          background: c.bg,
          color: c.ink,
          fontFamily: family('Inter'),
        },
      },
      h(
        'div',
        { style: { display: 'flex', alignItems: 'center', gap: 16, fontFamily: family('Mono'), fontSize: 22, letterSpacing: 2, color: c.muted } },
        h('div', { style: { width: 14, height: 14, borderRadius: 7, background: c.accent } }),
        'TEMURTAS.NET',
      ),
      h(
        'div',
        { style: { display: 'flex', flexDirection: 'column', fontFamily: family('Fraunces'), fontSize: 64, lineHeight: 1.1, letterSpacing: -1.5 } },
        h('div', { style: { fontStyle: 'italic', fontWeight: 400, color: c.muted } }, text.greet),
        h('div', { style: { fontWeight: 500, marginTop: 8 } }, text.headline),
      ),
      h(
        'div',
        { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', borderTop: `2px solid ${c.line}`, paddingTop: 28 } },
        h('div', { style: { fontFamily: family('Fraunces'), fontWeight: 500, fontSize: 34 } }, 'Mustafa Temurtaş'),
        h('div', { style: { fontSize: 24, color: c.muted } }, text.role),
      ),
    ),
    { width: 1200, height: 630, fonts },
  );
  await writeFile(pub(`og-${lang}.png`), toPng(svg, 1200));
}

// ---------- Favicon ----------
const mark = (size, radius) =>
  satori(
    h(
      'div',
      {
        style: {
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: c.accent,
          borderRadius: radius,
          color: '#ffffff',
          fontFamily: family('Fraunces'),
          fontWeight: 500,
          fontSize: size * 0.62,
          letterSpacing: -size * 0.02,
          paddingBottom: size * 0.06,
        },
      },
      'M',
    ),
    { width: size, height: size, fonts },
  );

await writeFile(pub('favicon.svg'), await mark(64, 14));
await writeFile(pub('apple-touch-icon.png'), toPng(await mark(180, 0), 180));

console.log('Görseller üretildi: favicon.svg, apple-touch-icon.png, og-tr.png, og-en.png');
