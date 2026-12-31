/* =========================================================
   DMR Peyzaj Mimarlık — site içeriği
   Yeni proje eklemek, iletişim bilgisi değiştirmek veya
   mağazayı açmak için SADECE bu dosyayı düzenlemeniz yeterli.
   ========================================================= */

const SITE = {
  name: 'DMR Peyzaj Mimarlık',
  slogan: 'Sürdürülebilir Tasarımlar, Kaliteli Yaşam Alanları.',
  instagram: 'dmrpeyzajmimarlik',
  address: 'Çarşı, Akkan Sk. No:4, 34876 Kartal / İstanbul',
  // Telefon ve WhatsApp numarasını girin (ör. phone: '+90 5xx xxx xx xx', whatsapp: '905xxxxxxxxx').
  // Boş bırakılırsa telefon/WhatsApp düğmeleri gizlenir ve form Instagram DM'e yönlenir.
  phone: '+90 534 981 00 18',
  whatsapp: '905349810018',
  email: 'info@dmrpeyzajmimarlik.com.tr',
};

/* Görsel yolu yardımcıları: img('zekeriyakoy', 1) -> assets/img/zekeriyakoy-01.webp */
const pad = (n) => String(n).padStart(2, '0');
const img = (slug, n) => `assets/img/${slug}-${pad(n)}.webp`;
const thumb = (slug, n) => `assets/img/${slug}-${pad(n)}-s.webp`;

const CATEGORIES = [
  { id: 'all', label: 'Tümü' },
  { id: 'konut', label: 'Villa & Konut' },
  { id: 'site', label: 'Site & Ortak Alan' },
  { id: 'ticari', label: 'Ticari Mekân' },
  { id: 'kamusal', label: 'Kamusal Alan' },
];

/* Projeler — en yeni en üstte. images: gösterim sırasıyla görsel numaraları.
   hook: kartta başlığın altında görünen merak sorusu (boş bırakılabilir). */
