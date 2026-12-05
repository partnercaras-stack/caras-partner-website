// Single authoritative sitemap.xml + robots.txt generator. Pulls URLs from
// every content source (blog, services, industries, bolu) plus the static
// pages, so there is exactly one place that knows the site's full URL list.
// Run last in the build pipeline: npm run build:sitemap (after build:blog
// and build:pages).

const fs = require('fs');
const path = require('path');
const { articles } = require('../content');
const { services } = require('../content/services');
const { industries } = require('../content/industries');
const T = require('./blog-templates');
const local = require('../content/bolu-hizmetleri');

const ROOT = path.join(__dirname, '..');

function buildSitemap() {
  const staticPages = [
    { loc: '/', priority: '1.0' },
    { loc: '/bolu', priority: '0.9' },
    { loc: '/hizmetler', priority: '0.9' },
    { loc: '/sektorler', priority: '0.9' },
    { loc: '/blog', priority: '0.9' },
    { loc: '/neden-caras', priority: '0.6' },
    { loc: '/referanslar', priority: '0.7' },
    { loc: '/paketler', priority: '0.8' },
    { loc: '/iletisim', priority: '0.7' },
    { loc: '/rezervasyon', priority: '0.7' },
    { loc: '/sss', priority: '0.6' },
    { loc: '/kvkk-gizlilik', priority: '0.3' },
    { loc: '/cerez-politikasi', priority: '0.3' },
    { loc: '/kullanim-kosullari', priority: '0.3' },
    { loc: '/mesafeli-satis-sozlesmesi', priority: '0.3' }
  ];

  const servicePages = services.map((s) => ({ loc: `/hizmetler/${s.slug}`, priority: '0.85' }));
  const industryPages = industries.map((i) => ({ loc: `/sektorler/${i.slug}`, priority: '0.85' }));
  const blogPages = articles.map((a) => ({
    loc: `/blog/${a.slug}`,
    lastmod: a.updatedDate,
    priority: a.pillar ? '0.9' : '0.8'
  }));

  const localPages = local.pages.map((p) => ({ loc: `/bolu/${p.slug}`, priority: '0.85' }));

  const urls = [...staticPages, ...localPages, ...servicePages, ...industryPages, ...blogPages]
    .map((p) => {
      const lastmod = p.lastmod ? `\n    <lastmod>${p.lastmod}</lastmod>` : '';
      return `  <url>\n    <loc>${T.SITE_URL}${p.loc}</loc>${lastmod}\n    <priority>${p.priority}</priority>\n  </url>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), xml, 'utf8');
  return staticPages.length + localPages.length + servicePages.length + industryPages.length + blogPages.length;
}

// Tüm arama motorlarına ve yapay zekâ tarayıcılarına açık. Yapay zekâ botları adlarıyla
// da yazılır ki izin açıkça görülsün; içerik özetleri için /llms.txt gösterilir.
const AI_BOTS = ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-User', 'Claude-SearchBot',
  'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'Applebot-Extended', 'meta-externalagent', 'Amazonbot', 'CCBot', 'Bingbot'];

function buildRobots() {
  const content = `User-agent: *\nAllow: /\n\n# Yapay zekâ tarayıcıları: içerik açıktır (bkz. /llms.txt)\n` +
    AI_BOTS.map((b) => `User-agent: ${b}\nAllow: /\n`).join('\n') +
    `\nSitemap: ${T.SITE_URL}/sitemap.xml\n`;
  fs.writeFileSync(path.join(ROOT, 'robots.txt'), content, 'utf8');
}

function run() {
  const count = buildSitemap();
  buildRobots();
  console.log(`Built sitemap.xml (${count} URLs) and robots.txt.`);
}

run();
