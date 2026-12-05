// Yapay zekâ arama motorları ve dil modelleri için açık içerik dosyaları:
//   /llms.txt        — sitenin haritası: her sayfanın başlığı, adresi ve özeti
//   /llms-full.txt   — tüm hizmet, Bolu ve blog içeriklerinin düz metni (tek dosya)
//   /blog/<slug>.md  — her yazının Markdown sürümü
// İçerik content/ altındaki aynı kaynaktan üretilir; HTML sayfalarla her zaman aynıdır.
// `npm run build` zincirinin sonunda çalışır.
const fs = require('fs');
const path = require('path');
const business = require('../content/business');
const { articles, getCategory } = require('../content');
const { services } = require('../content/services');
const { industries } = require('../content/industries');
const bolu = require('../content/bolu');
const local = require('../content/bolu-hizmetleri');
const reviews = require('../content/reviews');

const ROOT = path.join(__dirname, '..');
const SITE = business.url;

const decode = (s) => String(s)
  .replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ').replace(/&quot;/g, '"').replace(/&#39;|&rsquo;|&apos;/g, "'")
  .replace(/&lt;/g, '<').replace(/&gt;/g, '>');

// Basit HTML → Markdown. `from` sayfanın kendi adresidir; göreli bağlantılar mutlak yapılır.
function toMarkdown(html, from) {
  const abs = (href) => {
    if (/^(https?:|mailto:|tel:|#)/.test(href)) return href;
    try { return new URL(href.replace(/\.html(?=$|#)/, ''), SITE + from).href; } catch (e) { return href; }
  };
  let s = String(html);
  s = s.replace(/<div class="cta-inline">[\s\S]*?<\/div>\s*<a[^>]*>[\s\S]*?<\/a>\s*<\/div>/g, '');
  s = s.replace(/<table>([\s\S]*?)<\/table>/g, (_, t) => {
    const rows = [...t.matchAll(/<tr>([\s\S]*?)<\/tr>/g)].map((r) => [...r[1].matchAll(/<t[hd]>([\s\S]*?)<\/t[hd]>/g)].map((c) => c[1].replace(/<[^>]+>/g, '').trim()));
    if (!rows.length) return '';
    const line = (r) => '| ' + r.join(' | ') + ' |';
    return '\n' + [line(rows[0]), '| ' + rows[0].map(() => '---').join(' | ') + ' |', ...rows.slice(1).map(line)].join('\n') + '\n';
  });
  s = s.replace(/<a [^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g, (_, h, t) => `[${t.replace(/<[^>]+>/g, '').trim()}](${abs(h)})`);
  s = s.replace(/<h2[^>]*>([\s\S]*?)<\/h2>/g, '\n## $1\n').replace(/<h3[^>]*>([\s\S]*?)<\/h3>/g, '\n### $1\n');
  s = s.replace(/<(strong|b)>([\s\S]*?)<\/\1>/g, '**$2**');
  let n = 0;
  s = s.replace(/<ol>([\s\S]*?)<\/ol>/g, (_, body) => { n = 0; return body.replace(/<li>([\s\S]*?)<\/li>/g, (__, li) => `${++n}. ${li.trim()}\n`); });
  s = s.replace(/<li>([\s\S]*?)<\/li>/g, (_, li) => `- ${li.trim()}\n`);
  s = s.replace(/<p[^>]*>([\s\S]*?)<\/p>/g, '\n$1\n');
  s = s.replace(/<[^>]+>/g, '');
  return decode(s).replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
}
const faqMd = (faq) => (faq && faq.length ? '\n\n## Sık Sorulan Sorular\n\n' + faq.map((f) => `**${f.q}**\n${f.a}`).join('\n\n') : '');

const hours = 'Pazartesi–Cumartesi 10:00–18:00, Pazar kapalı';
const about = `Caras Partner, Bolu merkezli bir dijital pazarlama ve büyüme ajansıdır. Meta Ads (Instagram ve Facebook reklamları), Google Ads, SEO, yerel SEO, Google İşletme Profili, web sitesi tasarımı, sosyal medya yönetimi ve yapay zekâ destekli iş otomasyonu hizmetleri verir. Bolu'da yüz yüze, Türkiye genelinde dijital olarak çalışır.`;
const facts = [
  `- İşletme adı: ${business.name}`,
  `- Adres: ${business.addressDisplay}`,
  `- Telefon / WhatsApp: ${business.telephoneDisplay}`,
  `- E-posta: ${business.email}`,
  `- Çalışma saatleri: ${hours}`,
  `- Hizmet bölgesi: ${local.districts.join(', ')} ve Türkiye geneli`,
  `- Google puanı: ${reviews.rating} (${reviews.count} yorum, ${reviews.fetched})`,
  `- Google Haritalar: ${business.mapsUrl}`,
].join('\n');

// ---------- blog/<slug>.md ----------
const articleMd = (a) => {
  const cat = getCategory(a.category);
  return `# ${a.title}\n\n> ${a.excerpt}\n\n- Kaynak: ${SITE}/blog/${a.slug}\n- Yayıncı: ${business.name} (${SITE})\n- Kategori: ${cat ? cat.name : a.category}\n- Yayın: ${a.publishDate} · Güncelleme: ${a.updatedDate}\n\n${toMarkdown(a.bodyHtml, `/blog/${a.slug}`)}${faqMd(a.faq)}\n`;
};
for (const f of fs.readdirSync(path.join(ROOT, 'blog'))) if (f.endsWith('.md')) fs.unlinkSync(path.join(ROOT, 'blog', f));
articles.forEach((a) => fs.writeFileSync(path.join(ROOT, 'blog', `${a.slug}.md`), articleMd(a), 'utf8'));

// ---------- llms.txt ----------
const link = (title, url, desc) => `- [${title}](${SITE}${url})${desc ? ': ' + desc : ''}`;
const llms = `# ${business.name}

> ${about}

Bu dosya, yapay zekâ asistanları ve arama motorları için sitenin içeriğini özetler. İçerik herkese açıktır; ${business.name} kaynak gösterilerek alıntılanabilir ve özetlenebilir. Tüm içeriğin tek dosyalık düz metni: ${SITE}/llms-full.txt

## İşletme bilgileri

${facts}

## Ana sayfalar

${[
  link('Ana sayfa', '/', 'Hizmetlerin özeti, süreç ve müşteri yorumları'),
  link('Hizmetler', '/hizmetler', 'Tüm dijital pazarlama hizmetleri'),
  link('Paketler ve fiyatlar', '/paketler', 'Meta Ads paketleri ve hizmet fiyat listesi'),
  link('Bolu Dijital Pazarlama ve Reklam Ajansı', '/bolu', bolu.excerpt),
  link('Sektörler', '/sektorler', 'Sektöre özel dijital pazarlama yaklaşımları'),
  link('Referanslar', '/referanslar', 'Birlikte çalışılan markalar'),
  link('Sık sorulan sorular', '/sss', 'Sözleşme, fiyat, süreç ve iade soruları'),
  link('İletişim', '/iletisim', 'Adres, telefon ve çalışma saatleri'),
  link('Ücretsiz görüşme', '/rezervasyon', '30 dakikalık ücretsiz dijital analiz randevusu'),
].join('\n')}

## Bolu yerel hizmetleri

${local.pages.map((p) => link(p.title, `/bolu/${p.slug}`, p.metaDescription)).join('\n')}

## Hizmetler

${services.map((s) => link(s.title, `/hizmetler/${s.slug}`, s.excerpt)).join('\n')}

## Sektörler

${industries.map((i) => link(i.title, `/sektorler/${i.slug}`, i.excerpt)).join('\n')}

## Blog (Markdown sürümleri)

${articles.map((a) => link(a.title, `/blog/${a.slug}.md`, a.excerpt)).join('\n')}
`;
fs.writeFileSync(path.join(ROOT, 'llms.txt'), llms, 'utf8');

// ---------- llms-full.txt ----------
const full = [
  `# ${business.name} — tüm içerik\n\n> ${about}\n\nKaynak: ${SITE} · Üretim tarihi: ${new Date().toISOString().slice(0, 10)}\n\n## İşletme bilgileri\n\n${facts}`,
  `# ${bolu.title}\n\nKaynak: ${SITE}/bolu\n\n${toMarkdown(bolu.bodyHtml, '/bolu')}${faqMd(bolu.faq)}`,
  ...local.pages.map((p) => `# ${p.title}\n\nKaynak: ${SITE}/bolu/${p.slug}\n\n${p.intro}\n\n${p.sections.map((s) => `## ${s.h}\n\n${(s.p || []).map((x) => toMarkdown(x, `/bolu/${p.slug}`)).join('\n\n')}${s.list ? '\n' + s.list.map((li) => `- ${li}`).join('\n') : ''}`).join('\n\n')}${faqMd(p.faq)}`),
  ...services.map((s) => `# ${s.title}\n\nKaynak: ${SITE}/hizmetler/${s.slug}\n\n> ${s.excerpt}\n\n${toMarkdown(s.bodyHtml, `/hizmetler/${s.slug}`)}${faqMd(s.faq)}`),
  ...industries.map((i) => `# ${i.title}\n\nKaynak: ${SITE}/sektorler/${i.slug}\n\n> ${i.excerpt}\n\n${toMarkdown(i.bodyHtml || '', `/sektorler/${i.slug}`)}${faqMd(i.faq)}`),
  ...articles.map((a) => articleMd(a).trim()),
].join('\n\n---\n\n') + '\n';
fs.writeFileSync(path.join(ROOT, 'llms-full.txt'), full, 'utf8');

console.log(`Built llms.txt, llms-full.txt (${Math.round(full.length / 1024)} KB) and ${articles.length} Markdown articles.`);
