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
  email: '',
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

const SERVICES = [
  { title: 'Peyzaj Tasarımı & Projelendirme', text: 'Keşif, ölçü ve 3 boyutlu görsellerle bahçenizi uygulamadan önce görün.', image: img('istinyepark', 2) },
  { title: 'Bahçe Uygulama & Çim', text: 'Toprak hazırlığı, rulo çim, bitkilendirme ve otomatik sulama sistemleri.', image: thumb('bahcesaray', 6) },
  { title: 'Sert Zemin & Doğal Taş', text: 'Beton parke, doğal taş kaplama, adım taşı yolları ve bordürler.', image: thumb('ethem-efendi', 9) },
  { title: 'Ahşap Pergola & Deck', text: 'Iroko pergola, kompozit deck ve bahçe mobilyası imalatları.', image: thumb('yoo-pergola', 3) },
  { title: 'Dikey Bahçe', text: 'Yeşil duvar kurulumu, yenileme ve sulama altyapısı.', image: thumb('yoo-dikey', 12) },
  { title: 'Periyodik Bakım & Budama', text: 'Siteler ve villalar için aylık bakım, budama, gübreleme ve ilaçlama.', image: thumb('zekeriyakoy', 7) },
  { title: 'Saksı & Mekân Bitkilendirme', text: 'Ofis, showroom ve cepheler için saksılı bitki düzenlemeleri.', image: thumb('acibadem-garaj', 3) },
  { title: 'Botanik Fidanlık', text: 'Kartal’daki fidanlığımızda iç ve dış mekân bitkileri, sukulentler, mevsimlikler.', image: thumb('fidanlik', 3) },
];

const REFERENCES = [
  'İstinyePark Residence', 'Yoo İstanbul', 'Nef 96', 'Acıbadem Garaj',
  'Ethem Efendi Kahvaltı', 'Watergarden AVM', 'Bahçesaray Konakları',
  '1 Mimarlık', 'Alimoğlu Mermer', 'İnönü Kapalı Çarşı',
];

const NURSERY_IMAGES = [3, 6, 4, 10, 8, 5, 11, 12, 9, 2];

/* Giriş fotoğrafındaki noktalar (zekeriyakoy-01). x, y: fotoğrafın soldan ve üstten yüzdesi */
const HERO_SPOTS = [
  { x: 80, y: 44, title: 'Duvar gibi çit', text: 'Budarken altı üstünden biraz geniş bırakılır. Alt dallar da ışık alır, çitin dibi çıplak kalmaz.' },
  { x: 44, y: 64.5, title: 'Havuz kenarındaki ızgara', text: 'Sıçrayan suyu çime varmadan toplar. Klorlu su hep aynı yere akarsa çim önce orada sararır.' },
  { x: 25, y: 81, title: 'Adım taşlarının arası', text: 'Taşların ortasından ortasına yaklaşık 60–65 cm: bir yetişkinin adımı. Daha seyrek olsa herkes çime basardı.' },
  { x: 68, y: 84, title: 'Çimin görünmeyen yarısı', text: 'Az ve sık sulanan çimin kökü yüzeyde kalır. Seyrek ve derin sulanan çim kökünü aşağı indirir, sıcağa dayanır.' },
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
      toprak: [['Zeytin', 'Kışın da yapraklı; yaşlandıkça gövdesi güzelleşir.'], ['Lavanta', 'Kurak yazı sever, arıları çağırır.'], ['Biberiye', 'Rüzgâra dayanır, mutfağa da girer.'], ['Süs çimi', 'En hafif esintide bile hareket eder.']],
      saksi: [['Formlu zeytin', 'Suyu iyi süzülen büyük saksıda yıllarca yaşar.'], ['Lavanta', 'Sulamayı unutmanızı affeder.'], ['Sardunya', 'Güneşte aylarca çiçek açar.'], ['Sukulent', 'Suyu yaprağında saklar; dondan korunmalı.']],
    },
    yarim: {
      toprak: [['Ortanca', 'Bazı türlerinde çiçeğin rengini toprağın asitliği belirler.'], ['Japon akçaağacı', 'Öğle güneşinden korunursa sonbaharda kıpkırmızı olur.'], ['Kamelya', 'Bahçe uykudayken, kış sonunda açar.'], ['Yıldız yasemini', 'Her dem yeşil sarmaşık; yaz başında bahçeyi kokutur.']],
      saksi: [['Ortanca', 'Büyük saksı ve düzenli su ister, karşılığını bol verir.'], ['Kamelya', 'Kış sonunda açar; asitli toprağı saksıda sağlamak kolaydır.'], ['Yıldız yasemini', 'Korkuluğu birkaç yılda yeşil perdeye çevirir.'], ['Begonya', 'Yaz boyu renk verir.']],
    },
    golge: {
      toprak: [['Eğrelti otu', 'Nemli gölgede kendiliğinden çoğalır.'], ['Hosta', 'Çiçeği için değil, yaprağı için dikilir.'], ['Aukuba', 'Benekli yaprağı loş köşeyi aydınlatır.'], ['Duvar sarmaşığı', 'Toprağı örter, yabani ota yer bırakmaz.']],
      saksi: [['Aukuba', 'Benekli yaprağı loş köşeyi aydınlatır.'], ['Fatsia', 'İri yapraklarıyla küçük alana tropik hava katar.'], ['Eğrelti otu', 'Toprağı nemli kaldıkça gölgeden şikâyet etmez.'], ['Sarmaşık', 'Saksıdan sarkar, sert kenarları yumuşatır.']],
    },
  },
  care: {
    cok: 'Mevsimlik çiçeklere yer açın; emeğiniz en çok orada görünür.',
    orta: 'Otomatik sulama ve malç, işin çoğunu sizin yerinize yapar.',
    az: 'Çim yerine çakıl, deck ve yer örtücü düşünün; damla sulamayı zamanlayıcıya bağlayın.',
  },
};