const PROJECTS = [
  {
    slug: 'kurucesme',
    hook: 'Cam önü nasıl yeşil bir perdeye dönüşür?',
    title: 'Kuruçeşme Mekân Bitkilendirme',
    location: 'Beşiktaş, İstanbul',
    date: 'Aralık 2026',
    category: 'ticari',
    tags: ['İç mekân', 'Bitkilendirme', 'Starliçe'],
    text: 'Beşiktaş Kuruçeşme’deki eğlence mekânında oturma alanının arkasındaki cam önü bitki yatağını starliçe ve diğer yeşil bitkilerle donattık. Mekâna yeni bitkileri hayırlı olsun.',
    images: [1, 2, 3, 4, 5],
    post: 'DhkWhJDCiN7',
  },
  {
    slug: 'adabuk',
    hook: 'Yol üstü bir mola yeri nasıl yeşerir?',
    title: 'Adabük Dinlenme Tesisleri',
    location: '', // konum kesinleşince yazın; boşken kartta yalnızca proje türü görünür
    date: 'Aralık 2026',
    category: 'ticari',
    tags: ['Çim', 'Beyaz taş', 'Saksı & bitki'],
    text: 'Dinlenme tesisinin çevresini çim alan, beyaz taşlı bitki adaları, formlu bir zeytin ağacı ve saksı bitkileriyle düzenledik.',
    images: [1, 2, 3, 4, 5, 6],
    post: 'DhctH0Siqn9',
  },
  {
    slug: 'istinyepark',
    hook: 'Yukarıdan bakınca neden tabloya benziyor?',
    title: 'İstinyePark Residence Mini Bahçe',
    location: 'İstanbul',
    date: 'Ekim 2026',
    category: 'site',
    tags: ['Tasarım', 'Bitkilendirme', 'Adım taşı'],
    text: 'Rezidans avlusunda atıl duran küçük bir alanı; dairesel çakıl oturma zemini, adım taşları, renkli malç ve sarılıcı bitkilerle yukarıdan bakıldığında tablo gibi görünen bir mini bahçeye dönüştürdük. İstinyePark Residence yönetimine yeni bahçeleri hayırlı olsun.',
    images: [1, 7, 5, 6, 2, 4, 3],
    post: 'De9jSEajZpm',
  },
  {
    slug: 'acibadem-garaj',
    hook: 'Bir garajın showroom’u nasıl yeşerir?',
    title: 'Acıbadem Garaj Bitki Düzenlemesi',
    location: 'İstanbul',
    date: 'Ekim 2026',
    category: 'ticari',
    tags: ['Saksı & bitki', 'İç mekân', 'Cephe'],
    text: 'Acıbadem Garaj için tasarladığımız bitki ve çiçek düzenlemesiyle mekâna canlılık ve sıcaklık kattık. Cephede doğal taş görünümlü saksılar, iç mekânda ise salon bitkileriyle showroom yeşille buluştu.',
    images: [2, 3, 1, 5, 6, 4, 7],
    post: 'De10UqDDe5T',
  },
  {
    slug: 'tecde',
    hook: 'Bir bahçe doğarken nasıl görünür?',
    title: 'Bahçesaray Tecde Konakları',
    location: 'Malatya',
    date: 'Ekim 2026',
    category: 'konut',
    tags: ['Rulo çim', 'Bordür', 'Bitkilendirme'],
    text: 'Malatya’da yapımı devam eden projemiz. Rulo çim serimi, beyaz dere taşı bordürler ve mevsimlik çiçeklerle konak bahçesi adım adım şekilleniyor.',
    images: [1, 3, 2],
    post: 'DeteUGXjbLD',
  },
  {
    slug: 'nef96',
    hook: 'Toprağı olmayan cepheye bahçe kurulur mu?',
    title: 'Nef 96 Saksı İçi Bitkilendirme',
    location: 'İstanbul',
    date: 'Ekim 2026',
    category: 'site',
    tags: ['Saksı & bitki', 'Ortak alan'],
    text: 'Nef 96 sitesinin ticari cephesi boyunca saksı içi bitki dikimi yaptık. Siz de alanınızı yeşillendirmek isterseniz bize ulaşın.',
    images: [3, 4, 2, 1],
    post: 'Deb7D9ICjt-',
  },
  {
    slug: 'bahcesaray',
    hook: 'Kuru toprak nasıl çime dönüşür?',
    title: 'Bahçesaray Konakları Peyzajı',
    location: 'Malatya',
    date: 'Eylül 2026',
    category: 'konut',
    tags: ['Çim', 'Sulama', 'Adım taşı'],
    text: 'Toprak hazırlığından otomatik sulamaya, rulo çimden adım taşı yollarına kadar konak bahçesinin tamamını baştan düzenledik. Müşterimize hayırlı olsun.',
    images: [9, 1, 6, 11, 12, 5, 8, 7, 3, 10, 4, 2],
    post: 'Dc09eT2jcaM',
  },
  {
    slug: 'zekeriyakoy',
    hook: 'Yorgun bir bahçe nasıl uyanır?',
    title: 'Zekeriyaköy Villa Bahçesi',
    location: 'Zekeriyaköy, İstanbul',
    date: 'Haziran 2026',
    category: 'konut',
    tags: ['Bahçe bakımı', 'Budama', 'Çim'],
    text: 'Havuzlu villa bahçesinde kapsamlı bakım ve yenileme: budama, bitkisel toprak takviyesi, yeni çim ve doğal adım taşı yolu. Bahçe sahibine hayırlı olsun.',
    images: [1, 11, 7, 10, 8, 9, 2, 3, 5, 6, 4],
    post: 'DZfG9KgjfZe',
  },
  {
    slug: 'yoo-pergola',
    hook: 'Gölge nasıl inşa edilir?',
    title: 'Yoo İstanbul Iroko Pergola & Deck',
    location: 'İstanbul',
    date: 'Haziran 2026',
    category: 'site',
    tags: ['Ahşap pergola', 'Kompozit deck', 'Aylık bakım'],
    text: 'Aylık bakım işlerini yürüttüğümüz Yoo İstanbul sitesinin ortak alanlarında iroko ahşap pergola ve kompozit deck imalatını tamamladık.',
    images: [6, 3, 1, 2, 4, 5, 12, 10, 8, 7, 11],
    post: 'DZUkTKijfa6',
  },
  {
    slug: 'yoo-dikey',
    hook: 'Dik bir cephe nasıl yeşil kalır?',
    title: 'Yoo İstanbul Dikey Bahçe Yenileme',
    location: 'İstanbul',
    date: 'Nisan 2026',
    category: 'site',
    tags: ['Dikey bahçe', 'Yenileme', 'Bakım'],
    text: 'Sitenin eğimli yeşil cephelerinde dikey bahçe yenilemesi yaptık: eski bitki dokusu söküldü, sulama hatları elden geçirildi ve yüzeyler yeniden bitkilendirildi.',
    images: [2, 1, 12, 8, 10, 5, 3, 6, 7, 9, 11, 4],
    post: 'DWlHWOrDVFh',
  },
  {
    slug: 'bir-mimarlik',
    hook: 'Bu taşların altında ne var?',
    title: '1 Mimarlık Konut Projesi',
    location: 'İstanbul',
    date: 'Şubat 2026',
    category: 'konut',
    tags: ['Sert zemin', 'Beton parke', 'Doğal taş'],
    text: 'Hafriyattan teslime tüm çevre düzenlemesi: altyapı ve beton işleri, beton parke ve doğal taş kaplamalar, çim alanlar ve sınır bitkilendirmesi. Fotoğraflarda sürecin her aşamasını görebilirsiniz.',
    images: [1, 13, 12, 8, 7, 11, 10, 9, 6, 5, 4, 3, 2],
    post: 'DUVVaObDYnK',
  },
  {
    slug: 'ethem-efendi',
    hook: 'AVM’de sokak havası nasıl kurulur?',
    title: 'Ethem Efendi Kahvaltı — Watergarden',
    location: 'Ataşehir, İstanbul',
    date: 'Ocak 2026',
    category: 'ticari',
    tags: ['Sert zemin', 'Doğal taş', 'Mekân peyzajı'],
    text: 'Ethem Efendi Kahvaltı’nın Ataşehir Watergarden AVM’deki yeni şubesinde sert zemin işlerini üstlendik. Doğal taş döşemeler, zeytin ve palmiyelerle sokak havasında bir mekân ortaya çıktı.',
    images: [11, 10, 16, 9, 15, 12, 7, 2, 1, 5, 13, 8, 6],
    post: 'DT-OH0hDdyp',
  },
  {
    slug: 'inonu-carsi',
    hook: 'Bir çarşı gece havadan nasıl görünür?',
    title: 'Malatya İnönü Kapalı Çarşı',
    location: 'Malatya',
    date: 'Eylül 2025',
    category: 'kamusal',
    tags: ['Tasarım', 'Uygulama', 'Proje yönetimi'],
    text: 'Alimoğlu Mermer bünyesinde tasarım, uygulama ve yönetimini gerçekleştirdiğimiz Malatya İnönü Kapalı Çarşı projesini tamamladık.',
    images: [2],
    video: 'assets/video/inonu-carsi.mp4',
    post: 'DOMLQvjjcDp',
  },
];

