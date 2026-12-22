import type { Book, CategoryMeta } from '../types';

export const CATEGORY_LIST: CategoryMeta[] = [
  {
    id: 'macera',
    label: 'Macera & Hayal Gücü',
    shortLabel: 'Macera',
    accent: '#F26430',
    bgDark: '#0D263E',
    bgLight: '#FFF1EB',
    chapterEyebrow: 'BÖLÜM 01 / 04 · MACERA & HAYAL GÜCÜ',
    chapterTitle: 'Haritalar, gizemler ve cesur kahramanlar',
    chapterSubtitle:
      'Çikolata fabrikalarından define adalarına, gizli geçitlerden zaman yolculuklarına: sayfayı çevirdiğin anda yeni bir dünya açılır.',
  },
  {
    id: 'bilim',
    label: 'Bilim, Uzay & Robotlar',
    shortLabel: 'Bilim & Uzay',
    accent: '#38BDF8',
    bgDark: '#0A1931',
    bgLight: '#ECFAFF',
    chapterEyebrow: 'BÖLÜM 02 / 04 · BİLİM, UZAY & ROBOTLAR',
    chapterTitle: 'Yıldızlara uzanan merak yolculuğu',
    chapterSubtitle:
      'Kara delikler, vahşi doğada hayatta kalan robotlar ve dinozorlar çağı. Merak eden her çocuk bir kâşiftir.',
  },
  {
    id: 'mizah',
    label: 'Mizah & Mahalle Hikâyeleri',
    shortLabel: 'Mizah',
    accent: '#F5B841',
    bgDark: '#3E1C12',
    bgLight: '#FEF7E6',
    chapterEyebrow: 'BÖLÜM 03 / 04 · MİZAH & MAHALLE HİKÂYELERİ',
    chapterTitle: 'Kahkahalarla okunan rengârenk sayfalar',
    chapterSubtitle:
      'Kral Şakir’in çılgın maceraları, abartma tozuyla şenlenen kasabalar ve gülerken düşündüren sıcacık çocuk öyküleri.',
  },
  {
    id: 'doga',
    label: 'Doğa & Hayvan Dostlar',
    shortLabel: 'Doğa',
    accent: '#34D399',
    bgDark: '#0A2E23',
    bgLight: '#ECFDF5',
    chapterEyebrow: 'BÖLÜM 04 / 04 · DOĞA & ZAMANSIZ KLASİKLER',
    chapterTitle: 'Kalbe dokunan, hiç eskimeyen dostluklar',
    chapterSubtitle:
      'Martıya uçmayı öğreten kedi, zeki tilki, Küçük Prens ve Pinokyo: nesilden nesile aktarılan unutulmaz hikâyeler.',
  },
  {
    id: 'klasik',
    label: 'Zamansız Klasikler',
    shortLabel: 'Klasikler',
    accent: '#E07A5F',
    bgDark: '#211B24',
    bgLight: '#FDF2F0',
    chapterEyebrow: 'ZAMANSIZ KLASİKLER',
    chapterTitle: 'Büyürken yanından ayırmayacağın başyapıtlar',
    chapterSubtitle:
      'Her yaşta yeniden okunabilecek, kalbi büyüten dünya ve Türk çocuk edebiyatı klasikleri.',
  },
];

export const CATEGORY_MAP: Record<string, CategoryMeta> = Object.fromEntries(
  CATEGORY_LIST.map((c) => [c.id, c])
);