/* Bahçe takvimi — Marmara iklimi. Sıra: Ocak … Aralık */
const MONTHS = [
  { name: 'Ocak', tasks: ['Don olmayan bir günde elma ve armut ağaçlarını budayın.', 'Yağmurdan sonra su biriken yerleri not edin.', 'Çıplak köklü gül ve meyve fidanlarını dikin.'], why: 'Drenaj sorunu en net kışın görülür. Ocakta göl olan köşe, yazın çimin sarardığı köşedir.' },
  { name: 'Şubat', tasks: ['Ay sonuna doğru gülleri budayın.', 'Çim biçme makinesinin bıçağını biletin.', 'Yaprak döken çalıları taşıyacaksanız son haftaları kaçırmayın.'], why: 'Kör bıçak çimi kesmez, koparır. Biçtikten sonra uçların beyazlaması bundandır.' },
  { name: 'Mart', tasks: ['Çimi tırmıklayıp havalandırın, ilk gübresini verin.', 'Sulama hattını bitkiler susamadan deneyin.', 'Kışın zarar gören dalları temizleyin.'], why: 'Leylak ve benzeri bahar çalıları tomurcuğunu geçen yazdan hazırlar. Şimdi budarsanız bu yılın çiçeğini kesersiniz.' },
  { name: 'Nisan', tasks: ['Rulo çim serin ya da cılız yerlere ek tohum atın.', 'Yeni sürgünlerde yaprak bitine bakın.', 'Toprağın üstünü malçla örtün.'], why: 'Malç toprağı serin ve nemli tutar, yabani otun ışığını keser.' },
  { name: 'Mayıs', tasks: ['Mevsimlik çiçekleri dikin.', 'Çimi düzenli biçmeye başlayın.', 'Balkon ve teras saksılarının toprağını tazeleyin.'], why: 'Tek biçimde çimin boyunun üçte birinden fazlasını almayın. Fazlası kökü zayıflatır.' },
  { name: 'Haziran', tasks: ['Sulamayı sabahın erken saatine alın.', 'Solan çiçekleri koparın, yenileri gelsin.', 'Saksıları her gün parmağınızla kontrol edin.'], why: 'Akşam sulanan çim geceyi ıslak geçirir; mantar hastalığı bunu sever.' },
  { name: 'Temmuz', tasks: ['Çimi biraz uzun bırakın, 5–6 cm yeter.', 'Seyrek ama derin sulayın.', 'Sıcakta gübre ve ilaçtan kaçının.'], why: 'Uzun çim kendi toprağını gölgeler; toprak daha geç kurur.' },
  { name: 'Ağustos', tasks: ['Sararan yerlerde önce sulama başlıklarını kontrol edin.', 'Çitin taşan uçlarını hafifçe alın.', 'Sonbaharda dikilecekleri planlayın.'], why: 'Düzgün kenarlı bir sarı leke çoğu zaman hastalık değil, suyun yetişmediği yerdir.' },
  { name: 'Eylül', tasks: ['Tohumla çim ekin; yılın en uygun dönemi.', 'Yazın yıpranan çime ara ekim yapın.', 'Lale ve nergis soğanlarını seçin.'], why: 'Toprak hâlâ sıcak, hava serin: tohum çabuk çimlenir, güneş yakmaz.' },
  { name: 'Ekim', tasks: ['Ağaç ve çalı dikimine başlayın.', 'Lale, nergis ve sümbül soğanlarını gömün.', 'Çimin üstünde yaprak bırakmayın.'], why: 'Sonbaharda dikilen ağaç kış boyunca kök salar, ilk yazına hazır girer.' },
  { name: 'Kasım', tasks: ['Don gelmeden sulama hattındaki suyu boşaltın.', 'Genç fidanların dibini malçlayın.', 'Ağaç dikimine devam edin.'], why: 'Boruda kalan su donunca genleşir. Baharda bulunan kaçakların çoğu kasımda başlar.' },
  { name: 'Aralık', tasks: ['Saksıları duvar dibine, rüzgârsız yere alın.', 'Donmuş çimin üstünde yürümeyin.', 'Pergola, zemin ve deck işlerini bahar için şimdi planlayın.'], why: 'Saksıdaki kökü koruyan toprak azdır; soğuk ona bahçedeki bitkiden çok daha çabuk ulaşır.' },
];

