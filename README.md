# DMR Peyzaj Mimarlık — Web Sitesi

Statik site (HTML/CSS/JS). Derleme adımı yok; klasörü herhangi bir statik barındırmaya (Netlify, GitHub Pages, Cloudflare Pages, klasik hosting) yüklemek yeterli.

## Yerelde açmak

```bash
npx serve .
```

## İçerik nerede?

Her şey `js/data.js` içinde:

| Ne | Nerede |
|---|---|
| Telefon, WhatsApp, e-posta, adres | `SITE` |
| Projeler (başlık, metin, foto sırası) | `PROJECTS` |
| Giriş fotoğrafındaki noktalar | `HERO_SPOTS` |
| Bahçe rehberi (sorular, bitki önerileri) | `GUIDE` |
| Bahçe takvimi (12 ay) | `MONTHS` |
| Merak edilenler | `QUESTIONS` |
| Hizmet kartları | `SERVICES` |
| Referans şeridi | `REFERENCES` |
| Fidanlık fotoğrafları | `NURSERY_IMAGES` |
| Fidanlıkta öne çıkan bitki (Instagram paylaşımı) | `PLANT_POSTS` |
| Mağaza (fidan & çiçek satışı) | `SHOP` |

`SITE.phone` ve `SITE.whatsapp` boş bırakılırsa telefon satırı gizlenir, form ve mesaj düğmesi Instagram DM'e yönlenir.

Her projenin kendi bağlantısı vardır: `…/#proje-zekeriyakoy` gibi (`#proje-` + `slug`). Paylaşılınca doğrudan o proje açılır.

## Yayınlarken

`css/`, `js/` ya da `assets/logo.svg` içinde bir şey değiştirdiyseniz `index.html` ve `magaza.html` içindeki `?v=…` numarasını da değiştirin (ör. günün tarihi). Yoksa siteyi az önce açmış ziyaretçiler yeni sayfayı eski dosyalarla görür.

## Yeni proje eklemek

1. Fotoğrafları `assets/img/` içine `slug-01.webp`, `slug-02.webp` … (büyük, ~1400 px genişlik) ve `slug-01-s.webp` … (küçük, ~640 px) adlarıyla koyun.
2. `PROJECTS` dizisinin başına yeni bir kayıt ekleyin; `images` gösterim sırasıdır, ilk numara kapak olur. `hook`, kartta başlığın altında görünen merak sorusudur.

## Instagram'dan bitki paylaşımı eklemek

1. Paylaşımın fotoğraflarını `assets/img/` içine `slug-01.webp` … (büyük) ve `slug-01-s.webp` … (640 px) adlarıyla koyun.
2. `PLANT_POSTS` dizisinin başına bir kayıt ekleyin. `post`, paylaşım adresindeki koddur: `instagram.com/p/KOD/`.

Instagram'ın hazır gömme kodu bilerek kullanılmadı: siteyi yavaşlatır, ziyaretçiye Instagram çerezi yükler ve paylaşım silinirse boş kalır. Proje paylaşımları için `PROJECTS` kullanılır.

## Bitki bilgileri

`GUIDE`, `MONTHS`, `QUESTIONS`, `HERO_SPOTS` ve `PLANT_POSTS` metinleri genel bilgidir. Aralık 2026'da başlıca iddialar RHS (rhs.org.uk), üniversite yayım servisleri (Maryland, Colorado State, Virginia Tech, Penn State) ve ASPCA kaynaklarıyla karşılaştırıldı. Yeni bilgi eklerken kaynağını doğrulayın ya da firmadaki peyzaj mimarına okutun.

## Alan adı

Site adresi: **dmrpeyzajmimarlik.com.tr** (METUnic'ten alındı, DNS Cloudflare'de).

- Kök dizindeki `CNAME` dosyası GitHub Pages'e alan adını bildirir; silmeyin.
- Cloudflare DNS: kök için dört A kaydı `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`; `www` için CNAME `demirramazan.github.io`. Hepsi "DNS only" (gri bulut).
- GitHub → Settings → Pages: sertifika hazır olunca "Enforce HTTPS" seçili olmalı.
- Alan adı değişirse `CNAME` dosyasını ve `index.html` içindeki tam adresleri (canonical, og:url, og:image, JSON-LD) güncelleyin.

GitHub Pages koşulları e-ticaret sitesine izin vermez. Mağaza açılacaksa site önce Cloudflare Pages gibi buna uygun bir barındırmaya taşınmalıdır.

## Görseller