/* page: hizmetin ayrıntı sayfası (boş bırakılabilir) */
const SERVICES = [
  { title: 'Peyzaj Tasarımı & Projelendirme', text: 'Keşif, ölçü ve 3 boyutlu görsellerle bahçenizi uygulamadan önce görün.', image: img('istinyepark', 2) },
  { title: 'Bahçe Uygulama & Çim', page: 'bahce-duzenleme.html', text: 'Toprak hazırlığı, rulo çim, bitkilendirme ve otomatik sulama sistemleri.', image: thumb('bahcesaray', 6) },
  { title: 'Sert Zemin & Doğal Taş', text: 'Beton parke, doğal taş kaplama, adım taşı yolları ve bordürler.', image: thumb('ethem-efendi', 9) },
  { title: 'Ahşap Pergola & Deck', page: 'pergola-deck.html', text: 'Iroko pergola, kompozit deck ve bahçe mobilyası imalatları.', image: thumb('yoo-pergola', 3) },
  { title: 'Dikey Bahçe', page: 'dikey-bahce.html', text: 'Yeşil duvar kurulumu, yenileme ve sulama altyapısı.', image: thumb('yoo-dikey', 12) },
  { title: 'Periyodik Bakım & Budama', text: 'Siteler ve villalar için aylık bakım, budama, gübreleme ve ilaçlama.', image: thumb('zekeriyakoy', 7) },
  { title: 'Saksı & Mekân Bitkilendirme', text: 'Ofis, showroom ve cepheler için saksılı bitki düzenlemeleri.', image: thumb('acibadem-garaj', 3) },
  { title: 'Botanik Fidanlık', page: 'kartal-fidanlik.html', text: 'Kartal’daki fidanlığımızda iç ve dış mekân bitkileri, sukulentler, mevsimlikler.', image: thumb('fidanlik', 3) },
];

