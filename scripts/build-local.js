// Bolu yerel hizmet sayfaları: content/bolu-hizmetleri.js → /bolu/<slug>.html
// `npm run build` zincirinde build:pages'ten sonra çalışır.
const fs = require('fs');
const path = require('path');
const T = require('./blog-templates');
const { getArticle } = require('../content');
const { getService } = require('../content/services');
const reviews = require('../content/reviews');
const { districts, pages } = require('../content/bolu-hizmetleri');
const { localBusinessSchema } = require('./local-schema');

const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'bolu');
const base = '../';
const esc = T.escapeHtml;

function faqBlock(faq) {
  return `<div class="faq-list article-faq">
  ${faq.map((f, i) => `<div class="faq-item">
    <button class="faq-question" aria-expanded="false">
      <span class="faq-num">${String(i + 1).padStart(2, '0')}</span>
      <span class="faq-q-text">${esc(f.q)}</span>
      <span class="faq-icon" aria-hidden="true"></span>
    </button>
    <div class="faq-answer-wrap"><div class="faq-answer-inner"><p>${esc(f.a)}</p></div></div>
  </div>`).join('\n  ')}
</div>`;
}

function renderPage(page) {
  const canonicalPath = `/bolu/${page.slug}.html`;
  const url = `${T.SITE_URL}${canonicalPath}`;
  const service = getService(page.serviceSlug);
  if (!service) throw new Error(`bolu-hizmetleri: bilinmeyen hizmet ${page.serviceSlug}`);
  const b = T.business;

  const sections = page.sections.map((s) => `<h2 id="${s.id}">${esc(s.h)}</h2>
${(s.p || []).map((p) => `<p>${p}</p>`).join('\n')}${s.list ? `\n<ul class="checklist">\n${s.list.map((li) => `<li>${esc(li)}</li>`).join('\n')}\n</ul>` : ''}`).join('\n\n');

  const toc = [...page.sections.map((s) => ({ id: s.id, label: s.h })), { id: 'bolge', label: 'Hizmet Bölgesi' }, { id: 'iletisim', label: 'Bolu Ofisimiz' }];
  const articles = (page.relatedArticleSlugs || []).map(getArticle).filter(Boolean);
  const siblings = pages.filter((p) => p.slug !== page.slug);

  const jsonLd = [
    localBusinessSchema(),
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: page.title,
      serviceType: service.title,
      description: page.metaDescription,
      url,
      provider: { '@id': `${T.SITE_URL}/#organization` },
      areaServed: districts.map((d) => ({ '@type': 'City', name: d === 'Bolu Merkez' ? 'Bolu' : `${d}, Bolu` }))
    },
    T.breadcrumbJsonLd([
      { label: 'Ana Sayfa', url: T.SITE_URL },
      { label: 'Bolu', url: `${T.SITE_URL}/bolu.html` },
      { label: page.navLabel, url }
    ]),
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: page.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } }))
    }
  ];

  return T.renderHead({ base, title: `${page.title} | Caras Partner`, description: page.metaDescription, canonicalPath, jsonLd }) +
    T.renderHeader(base) + `
<section class="article-hero">
  <div class="wrap">
    ${T.renderBreadcrumb([{ label: 'Ana Sayfa', href: `${base}index.html` }, { label: 'Bolu', href: `${base}bolu.html` }, { label: page.navLabel }])}
    <span class="blog-card-cat">Bolu</span>
    <h1>${esc(page.title)}</h1>
    <p class="article-meta">${esc(page.intro)}</p>
  </div>
</section>

<section class="article-body-wrap">
  <div class="wrap article-layout">
    <nav class="article-toc" aria-label="İçindekiler">
      <p class="article-toc-title">İçindekiler</p>
      <ol>
        ${toc.map((t) => `<li><a href="#${t.id}">${esc(t.label)}</a></li>`).join('\n        ')}
      </ol>
    </nav>
    <div class="article-content">
      ${sections}

      <h2 id="bolge">Hizmet Bölgesi</h2>
      <p>${esc(districts.join(', '))} — Bolu’nun tüm ilçelerindeki işletmelerle çalışıyoruz. Merkez ve yakın ilçelerde yüz yüze görüşebiliyoruz; diğer görüşmeler Zoom üzerinden yapılır.</p>

      <h2 id="iletisim">Bolu Ofisimiz</h2>
      <ul class="local-nap">
        <li><strong>Adres:</strong> <a href="${esc(b.mapsUrl)}" target="_blank" rel="noopener">${esc(b.addressDisplay)}</a></li>
        <li><strong>Telefon / WhatsApp:</strong> <a href="tel:${b.telephone}">${esc(b.telephoneDisplay)}</a></li>
        <li><strong>Çalışma saatleri:</strong> Pazartesi–Cumartesi 10:00–18:00, Pazar kapalı</li>
        <li><strong>Google puanı:</strong> ${reviews.rating} (${reviews.count} yorum) — <a href="${base}index.html#yorumlar">yorumları okuyun</a></li>
      </ul>

      <div class="cta-inline">
        <div>
          <h3>Bolu’daki işletmeniz için ücretsiz dijital analiz</h3>
          <p>30 dakikalık görüşmede mevcut durumunuzu birlikte değerlendirelim.</p>
        </div>
        <a href="${base}rezervasyon.html" class="btn btn-solid">Ücretsiz Dijital Analiz</a>
      </div>

      <h2 id="sss">Sık Sorulan Sorular</h2>
      ${faqBlock(page.faq)}

      <h2 id="ilgili">İlgili Sayfalar</h2>
      <ul class="local-links">
        <li><a href="${base}hizmetler/${service.slug}.html">${esc(service.title)} — hizmetin tüm ayrıntıları</a></li>
        <li><a href="${base}bolu.html">Bolu Dijital Pazarlama ve Reklam Ajansı</a></li>
        ${siblings.map((p) => `<li><a href="${p.slug}.html">${esc(p.title)}</a></li>`).join('\n        ')}
        ${articles.map((a) => `<li><a href="${base}blog/${a.slug}.html">${esc(a.title)}</a></li>`).join('\n        ')}
      </ul>
    </div>
  </div>
</section>
` + T.renderFooter(base) + T.renderWidgets(base) + T.renderClose();
}

fs.mkdirSync(OUT, { recursive: true });
for (const f of fs.readdirSync(OUT)) if (f.endsWith('.html')) fs.unlinkSync(path.join(OUT, f));
pages.forEach((p) => fs.writeFileSync(path.join(OUT, `${p.slug}.html`), renderPage(p), 'utf8'));
console.log(`Built ${pages.length} Bolu local pages (/bolu/*).`);
