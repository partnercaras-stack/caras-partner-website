module.exports = {
  slug: 'google-ads-donusum-takibi-nasil-kurulur',
  title: 'Google Ads Dönüşüm Takibi Nasıl Kurulur? Adım Adım Rehber',
  metaDescription: 'Google Ads dönüşüm takibi nedir, neden şarttır ve nasıl kurulur? Form, telefon araması ve WhatsApp tıklamalarını ölçmenin adımları.',
  category: 'google',
  primaryKeyword: 'google ads dönüşüm takibi',
  secondaryKeywords: ['dönüşüm takibi kurulumu', 'google ads telefon araması takibi', 'gelişmiş dönüşümler'],
  excerpt: 'Dönüşüm takibi olmadan Google Ads, hangi tıklamanın müşteriye dönüştüğünü bilemez. Hangi eylemler ölçülmeli ve kurulum hangi adımlarla yapılır?',
  publishDate: '2026-12-04',
  updatedDate: '2026-12-04',
  relatedSlugs: [
    'negatif-anahtar-kelime-nedir',
    'arama-agi-vs-performance-max',
    'reklam-veriyorum-musteri-gelmiyor-hatalar'
  ],
  faq: [
    {
      q: 'Dönüşüm takibi kurmadan reklam verilebilir mi?',
      a: 'Teknik olarak verilebilir, ancak Google hangi tıklamaların işe yaradığını öğrenemez ve akıllı teklif stratejileri sağlıklı çalışmaz. Bütçenin nereye gittiğini siz de göremezsiniz.'
    },
    {
      q: 'WhatsApp butonuna tıklama dönüşüm sayılır mı?',
      a: 'Sayılabilir. Tıklama, bir sohbetin başladığını kesin olarak göstermez; bu yüzden ikincil bir dönüşüm olarak izlemek ve gerçek müşteri sayısıyla düzenli karşılaştırmak daha sağlıklıdır.'
    },
    {
      q: 'Kurulumdan sonra verinin doğru olduğunu nasıl anlarım?',
      a: 'Google Ads içindeki dönüşüm durum sütunu etiketin tetiklendiğini gösterir. Ayrıca kendi test formunuzu doldurup dönüşümün 24 saat içinde rapora düştüğünü ve sayının gerçek başvuru sayınızla uyuştuğunu kontrol edin.'
    }
  ],
  bodyHtml: `
<p><strong>Dönüşüm takibi</strong>, reklama tıklayan bir kişinin sitenizde sizin için değerli bir eylemi (form gönderme, arama yapma, satın alma) gerçekleştirip gerçekleştirmediğini Google Ads'e bildiren ölçüm altyapısıdır. Bu altyapı kurulmadan yapılan reklam, sonucu ölçülmeyen bir harcamadır.</p>

<h2 id="neden-sart">Neden Şarttır?</h2>
<p>Google Ads'in teklif sistemi, hangi aramaların ve hangi kullanıcıların dönüşüm getirdiğini öğrenerek çalışır. Dönüşüm verisi yoksa sistem yalnızca tıklamayı optimize eder; tıklama ise müşteri demek değildir. Doğru kurulmuş bir takip sayesinde hangi anahtar kelimenin, hangi reklam metninin ve hangi saat diliminin gerçekten iş getirdiğini görürsünüz.</p>

<h2 id="hangi-eylemler">Hangi Eylemler Ölçülmeli?</h2>
<table>
<thead><tr><th>Eylem</th><th>Kimler için uygun?</th><th>Öncelik</th></tr></thead>
<tbody>
<tr><td>Form gönderimi</td><td>Teklif veya randevu toplayan işletmeler</td><td>Birincil</td></tr>
<tr><td>Telefon araması</td><td>Yerel hizmet işletmeleri</td><td>Birincil</td></tr>
<tr><td>Satın alma</td><td>E-ticaret siteleri</td><td>Birincil</td></tr>
<tr><td>WhatsApp tıklaması</td><td>Mesajla çalışan işletmeler</td><td>İkincil</td></tr>
<tr><td>Sayfada geçirilen süre, kaydırma</td><td>Destekleyici sinyal</td><td>Yalnızca gözlem</td></tr>
</tbody>
</table>
<p>Sık yapılan hata, her şeyi birincil dönüşüm olarak işaretlemektir. Sistem o zaman kolay olanı (örneğin sayfa görüntüleme) çoğaltır, gerçek başvuru sayısı artmaz.</p>

<h2 id="kurulum-adimlari">Kurulum Adımları</h2>
<ol>
<li><strong>Dönüşüm işlemini oluşturun:</strong> Google Ads'te Hedefler bölümünden yeni bir dönüşüm işlemi ekleyin ve türünü (web sitesi, telefon araması, içe aktarma) seçin.</li>
<li><strong>Etiketi siteye yerleştirin:</strong> Google etiketini tüm sayfalara ekleyin. Birden fazla etiket yönetiyorsanız Google Tag Manager kullanmak düzeni korur.</li>
<li><strong>Tetikleyiciyi tanımlayın:</strong> Form için en güvenilir yöntem, gönderim sonrası açılan teşekkür sayfasının görüntülenmesidir. Buton tıklaması daha az kesindir.</li>
<li><strong>Değer ve sayım ayarını yapın:</strong> Başvuru toplayan işletmeler için "her tıklamada bir dönüşüm", e-ticaret için "her dönüşüm" sayımı uygundur.</li>
<li><strong>Test edin:</strong> Kendiniz bir başvuru yapın ve dönüşümün rapora düştüğünü doğrulayın.</li>
</ol>

<h2 id="telefon-aramalari">Telefon Aramalarını Ölçmek</h2>
<p>Yerel işletmelerde müşterilerin önemli bir kısmı form doldurmak yerine doğrudan arar. İki ayrı ölçüm gerekir: reklamdaki arama uzantısından gelen aramalar ve sitedeki telefon numarasına tıklayarak yapılan aramalar. İkisi de ayrı dönüşüm işlemi olarak tanımlanabilir; kısa süren aramaları elemek için asgari görüşme süresi belirlemek veriyi temizler.</p>

<h2 id="gelismis-donusumler">Gelişmiş Dönüşümler ve İzin Yönetimi</h2>
<p>Tarayıcıların çerez kısıtlamaları nedeniyle dönüşümlerin bir kısmı ölçülemeyebilir. Gelişmiş dönüşümler özelliği, kullanıcının formda paylaştığı bilgiyi şifrelenmiş olarak eşleştirerek bu kaybı azaltır. Bu özelliği kullanırken sitenizdeki çerez izni metninin ve KVKK aydınlatma metninin güncel olduğundan emin olun.</p>

<h2 id="kontrol-listesi">Kurulum Sonrası Kontrol Listesi</h2>
<ul class="checklist">
<li>Birincil ve ikincil dönüşümler ayrıldı</li>
<li>Test başvurusu rapora düştü</li>
<li>Aynı eylem iki kez sayılmıyor</li>
<li>Rapordaki dönüşüm sayısı gerçek başvuru sayısıyla uyumlu</li>
<li>Çerez izni ve aydınlatma metni güncel</li>
</ul>

<h2 id="sonuc">Sonuç</h2>
<p>Dönüşüm takibi, Google Ads hesabının ölçüm temelidir; kampanya ayarlarından önce kurulmalıdır. Takip kurulduktan sonra bütçeyi korumanın bir sonraki adımı için <a href="negatif-anahtar-kelime-nedir.html">negatif anahtar kelime rehberimize</a> göz atabilirsiniz.</p>

<div class="cta-inline">
  <div>
    <h3>Dönüşüm takibinizi birlikte kontrol edelim</h3>
    <p>Ücretsiz görüşmede Google Ads hesabınızdaki ölçüm kurulumunu inceleyelim.</p>
  </div>
  <a href="../hizmetler/google-ads.html" class="btn btn-solid">Google Ads Hizmetimizi İnceleyin</a>
</div>
`
};
