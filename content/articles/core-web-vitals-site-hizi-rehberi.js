module.exports = {
  slug: 'core-web-vitals-site-hizi-rehberi',
  title: 'Core Web Vitals Nedir? Site Hızı SEO ve Dönüşümü Nasıl Etkiler?',
  metaDescription: 'Core Web Vitals nedir, LCP, INP ve CLS ne anlama gelir? Yavaş bir sitenin SEO ve satışa etkisi ile hızı artırmanın pratik adımları.',
  category: 'web-sitesi',
  primaryKeyword: 'core web vitals nedir',
  secondaryKeywords: ['site hızı seo', 'lcp inp cls', 'web sitesi hızlandırma'],
  excerpt: 'Google, sayfa deneyimini üç ölçümle değerlendirir: LCP, INP ve CLS. Bu ölçümler ne anlatır, hangi değerler iyi kabul edilir ve site nasıl hızlandırılır?',
  publishDate: '2026-12-05',
  updatedDate: '2026-12-05',
  relatedSlugs: [
    'teknik-seo-hatalari',
    'yuksek-donusumlu-web-sitesi-ozellikleri',
    'web-sitesi-yenileme-zamani-geldi-mi'
  ],
  faq: [
    {
      q: 'Core Web Vitals değerlerimi nereden görebilirim?',
      a: 'Google Search Console içindeki "Önemli Web Verileri" raporu gerçek kullanıcı verisini gösterir. Tek bir sayfayı test etmek için PageSpeed Insights aracını kullanabilirsiniz.'
    },
    {
      q: 'Site hızı tek başına sıralamayı yükseltir mi?',
      a: 'Hayır. Hız, içerik kalitesi ve arama niyetine uygunluğun yerini tutmaz; ancak benzer kalitede iki sayfa arasında daha iyi deneyim sunan sayfa avantajlı olur ve ziyaretçinin sitede kalma olasılığı artar.'
    },
    {
      q: 'Animasyonlu bir site yavaş olmak zorunda mı?',
      a: 'Hayır. Animasyonlar yalnızca transform ve opacity gibi tarayıcının ucuza çizdiği özelliklerle yapıldığında, görseller doğru boyutlandırıldığında ve ağır kodlar sayfa açıldıktan sonra yüklendiğinde hareketli bir site de hızlı kalabilir.'
    }
  ],
  bodyHtml: `
<p><strong>Core Web Vitals</strong> (Önemli Web Verileri), Google'ın bir sayfanın kullanıcıya ne kadar hızlı, akıcı ve kararlı göründüğünü ölçmek için kullandığı üç metriktir. Bu yazıda bu üç ölçümün ne anlattığını, hangi değerlerin iyi kabul edildiğini ve bir işletme sitesinde hızı artırmanın pratik yollarını anlatıyoruz.</p>

<h2 id="uc-metrik">Üç Metrik: LCP, INP ve CLS</h2>
<table>
<thead><tr><th>Metrik</th><th>Neyi ölçer?</th><th>İyi kabul edilen değer</th></tr></thead>
<tbody>
<tr><td>LCP (Largest Contentful Paint)</td><td>Sayfadaki en büyük içeriğin (genellikle ana görsel veya başlık) görünmesi için geçen süre</td><td>2,5 saniye veya altı</td></tr>
<tr><td>INP (Interaction to Next Paint)</td><td>Kullanıcı bir yere dokunduğunda veya tıkladığında sayfanın tepki verme süresi</td><td>200 milisaniye veya altı</td></tr>
<tr><td>CLS (Cumulative Layout Shift)</td><td>Sayfa yüklenirken içeriğin beklenmedik şekilde kayması</td><td>0,1 veya altı</td></tr>
</tbody>
</table>
<p>Google bu değerleri, sitenizi ziyaret eden gerçek kullanıcıların verisinden hesaplar. Yani kendi bilgisayarınızda hızlı açılması tek başına yeterli değildir; asıl önemli olan, mobil bağlantıyla giren müşterinin ne yaşadığıdır.</p>

<h2 id="neden-onemli">Site Hızı Neden Önemlidir?</h2>
<ul>
<li><strong>SEO:</strong> Sayfa deneyimi Google'ın sıralama sinyalleri arasındadır. İçerik kalitesinin yerini tutmaz, ama benzer sayfalar arasında fark yaratır.</li>
<li><strong>Reklam verimi:</strong> Reklama tıklayan kişi yavaş açılan bir sayfayı beklemeden kapatırsa tıklama ücreti ödenmiş, müşteri kaybedilmiş olur.</li>
<li><strong>Güven:</strong> Yüklenirken zıplayan, geç tepki veren bir site işletmenin de özensiz olduğu izlenimini verir.</li>
</ul>

<h2 id="lcp-nasil-iyilesir">LCP Nasıl İyileştirilir?</h2>
<ol>
<li>Ana görseli doğru boyutta ve modern bir formatta (WebP veya AVIF) sunun; 4000 piksellik bir fotoğrafı telefona göndermeyin.</li>
<li>Sayfanın üst kısmındaki ana görsele öncelik verin, ekranın altında kalan görselleri gecikmeli (lazy) yükleyin.</li>
<li>Yazı tiplerini sınırlayın; her ek font ailesi ilk görünümü geciktirir.</li>
<li>Sunucu yanıt süresini düşürün: önbellekleme ve bir CDN kullanımı çoğu küçük işletme sitesi için yeterlidir.</li>
</ol>

<h2 id="inp-nasil-iyilesir">INP Nasıl İyileştirilir?</h2>
<p>INP sorunlarının kaynağı çoğunlukla gereğinden fazla JavaScript'tir. Kullanılmayan eklentileri kaldırmak, üçüncü taraf kodlarını (sohbet aracı, izleme pikselleri, harita gömmeleri) sayfa açıldıktan sonra yüklemek ve uzun süren işlemleri parçalara bölmek tepki süresini belirgin biçimde düşürür.</p>

<h2 id="cls-nasil-iyilesir">CLS Nasıl İyileştirilir?</h2>
<ul class="checklist">
<li>Her görsel ve videoya genişlik ve yükseklik değeri verin</li>
<li>Sonradan yüklenen bantlar (çerez bildirimi, kampanya şeridi) için yer ayırın</li>
<li>Yazı tipi yüklenirken metnin boyut değiştirmesini önleyecek yedek font tanımlayın</li>
<li>İçeriğin üstüne sonradan eklenen reklam veya bileşenlerden kaçının</li>
</ul>

<h2 id="nereden-baslamali">Nereden Başlamalı?</h2>
<p>Önce Search Console'daki Önemli Web Verileri raporuna bakın; hangi sayfa grubunun "zayıf" veya "iyileştirilmesi gerekiyor" olarak işaretlendiğini görürsünüz. Ardından en çok ziyaret alan üç sayfanızı PageSpeed Insights ile test edin ve aracın önerdiği en büyük kazanımdan başlayın. Hız çalışması bir kereye mahsus değildir; siteye her yeni eklenti veya bölüm eklendiğinde yeniden ölçmek gerekir.</p>

<h2 id="sonuc">Sonuç</h2>
<p>Core Web Vitals, soyut bir teknik puan değil, müşterinizin sitenizde yaşadığı deneyimin ölçüsüdür. Hızın diğer teknik unsurlarla ilişkisi için <a href="teknik-seo-hatalari.html">teknik SEO hataları rehberimize</a>, tasarım tarafı için <a href="yuksek-donusumlu-web-sitesi-ozellikleri.html">yüksek dönüşümlü web sitesi özellikleri</a> yazımıza göz atabilirsiniz.</p>

<div class="cta-inline">
  <div>
    <h3>Sitenizin hızını birlikte ölçelim</h3>
    <p>Ücretsiz görüşmede sitenizin Core Web Vitals değerlerini inceleyip öncelikli adımları çıkaralım.</p>
  </div>
  <a href="../hizmetler/web-tasarim.html" class="btn btn-solid">Web Tasarım Hizmetimizi İnceleyin</a>
</div>
`
};
