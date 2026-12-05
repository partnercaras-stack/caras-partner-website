// Referanslar sayfasını ve ana sayfadaki logo şeridini üretir.
// Yeni logo eklemek için: dosyayı assets/clients/<slug>.png olarak kaydedin,
// firmayı `names` listesinden `logos` listesine taşıyın ve bu betiği yeniden çalıştırın.
const fs = require('fs');
const root = process.argv[2];
const read = (f) => fs.readFileSync(root + '/' + f, 'utf8');
const write = (f, s) => fs.writeFileSync(root + '/' + f, s);

const logos = [
  ['kadir-yildirim', "Kadir Yıldırım Men's Grooming"], ['sonax', 'SONAX'], ['zenetsy', 'Zenetsy VIP Güzellik Salonu'],
  ['essa-ofis', 'Essa Ofis'], ['cmr-gayrimenkul', 'CMR Gayrimenkul'], ['sumer-taksi', 'Sümer Taksi · Sümer Tur'],
  ['bolu-elit', 'Bolu Elit Pazarlama'], ['pltgear', 'PLTGEAR'], ['coffee-lab', 'Coffee Lab'],
  ['natur-forcer', 'Natur Forcer'], ['ssk-art-design', 'SSK Art Design'], ['ileri-metal', 'İleri Metal'],
  ['bolu-garanti', 'Bolu Garanti Beton Kesim'], ['lego-club', 'Lego Club'], ['delta-saglik', 'Delta Sağlık'],
  ['ibrahim-akin', 'İbrahim Akın Erkek Kuaförü'],
  ['evde-fizik-tedavi', 'Evde Fizik Tedavi Merkezi'], ['hedef-global', 'Hedef Global Sigorta'], ['ufuk-mobilya', 'Ufuk Mobilya'],
  ['asc-gayrimenkul', 'ASC Gayrimenkul'], ['boztas', 'Boztaş Ltd. Şti.'],
].filter((l) => fs.existsSync(root + '/assets/clients/' + l[0] + '.png'));
// Tabela renkleriyle yazılan isimler (logo dosyası gelene kadar)
const signs = [['boldans', 'BolDans', 'BOL', 'DANS'], ['bolkod', 'BolKod', 'BOL', 'KOD']];
const names = ['Erçeksan', 'Passione'];
const total = logos.length + signs.length + names.length;
const esc = (s) => s.replace(/&/g, '&amp;');
const initials = (n) => n.replace(/&/g, '').split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toLocaleUpperCase('tr-TR');

// ---------- referanslar.html ----------
const shell = read('kvkk-gizlilik.html');
let head = shell.slice(0, shell.indexOf('<section class="legal-hero">'));
const foot = shell.slice(shell.indexOf('<footer class="site-footer">'));
head = head
  .replace(/kvkk-gizlilik/g, 'referanslar')
  .replace(/KVKK ve Gizlilik Politikası — Caras Partner/g, 'Referanslar — Caras Partner')
  .replace(/Caras Partner KVKK Aydınlatma Metni ve Gizlilik Politikası\./g, "Caras Partner referansları: Bolu ve Türkiye genelinde birlikte çalıştığımız markalar ve işletmelerin logoları.")
  .replace(/<meta name="description"[^>]*>/, '<meta name="description" content="Caras Partner\'ın birlikte çalıştığı markalar ve işletmeler.">')
  .replace('<div class="grain"></div>', '<canvas class="space" id="space" aria-hidden="true"></canvas>\n<div class="nebula" aria-hidden="true"></div>\n<div class="grain"></div>');

const card = (inner, caption, extra) => '      <figure class="ref-card' + (extra || '') + ' reveal" data-tilt>\n        ' + inner + '\n        <figcaption>' + esc(caption) + '</figcaption>\n      </figure>';
const cards = [
  ...logos.map((l) => card('<div class="ref-logo ref-' + l[0] + '"><img src="assets/clients/' + l[0] + '.png" alt="' + esc(l[1]) + ' logosu" loading="lazy"></div>', l[1])),
  ...signs.map((s) => card('<div class="ref-logo ref-sign ref-' + s[0] + '" role="img" aria-label="' + s[1] + '"><span>' + s[2] + '<i>·</i>' + s[3] + '</span></div>', s[1])),
  ...names.map((n) => card('<div class="ref-logo ref-mono" aria-hidden="true"><span>' + initials(n) + '</span></div>', n, ' ref-card-name')),
].join('\n');

const body = `<section class="ref-hero">
  <div class="wrap">
    <a href="./" class="back-link">← Ana Sayfaya Dön</a>
    <p class="kicker reveal">Referanslarımız</p>
    <h1 class="reveal">Güvenerek <br>çalıştığımız <em>markalar.</em></h1>
    <p class="ref-lead reveal">Bolu'dan Türkiye'nin dört bir yanına, farklı sektörlerden <strong>${total} marka ve işletme</strong>.</p>
  </div>
</section>

<section class="ref-section">
  <div class="wrap">
    <div class="ref-grid">
${cards}
    </div>

    <div class="enterprise-band ref-cta reveal">
      <div>
        <p class="kicker">Sıradaki siz olun</p>
        <h3>Markanızı bu listeye ekleyelim.</h3>
        <p>30 dakikalık ücretsiz görüşmede mevcut durumunuzu değerlendirip hangi kanalların işletmeniz için doğru olduğunu anlatalım.</p>
      </div>
      <a href="rezervasyon" class="btn btn-solid btn-lg">Ücretsiz Dijital Analiz</a>
    </div>
  </div>
</section>

`;
write('referanslar.html', head + body + foot);

// ---------- index.html: logo şeridi + sayfaya bağlantı ----------
let idx = read('index.html');
const a = idx.indexOf('  <div class="logos-marquee reveal">');
const b = idx.indexOf('</section>', a);
const img = (l, hidden) => '      <img src="assets/clients/' + l[0] + '.png" alt="' + (hidden ? '' : esc(l[1])) + '" class="logo-item logo-' + l[0] + '" loading="lazy"' + (hidden ? ' aria-hidden="true"' : '') + '>';
idx = idx.slice(0, a) + `  <div class="logos-marquee reveal">
    <div class="logos-track">
${logos.map((l) => img(l, false)).join('\n')}
${logos.map((l) => img(l, true)).join('\n')}
    </div>
  </div>
  <p class="logos-more reveal"><a href="referanslar.html" class="btn btn-outline btn-lg" data-magnetic>${total} referansın tümünü görün →</a></p>
` + idx.slice(b);
write('index.html', idx);
console.log('built', logos.length, signs.length, names.length);