export const BOOKS: Book[] = [
  // --- MACERA & HAYAL GÜCÜ ---
  {
    id: 'charlie-cikolata',
    title: "Charlie'nin Çikolata Fabrikası",
    author: 'Roald Dahl',
    publisher: 'Can Çocuk',
    ageRange: '8+',
    pageCount: 208,
    category: 'macera',
    tags: ['Fantastik', 'Çikolata', 'Sürpriz', 'Dünya Klasiği'],
    summary:
      'Yoksul ama sevgi dolu bir ailede büyüyen Charlie Bucket, Willy Wonka’nın gizemli çikolata fabrikasına giriş sağlayan beş Altın Bilet’ten birini bulur ve akıl almaz bir tur başlar.',
    whyRecommended:
      'Hayal gücünü uçururken açgözlülük yerine nezaket, merak ve aile sevgisinin değerini eğlenceli bir dille hissettirir.',
    coverUrl: './covers/charlie-cikolata.jpg',
    accentColor: '#F26430',
  },
  {
    id: 'matilda',
    title: 'Matilda',
    author: 'Roald Dahl',
    publisher: 'Can Çocuk',
    ageRange: '8+',
    pageCount: 240,
    category: 'macera',
    tags: ['Kitap Sevgisi', 'Zekâ', 'Cesaret', 'Okul'],
    summary:
      'Henüz beş yaşındayken kütüphanedeki tüm kitapları okuyan zeki Matilda, onu anlamayan ailesine ve katı okul müdürüne karşı zekâsı ve sıra dışı yetenekleriyle mücadele eder.',
    whyRecommended:
      'Kitap okumanın insana nasıl süper güçler kazandırdığını gösteren, okuma sevgisini ateşleyen en güçlü kitaplardan biri.',
    coverUrl: './covers/matilda.jpg',
    accentColor: '#E85D04',
  },
  {
    id: 'koca-sevimli-dev',
    title: 'Koca Sevimli Dev (BFG)',
    author: 'Roald Dahl',
    publisher: 'Can Çocuk',
    ageRange: '8+',
    pageCount: 224,
    category: 'macera',
    tags: ['Rüyalar', 'Dostluk', 'Fantastik'],
    summary:
      'Küçük Sophie, geceleri çocukların odalarına güzel rüyalar üfleyen dev dostuyla tanışır. İkili, kötü devleri durdurmak için büyük bir plan yapar.',
    whyRecommended:
      'Önyargıları yıkan, yeni kelimelerle oynamayı sevdiren ve cesur bir dostluğu anlatan masalsı bir macera.',
    coverUrl: './covers/koca-sevimli-dev.jpg',
    accentColor: '#D97706',
  },
  {
    id: 'afacan-besler-define',
    title: 'Afacan Beşler: Define Adasında',
    author: 'Enid Blyton',
    publisher: 'Artemis Çocuk',
    ageRange: '8+',
    pageCount: 192,
    category: 'macera',
    tags: ['Gizem', 'Dedektiflik', 'Ada', 'Köpek'],
    summary:
      'Julian, Dick, Anne, kuzenleri George ve sadık köpekleri Timmy, Kirrin Adası’nda batık bir geminin haritasını bulur. Hazineye kötü niyetli adamlardan önce ulaşmaları gerekir.',
    whyRecommended:
      '8 yaş için tempo, ekip çalışması ve gizem çözme duygusunu mükemmel veren efsanevi macera serisinin ilk kitabı.',
    coverUrl: './covers/afacan-besler-define.jpg',
    accentColor: '#EA580C',
  },
  {
    id: 'yasasin-c-harfi',
    title: 'Yaşasın Ç Harfi Kardeşliği!',
    author: 'Behiç Ak',
    publisher: 'Günışığı Kitaplığı',
    ageRange: '8+',
    pageCount: 152,
    category: 'macera',
    tags: ['Türk Edebiyatı', 'Arkadaşlık', 'İcat', 'İstanbul'],
    summary:
      'Ali’nin kurduğu “Ç Harfi Kardeşliği” kulübü, mahalledeki küçük bir fikirden kocaman bir dayanışma ve üretim macerasına dönüşür.',
    whyRecommended:
      'Behiç Ak’ın akıcı Türkçesi ve çizimleriyle çocuklara girişimcilik, paylaşım ve yaratıcı düşünme ilhamı verir.',
    coverUrl: './covers/yasasin-c-harfi.jpg',
    accentColor: '#F26430',
  },
  {
    id: 'sakiz-sardunya',
    title: 'Sakız Sardunya',
    author: 'Elif Şafak',
    publisher: 'Doğan Egmont',
    ageRange: '8+',
    pageCount: 120,
    category: 'macera',
    tags: ['Hayal Gücü', 'Dünya Küresi', 'Keşif'],
    summary:
      'İsmini sevmediği için biraz kırgın olan Sakız Sardunya, bir gün dönen gizemli bir dünya küresi sayesinde bambaşka kıtalara ve hikâyelere yolculuk eder.',
    whyRecommended:
      'Kendi farklılıklarını sevmeyi, meraklı olmayı ve dünyayı keşfetme arzusunu besleyen sıcak bir Türk çocuk romanı.',
    coverUrl: './covers/sakiz-sardunya.jpg',
    accentColor: '#E11D48',
  },
  {
    id: 'momo',
    title: 'Momo',
    author: 'Michael Ende',
    publisher: 'Pegasus Yayınları',
    ageRange: '9+',
    pageCount: 304,
    category: 'macera',
    tags: ['Zaman', 'Felsefe', 'Dostluk', 'Büyük Macera'],
    summary:
      'İnsanları gerçekten dinleyebilen küçük kız Momo, şehrin zamanını çalan Duman Adamlar’a karşı kaplumbağa Kassiopeia ile birlikte unutulmaz bir yolculuğa çıkar.',
    whyRecommended:
      'Birlikte bölüm bölüm okumak için harika; ekran ve telaş çağında zamanın ve oyun oynamanın kıymetini anlatır.',
    coverUrl: './covers/momo.jpg',
    accentColor: '#C2410C',
  },

  // --- BİLİM, UZAY & ROBOTLAR ---
  {
    id: 'vahsi-robot',
    title: 'Vahşi Robot',
    author: 'Peter Brown',
    publisher: 'Timaş Çocuk',
    ageRange: '8+',
    pageCount: 288,
    category: 'bilim',
    tags: ['Robot', 'Doğa', 'Hayatta Kalma', 'Duygular'],
    summary:
      'Fırtına sonrası ıssız bir adaya düşen Roz adlı robot, ormandaki hayvanları gözlemleyerek doğaya uyum sağlamayı ve küçük bir kaz yavrusuna annelik yapmayı öğrenir.',
    whyRecommended:
      'Kısa bölümleriyle 8 yaşın tek nefeste okuyabileceği, teknoloji ile doğa ve empati arasında köprü kuran modern bir klasik.',
    coverUrl: './covers/vahsi-robot.jpg',
    accentColor: '#38BDF8',
  },
  {
    id: 'george-evrenin-anahtari',
    title: "George'un Evrene Açılan Gizli Anahtarı",
    author: 'Lucy & Stephen Hawking',
    publisher: 'Doğan Egmont',
    ageRange: '8+',
    pageCount: 312,
    category: 'bilim',
    tags: ['Uzay', 'Kara Delikler', 'Bilim Kurgu', 'Gezegenler'],
    summary:
      'George, bilim insanı komşusu Eric ve süper bilgisayar Cosmos sayesinde uzaya açılan kapıdan geçip gezegenler ve kara delikler arasında soluksuz bir maceraya atılır.',
    whyRecommended:
      'Gerçek astrofizik bilgilerini heyecanlı bir çocuk romanının içine ustaca gizler; uzaya meraklı çocuklar bayılır.',
    coverUrl: './covers/george-evrenin-anahtari.jpg',
    accentColor: '#0284C7',
  },
  {
    id: 'sihirli-agac-evi-1',
    title: 'Sihirli Ağaç Evi 1: Dinozorlar Vadisinde',
    author: 'Mary Pope Osborne',
    publisher: 'Altın Kitaplar',
    ageRange: '7+',
    pageCount: 80,
    category: 'bilim',
    tags: ['Dinozorlar', 'Zaman Yolculuğu', 'Seri Kitap'],
    summary:
      'Jack ve Annie ormanda kitaplarla dolu gizemli bir ağaç evi bulur. Kitaplardan birine dokundukları anda kendilerini milyonlarca yıl önceki dinozorlar çağında bulurlar.',
    whyRecommended:
      'Hızlı okunan, bol aksiyonlu ve tarih-bilim merakını tetikleyen harika bir başlangıç serisi.',
    coverUrl: './covers/sihirli-agac-evi-1.jpg',
    accentColor: '#0EA5E9',
  },
  {
    id: 'kasif-bilgin-uzay',
    title: 'Kâşif Bilgin - Uzay',
    author: 'Şebnem Güler Karacan',
    publisher: 'Timaş Çocuk',
    ageRange: '7+',
    pageCount: 80,
    category: 'bilim',
    tags: ['Güneş Sistemi', 'Astronomi', 'Türkçe Seri'],
    summary:
      'Meraklı Kâşif Bilgin ile Güneş Sistemi’nden yıldızlara, uydulardan astronotların günlük yaşamına uzanan eğlenceli bir uzay rehberi.',
    whyRecommended:
      'Soru-cevap ve görsel anlatımıyla 7–9 yaş arası çocukların kendi başına keyifle okuyabileceği Türkçe bilim kitabı.',
    coverUrl: './covers/kasif-bilgin-uzay.svg',
    accentColor: '#38BDF8',
  },
  {
    id: 'uzay-ansiklopedisi',
    title: 'Görsel Uzay Ansiklopedisi',
    author: 'DK / TÜBİTAK Popüler Bilim',
    publisher: 'TÜBİTAK Yayınları',
    ageRange: '7+',
    pageCount: 128,
    category: 'bilim',
    tags: ['Ansiklopedi', 'Gezegenler', 'Roketler', 'Görsel'],
    summary:
      'Güneş Sistemi, galaksiler, uzay istasyonları ve gezegenlerin yapısını büyüleyici fotoğraflar ve anlaşılır bilgilerle tanıtan başvuru kitabı.',
    whyRecommended:
      'Akşamları baba-oğul birlikte sayfalarını karıştırıp “Bu gezegende ne kadar ağır olurduk?” sohbetleri açmak için birebir.',
    coverUrl: './covers/uzay-ansiklopedisi.jpg',
    accentColor: '#0369A1',
  },

  // --- MİZAH & MAHALLE HİKÂYELERİ ---
  {
    id: 'kral-sakir-1',
    title: 'Kral Şakir 1: Tek Kişilik Dev Orkestra!',
    author: 'Varol Yaşaroğlu',
    publisher: 'Eksik Parça Çocuk',
    ageRange: '7+',
    pageCount: 176,
    category: 'mizah',
    tags: ['Komik', 'Çizgi Roman', 'Aile', 'Türkçe'],
    summary:
      'Şakir, babası Remzi, Fil Necati ve Canan’ın gündelik olayları bir anda kahkaha dolu, absürt bir maceraya dönüştürdüğü bol resimli ilk kitap.',
    whyRecommended:
      'Okuma alışkanlığını hızlandırmak için süper etkili: bol illüstrasyon, tanıdık espriler ve yüksek okuma motivasyonu.',
    coverUrl: './covers/kral-sakir-1.jpg',
    accentColor: '#F5B841',
  },
  {
    id: 'kral-sakir-macera',
    title: 'Kral Şakir 2: Macera Devam Ediyor!',
    author: 'Varol Yaşaroğlu',
    publisher: 'Eksik Parça Çocuk',
    ageRange: '7+',
    pageCount: 176,
    category: 'mizah',
    tags: ['Komik', 'Fil Necati', 'Seri Kitap'],
    summary:
      'Fil Necati’nin bitmeyen sürprizleri ve Şakir’in okul-mahalle maceraları ikinci kitapta hız kesmeden, bol kahkahayla devam ediyor.',
    whyRecommended:
      'İlk kitabı seven çocukların “Bir tane daha!” diyerek sayfaları kendi isteğiyle çevirmesini sağlar.',
    coverUrl: './covers/kral-sakir-macera.jpg',
    accentColor: '#EAB308',
  },
  {
    id: 'abartma-tozu',
    title: 'Abartma Tozu',
    author: 'Şermin Yaşar',
    publisher: 'Taze Kitap',
    ageRange: '8+',
    pageCount: 192,
    category: 'mizah',
    tags: ['Türk Edebiyatı', 'Kasaba', 'Mizah', 'Düşündürücü'],
    summary:
      'Küçük bir kasabada herkes bir anda her şeyi abartmaya başlar! Bu tuhaf salgının sebebini ise sadece gözlemci bir çocuk çözebilir.',
    whyRecommended:
      'Günümüz tüketim ve abartma alışkanlıklarını çocukların kahkahalarla anlayacağı bir mizahla ele alır.',
    coverUrl: './covers/abartma-tozu.jpg',
    accentColor: '#F59E0B',
  },
  {
    id: 'postayla-gelen-deniz-kabugu',
    title: 'Postayla Gelen Deniz Kabuğu',
    author: 'Behiç Ak',
    publisher: 'Günışığı Kitaplığı',
    ageRange: '7+',
    pageCount: 96,
    category: 'mizah',
    tags: ['Gülümseten Öyküler', 'Mektup', 'Tatil', 'Dostluk'],
    summary:
      'Bir deniz kabuğunun posta yoluyla dolaşması, çocukların kurduğu sıcak dostlukları ve paylaşmanın güzelliğini neşeli bir hikâyeye dönüştürür.',
    whyRecommended:
      'Behiç Ak’ın “Gülümseten Öyküler” dizisinin incisi; yalın, neşeli ve bir oturuşta keyifle biten bir kitap.',
    coverUrl: './covers/postayla-gelen-deniz-kabugu.jpg',
    accentColor: '#D97706',
  },
  {
    id: 'pippi-uzuncorap',
    title: 'Pippi Uzunçorap',
    author: 'Astrid Lindgren',
    publisher: 'Pegasus Çocuk',
    ageRange: '7+',
    pageCount: 160,
    category: 'mizah',
    tags: ['Özgürlük', 'Komik', 'Dünya Klasiği'],
    summary:
      'Kızıl örgülü saçları, atı ve maymunuyla tek başına yaşayan dünyanın en güçlü kızı Pippi, komşuları Tommy ve Annika’nın hayatını eğlenceli sürprizlerle doldurur.',
    whyRecommended:
      'Çocuklara özgüven, neşe ve kalıpların dışında düşünebilme cesareti aşılayan zamansız bir kahkaha kitabı.',
    coverUrl: './covers/pippi-uzuncorap.jpg',
    accentColor: '#EA580C',
  },
  {
    id: 'saftirik-1',
    title: "Saftirik Greg'in Günlüğü 1",
    author: 'Jeff Kinney',
    publisher: 'Epsilon Yayınları',
    ageRange: '8+',
    pageCount: 224,
    category: 'mizah',
    tags: ['Günlük', 'Karikatür', 'Okul', 'Seri'],
    summary:
      'Greg Heffley, okulda başına gelen komik olayları, arkadaşlık maceralarını ve aile içi atışmalarını karikatürlerle süslediği günlüğüne yazar.',
    whyRecommended:
      'Günlük formatı ve çizimleri sayesinde uzun metinlerden çekinen çocuklara bile kitap okuma ve günlük tutma hevesi verir.',
    coverUrl: './covers/saftirik-1.jpg',
    accentColor: '#F59E0B',
  },

  // --- DOĞA & HAYVAN DOSTLAR ---
  {
    id: 'yaman-tilki',
    title: 'Yaman Tilki',
    author: 'Roald Dahl',
    publisher: 'Can Çocuk',
    ageRange: '7+',
    pageCount: 104,
    category: 'doga',
    tags: ['Hayvanlar', 'Zekâ', 'Aile', 'Macera'],
    summary:
      'Üç huysuz çiftçi, zeki Bay Tilki ve ailesini yakalamak için her yolu dener; ama Bay Tilki’nin yeraltındaki dâhiyane planını hesaba katmamışlardır.',
    whyRecommended:
      'Kısa, tempolu ve çok zekice kurgulanmış; aile dayanışmasını ve kıvrak zekâyı kutlayan harika bir 7–9 yaş kitabı.',
    coverUrl: './covers/yaman-tilki.jpg',
    accentColor: '#34D399',
  },
  {
    id: 'charlotte-sevgi-agi',
    title: "Charlotte'un Sevgi Ağı",
    author: 'E. B. White',
    publisher: 'Altın Kitaplar',
    ageRange: '7+',
    pageCount: 192,
    category: 'doga',
    tags: ['Dostluk', 'Çiftlik', 'Empati', 'Klasik'],
    summary:
      'Çiftlikteki küçük domuz Wilbur’u kurtarmak için bilge örümcek Charlotte, ağına mucizevi kelimeler dokumaya başlar.',
    whyRecommended:
      'Gerçek dostluğun, kelimelerin gücünün ve doğadaki yaşam döngüsünün en zarif anlatımlarından biri.',
    coverUrl: './covers/charlotte-sevgi-agi.jpg',
    accentColor: '#10B981',
  },
  {
    id: 'martiya-ucmayi-ogreten-kedi',
    title: 'Martıya Uçmayı Öğreten Kedi',
    author: 'Luis Sepúlveda',
    publisher: 'Can Çocuk',
    ageRange: '8+',
    pageCount: 128,
    category: 'doga',
    tags: ['Çevre Bilinci', 'Söz Tutmak', 'Kedi', 'Kuş'],
    summary:
      'Liman kedisi Zorba, petrole bulanmış bir martıya verdiği sözü tutar: yumurtasına göz kulak olur, yavruyu büyütür ve ona uçmayı öğretmeye çalışır.',
    whyRecommended:
      'Sözünde durmayı, farklı olana sevgi göstermeyi ve denizleri korumanın önemini unutulmaz bir sıcaklıkla anlatır.',
    coverUrl: './covers/martiya-ucmayi-ogreten-kedi.jpg',
    accentColor: '#059669',
  },

  // --- ZAMANSIZ KLASİKLER ---
  {
    id: 'kucuk-prens',
    title: 'Küçük Prens',
    author: 'Antoine de Saint-Exupéry',
    publisher: 'Can Çocuk',
    ageRange: '8+',
    pageCount: 112,
    category: 'klasik',
    tags: ['Başyapıt', 'Dostluk', 'Gezegen', 'Felsefe'],
    summary:
      'Sahra Çölü’ne düşen bir pilot, B-612 asteroidinden gelen Küçük Prens ile tanışır. Tilki, gül ve diğer gezegenlerin hikâyesi büyümeye dair eşsiz dersler taşır.',
    whyRecommended:
      '8 yaşında ilk kez okunup 18 ve 38 yaşında yeniden keşfedilecek, her çocuğun kitaplığında olması gereken başyapıt.',
    coverUrl: './covers/kucuk-prens.jpg',
    accentColor: '#E07A5F',
  },
  {
    id: 'pinokyo',
    title: 'Pinokyo',
    author: 'Carlo Collodi',
    publisher: 'İş Bankası Kültür Yayınları',
    ageRange: '7+',
    pageCount: 160,
    category: 'klasik',
    tags: ['Masal', 'Dürüstlük', 'Macera', 'Klasik'],
    summary:
      'Geppetto Usta’nın yonttuğu tahta kukla Pinokyo, gerçek bir çocuk olabilmek için dürüstlük, sorumluluk ve cesaretle sınanan maceralar yaşar.',
    whyRecommended:
      'Doğru seçimler yapmanın ve sözünün arkasında durmanın önemini masalsı bir serüven içinde aktarır.',
    coverUrl: './covers/pinokyo.jpg',
    accentColor: '#D95D39',
  },
  {
    id: 'ezop-masallari',
    title: 'Ezop Masalları',
    author: 'Ezop',
    publisher: 'İş Bankası Kültür Yayınları',
    ageRange: '7+',
    pageCount: 128,
    category: 'klasik',
    tags: ['Fabl', 'Hayvan Masalları', 'Kısa Okuma'],
    summary:
      'Kaplumbağa ile Tavşan’dan Ağustos Böceği ile Karınca’ya, binlerce yıldır çocuklara bilgelik ve mizah taşıyan kısa hayvan masalları.',
    whyRecommended:
      'Uyku öncesi 10 dakikalık okuma seansları ve “Sence bu masal ne anlatıyor?” sohbetleri için mükemmel.',
    coverUrl: './covers/ezop-masallari.jpg',
    accentColor: '#B45309',
  },
  {
    id: 'kucuk-kara-balik',
    title: 'Küçük Kara Balık',
    author: 'Samed Behrengi',
    publisher: 'Can Çocuk',
    ageRange: '7+',
    pageCount: 64,
    category: 'klasik',
    tags: ['Cesaret', 'Merak', 'Deniz', 'Kısa Klasik'],
    summary:
      'Yaşadığı derenin sonunu merak eden Küçük Kara Balık, tüm uyarılara rağmen büyük denizi keşfetmek için cesur bir yolculuğa çıkar.',
    whyRecommended:
      'Sorgulamanın, merak etmenin ve korkulara rağmen keşfetmeye devam etmenin en sade ve etkileyici öyküsü.',
    coverUrl: './covers/kucuk-kara-balik.svg',
    accentColor: '#0F766E',
  },
  {
    id: 'simdiki-cocuklar-harika',
    title: 'Şimdiki Çocuklar Harika',
    author: 'Aziz Nesin',
    publisher: 'Nesin Yayınevi',
    ageRange: '8+',
    pageCount: 168,
    category: 'klasik',
    tags: ['Türk Klasiği', 'Mektup', 'Mizah', 'Okul'],
    summary:
      'Ahmet ve Zeynep adlı iki arkadaşın birbirine yazdığı mektuplar üzerinden, çocukların gözünden büyüklerin dünyasına yapılan zekice ve komik gözlemler.',
    whyRecommended:
      'Türk çocuk edebiyatının en eğlenceli klasiklerinden; çocukların bakış açısını ve adalet duygusunu yüceltir.',
    coverUrl: './covers/simdiki-cocuklar-harika.jpg',
    accentColor: '#DC2626',
  },
  {
    id: 'pal-sokagi',
    title: 'Pal Sokağı Çocukları',
    author: 'Ferenc Molnár',
    publisher: 'Can Çocuk',
    ageRange: '9+',
    pageCount: 216,
    category: 'klasik',
    tags: ['Dostluk', 'Cesaret', 'Takım Ruhu', 'Klasik'],
    summary:
      'Oyun alanları olan arsayı korumak için birleşen Pal Sokağı çocukları ve küçük Nemecsek’in unutulmaz dostluk ve sadakat hikâyesi.',
    whyRecommended:
      'Büyürken mutlaka tanışılması gereken; sadakat, cesaret ve takım ruhunu derinden hissettiren bir dünya klasiği.',
    coverUrl: './covers/pal-sokagi.jpg',
    accentColor: '#B91C1C',
  },
  {
    id: 'ucan-sinif',
    title: 'Uçan Sınıf',
    author: 'Erich Kästner',
    publisher: 'Can Çocuk',
    ageRange: '8+',
    pageCount: 184,
    category: 'klasik',
    tags: ['Okul', 'Arkadaşlık', 'Tiyatro', 'Klasik'],
    summary:
      'Yatılı okulda okuyan beş sıkı arkadaş, yılbaşı tiyatrosu için hazırlık yaparken hem rakip okulla hem de kendi korkularıyla yüzleşir.',
    whyRecommended:
      'Sıcacık arkadaşlık bağlarını, gerçek cesaretin ne demek olduğunu ve okul anılarını harika bir dille anlatır.',
    coverUrl: './covers/ucan-sinif.jpg',
    accentColor: '#9A3412',
  },
];
