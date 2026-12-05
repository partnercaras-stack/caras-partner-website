// Caras Asistan bilgi bankası: assets/asistan-bilgi.json
//
// Asistan tarayıcıda çalışır, hiçbir yapay zekâ API'sine bağlanmaz (ücretsiz,
// limitsiz). Bildiği her şey bu betiğin sitenin kendi içeriğinden derlediği
// kayıtlardır: paketler.html (fiyatlar), sss.html (sık sorulan sorular),
// content/services, content/industries, content/articles ve content/business.
// Site içeriği değişince `npm run build` bilgi bankasını da yeniler.
//
// Kayıt şekli: { id, type, title, text, url, keywords, list?, wa? }
//   text  — düz metin yanıt (HTML yok)
//   url   — "Detaylı bilgi" bağlantısı (sitenin kökünden)
//   wa    — WhatsApp'a önceden yazılacak mesaj (yoksa genel mesaj kullanılır)

const fs = require('fs');
const path = require('path');
const business = require('../content/business');
const { articles } = require('../content');
const { services } = require('../content/services');
const { industries } = require('../content/industries');
const reviews = require('../content/reviews');

const ROOT = path.join(__dirname, '..');
const read = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');

const decode = (s) => String(s)
  .replace(/<br\s*\/?>/gi, ' ')
  .replace(/<[^>]+>/g, '')
  .replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ').replace(/&quot;/g, '"').replace(/&#39;|&rsquo;/g, "'")
  .replace(/\s+/g, ' ')
  .replace(/\s*\/\s*/g, '/')
  .trim();
const all = (html, re) => [...html.matchAll(re)];

const docs = [];
const add = (doc) => docs.push(doc);

// ---------- 1) Paketler ve fiyatlar (paketler.html) ----------
const pricing = read('paketler.html');
const cards = all(pricing, /<div class="price-card[^"]*"[\s\S]*?<h3>([\s\S]*?)<\/h3>[\s\S]*?<p class="price">([\s\S]*?)<\/p>[\s\S]*?<p class="price-scope">([\s\S]*?)<\/p>/g)
  .map((m) => {
    const priceHtml = m[2].replace(/<s[^>]*class="price-old"[^>]*>[\s\S]*?<\/s>|<span class="price-old">[\s\S]*?<\/span>/g, '');
    return { name: decode(m[1]), price: decode(priceHtml), scope: decode(m[3]) };
  });
if (cards.length < 2) throw new Error('paketler.html: paket kartları okunamadı');
add({
  id: 'paketler', type: 'core', title: 'Paketler ve fiyatlar',
  text: 'Meta Ads yönetim paketlerimiz:',
  list: cards.map((c) => `${c.name}: ${c.price}. ${c.scope}`),
  after: "Fiyatlara KDV dahil değildir; reklam bütçesi pakete dahil olmayıp doğrudan Meta'ya ödenir.",
  url: '/paketler',
  keywords: 'fiyat fiyatlar ücret ücretler paket paketler kaç para ne kadar tutar maliyet aylık 3 aylık kurumsal meta ads paketi indirim instagram facebook reklam reklam yönetimi',
  wa: 'Merhaba, paketleriniz ve fiyatlarınız hakkında bilgi almak istiyorum.',
});
const addons = all(pricing, /<span class="addon-name">([\s\S]*?)<\/span>\s*<span class="addon-desc">([\s\S]*?)<\/span>\s*<(?:span|a)[^>]*class="addon-price[^"]*"[^>]*>([\s\S]*?)<\/(?:span|a)>/g)
  .map((m) => ({ name: decode(m[1]), desc: decode(m[2]), price: decode(m[3]).replace(/\s*→$/, '') }));
if (addons.length < 5) throw new Error('paketler.html: hizmet fiyat listesi okunamadı');
add({
  id: 'hizmet-fiyatlari', type: 'core', title: 'Hizmet fiyatları',
  text: 'Paketlerin dışındaki hizmetlerimizin fiyatları:',
  list: addons.map((a) => `${a.name}: ${/₺/.test(a.price) ? a.price : 'kapsama göre teklif'}`),
  after: 'Fiyatlara KDV dahil değildir. Kapsama göre fiyatlanan hizmetler için WhatsApp üzerinden teklif alabilirsiniz.',
  url: '/paketler',
  keywords: 'hizmet fiyatları ek hizmetler fiyat listesi tüm fiyatlar diğer hizmetler',
  wa: 'Merhaba, hizmet fiyatlarınız hakkında bilgi almak istiyorum.',
});
for (const a of addons) {
  const quote = !/₺/.test(a.price);
  add({
    id: 'fiyat-' + a.name.toLocaleLowerCase('tr').replace(/[^a-z0-9ğüşöçı]+/g, '-'),
    type: 'price', title: a.name,
    text: quote
      ? `${a.name} (${a.desc.charAt(0).toLocaleLowerCase('tr') + a.desc.slice(1)}) kapsama göre fiyatlandırılır; WhatsApp üzerinden teklif alabilirsiniz.`
      : `${a.name}: ${a.price}. ${a.desc}. Fiyatlara KDV dahil değildir.`,
    url: '/paketler',
    keywords: `${a.name} ${a.desc} fiyat ücret kaç para ne kadar`,
    wa: `Merhaba, ${a.name} hakkında bilgi ve fiyat almak istiyorum.`,
  });
}