const REFERENCES = [
  'İstinyePark Residence', 'Adabük Dinlenme Tesisleri', 'Yoo İstanbul', 'Nef 96', 'Acıbadem Garaj',
  'Ethem Efendi Kahvaltı', 'Watergarden AVM', 'Bahçesaray Konakları',
  '1 Mimarlık', 'Alimoğlu Mermer', 'İnönü Kapalı Çarşı',
];

const NURSERY_IMAGES = [3, 6, 4, 10, 8, 5, 11, 12, 9, 2];

/* Fidanlık bölümünde öne çıkan bitki(ler) — Instagram paylaşımından. En yeni en üstte.
   images: assets/img/<slug>-01.webp … (ilk numara kapak), post: paylaşım adresindeki kod (instagram.com/p/KOD) */
const PLANT_POSTS = [
  {
    slug: 'salon-palmiyesi',
    title: 'Salon Palmiyesi',
    latin: 'Chamaedorea elegans',
    text: 'Düşük ve orta ışığa uyum sağlayan, ince yapraklı bir iç mekân bitkisi. Evde de ofiste de yumuşak, yeşil bir köşe oluşturur.',
    care: [
      ['Işık', 'Aydınlık ama doğrudan güneş almayan yer. Yarı gölgede daha yavaş büyür.'],
      ['Su', 'İlkbahar ve yazın düzenli, kışın daha az. Fazla su saksıdan süzülmeli.'],
      ['Sıcaklık', 'Soğuğu sevmez; kışın 12–13 °C’nin altına düşmeyen bir yerde tutun.'],
      ['Evcil hayvan', 'Kedi ve köpekler için zehirsiz bitkiler arasında sayılır (ASPCA).'],
    ],
    tags: ['İç mekân', 'Saksı bitkisi'],
    images: [4, 1, 3, 2],
    post: 'DhQDtsyCB8t',
  },
];

/* Giriş fotoğrafındaki noktalar (zekeriyakoy-01). x, y: fotoğrafın soldan ve üstten yüzdesi */
const HERO_SPOTS = [
  { x: 80, y: 44, title: 'Bitkiden yeşil duvar', text: 'Bahçenin iki yanındaki yeşil duvar, sık dikilip düzenli budanan bitkilerden oluşur. Budarken altı üstünden biraz geniş bırakılır; alt dallar da ışık alır, dipleri seyrekleşmez.' },
  { x: 44, y: 64.5, title: 'Havuz kenarındaki ızgara', text: 'Havuzdan taşan ya da sıçrayan suyun toplanması içindir. Su, ızgaranın altındaki kanala iner.' },
  { x: 25, y: 81, title: 'Adım taşlarının arası', text: 'Yaygın ölçü, bir taşın ortasından diğerinin ortasına yaklaşık 60 cm’dir: bir yetişkinin rahat adımı.' },
  { x: 68, y: 84, title: 'Çimin görünmeyen yarısı', text: 'Az ve sık sulanan çimin kökü yüzeyde kalır. Daha seyrek ama derin sulanan çim kökünü aşağı indirir, kurağa daha iyi dayanır.' },
];