Fotoğraf ve video [@dmrpeyzajmimarlik](https://www.instagram.com/dmrpeyzajmimarlik/) Instagram hesabından alınmıştır.

## Mağaza — şu an gizli

`SHOP.enabled: false`: menüde ve fidanlık bölümünde bağlantı yok; `magaza.html` adresini elle açan "çok yakında" sayfasını görür ve sayfa arama motorlarına kapalıdır. Kendi bilgisayarınızda `magaza.html?demo=1` ile görebilirsiniz (yayındaki sitede çalışmaz).

Sepet tarayıcıda saklanır. `SHOP.payment.mode: 'whatsapp'` iken sipariş, WhatsApp mesajı olarak `SITE.whatsapp` numarasına açılır; ödeme havale ya da kapıda alınır. `SHOP.payment.iban` doldurulursa ödeme adımında gösterilir.

### Açmak için

1. `SHOP.products` içindeki örnek ürün ve fiyatları, `SHOP.delivery` içindeki teslimat tutarlarını gerçekleriyle değiştirin; `sampleCatalog: false` ve `enabled: true` yapın.
2. Ödeme modunu seçin (`SHOP.payment.mode`):
   - `'whatsapp'` — en basit: kart adımı yok, sipariş WhatsApp mesajı olarak gelir; ödemeyi havale ya da kapıda alırsınız. Sunucu gerekmez.
   - `'provider'` — kartla online ödeme. Bir ödeme sağlayıcısı (iyzico, PayTR, Param vb.) üyeliği ve küçük bir sunucu fonksiyonu gerekir (aşağıda).
3. `magaza.html` içindeki `noindex` satırını silin.
4. Yasal sayfaları ekleyin: Mesafeli Satış Sözleşmesi, Ön Bilgilendirme Formu, İade/İptal koşulları, KVKK aydınlatma metni. Ödeme sağlayıcıları başvuruda bunları ve şirket/vergi bilgilerini ister.

### `'provider'` modu nasıl çalışır

Kart bilgisi bu siteye hiç gelmez; statik bir site gizli API anahtarı tutamayacağı için arada küçük bir sunucu fonksiyonu olmalıdır (Cloudflare Workers, Netlify/Vercel Functions gibi ücretsiz katmanlar yeterli):

1. Müşteri "Öde"ye basar → `js/shop.js` siparişi `SHOP.payment.endpoint` adresine JSON olarak POST eder (`no`, `items`, `total`, `customer` …).
2. Sunucu fonksiyonu fiyatları **kendi ürün listesinden yeniden hesaplar** (tarayıcıdan gelen tutara güvenilmez), sağlayıcının API'sinde ödeme oturumu açar ve `{ "url": "…" }` döndürür.
3. Site müşteriyi sağlayıcının güvenli ödeme sayfasına yönlendirir; 3D Secure orada yapılır.
4. Sağlayıcı ödeme sonucunu sunucu fonksiyonuna bildirir (callback/webhook) ve müşteriyi siteye geri gönderir.

Sitede değişecek tek yer `js/data.js` içindeki `payment` bloğudur (`mode`, `providerName`, `endpoint`, `iban`).

## Hizmet sayfaları

`bahce-duzenleme.html`, `dikey-bahce.html`, `pergola-deck.html`, `kartal-fidanlik.html`: Google'da o konuyu arayanlar için ayrı sayfalar. Metinleri doğrudan dosyada değiştirilir. Ana sayfadaki hizmet kartları bunlara `SERVICES` içindeki `page` alanıyla bağlanır; yeni sayfa eklenince `sitemap.xml` ve sayfa altındaki bağlantılar da güncellenmeli. Aynı metni ilçe adı değiştirerek çoğaltmayın, Google bunu kandırma sayar.

## Google ve paylaşım ayarları

- `robots.txt` ve `sitemap.xml`: arama motorları için. Sitede büyük bir değişiklik olunca `sitemap.xml` içindeki `lastmod` tarihini güncelleyin.
- `googlee03f622207cccea5.html`: Search Console sahiplik dosyası; silinirse doğrulama düşer.
- `favicon.png`: Google aramada görünen simge (Google SVG kabul etmiyor). `apple-touch-icon.png`: iPhone ana ekranı. Logo değişirse ikisini de ve `assets/logo-512.png` dosyasını yenileyin.
- `assets/img/onizleme.jpg`: site bağlantısı WhatsApp gibi yerlerde paylaşılınca çıkan resim (1200x630).
- Adres, telefon ve firma adı `js/data.js`, `index.html` içindeki JSON-LD ve Google İşletme Profili'nde birebir aynı olmalı.