add({
  id: 'reklam-butcesi', type: 'core', title: 'Reklam bütçesi pakete dahil mi?',
  text: "Hayır. Paket ücretlerimiz yönetim ve hizmet bedelidir; reklam bütçesi pakete dahil olmayıp doğrudan Meta'ya (Instagram/Facebook) ya da Google'a ödenir. Bütçeyi hedefinize ve sektörünüze göre birlikte planlıyoruz.",
  url: '/blog/dijital-reklam-butcesi-ne-kadar-olmali',
  keywords: 'reklam bütçesi bütçe dahil pakete dahil mi meta ödeme reklam harcaması ne kadar bütçe gerekir',
  wa: 'Merhaba, reklam bütçesi planlaması hakkında bilgi almak istiyorum.',
});

add({
  id: 'hizmet-bolgesi', type: 'core', title: 'Hangi şehirlere hizmet veriyorsunuz?',
  text: "Bolu merkezliyiz, ancak hizmetimiz tamamen dijital yürütüldüğü için Türkiye'nin her ilindeki işletmeye, her sektörden aynı kalitede hizmet veriyoruz. Görüşmeler Zoom üzerinden yapılır. Profesyonel ekip/ekipmanla çekim ise şu an yalnızca Bolu ve yakın çevresinde sunuluyor.",
  url: '/bolu',
  keywords: 'şehir il şehirler uzaktan online nereden türkiye geneli başka şehir ' +
    'istanbul ankara izmir bursa antalya adana konya gaziantep kocaeli mersin kayseri eskişehir samsun düzce sakarya zonguldak kastamonu karabük bartın trabzon diyarbakır van erzurum malatya denizli muğla aydın tekirdağ',
  wa: 'Merhaba, bulunduğum şehirden hizmet alabilir miyim?',
});

// ---------- 2) Sık sorulan sorular (sss.html) ----------
const sss = read('sss.html');
for (const m of all(sss, /<span class="faq-q-text">([\s\S]*?)<\/span>[\s\S]*?<div class="faq-answer-inner">([\s\S]*?)<\/div>/g)) {
  const q = decode(m[1]);
  add({ id: 'sss-' + docs.length, type: 'faq', title: q, text: decode(m[2]), url: '/sss', keywords: q });
}

// ---------- 3) İletişim, görüşme, süreç (content/business + sabit bilgiler) ----------
const hours = business.openingHours.display.filter((d) => d.hours !== 'Kapalı');
add({
  id: 'iletisim', type: 'core', title: 'İletişim bilgileri',
  text: 'Bize şu kanallardan ulaşabilirsiniz:',
  list: [
    `WhatsApp / Telefon: ${business.telephoneDisplay}`,
    `İkincil numara: ${business.telephoneSecondaryDisplay}`,
    `E-posta: ${business.email}`,
    `Adres: ${business.addressDisplay}`,
    `Çalışma saatleri: ${hours[0].day}–${hours[hours.length - 1].day} ${hours[0].hours}, Pazar kapalı`,
  ],
  url: '/iletisim',
  keywords: 'iletişim telefon numara numaranız ara arayın whatsapp mail e-posta adres nerede ofis konum bolu saat saatleri açık kapalı çalışma saatleri ulaş',
  wa: 'Merhaba, sizinle görüşmek istiyorum.',
});
add({
  id: 'gorusme', type: 'core', title: 'Ücretsiz dijital analiz görüşmesi',
  text: '30 dakikalık ücretsiz Zoom görüşmesinde markanızı, hedeflerinizi ve mevcut durumunuzu dinleyip hangi kanalların işletmeniz için doğru olduğunu anlatıyoruz. Görüşme tamamen ücretsiz ve satış baskısı içermez. Takvimden size uygun saati seçebilirsiniz.',
  url: '/rezervasyon',
  keywords: 'ücretsiz görüşme randevu rezervasyon zoom toplantı analiz dijital analiz takvim tanışma görüşelim başlamak başlayalım nasıl başlarız',
  wa: 'Merhaba, ücretsiz dijital analiz görüşmesi için randevu almak istiyorum.',
});
const steps = all(read('index.html'), /<div class="timeline-marker">(\d+)<\/div>\s*<div class="timeline-body">\s*<h3>([\s\S]*?)<\/h3>\s*<p>([\s\S]*?)<\/p>/g)
  .map((m) => `${decode(m[2])}: ${decode(m[3])}`);