/* Bahçe rehberi. Öneri = ışık × zemin (toprak / saksı); area.project: sonuçta gösterilen proje */
const GUIDE = {
  questions: [
    { key: 'area', title: 'Neresini yeşillendirmek istiyorsunuz?', options: [
      { id: 'villa', label: 'Villa bahçesi', ground: 'toprak', project: 'zekeriyakoy' },
      { id: 'teras', label: 'Teras, balkon ya da avlu', ground: 'saksi', project: 'istinyepark' },
      { id: 'site', label: 'Site ortak alanı', ground: 'toprak', project: 'yoo-pergola' },
      { id: 'mekan', label: 'Kafe, ofis ya da mağaza önü', ground: 'saksi', project: 'ethem-efendi' },
    ] },
    { key: 'light', title: 'Gün içinde ne kadar güneş alıyor?', options: [
      { id: 'gunes', label: 'Neredeyse bütün gün' },
      { id: 'yarim', label: 'Yarım gün' },
      { id: 'golge', label: 'Çoğunlukla gölge' },
    ] },
    { key: 'care', title: 'Bakımına ne kadar zaman ayırırsınız?', options: [
      { id: 'cok', label: 'Haftada birkaç saat' },
      { id: 'orta', label: 'Ayda birkaç kez' },
      { id: 'az', label: 'Neredeyse hiç' },
    ] },
  ],
  styles: {
    gunes: { title: 'Kokulu bir Akdeniz bahçesi', image: thumb('fidanlik', 5) },
    yarim: { title: 'Kat kat çiçek açan bir bahçe', image: thumb('bahcesaray', 8) },
    golge: { title: 'Serin bir orman köşesi', image: thumb('bahcesaray', 12) },
  },
  plants: {
    gunes: {
      toprak: [['Zeytin', 'Her dem yeşildir, kışın yaprağını dökmez.'], ['Lavanta', 'Güneş ister; köklendikten sonra kurağa dayanır, arıları çeker.'], ['Biberiye', 'Her dem yeşildir; yaprağı yemeklerde de kullanılır.'], ['Süs çimi', 'Rüzgârda hareket eder, bahçeye canlılık katar.']],
      saksi: [['Formlu zeytin', 'Bol güneş, altı delikli saksı ve suyu iyi süzen toprak ister.'], ['Lavanta', 'Güneşi sever, sürekli ıslak toprağı sevmez.'], ['Sardunya', 'Güneşli yerde yaz boyunca çiçek açar.'], ['Sukulent', 'Suyu yaprağında ya da gövdesinde saklar; dondan korunmalı.']],
    },
    yarim: {
      toprak: [['Ortanca', 'Bazı türlerinde çiçeğin rengi toprağın asitliğine göre değişir.'], ['Japon akçaağacı', 'Yaprakları sonbaharda renklenir; sert öğle güneşinden korunmalı.'], ['Kamelya', 'Çoğu çeşidi kış sonu ve ilkbaharda açar; asitli toprak ister.'], ['Yıldız yasemini', 'Her dem yeşil sarmaşık; yazın kokulu beyaz çiçekler açar.']],
      saksi: [['Ortanca', 'Susuzluğa dayanıksızdır; saksısı yazın düzenli sulanmalı.'], ['Kamelya', 'Asitli toprak ister; saksıda bunu sağlamak daha kolaydır.'], ['Yıldız yasemini', 'Tırmanmak için tel ya da kafes ister; çiçekleri kokuludur.'], ['Begonya', 'Mevsimlik türleri yaz boyunca çiçek açar.']],
    },
    golge: {
      toprak: [['Eğrelti otu', 'Çoğu türü gölgeyi ve nemli toprağı sever.'], ['Hosta', 'Gösterişli yaprakları için dikilir; kışın toprak üstü kurur, baharda yeniden sürer.'], ['Aukuba', 'Her dem yeşildir; bazı çeşitlerinin yaprağı sarı beneklidir.'], ['Duvar sarmaşığı', 'Her dem yeşildir; gölgede toprağı örtmek için kullanılır.']],
      saksi: [['Aukuba', 'Her dem yeşildir; bazı çeşitlerinin yaprağı sarı beneklidir.'], ['Fatsia', 'İri, parmak biçimli yaprakları vardır; her dem yeşildir.'], ['Eğrelti otu', 'Çoğu türü gölgeyi sever; toprağı kurumamalı.'], ['Sarmaşık', 'Her dem yeşildir; saksının kenarından sarkar.']],
    },
  },
  care: {
    cok: 'Mevsimlik çiçeklere yer açabilirsiniz; düzenli sulama ve ilgi isterler.',
    orta: 'Otomatik sulama ve malç, sulama ve ot temizliği işini azaltır.',
    az: 'Çim alanını küçük tutun; çakıl, deck ve yer örtücü bitkiler daha az iş çıkarır. Damla sulama zamanlayıcıya bağlanabilir.',
  },
};

