// Ana sayfadaki "Müşteri Yorumları" bölümünü content/reviews.js'ten üretir ve
// index.html içindeki HOME-REVIEWS işaretleri arasına yerleştirir.
// `npm run build` zincirinde sync:chrome'dan önce çalışır.
const fs = require('fs');
const path = require('path');
const business = require('../content/business');
const data = require('../content/reviews');

const FILE = path.join(__dirname, '..', 'index.html');
const RE = /<!-- HOME-REVIEWS:START -->[\s\S]*?<!-- HOME-REVIEWS:END -->/;
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const initial = (name) => esc(name.trim().charAt(0).toLocaleUpperCase('tr-TR'));
const STAR = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 1.6l2.6 5.3 5.8.8-4.2 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.6 7.7l5.8-.8L10 1.6z"/></svg>';
const stars = `<span class="review-stars" role="img" aria-label="5 üzerinden 5 yıldız">${STAR.repeat(5)}</span>`;

const cards = data.reviews.map((r) => `      <figure class="review-card reveal">
        ${stars}
        <blockquote>${esc(r.text)}</blockquote>
        <figcaption><span class="review-avatar" aria-hidden="true">${initial(r.name)}</span><span>${esc(r.name)}<small>Google yorumu</small></span></figcaption>
      </figure>`).join('\n');

const section = `<!-- HOME-REVIEWS:START -->
<section class="section reviews-section" id="yorumlar">
  <div class="wrap">
    <div class="section-head reviews-head">
      <div>
        <p class="kicker reveal">Müşteri Yorumları</p>
        <h2 class="reveal">Müşterilerimiz Google'da ne diyor?</h2>
      </div>
      <a class="reviews-score reveal" href="${esc(business.mapsUrl)}" target="_blank" rel="noopener" aria-label="Google'da ${data.rating} puan, ${data.count} yorum. Tüm yorumları Google'da görün">
        <strong>${data.rating}</strong>
        <span>${stars}<small>Google'da ${data.count} yorum →</small></span>
      </a>
    </div>
  </div>
  <div class="reviews-rail" tabindex="0" aria-label="Müşteri yorumları, yana kaydırılabilir">
${cards}
  </div>
</section>
<!-- HOME-REVIEWS:END -->`;

let html = fs.readFileSync(FILE, 'utf8');
if (!RE.test(html)) throw new Error('index.html: HOME-REVIEWS işaretleri bulunamadı');
html = html.replace(RE, () => section);
fs.writeFileSync(FILE, html);
console.log(`Built homepage reviews (${data.reviews.length} yorum, ${data.rating} / ${data.count}).`);