if (steps.length) {
  add({
    id: 'surec', type: 'core', title: 'Çalışma sürecimiz',
    text: 'Tanışmadan raporlamaya beş adımda çalışıyoruz:',
    list: steps,
    url: '/#surec',
    keywords: 'süreç nasıl çalışıyorsunuz adımlar aşamalar işleyiş nasıl ilerliyor raporlama optimizasyon kurulum strateji',
  });
}
add({
  id: 'hizmetler', type: 'core', title: 'Hizmetlerimiz',
  text: 'Dijital büyümenin her adımında hizmet veriyoruz:',
  list: services.map((s) => s.navLabel || s.title),
  url: '/hizmetler',
  keywords: 'hizmet hizmetler neler yapıyorsunuz ne yapıyorsunuz ne iş yapıyorsunuz hizmetleriniz neler',
});
add({
  id: 'referanslar', type: 'core', title: 'Referanslarımız',
  text: "Bolu'dan Türkiye'nin dört bir yanına, farklı sektörlerden markalarla çalışıyoruz. Logolarını referanslar sayfamızda görebilirsiniz.",
  url: '/referanslar',
  keywords: 'referans referanslar müşteri müşterileriniz kimlerle çalıştınız örnek iş portföy markalar',
});

add({
  id: 'yorumlar', type: 'core', title: 'Müşteri yorumları',
  text: `Google İşletme Profilimizde ${reviews.count} yorum var ve puanımız ${reviews.rating}. Yorumlardan bazılarını ana sayfamızda okuyabilir, tamamını Google'da görebilirsiniz.`,
  url: '/#yorumlar',
  keywords: 'yorum yorumlar müşteri yorumları değerlendirme puan google yorumları memnun memnuniyet güvenilir mi güvenilir tavsiye şikayet',
});

// ---------- 4) Hizmet sayfaları ----------
for (const s of services) {
  add({
    id: 'hizmet-' + s.slug, type: 'service', title: s.title,
    text: s.excerpt,
    list: (s.covers || []).slice(0, 5),
    url: '/hizmetler/' + s.slug,
    keywords: [s.navLabel, s.title, s.primaryKeyword, ...(s.covers || [])].join(' '),
    wa: `Merhaba, ${s.navLabel || s.title} hizmetiniz hakkında bilgi almak istiyorum.`,
  });
  for (const f of s.faq || []) {
    add({ id: `hizmet-${s.slug}-sss-${docs.length}`, type: 'faq', title: f.q, text: f.a, url: '/hizmetler/' + s.slug, keywords: `${f.q} ${s.navLabel}` });
  }
}

// ---------- 5) Sektör sayfaları ----------
for (const i of industries) {
  add({
    id: 'sektor-' + i.slug, type: 'industry', title: i.title,
    text: i.excerpt,
    url: '/sektorler/' + i.slug,
    keywords: [i.title, i.primaryKeyword, ...(i.challenges || [])].join(' '),
    wa: `Merhaba, ${i.title.replace(/ İçin Dijital Pazarlama$/, '')} için dijital pazarlama hakkında bilgi almak istiyorum.`,
  });
  for (const f of i.faq || []) {
    add({ id: `sektor-${i.slug}-sss-${docs.length}`, type: 'faq', title: f.q, text: f.a, url: '/sektorler/' + i.slug, keywords: `${f.q} ${i.title}` });
  }
}

// ---------- 6) Blog yazıları ----------
for (const a of articles) {
  add({
    id: 'blog-' + a.slug, type: 'article', title: a.title,
    text: a.excerpt,
    url: '/blog/' + a.slug,
    keywords: [a.title, a.primaryKeyword, ...(a.secondaryKeywords || [])].join(' '),
  });
  for (const f of a.faq || []) {
    add({ id: `blog-${a.slug}-sss-${docs.length}`, type: 'faq', title: f.q, text: f.a, url: '/blog/' + a.slug, keywords: f.q });
  }
}

const out = {
  generated: new Date().toISOString().slice(0, 10),
  whatsapp: business.whatsapp,
  phone: business.telephoneDisplay,
  docs,
};
fs.writeFileSync(path.join(ROOT, 'assets', 'asistan-bilgi.json'), JSON.stringify(out));
console.log(`Built assets/asistan-bilgi.json (${docs.length} kayıt: ${cards.length} paket, ${addons.length} hizmet fiyatı).`);