/* Bahçe takvimi — Marmara için genel takvim. Sıra: Ocak … Aralık.
   Bu bölümdeki bilgiler RHS ve üniversite yayım servisleriyle karşılaştırıldı (README: "Bitki bilgileri"). */
const MONTHS = [
  { name: 'Ocak', tasks: ['Don olmayan bir günde elma ve armut ağaçlarını budayın.', 'Yağmurdan sonra su biriken yerleri not edin.', 'Toprak donmuş değilse çıplak köklü gül ve meyve fidanlarını dikin.'], why: 'Yağmurdan sonra uzun süre su tutan yerde drenaj zayıftır. Çoğu bitkinin kökü sürekli ıslak toprakta zarar görür.' },
  { name: 'Şubat', tasks: ['Ay sonuna doğru gülleri budayın.', 'Çim biçme makinesinin bıçağını biletin.', 'Yaprak döken çalıları taşıyacaksanız tomurcuklar açılmadan taşıyın.'], why: 'Kör bıçak çimi kesmez, yırtar. Yırtılan uçlar kuruyup soluk kahverengi görünür.' },
  { name: 'Mart', tasks: ['Çimdeki yaprakları ve kuru otları tırmıkla temizleyin.', 'Sulama hattını ihtiyaç başlamadan deneyin, kaçak arayın.', 'Kışın kırılan ve kuruyan dalları temizleyin.'], why: 'Leylak gibi bahar çalıları çiçek tomurcuğunu geçen yıldan hazırlar. Şimdi budarsanız bu baharın çiçeğini kesersiniz; çiçekten sonrasını bekleyin.' },
  { name: 'Nisan', tasks: ['Çimin seyrek kaldığı yerlere tohum atın.', 'Yeni sürgünlerde yaprak biti olup olmadığına bakın.', 'Toprağın üstünü malçla örtün.'], why: 'Malç toprağın nemini korur ve yabani otların çıkmasını azaltır.' },
  { name: 'Mayıs', tasks: ['Mevsimlik çiçekleri dikin.', 'Çimi düzenli biçin.', 'Balkon ve teras saksılarının üst toprağını tazeleyin.'], why: 'Tek biçimde çimin boyunun üçte birinden fazlasını almayın. Fazlası çimi zayıflatır.' },
  { name: 'Haziran', tasks: ['Sulamayı sabahın erken saatine alın.', 'Solan çiçekleri koparın; birçok türde yeni çiçek gelir.', 'Saksı toprağını parmağınızla kontrol edin, kuruduysa sulayın.'], why: 'Geceyi ıslak geçiren çimde mantar hastalığı riski artar. Sabah sulanan çim gün içinde kurur.' },
  { name: 'Temmuz', tasks: ['Çimi biraz daha uzun bırakın.', 'Daha seyrek ama derin sulayın.', 'Sıcak ve kurak günlerde çime gübre vermeyin.'], why: 'Uzun çim toprağı gölgeler; toprak daha yavaş kurur.' },
  { name: 'Ağustos', tasks: ['Sararan yerlerde önce sulama başlıklarını kontrol edin.', 'Çit bitkilerinin taşan uçlarını hafifçe alın.', 'Sonbaharda dikilecekleri planlayın.'], why: 'Sararmanın sık görülen nedenlerinden biri suyun eşit dağılmamasıdır. Önce suyun her yere ulaştığından emin olun.' },
  { name: 'Eylül', tasks: ['Tohumla çim ekin; yaz sonu ve sonbahar başı uygun dönemdir.', 'Yazın seyrelen çime ara ekim yapın.', 'Nergis ve sümbül soğanlarını dikmeye başlayın.'], why: 'Toprak hâlâ sıcak, hava daha serindir. Çim tohumu bu koşullarda kolay çimlenir.' },
  { name: 'Ekim', tasks: ['Yaprak döken ağaç ve çalıları dikmeye başlayın.', 'Kalan nergis ve sümbül soğanlarını dikin.', 'Çimin üstünde yaprak biriktirmeyin.'], why: 'Toprak soğuyana kadar kökler büyümeyi sürdürür. Sonbaharda dikilen ağaç bahara köklenmeye başlamış olarak girer.' },
  { name: 'Kasım', tasks: ['Don gelmeden sulama hattındaki suyu boşaltın.', 'Lale soğanlarını dikin.', 'Genç fidanların dibine malç serin; malç gövdeye değmesin.'], why: 'Boruda kalan su donunca genleşir ve boruyu çatlatabilir.' },
  { name: 'Aralık', tasks: ['Saksıları duvar dibine, rüzgârsız bir yere alın.', 'Donmuş çimin üstünde yürümeyin.', 'Pergola, zemin ve deck işlerini bahar için şimdiden planlayın.'], why: 'Bahçedeki kökleri çevrelerindeki toprak soğuktan korur. Saksıda bu koruma çok daha azdır.' },
];

