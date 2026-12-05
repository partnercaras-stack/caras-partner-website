# Caras Partner — SEO ve Arama Motoru Mimarisi

Son güncelleme: 6 Aralık 2026

Bu belge sitenin arama motorları ve yapay zekâ asistanları için nasıl kurulduğunu, neyin
nerede durduğunu ve sırada ne olduğunu anlatır. İki bölümdür: **mimari** (sitede kurulu olan)
ve **kurulum planı** (site dışında yapılması gerekenler).

---

## 1. Hedef

| Öncelik | Hedef arama | Kazanmak istediğimiz yer |
| --- | --- | --- |
| 1 | "Bolu reklam ajansı", "Bolu web tasarım", "Bolu SEO" ve benzeri | Google Haritalar ilk üç + organik ilk sayfa |
| 2 | Hizmet aramaları: "Meta Ads ajansı", "Google İşletme Profili kurulumu" | Organik ilk sayfa (Türkiye geneli) |
| 3 | Bilgi aramaları: "SEO nedir", "Instagram reklamı nasıl verilir" | Blog yazılarıyla organik trafik |
| 4 | Yapay zekâ asistanları (ChatGPT, Claude, Perplexity, Gemini) | "Bolu'da dijital ajans" sorularında kaynak gösterilmek |

Bolu en yüksek öncelik: rekabet düşük, işletme fiziksel olarak orada ve Google profili güçlü
(5,0 puan, 32 yorum).

---

## 2. Site mimarisi

```
/                              Ana sayfa (marka + tüm hizmetlerin özeti)
├── /bolu                      YEREL MERKEZ: Bolu Dijital Pazarlama ve Reklam Ajansı
│   ├── /bolu/web-tasarim              "bolu web tasarım"
│   ├── /bolu/seo                      "bolu seo"
│   ├── /bolu/google-isletme-profili   "bolu google işletme profili / haritalar"
│   ├── /bolu/google-ads               "bolu google reklam"
│   ├── /bolu/instagram-reklam         "bolu instagram reklam"
│   └── /bolu/sosyal-medya             "bolu sosyal medya yönetimi"
├── /hizmetler                 HİZMET MERKEZİ (14 hizmet sayfası, Türkiye geneli)
├── /sektorler                 SEKTÖR MERKEZİ (15 sektör sayfası)
├── /blog                      41 yazı (3'ü Bolu odaklı)
├── /paketler                  Fiyatlar
├── /referanslar               Müşteri logoları
├── /sss · /iletisim · /rezervasyon · /neden-caras
├── /llms.txt · /llms-full.txt · /blog/<yazı>.md     Yapay zekâ için açık içerik
└── /sitemap.xml · /robots.txt
```

### Bağlantı mantığı (merkez ve kol)

- **Bolu merkez sayfası** altı yerel sayfanın hepsine bağlanır; her yerel sayfa merkeze,
  kardeş sayfalara, ilgili genel hizmet sayfasına ve ilgili blog yazılarına bağlanır.
- **Bolu blog yazıları** ilgili yerel sayfaya bağlanır (örn. harita rehberi →
  `/bolu/google-isletme-profili`). Yazı trafik getirir, yerel sayfa müşteriye çevirir.
- **Genel hizmet sayfaları** Türkiye geneli aramaları hedefler; yerel sayfalar aynı hizmetin
  Bolu sürümüdür ve içerikleri farklıdır (kopya sayfa yoktur).
- Footer her sayfadan Bolu merkez sayfasına bağlanır.

### Neden ilçe sayfası yok?

Gerede, Mudurnu gibi ilçeler için ayrı sayfa açılmadı. İçeriği yalnızca ilçe adı değişen
sayfalar Google tarafından "kapı sayfası" sayılır ve tüm siteye zarar verebilir. İlçeler
hizmet bölgesi olarak her yerel sayfada ve şemada geçer. Bir ilçede gerçek bir müşteri ve
anlatılacak özgün bir iş olduğunda o ilçe için sayfa açılabilir.

---

## 3. Teknik katman (kurulu)

