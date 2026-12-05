# Core Web Vitals Nedir? Site Hızı SEO ve Dönüşümü Nasıl Etkiler?

> Google, sayfa deneyimini üç ölçümle değerlendirir: LCP, INP ve CLS. Bu ölçümler ne anlatır, hangi değerler iyi kabul edilir ve site nasıl hızlandırılır?

- Kaynak: https://www.caraspartner.com/blog/core-web-vitals-site-hizi-rehberi
- Yayıncı: Caras Partner (https://www.caraspartner.com)
- Kategori: Web Sitesi
- Yayın: 2026-12-05 · Güncelleme: 2026-12-05

**Core Web Vitals** (Önemli Web Verileri), Google'ın bir sayfanın kullanıcıya ne kadar hızlı, akıcı ve kararlı göründüğünü ölçmek için kullandığı üç metriktir. Bu yazıda bu üç ölçümün ne anlattığını, hangi değerlerin iyi kabul edildiğini ve bir işletme sitesinde hızı artırmanın pratik yollarını anlatıyoruz.

## Üç Metrik: LCP, INP ve CLS

| Metrik | Neyi ölçer? | İyi kabul edilen değer |
| --- | --- | --- |
| LCP (Largest Contentful Paint) | Sayfadaki en büyük içeriğin (genellikle ana görsel veya başlık) görünmesi için geçen süre | 2,5 saniye veya altı |
| INP (Interaction to Next Paint) | Kullanıcı bir yere dokunduğunda veya tıkladığında sayfanın tepki verme süresi | 200 milisaniye veya altı |
| CLS (Cumulative Layout Shift) | Sayfa yüklenirken içeriğin beklenmedik şekilde kayması | 0,1 veya altı |

Google bu değerleri, sitenizi ziyaret eden gerçek kullanıcıların verisinden hesaplar. Yani kendi bilgisayarınızda hızlı açılması tek başına yeterli değildir; asıl önemli olan, mobil bağlantıyla giren müşterinin ne yaşadığıdır.

## Site Hızı Neden Önemlidir?

- **SEO:** Sayfa deneyimi Google'ın sıralama sinyalleri arasındadır. İçerik kalitesinin yerini tutmaz, ama benzer sayfalar arasında fark yaratır.

- **Reklam verimi:** Reklama tıklayan kişi yavaş açılan bir sayfayı beklemeden kapatırsa tıklama ücreti ödenmiş, müşteri kaybedilmiş olur.

- **Güven:** Yüklenirken zıplayan, geç tepki veren bir site işletmenin de özensiz olduğu izlenimini verir.

## LCP Nasıl İyileştirilir?

1. Ana görseli doğru boyutta ve modern bir formatta (WebP veya AVIF) sunun; 4000 piksellik bir fotoğrafı telefona göndermeyin.

2. Sayfanın üst kısmındaki ana görsele öncelik verin, ekranın altında kalan görselleri gecikmeli (lazy) yükleyin.

3. Yazı tiplerini sınırlayın; her ek font ailesi ilk görünümü geciktirir.

4. Sunucu yanıt süresini düşürün: önbellekleme ve bir CDN kullanımı çoğu küçük işletme sitesi için yeterlidir.

## INP Nasıl İyileştirilir?

INP sorunlarının kaynağı çoğunlukla gereğinden fazla JavaScript'tir. Kullanılmayan eklentileri kaldırmak, üçüncü taraf kodlarını (sohbet aracı, izleme pikselleri, harita gömmeleri) sayfa açıldıktan sonra yüklemek ve uzun süren işlemleri parçalara bölmek tepki süresini belirgin biçimde düşürür.

## CLS Nasıl İyileştirilir?

- Her görsel ve videoya genişlik ve yükseklik değeri verin

- Sonradan yüklenen bantlar (çerez bildirimi, kampanya şeridi) için yer ayırın

- Yazı tipi yüklenirken metnin boyut değiştirmesini önleyecek yedek font tanımlayın

- İçeriğin üstüne sonradan eklenen reklam veya bileşenlerden kaçının

## Nereden Başlamalı?

Önce Search Console'daki Önemli Web Verileri raporuna bakın; hangi sayfa grubunun "zayıf" veya "iyileştirilmesi gerekiyor" olarak işaretlendiğini görürsünüz. Ardından en çok ziyaret alan üç sayfanızı PageSpeed Insights ile test edin ve aracın önerdiği en büyük kazanımdan başlayın. Hız çalışması bir kereye mahsus değildir; siteye her yeni eklenti veya bölüm eklendiğinde yeniden ölçmek gerekir.

## Sonuç

Core Web Vitals, soyut bir teknik puan değil, müşterinizin sitenizde yaşadığı deneyimin ölçüsüdür. Hızın diğer teknik unsurlarla ilişkisi için [teknik SEO hataları rehberimize](https://www.caraspartner.com/blog/teknik-seo-hatalari), tasarım tarafı için [yüksek dönüşümlü web sitesi özellikleri](https://www.caraspartner.com/blog/yuksek-donusumlu-web-sitesi-ozellikleri) yazımıza göz atabilirsiniz.

## Sık Sorulan Sorular

**Core Web Vitals değerlerimi nereden görebilirim?**
Google Search Console içindeki "Önemli Web Verileri" raporu gerçek kullanıcı verisini gösterir. Tek bir sayfayı test etmek için PageSpeed Insights aracını kullanabilirsiniz.

**Site hızı tek başına sıralamayı yükseltir mi?**
Hayır. Hız, içerik kalitesi ve arama niyetine uygunluğun yerini tutmaz; ancak benzer kalitede iki sayfa arasında daha iyi deneyim sunan sayfa avantajlı olur ve ziyaretçinin sitede kalma olasılığı artar.

**Animasyonlu bir site yavaş olmak zorunda mı?**
Hayır. Animasyonlar yalnızca transform ve opacity gibi tarayıcının ucuza çizdiği özelliklerle yapıldığında, görseller doğru boyutlandırıldığında ve ağır kodlar sayfa açıldıktan sonra yüklendiğinde hareketli bir site de hızlı kalabilir.