/* Merak edilenler. project: cevabın altında önerilen proje (slug) */
const QUESTIONS = [
  { q: 'Çimim neden hep aynı yerden sararıyor?', a: 'Sık görülen nedenler: suyun oraya yeterince ulaşmaması, sıkışmış toprak ya da altta kalan inşaat molozu. Sararan yere bir tornavida batırın; zor giriyorsa toprak sıkışmış olabilir. Sebep hastalık da olabilir, emin değilseniz fotoğrafını bize gönderin.', project: 'bahcesaray' },
  { q: 'Dikey bahçe duvara zarar verir mi?', a: 'Duvara göre planlanmış su yalıtımı ve bitkiyle duvar arasında bırakılan hava boşluğu duvarı korur. Kurulumdan sonra da sulamanın düzenli kontrol edilmesi gerekir.', project: 'yoo-dikey' },
  { q: 'Zeytin ağacı saksıda yaşar mı?', a: 'Yaşar. Bol güneş, altı delikli bir saksı ve suyu iyi süzen toprak ister. Saksı bitkilerinin en sık kaybedilme nedeni fazla sudur: toprak nemli kalsın, çamur olmasın. Sert donlarda korunmalıdır.', project: 'ethem-efendi' },
  { q: 'Rulo çime ne zaman basılır?', a: 'Genellikle iki üç hafta sonra üzerinde hafifçe yürünebilir. Köşesinden nazikçe kaldırmayı deneyin; direniyorsa kök toprağa tutunmuştur. Yoğun kullanım için dört ila altı hafta beklemek daha güvenlidir.', project: 'tecde' },
  { q: 'Pergolada neden iroko kullanılıyor?', a: 'Çürümeye karşı doğal direnci yüksek, dış mekâna uygun bir ahşaptır. Yağ ya da benzeri bir koruyucu sürülmezse zamanla gümüş grisine döner.', project: 'yoo-pergola' },
  { q: 'Küçük bahçe nasıl daha büyük görünür?', a: 'Tasarımda sık kullanılan yollar: bahçeyi tek bakışta göstermemek, yolu çapraz ya da kıvrımlı kurmak, bitkileri alçaktan yükseğe dizmek ve zeminde az çeşit malzeme kullanmak.', project: 'istinyepark' },
];

/* =========================================================
   MAĞAZA (fidan & çiçek satışı) — ALTYAPI HAZIR, ŞİMDİLİK KAPALI
   Açmak için: enabled: true yapın ve products listesini doldurun.
   - Menüde "Mağaza" bağlantısı kendiliğinden görünür.
   - magaza.html ürünleri listeler, sepet tarayıcıda saklanır,
     sipariş WhatsApp (SITE.whatsapp) üzerinden iletilir.
   - price: TL cinsinden sayı; null ise "Fiyat için sorun" yazar.
   ========================================================= */