| Konu | Durum | Nerede |
| --- | --- | --- |
| Her sayfada tekil başlık, açıklama, canonical | Kurulu | `scripts/blog-templates.js`, `scripts/finalize-seo.js` |
| Site haritası (91 adres) | Kurulu, otomatik | `scripts/build-sitemap.js` |
| robots.txt (tüm botlara ve yapay zekâ botlarına açık) | Kurulu, otomatik | `scripts/build-sitemap.js` |
| Uzantısız temiz adresler | Kurulu | `scripts/finalize-seo.js` |
| Gerçek 404 sayfası | Kurulu | `404.html` |
| SEO denetimi (her build'de) | Kurulu | `npm test` → `scripts/check-seo.js` |
| Mobil uyum | Kurulu | `styles.css` |

### Yapılandırılmış veri (schema.org)

| Sayfa | Şema |
| --- | --- |
| Ana sayfa | Organization, Service, FAQPage |
| `/bolu` ve `/bolu/*` | **LocalBusiness** (adres, koordinat, harita, saatler, hizmet bölgesi olarak 9 ilçe), BreadcrumbList, FAQPage; yerel sayfalarda ayrıca Service |
| Hizmet ve sektör sayfaları | Service, BreadcrumbList, FAQPage |
| Blog yazıları | Article, BreadcrumbList, FAQPage |

Tüm yerel sayfalar aynı `@id` (`https://www.caraspartner.com/#organization`) ile tek bir
işletmeyi işaret eder. İşletme adı, adres ve telefon tek dosyadan gelir: `content/business.js`.

Yorum puanı (5,0 / 32) sayfalarda metin olarak yazar, şemaya **eklenmedi**: Google, bir
işletmenin kendi sitesindeki kendi puanını yıldız olarak göstermez.

---

## 4. Yapay zekâ için açık içerik

| Dosya | İçerik |
| --- | --- |
| `/llms.txt` | Sitenin haritası: işletme bilgileri, her sayfanın adresi ve özeti |
| `/llms-full.txt` | Tüm hizmet, Bolu ve blog içeriklerinin tek dosyalık düz metni |
| `/blog/<yazı>.md` | Her blog yazısının Markdown sürümü (41 dosya) |
| `/robots.txt` | GPTBot, ClaudeBot, PerplexityBot, Google-Extended ve diğerlerine açık izin |

Hepsi `scripts/build-llms.js` ile `content/` altındaki aynı kaynaktan üretilir; HTML sayfayla
her zaman aynıdır. Yazılar soru-cevap, tablo ve net tanım cümleleriyle yazılır; asistanların
alıntıladığı biçim budur.

---

## 5. İçerik planı

Yeni yazı eklemek: `content/articles/` altına bir dosya, ardından `npm run build`.

**Yayında olan Bolu yazıları**
- Bolu'da Google Haritalar'da Üst Sıraya Çıkmak
- Bolu'da Web Sitesi Yaptırmak: Fiyat, Süreç ve Dikkat Edilecekler
- Bolu İşletmeleri İçin Instagram Reklam Rehberi

**Sıradaki yazılar (öneri, ayda 2 yazı)**
1. Bolu'da restoran ve kafeler için dijital pazarlama
2. Bolu'da otel ve pansiyonlar için Google ve Instagram görünürlüğü (Abant, Yedigöller)
3. Bolu'da kuaför ve güzellik salonları için randevu getiren reklam
4. Bolu'da oto servis, çekici ve yol üstü işletmeler için Google Ads
5. Gerçek müşteri hikâyesi: izin alınan bir Bolu işletmesiyle yapılan işin anlatımı

Beşincisi en değerlisidir: gerçek rakam ve isim içeren içerik hem Google hem yapay zekâ
asistanları için en güçlü güven sinyalidir. Müşteri onayı olmadan yayınlanmaz.

---

## 6. Kurulum planı (site dışında yapılacaklar)

Bunlar siteye kod yazarak çözülemez; hesaplarda yapılması gerekir.

### Hemen (1. hafta)

- [ ] **Google Search Console:** `caraspartner.com` alan adı mülkünü doğrula,
      `https://www.caraspartner.com/sitemap.xml` adresini gönder.
- [ ] **Bing Webmaster Tools:** siteyi ekle (Search Console'dan içe aktarılabilir). ChatGPT
      araması Bing dizinini kullanır.
- [ ] **Cloudflare bot ayarı:** Security → Bots altında "Block AI bots / AI Scrapers and
      Crawlers" kapalı olmalı. Açıksa robots.txt izin verse bile yapay zekâ botları engellenir.
- [ ] **Google İşletme Profili:** web sitesi alanına `https://www.caraspartner.com/bolu`
      yaz; hizmetler listesini sitedeki altı Bolu hizmetiyle aynı adlarla doldur; hizmet
      bölgesine dokuz ilçeyi ekle.
- [ ] **NAP tutarlılığı:** işletme adı, adres ve telefonun Google profilinde, Instagram ve
      Facebook biyografilerinde sitedekiyle harfi harfine aynı olduğunu kontrol et
      (`+90 555 445 2414`, `Tabaklar, İzzet Baysal Cd. Güler2 İş Hanı, 14100 Merkez/Bolu`).

### İlk ay

- [ ] **Yorum düzeni:** her teslim edilen işten sonra müşteriye yorum bağlantısı gönder.
      Hedef, ayda en az 2 yeni yorum. Yorumlara yanıt yaz.
- [ ] **Profil gönderileri:** Google İşletme Profili'nde haftada bir gönderi (yeni blog yazısı
      ya da yapılan bir iş).
- [ ] **Yerel kayıtlar:** Bolu Ticaret ve Sanayi Odası üye rehberi, yerel haber siteleri ve
      sektör rehberlerinde aynı NAP ile kayıt.
- [x] **Ölçüm:** Google Analytics 4 canlıda (6 Aralık 2026). Mülk `caraspartner.com`,
      ölçüm kimliği `G-X3FS2X1WRY` (`content/business.js` → `analytics.ga4MeasurementId`).
      Consent Mode açık: çerez bandında "Kabul Et" denmeden ölçüm depolaması kapalı.
      Gönderilen olaylar: `whatsapp_click`, `phone_click`, `booking_cta_click`,
      `assistant_open`, `contact_form_submit`; gerçek zamanlı raporda doğrulandı.
      Kimliği boşaltıp build alırsanız sitede hiçbir Google kodu çıkmaz.
- [ ] **Önemli faaliyetler:** Analytics → Yönetici → Etkinlikler'de `whatsapp_click`,
      `phone_click`, `booking_cta_click` ve `contact_form_submit` için "Önemli faaliyet
      olarak işaretle" seçilmeli; ilk veri geldikten sonra yapılabilir. Meta Pixel henüz eklenmedi.

### Sürekli

- [ ] Ayda 2 yeni blog yazısı (bölüm 5'teki sıra).
- [ ] Ayda bir Search Console kontrolü: hangi Bolu aramalarında gösterim var, hangi sayfa
      ikinci sayfada kalmış.
- [ ] Yeni yorum geldikçe `content/reviews.js` dosyasını güncelle.
- [ ] Fiyat değişirse `paketler.html` ve `content/bolu-hizmetleri.js` birlikte güncellenir.

---

## 7. Ölçüm: başarıyı nereden anlayacağız?

| Gösterge | Kaynak | Bakış sıklığı |
| --- | --- | --- |
| "Bolu + hizmet" aramalarında gösterim ve ortalama sıra | Search Console | Aylık |
| Haritada görüntülenme, arama ve yol tarifi sayısı | Google İşletme Profili | Aylık |
| Yorum sayısı ve puan | Google İşletme Profili | Aylık |
| Randevu ve WhatsApp tıklamaları | Analytics (kurulduktan sonra) | Haftalık |
| Yapay zekâ asistanlarında görünürlük | Elle sorgu: "Bolu'da dijital reklam ajansı öner" | Aylık |

Sıralama için süre ya da sıra garantisi verilemez; bu göstergeler yönü gösterir.

---

## 8. Dosya haritası

| Ne değişecek | Hangi dosya |
| --- | --- |
| Adres, telefon, saatler | `content/business.js` |
| Bolu merkez sayfası | `content/bolu.js` |
| Bolu yerel hizmet sayfaları | `content/bolu-hizmetleri.js` |
| Blog yazıları | `content/articles/*.js` |
| Hizmet ve sektör sayfaları | `content/services/*.js`, `content/industries/*.js` |
| Google yorumları | `content/reviews.js` |
| Yerel işletme şeması | `scripts/local-schema.js` |
| Yapay zekâ dosyaları | `scripts/build-llms.js` |

Her değişiklikten sonra: `npm run build` ve `npm test`.