/* Merak edilenler. project: cevabın altında önerilen proje (slug) */
const QUESTIONS = [
  { q: 'Çimim neden hep aynı yerden sararıyor?', a: 'Sebep çoğu zaman çimde değil, altındadır: inşaattan kalan moloz, sıkışmış toprak ya da suyun yetişmediği bir köşe. Sararan yere bir tornavida batırın. Kolayca girmiyorsa kökler de giremiyordur.', project: 'bahcesaray' },
  { q: 'Dikey bahçe duvara zarar verir mi?', a: 'Doğru kurulursa vermez. Bitkiyle duvar arasında su yalıtımı ve hava boşluğu bırakılır. Asıl dikkat isteyen konu sulamadır: üst sıralar kururken alt sıralar fazla suda kalabilir.', project: 'yoo-dikey' },
  { q: 'Zeytin ağacı saksıda yaşar mı?', a: 'Yaşar; bol güneş ve suyu iyi süzen bir toprak ister. Saksıdaki zeytini susuzluktan çok fazla su bozar. İki sulama arasında toprağın üstü kurumalı.', project: 'ethem-efendi' },
  { q: 'Rulo çime ne zaman basılır?', a: 'Genellikle iki üç hafta sonra. Anlamanın kolay yolu: köşesinden hafifçe kaldırın. Direniyorsa kök toprağa tutunmuştur.', project: 'tecde' },
  { q: 'Pergolada neden iroko kullanılıyor?', a: 'Doğal yağları sayesinde neme ve çürümeye dayanıklı bir ağaçtır. Yağlanmazsa zamanla gümüş grisine döner; bu bir renk değişimidir, ahşabın zayıfladığı anlamına gelmez.', project: 'yoo-pergola' },
  { q: 'Küçük bahçe nasıl daha büyük görünür?', a: 'Tek bakışta bitmeyerek. Yolu çapraz ya da kıvrımlı kurun, bitkileri alçaktan yükseğe katmanlayın, zeminde az çeşit malzeme kullanın. Göz sonunu göremediği yeri daha büyük sanır.', project: 'istinyepark' },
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
