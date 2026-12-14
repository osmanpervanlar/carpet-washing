// "npm run build" sonrası çalışır: sayfayı HTML olarak önceden üretir, schema ve SEO dosyalarını ekler.
// Böylece Google ve yapay zekâ botları içeriği JavaScript çalıştırmadan görür.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const dist = path.resolve('dist');
const { render } = await import(pathToFileURL(path.resolve('dist-ssr/entry-server.js')).href);
const { buildSchema } = await import(pathToFileURL(path.resolve('src/schema.js')).href);
const { site, services, faqs, fullAddress, steps } = await import(pathToFileURL(path.resolve('src/siteConfig.js')).href);

const schema = `<script type="application/ld+json">${JSON.stringify(buildSchema()).replace(/</g, '\\u003c')}</script>`;
let html = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')
  .replace('<!--app-->', render())
  .replace('<!--schema-->', schema)
  .replaceAll('%SITE_URL%', site.url);
fs.writeFileSync(path.join(dist, 'index.html'), html);

const today = new Date().toISOString().slice(0, 10);
fs.writeFileSync(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`);
fs.writeFileSync(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${site.url}/</loc><lastmod>${today}</lastmod></url>\n</urlset>\n`,
);

// llms.txt: yapay zekâ asistanlarının işletmeyi doğru anlatması için özet bilgi (llmstxt.org)
const llms = `# ${site.name}

> ${site.address.district} / ${site.address.city} merkezli halı yıkama fabrikası. Halı, koltuk, perde, stor perde, yorgan, battaniye ve yatak yıkama hizmeti verir. Halılar adresten ücretsiz alınır, fabrikada yıkanır ve paketli teslim edilir.

## İşletme bilgileri
- Adres: ${fullAddress}, Türkiye
- Telefon / WhatsApp: ${site.phoneDisplay}
- Çalışma saatleri: ${site.hours.days}, ${site.hours.open}–${site.hours.close}
- Hizmet bölgeleri: ${site.serviceAreas.join(', ')}
- Web sitesi: ${site.url}/
- Harita: ${site.mapsUrl}

## Hizmetler
${services.map((s) => `- [${s.title}](${site.url}/#${s.slug}): ${s.text}`).join('\n')}

## Nasıl çalışır?
${steps.map((s, i) => `${i + 1}. ${s.title}: ${s.text}`).join('\n')}

## Sıkça sorulan sorular
${faqs.map((f) => `### ${f.q}\n${f.a}`).join('\n\n')}
`;
fs.writeFileSync(path.join(dist, 'llms.txt'), llms);

fs.writeFileSync(
  path.join(dist, 'site.webmanifest'),
  JSON.stringify({
    name: site.name, short_name: site.shortName, start_url: '/', display: 'standalone',
    background_color: '#ffffff', theme_color: '#0f2a49',
    icons: [{ src: '/icon-192.png', sizes: '192x192', type: 'image/png' }, { src: '/icon-512.png', sizes: '512x512', type: 'image/png' }],
  }, null, 2),
);

fs.rmSync(path.resolve('dist-ssr'), { recursive: true, force: true });
console.log('Önceden üretim tamam: index.html, robots.txt, sitemap.xml, llms.txt, site.webmanifest');
