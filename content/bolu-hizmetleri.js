// Bolu'ya özel yerel hizmet sayfaları: /bolu/<slug>
// Her sayfa kendi arama niyetine ("bolu web tasarım", "bolu seo" ...) yanıt verir ve
// kendine özgü içerik taşır; ortak bloklar (hizmet bölgesi, iletişim, yorum puanı)
// scripts/build-local.js tarafından eklenir. Fiyatlar paketler sayfasıyla aynıdır;
// burada rakam değiştirirseniz paketler.html'i de güncelleyin.
// Yeni sayfa: bu listeye bir kayıt ekleyin ve `npm run build` çalıştırın.

const districts = ['Bolu Merkez', 'Gerede', 'Mudurnu', 'Göynük', 'Mengen', 'Yeniçağa', 'Dörtdivan', 'Seben', 'Kıbrıscık'];

const pages = [
  {
    slug: 'web-tasarim',
    serviceSlug: 'web-tasarim',
    navLabel: 'Bolu Web Tasarım',
    title: 'Bolu Web Tasarım ve Web Sitesi Yapımı',
    metaDescription: 'Bolu web tasarım: mobil uyumlu, hızlı ve Google’da bulunabilir kurumsal web sitesi. Bolu merkezli Caras Partner ile yüz yüze görüşme, net fiyat.',
    primaryKeyword: 'bolu web tasarım',
    intro: 'Bolu’daki işletmeler için mobil uyumlu, hızlı açılan ve Google’da bulunabilen web siteleri tasarlıyoruz. Ofisimiz Bolu Merkez’de; isterseniz yüz yüze görüşüp sitenizi birlikte planlıyoruz.',
    sections: [
      { id: 'neden', h: 'Bolu’da Bir İşletmenin Neden Web Sitesine İhtiyacı Var?', p: ['Bolu’da müşteriler bir işletmeyi çoğunlukla telefonundan, Google’da ya da Google Haritalar’da arayarak buluyor. Instagram sayfası güzel bir vitrin olsa da aramada çıkmaz; adresiniz, hizmetleriniz ve fiyat aralığınız kendi sitenizde durduğunda hem Google sizi daha iyi anlar hem de müşteri aradığını tek sayfada bulur.', 'D-100 ve otoyol üzerinden geçen yolcular, Abant ve Yedigöller’e gelen ziyaretçiler de arama yaparak karar veriyor. Konaklama, yeme-içme ve yol üstü hizmet veren işletmeler için site, şehir dışından gelen müşteriye ulaşmanın en doğrudan yoludur.'] },
      { id: 'kapsam', h: 'Neler Dahil?', list: ['Mobil öncelikli, markanıza özel tasarım', 'Hız ve Core Web Vitals odaklı altyapı', 'Temel SEO kurulumu: başlıklar, açıklamalar, site haritası, yapılandırılmış veri', 'Google İşletme Profili ve Google Haritalar ile uyumlu iletişim bilgileri', 'WhatsApp ve arama butonları, iletişim formu', 'İsteğe bağlı: Bolu ve çevresinde fotoğraf, video ve drone çekimi'] },
      { id: 'surec', h: 'Süreç Nasıl İlerliyor?', p: ['İlk görüşmede işletmenizi, müşterinizin sizi nasıl aradığını ve rakiplerinizin sitelerini konuşuyoruz. Ardından sayfa yapısını ve metinleri çıkarıyor, tasarımı onayınıza sunuyoruz. Yayından önce siteyi telefonda birlikte test ediyor, yayından sonra Google Search Console kaydını tamamlıyoruz.'] },
      { id: 'fiyat', h: 'Bolu Web Tasarım Fiyatları', p: ['Kurumsal web sitesi tasarımı ₺10.000’den başlar; kampanyaya özel landing page ve e-ticaret gibi daha kapsamlı işler kapsam görüşmesinden sonra fiyatlandırılır. Fiyatlara KDV dahil değildir.'] },
    ],
    faq: [
      { q: 'Bolu’da yüz yüze görüşebilir miyiz?', a: 'Evet. Ofisimiz Bolu Merkez’de, İzzet Baysal Caddesi’nde. Randevu alarak ofisimize gelebilir ya da işletmenizde görüşebiliriz.' },
      { q: 'Site için fotoğraf ve video çekimi yapıyor musunuz?', a: 'Bolu ve yakın çevresindeki işletmeler için fotoğraf, video ve drone çekimi yapıyoruz. Bu hizmet yalnızca Bolu çevresinde sunulur.' },
      { q: 'Mevcut sitemi yenileyebilir misiniz?', a: 'Evet. Mevcut sitenizin hızını, mobil görünümünü ve Google’daki durumunu inceleyip yenileme mi yoksa iyileştirme mi gerektiğini ücretsiz görüşmede söylüyoruz.' },
    ],
    relatedArticleSlugs: ['boluda-web-sitesi-yaptirmak-rehberi', 'web-sitesi-neden-onemli', 'core-web-vitals-site-hizi-rehberi'],
  },
  {
    slug: 'seo',
    serviceSlug: 'seo',
    navLabel: 'Bolu SEO',
    title: 'Bolu SEO Hizmeti',
    metaDescription: 'Bolu SEO hizmeti: teknik SEO, içerik ve yerel SEO ile Bolu’daki aramalarda görünür olun. Bolu merkezli Caras Partner ile aylık raporlu çalışma.',
    primaryKeyword: 'bolu seo',
    intro: 'Bolu’da hizmetinizi arayan kişinin karşısına sizin çıkmanız için sitenizin teknik altyapısını, içeriğini ve yerel sinyallerini birlikte ele alıyoruz.',
    sections: [
      { id: 'neden', h: 'Bolu’da SEO Neden Erken Başlayana Avantaj Sağlar?', p: ['Bolu gibi orta ölçekli bir şehirde “Bolu + hizmet” aramalarında rekabet büyük şehirlere göre daha düşüktür. Birçok sektörde ilk sayfadaki sitelerin çoğu güncel değildir ya da mobilde yavaş açılır. Bu yüzden düzenli ve doğru yapılan bir SEO çalışması Bolu’da daha kısa sürede karşılık bulabilir; yine de sıralama için kesin bir süre ya da garanti verilemez.'] },
      { id: 'kapsam', h: 'Neler Dahil?', list: ['Teknik SEO denetimi: hız, mobil uyum, dizine eklenme', 'Bolu’ya özel anahtar kelime ve arama niyeti araştırması', 'Sayfa içi düzenleme: başlık, açıklama, içerik yapısı', 'Yerel SEO: Google İşletme Profili, harita ve NAP tutarlılığı', 'İçerik planı ve blog yazıları', 'Search Console verisiyle aylık raporlama'] },
      { id: 'yerel', h: 'Yerel SEO ile Farkı Nedir?', p: ['Klasik SEO sitenizin arama sonuçlarındaki yerini, yerel SEO ise Google Haritalar ve “yakınımdaki” aramalardaki görünürlüğünüzü hedefler. Bolu’da fiziksel bir adresi olan işletmeler için ikisi birlikte yürütülmelidir; harita tarafını <a href="google-isletme-profili.html">Bolu Google İşletme Profili</a> sayfamızda anlattık.'] },
      { id: 'fiyat', h: 'Bolu SEO Fiyatları', p: ['Google Ads ve SEO yönetimini birlikte kapsayan aylık paket ₺10.000/ay, Google Haritalar ve yerel SEO çalışması ₺5.000/ay’dan başlar. Fiyatlara KDV dahil değildir.'] },
    ],
    faq: [
      { q: 'SEO’dan ne zaman sonuç alırım?', a: 'SEO birikimli bir çalışmadır; ilk haftalarda teknik sorunlar giderilir, görünürlük değişimi genellikle aylar içinde izlenir. Kesin bir süre ya da sıra garantisi vermiyoruz.' },
      { q: 'Sadece Bolu için mi çalışıyorsunuz?', a: 'Hayır. Bolu merkezliyiz ama SEO çalışmalarını Türkiye genelindeki işletmeler için de yürütüyoruz.' },
      { q: 'Web sitem yoksa SEO yapılabilir mi?', a: 'Site olmadan yalnızca Google İşletme Profili üzerinden yerel görünürlük çalışılabilir. Kalıcı sonuç için bir web sitesi gerekir.' },
    ],
    relatedArticleSlugs: ['boluda-google-haritalarda-ust-siraya-cikmak', 'seo-nedir-rehber', 'isletmemi-googleda-nasil-ust-siralara-cikarabilirim'],
  },
  {
    slug: 'google-isletme-profili',
    serviceSlug: 'google-isletme-profili',
    navLabel: 'Bolu Google İşletme Profili',
    title: 'Bolu Google İşletme Profili ve Google Haritalar Kaydı',
    metaDescription: 'Bolu’da Google Haritalar’da görünün: Google İşletme Profili kurulumu, doğrulama, kategori ve yorum yönetimi. Bolu merkezli Caras Partner.',
    primaryKeyword: 'bolu google işletme profili',
    intro: 'Bolu’da “yakınımdaki” aramalarında ve Google Haritalar’da çıkmanız için işletme profilinizi kuruyor, doğruluyor ve düzenli güncel tutuyoruz.',
    sections: [
      { id: 'neden', h: 'Bolu’da Harita Görünürlüğü Neden Belirleyici?', p: ['Bolu’da bir kuaför, lokanta, oto servis ya da tesisatçı arayan kişi çoğu zaman web sitelerine inmeden haritadaki ilk üç işletmeden birini arar. Bu üçlüye girmek için profilin eksiksiz olması, doğru kategoride yer alması ve düzenli yorum alması gerekir.'] },
      { id: 'kapsam', h: 'Neler Dahil?', list: ['Profil oluşturma ve doğrulama desteği', 'Ana ve ek kategorilerin doğru seçimi', 'Hizmet, ürün, çalışma saati ve hizmet bölgesi girişi', 'Fotoğraf ve kapak düzeni', 'Yorum isteme düzeni ve yorumlara yanıt şablonları', 'Sahipliği kaybedilmiş profiller için kurtarma başvurusu'] },
      { id: 'yorum', h: 'Yorumlar Nasıl Artırılır?', p: ['En güvenilir yöntem, memnun kalan müşteriden hizmetin hemen ardından yorum istemektir. Kasaya konan bir QR kod ya da WhatsApp’tan gönderilen kısa bağlantı bu adımı kolaylaştırır. Sahte ya da karşılığında indirim verilen yorumlar Google kurallarına aykırıdır ve profilin askıya alınmasına yol açabilir; bu yöntemleri kullanmıyoruz.'] },
      { id: 'fiyat', h: 'Fiyat', p: ['Google İşletme Profili kurulumu ₺5.000 (tek seferlik), Google Haritalar ve yerel SEO yönetimi ₺5.000/ay’dan başlar. Fiyatlara KDV dahil değildir.'] },
    ],
    faq: [
      { q: 'Profilim var ama haritada çıkmıyorum, neden?', a: 'En sık nedenler eksik doğrulama, yanlış kategori, tutarsız adres bilgisi ve az yorumdur. Ücretsiz görüşmede profilinizi birlikte inceleyebiliriz.' },
      { q: 'Dükkânım yok, adrese hizmet veriyorum. Profil açabilir miyim?', a: 'Evet. Adresinizi gizleyip Bolu ve ilçelerini hizmet bölgesi olarak tanımlayan bir profil açılabilir.' },
      { q: 'Profilimin sahipliğini kaybettim, geri alınabilir mi?', a: 'Çoğu durumda Google üzerinden sahiplik talebiyle geri alınabilir. Başvuruyu sizin adınıza hazırlayıp takip ediyoruz; sonucu Google belirler.' },
    ],
    relatedArticleSlugs: ['boluda-google-haritalarda-ust-siraya-cikmak', 'google-isletme-profili-rehberi', 'google-degerlendirmeleri-yerel-seo'],
  },
  {
    slug: 'google-ads',
    serviceSlug: 'google-ads',
    navLabel: 'Bolu Google Ads',
    title: 'Bolu Google Ads (Google Reklam) Yönetimi',
    metaDescription: 'Bolu Google Ads yönetimi: Bolu ve ilçelerinde hizmetinizi arayanlara anında görünün. Dönüşüm takibi, negatif kelime ve aylık rapor. Caras Partner.',
    primaryKeyword: 'bolu google reklam',
    intro: 'Google Ads ile Bolu’da hizmetinizi o anda arayan kişinin karşısına çıkarsınız. Kampanyaları Bolu ve ilçelerine göre hedefliyor, her aramayı ve telefonu ölçüyoruz.',
    sections: [
      { id: 'neden', h: 'Bolu’da Google Reklamı Kimler İçin Uygun?', p: ['Acil ya da planlı ihtiyaçla aranan işler için en hızlı kanal Google Ads’tir: çekici ve oto kurtarma, tesisat, beton kesim, nakliye, diş kliniği, avukat, otel gibi. Bu aramalarda müşteri karar vermek üzeredir; reklamınız doğru kelimede ve doğru saatte çıkarsa doğrudan arama ya da mesaj gelir.'] },
      { id: 'kapsam', h: 'Neler Dahil?', list: ['Bolu ve ilçe bazlı konum hedefleme', 'Arama ağı ve gerektiğinde Performance Max kampanyaları', 'Form, telefon ve WhatsApp için dönüşüm takibi', 'Negatif anahtar kelime listesi ve haftalık arama terimi kontrolü', 'Reklam metni ve uzantı testleri', 'Aylık yazılı rapor'] },
      { id: 'butce', h: 'Bütçe Nasıl Belirlenir?', p: ['Reklam bütçesi doğrudan Google’a ödenir ve yönetim ücretinden ayrıdır. Bolu’da tıklama maliyetleri sektöre göre değişir; ilk hafta küçük bir bütçeyle hangi aramaların iş getirdiğini ölçüp bütçeyi buna göre ayarlıyoruz.'] },
      { id: 'fiyat', h: 'Fiyat', p: ['Google Ads ve SEO yönetimini birlikte kapsayan aylık paket ₺10.000/ay’dır. Fiyatlara KDV dahil değildir; reklam bütçesi pakete dahil değildir.'] },
    ],
    faq: [
      { q: 'Reklam yalnızca Bolu’da gösterilebilir mi?', a: 'Evet. Reklamlar yalnızca Bolu’da, belirli ilçelerde ya da işletmenizin çevresindeki belirli bir yarıçapta gösterilebilir.' },
      { q: 'Reklamdan gelen aramaları görebilir miyim?', a: 'Evet. Reklamdan gelen aramalar, form gönderimleri ve WhatsApp tıklamaları ayrı ayrı ölçülür ve raporda paylaşılır.' },
      { q: 'Google Ads mi, Instagram reklamı mı?', a: 'Müşteriniz hizmeti arayarak buluyorsa Google Ads, görerek karar veriyorsa Instagram reklamı daha uygundur. Birçok işletmede ikisi birlikte çalışır.' },
    ],
    relatedArticleSlugs: ['google-ads-donusum-takibi-nasil-kurulur', 'negatif-anahtar-kelime-nedir', 'meta-ads-mi-google-ads-mi'],
  },
  {
    slug: 'instagram-reklam',
    serviceSlug: 'meta-ads',
    navLabel: 'Bolu Instagram Reklam',
    title: 'Bolu Instagram ve Facebook Reklam Yönetimi',
    metaDescription: 'Bolu Instagram reklam yönetimi: Bolu’daki müşterinize konum bazlı Meta reklamları. Kreatif, hedefleme, haftalık optimizasyon. Aylık ₺15.000’den.',
    primaryKeyword: 'bolu instagram reklam',
    intro: 'Instagram ve Facebook reklamlarıyla Bolu’da yaşayan ya da Bolu’ya gelen kitleye, işletmenizin çevresinden başlayarak ulaşıyoruz.',
    sections: [
      { id: 'neden', h: 'Bolu’da Instagram Reklamı Nasıl Çalışır?', p: ['Meta reklamlarında hedef kitle konuma, yaşa ve ilgi alanına göre belirlenir. Bolu’da nüfus sınırlı olduğu için aynı reklam kısa sürede aynı kişilere tekrar gösterilir; bu yüzden küçük şehirde başarının anahtarı sık yenilenen kreatif ve doğru tekliftir. Güzellik salonu, kuaför, restoran, kafe, spor salonu ve mağaza gibi görselle karar verilen işlerde özellikle etkilidir.'] },
      { id: 'kapsam', h: 'Neler Dahil?', list: ['Meta Business hesabı kurulumu ve denetimi', 'Bolu ve çevresi için konum bazlı hedefleme', 'Video ve fotoğraf çekimi için yönlendirme, kurgu ve reklama uyarlama', 'Haftalık A/B testleri: görsel, metin, hedef kitle', 'Mesaj ve WhatsApp kampanyaları', 'Aylık yazılı performans raporu ve strateji görüşmesi'] },
      { id: 'cekim', h: 'Bolu’da Yerinde Çekim', p: ['Bolu ve yakın çevresindeki işletmeler için reklam videosu ve fotoğraf çekimini yerinde yapabiliyoruz. Şehir dışındaki müşterilerimizde çekimi işletme yapar, kurguyu biz hazırlarız.'] },
      { id: 'fiyat', h: 'Fiyat', p: ['Aylık paket ₺15.000/ay, 3 Aylık paket ₺13.500/ay’dır. Fiyatlara KDV dahil değildir; reklam bütçesi pakete dahil olmayıp doğrudan Meta’ya ödenir. Ayrıntılar <a href="../paketler.html">Paketler</a> sayfasında.'] },
    ],
    faq: [
      { q: 'Bolu için ne kadar reklam bütçesi gerekir?', a: 'Kesin bir alt sınır yoktur; sektöre ve hedefe göre değişir. Küçük bir bütçeyle başlayıp hangi kitle ve kreatifin sonuç verdiğini görmek ve bütçeyi buna göre artırmak en sağlıklı yoldur.' },
      { q: 'Reklamı yalnızca dükkânımın çevresinde gösterebilir misiniz?', a: 'Evet. İşletmenizin konumu çevresinde belirli bir yarıçap ya da yalnızca Bolu Merkez gibi bir bölge hedeflenebilir.' },
      { q: 'İstediğim zaman bırakabilir miyim?', a: 'Aylık pakette istediğiniz zaman iptal edebilirsiniz; 3 Aylık paket seçilen süre boyunca geçerlidir.' },
    ],
    relatedArticleSlugs: ['bolu-isletmeleri-icin-instagram-reklam-rehberi', 'instagram-reklamlari-nasil-verilir', 'meta-ads-mesaj-geliyor-musteri-gelmiyor'],
  },
  {
    slug: 'sosyal-medya',
    serviceSlug: 'sosyal-medya',
    navLabel: 'Bolu Sosyal Medya',
    title: 'Bolu Sosyal Medya Yönetimi',
    metaDescription: 'Bolu sosyal medya yönetimi: içerik takvimi, Reels ve hikâye üretimi, yerinde çekim. Bolu merkezli Caras Partner ile düzenli ve planlı paylaşım.',
    primaryKeyword: 'bolu sosyal medya yönetimi',
    intro: 'İşletmenizin Instagram hesabını planlı bir içerik takvimiyle yönetiyor; Bolu’da olduğumuz için çekimi yerinde yapabiliyoruz.',
    sections: [
      { id: 'neden', h: 'Bolu’da Sosyal Medya Yönetimi Neyi Çözer?', p: ['Çoğu işletme paylaşım yapmaya zaman bulamaz ya da ne paylaşacağını bilemez. Hesap aylarca güncellenmeyince yeni müşteri işletmenin açık olup olmadığından bile emin olamaz. Düzenli ve işletmeyi gerçekten gösteren içerik, hem güven verir hem de reklamların daha iyi çalışmasını sağlar.'] },
      { id: 'kapsam', h: 'Neler Dahil?', list: ['Aylık içerik takvimi', 'Reels, gönderi ve hikâye üretimi', 'Bolu’da yerinde fotoğraf ve video çekimi', 'Profil düzeni: biyografi, öne çıkanlar, bağlantılar', 'Mesaj ve yorumlar için yanıt şablonları', 'Aylık özet rapor'] },
      { id: 'reklam', h: 'Reklamla Birlikte mi Yürütülmeli?', p: ['Sosyal medya yönetimi hesabı canlı tutar, reklam ise yeni kişilere ulaştırır. Yalnızca paylaşım yaparak yeni müşteriye ulaşmak sınırlıdır; bu yüzden çoğu işletmede içerik yönetimi <a href="instagram-reklam.html">Instagram reklamlarıyla</a> birlikte planlanır.'] },
      { id: 'fiyat', h: 'Fiyat', p: ['Sosyal medya yönetimi, aylık içerik sayısına ve çekim ihtiyacına göre fiyatlandırılır. Ücretsiz görüşmeden sonra işletmenize özel teklif veriyoruz.'] },
    ],
    faq: [
      { q: 'Çekimleri siz mi yapıyorsunuz?', a: 'Bolu ve yakın çevresindeki işletmelerde çekimi biz yapabiliyoruz. Şehir dışındaki işletmelerde çekimi işletme yapar, kurguyu biz hazırlarız.' },
      { q: 'Ayda kaç paylaşım yapılıyor?', a: 'Sayı işletmeye göre belirlenir; içerik takvimi ilk görüşmeden sonra birlikte netleştirilir.' },
      { q: 'Mesajlara da siz mi cevap veriyorsunuz?', a: 'Varsayılan olarak hayır; yanıt şablonları hazırlıyoruz. İsteyen işletmeler için yapay zekâ destekli mesaj otomasyonu ayrıca kurulabilir.' },
    ],
    relatedArticleSlugs: ['bolu-isletmeleri-icin-instagram-reklam-rehberi', 'instagram-reklam-kreatif-testi', 'yerel-isletmeler-dijital-pazarlama-rehberi'],
  },
];

module.exports = { districts, pages };