const SHOP = {
  enabled: false,
  // true iken mağaza üstünde "ürünler ve fiyatlar örnektir" şeridi görünür. Gerçek ürün ve fiyatları girince false yapın.
  sampleCatalog: true,
  currency: '₺',
  categories: [
    { id: 'all', label: 'Tümü' },
    { id: 'ic-mekan', label: 'İç Mekân' },
    { id: 'dis-mekan', label: 'Dış Mekân' },
    { id: 'sukulent', label: 'Sukulent & Kaktüs' },
    { id: 'mevsimlik', label: 'Mevsimlik Çiçek' },
    { id: 'fidan', label: 'Fidan & Ağaç' },
  ],
  /* ÖDEME
     mode: 'demo'     -> ödeme SİMÜLE edilir; hiçbir yere veri gitmez, para çekilmez.
           'whatsapp' -> kartla ödeme yok; sipariş WhatsApp mesajı olarak iletilir, ödeme havale
                         veya kapıda alınır (ŞU ANKİ DURUM).
           'provider' -> canlı ödeme. Sipariş `endpoint` adresine POST edilir; sunucunuz ödeme
                         sağlayıcısında (iyzico, PayTR vb.) oturum açıp { url } döndürür ve müşteri
                         sağlayıcının güvenli ödeme sayfasına yönlenir. Kart bilgisi bu siteye
                         hiç gelmez. Ayrıntı: README.md
     Mağaza kapalıyken (enabled: false) kendi bilgisayarınızda görmek için: localhost/.../magaza.html?demo=1
     (yayındaki sitede ?demo=1 çalışmaz) */
  payment: {
    mode: 'whatsapp',
    providerName: 'iyzico',
    endpoint: '',
    methods: ['transfer', 'cod'], // 'transfer' havale/EFT, 'cod' kapıda ödeme; kartla ödeme açılınca başa 'card' eklenir
    iban: '', // havale için; canlıya alırken doldurun
  },
  // Teslimat — ÖRNEK tutarlar
  delivery: { pickup: true, fee: 150, freeOver: 1500, area: 'İstanbul içi' },
  // ÖRNEK ürünler ve ÖRNEK fiyatlar — yayına almadan önce gerçek ürün, fiyat ve stokla değiştirin.
  products: [
    { id: 'sukulent', name: 'Karışık Sukulent', category: 'sukulent', price: 120, unit: 'adet', stock: true, image: thumb('fidanlik', 10), text: 'Saksılı karışık sukulent çeşitleri.' },
    { id: 'kaktus', name: 'Kaktüs & Aloe Seçkisi', category: 'sukulent', price: 180, unit: 'adet', stock: true, image: thumb('fidanlik', 4), text: 'Az su isteyen, güneş seven türler.' },
    { id: 'begonya', name: 'Begonya', category: 'mevsimlik', price: 90, unit: 'adet', stock: true, image: thumb('fidanlik', 3), text: 'Mevsimlik, bol çiçekli.' },
    { id: 'mevsimlik-kasa', name: 'Mevsimlik Çiçek Kasası', category: 'mevsimlik', price: 600, unit: 'kasa', stock: true, image: thumb('fidanlik', 6), text: 'Karışık renkli, bordür ve saksı için.' },
    { id: 'kalatea', name: 'Kalatea', category: 'ic-mekan', price: 450, unit: 'adet', stock: true, image: thumb('fidanlik', 8), text: 'Yarı gölge seven salon bitkisi.' },
    { id: 'askili', name: 'Askılı Saksı Bitkisi', category: 'ic-mekan', price: 350, unit: 'adet', stock: true, image: thumb('fidanlik', 11), text: 'Balkon ve teras için sarkan türler.' },
    { id: 'yesillik', name: 'Dış Mekân Yeşillik', category: 'dis-mekan', price: 750, unit: 'adet', stock: false, image: thumb('fidanlik', 12), text: 'Bahçe ve teras için saksılı bitki.' },
    { id: 'zeytin', name: 'Formlu Zeytin Ağacı', category: 'fidan', price: 4500, unit: 'adet', stock: true, image: thumb('fidanlik', 5), text: 'Bonsai formlu, saksılı.' },
  ],
};
