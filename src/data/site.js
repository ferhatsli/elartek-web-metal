export const company = {
  name: 'Elartek Metal',
  fullName: 'Elartek Metal',
  tagline: 'Lazer Kesim & Abkant Büküm',
  phone: '0532 300 34 22',
  phoneHref: 'tel:+905323003422',
  phone2: '0532 300 34 22',
  phone2Href: 'tel:+905323003422',
  email: 'metal@elartek.com',
  emailHref: 'mailto:metal@elartek.com',
  address: 'Akçaburgaz Mah. Ahmet Yesevi Cad. No:35 D:22 Esenyurt İstanbul',
  addressLines: ['Akçaburgaz Mah. Ahmet Yesevi Cad. No:35 D:22', 'Esenyurt / İstanbul'],
  website: 'www.elartekmetal.com',
}

export const navLinks = [
  { label: 'Lazer Kesim', to: '/lazer-kesim' },
  { label: 'Sac Kesim Büküm', to: '/sac-kesim-bukum' },
  { label: 'Kaynak', to: '/kaynak' },
  { label: 'Giyotin', to: '/giyotin' },
  { label: 'Makineler', to: '/makina-parkurumuz' },
  { label: 'Hakkımızda', to: '/hakkimizda' },
  { label: 'İletişim', to: '/iletisim' },
]

export const footerServices = [
  { label: 'Anasayfa', to: '/' },
  { label: 'Hakkımızda', to: '/hakkimizda' },
  { label: 'Lazer Kesim', to: '/lazer-kesim' },
  { label: 'Sac Kesim Büküm', to: '/sac-kesim-bukum' },
  { label: 'Giyotin', to: '/giyotin' },
  { label: 'Kaynak', to: '/kaynak' },
  { label: 'Makine Parkurumuz', to: '/makina-parkurumuz' },
  { label: 'İletişim', to: '/iletisim' },
]

export const footerMenu = [
  { label: 'Makine Parkurumuz', to: '/makina-parkurumuz' },
  { label: 'Sac Kesim Büküm', to: '/sac-kesim-bukum' },
  { label: 'Lazer Kesim', to: '/lazer-kesim' },
  { label: 'Giyotin', to: '/giyotin' },
  { label: 'Kaynak', to: '/kaynak' },
]

// Intrinsic sizes of the service photos (width, height), for <img width/height>.
export const imageSizes = {
  '/assets/images/lazer-kesim.webp': [1200, 1200],
  '/assets/images/sac-kesim-bukum.webp': [1200, 1200],
  '/assets/images/kaynak-isleri.webp': [1200, 1200],
  '/assets/images/giyotin-kesim.webp': [1920, 1082],
}

export const homeServices = [
  { title: 'Lazer Kesim', to: '/lazer-kesim', image: '/assets/images/lazer-kesim.webp' },
  { title: 'Abkant Büküm', to: '/sac-kesim-bukum', image: '/assets/images/sac-kesim-bukum.webp' },
  { title: 'Kaynak İşleri', to: '/kaynak', image: '/assets/images/kaynak-isleri.webp' },
  { title: 'Giyotin Kesim', to: '/giyotin', image: '/assets/images/giyotin-kesim.webp' },
]

export const whyUs = [
  '6 kW FLY fiber lazer ile 30 mm’ye kadar metal kesim',
  'DURMAZLAR abkant tezgâhlarında hassas sac büküm',
  'Kesim, büküm, kaynak ve montaj tek çatı altında',
  'Esenyurt / İstanbul’da kolay ulaşılabilir atölye',
]

export const servicePages = {
  'lazer-kesim': {
    path: '/lazer-kesim',
    heroTitle: 'Lazer Kesim',
    image: '/assets/images/lazer-kesim.webp',
    sidebarTitle: 'Lazer, Abkant, Kaynak',
    heading: 'CNC Fiber Lazer Kesim Hizmeti',
    // TODO(teknik bilgi): tabla ölçüsü, malzemeye göre azami kalınlık, kesim toleransı, kabul edilen dosya formatları
    specs: [
      ['Makine', '6 kW FLY fiber lazer kesim makinesi'],
      ['Kesim kalınlığı', '30 mm’ye kadar'],
      ['Malzemeler', 'Çelik, paslanmaz çelik, alüminyum ve diğer metal alaşımları'],
      ['Üretim', 'Tekil parçadan seri üretime'],
    ],
    imageAlt: 'Fiber lazer kesim makinesinde metal sac kesimi',
    intro:
      'Lazer kesim, modern üretim süreçlerinin vazgeçilmez bir parçası olarak, yüksek hassasiyet ve kalite gerektiren işler için ideal bir çözümdür. Firmamız, lazer kesim hizmetleriyle, en karmaşık ve detaylı projelerde dahi mükemmel sonuçlar elde etmenize yardımcı olur.',
    sections: [
      {
        title: 'Hizmetimizin Özellikleri',
        items: [
          {
            lead: 'Yüksek Hassasiyet ve Kalite:',
            text: 'Gelişmiş lazer kesim makinelerimiz, milimetrenin altında hassasiyetle çalışarak en ince detayların dahi kusursuz şekilde kesilmesini sağlar.',
          },
          {
            lead: 'Geniş Malzeme Seçeneği:',
            text: 'Çelik, paslanmaz çelik, alüminyum ve diğer metal malzemelerde lazer kesim hizmeti sunuyoruz. Malzeme türüne göre özel ayarlamalar yaparak en iyi sonucu elde ediyoruz.',
          },
          {
            lead: 'Hızlı ve Ekonomik Çözümler:',
            text: 'Lazer kesim, hem hız hem de maliyet açısından avantaj sağlayarak projelerinizin en kısa sürede tamamlanmasına olanak tanır.',
          },
          {
            lead: 'Esnek Tasarım İmkanları:',
            text: 'İster karmaşık geometrik şekiller, ister sade ve şık tasarımlar olsun, lazer kesim teknolojimiz ile hayalinizdeki projeleri gerçeğe dönüştürüyoruz.',
          },
        ],
      },
      {
        title: 'Hangi Sektörlere Hitap Ediyoruz?',
        text: 'Lazer kesim hizmetlerimiz, inşaat, otomotiv, mobilya, endüstriyel üretim ve daha birçok sektöre yönelik çözümler sunar. Projelerinizin ihtiyaçlarına uygun olarak, küçük veya büyük ölçekli üretimlerde aynı kalite standardını sağlar.',
      },
      {
        title: 'Neden Bizi Tercih Etmelisiniz?',
        tight: true,
        items: [
          { lead: 'Deneyimli Ekip:', text: 'Alanında uzman ekibimiz, projeleriniz için en uygun çözümü sunar.' },
          { lead: 'Güvenilir Teslimat:', text: 'İşlerinizi zamanında ve eksiksiz teslim ederiz.' },
          {
            lead: 'Teknolojik Altyapı:',
            text: 'En yeni teknolojilerle donatılmış makinelerimizle, sektörün gereksinimlerini karşılarız.',
          },
        ],
      },
    ],
    closing:
      'Lazer kesim projeleriniz için kaliteli, hızlı ve güvenilir bir çözüm arıyorsanız, bizimle iletişime geçebilirsiniz. İhtiyaçlarınıza özel çözümlerimizle her zaman yanınızdayız!',
  },

  'sac-kesim-bukum': {
    path: '/sac-kesim-bukum',
    heroTitle: 'CNC Sac Kesim ve Büküm',
    image: '/assets/images/sac-kesim-bukum.webp',
    sidebarTitle: 'Lazer, Abkant, Kaynak',
    heading: 'İstanbul’da CNC Sac Kesim ve Abkant Büküm',
    // TODO(teknik bilgi): abkant tonajı, azami büküm boyu, büküm toleransı
    specs: [
      ['Büküm makineleri', 'DURMAZLAR CNC abkant tezgâhları'],
      ['Kesim', 'Fiber lazer ve giyotin kesim'],
      ['Malzemeler', 'Çelik, paslanmaz çelik, alüminyum'],
      ['Hassasiyet', 'Malzemeye özgü ‘k’ faktörüne göre hesaplanan büküm'],
    ],
    imageAlt: 'Abkant büküm tezgâhında sac büküm işlemi',
    intro:
      'Sac kesim ve büküm hizmetlerimiz, endüstriyel üretimden mimariye kadar geniş bir yelpazede çözüm sunarak, projelerinize değer katmayı amaçlar. Modern teknolojilerle donatılmış tesisimizde, yüksek hassasiyet ve kalite standartlarında üretim gerçekleştiriyoruz.',
    sections: [
      {
        title: 'Sac Kesim Hizmetleri',
        text: 'Sac kesim hizmetlerimizde, çelik, paslanmaz çelik, alüminyum ve diğer metal malzemeler üzerinde çalışarak projelerinize özel çözümler sunuyoruz.',
        items: [
          {
            lead: 'Hassasiyet ve Kalite:',
            text: 'Sac kesim işlemlerimizde en küçük detaylara kadar titizlikle çalışarak, projenizin gereksinimlerini en iyi şekilde karşılıyoruz.',
          },
          {
            lead: 'Özel Kesim Çözümleri:',
            text: 'Farklı kalınlıklarda ve ölçülerde sac malzemelerinizi projeye uygun şekilde kesiyoruz.',
          },
          {
            lead: 'Hızlı ve Güvenilir İşlemler:',
            text: 'İleri teknoloji makinelerimiz sayesinde işleriniz hızlı ve güvenilir bir şekilde tamamlanır.',
          },
        ],
      },
      {
        title: 'Sac Büküm Hizmetleri',
        text: 'Sac büküm hizmetlerimizle, malzemelerinizi projelerinizin ihtiyaçlarına uygun şekilde şekillendiriyoruz.',
        items: [
          {
            lead: 'Yüksek Hassasiyet:',
            text: 'Abkant büküm makinelerimiz sayesinde, en karmaşık şekiller dahi kolayca oluşturulur.',
          },
          {
            lead: 'Farklı Malzeme Türleri:',
            text: 'Çelikten alüminyuma kadar birçok farklı malzeme üzerinde yüksek hassasiyetle büküm işlemleri gerçekleştiriyoruz.',
          },
          {
            lead: 'Özel Tasarımlar:',
            text: 'Projenizin ihtiyaçlarına uygun, istenilen forma sahip sac malzemeler üretiyoruz.',
          },
        ],
      },
      {
        title: 'Hangi Sektörlere Hitap Ediyoruz?',
        text: 'Sac kesim ve büküm hizmetlerimiz; inşaat, otomotiv, mobilya, makine imalatı, endüstriyel ekipman ve daha birçok sektör için özel çözümler sunar. Küçük ölçekli projelerden seri üretime kadar her ihtiyaca cevap verecek şekilde tasarlanmıştır.',
      },
      {
        title: 'Neden Bizi Tercih Etmelisiniz?',
        tight: true,
        items: [
          { lead: 'Deneyimli Kadro:', text: 'Uzman ekibimiz, projelerinizi titizlikle yönetir.' },
          { lead: 'Gelişmiş Teknoloji:', text: 'Modern ekipmanlarımızla kusursuz sonuçlar sunarız.' },
          {
            lead: 'Müşteri Odaklı Yaklaşım:',
            text: 'İhtiyaçlarınıza en uygun çözümleri zamanında ve bütçe dostu olarak sağlarız.',
          },
        ],
      },
    ],
    closing:
      'Sac kesim ve büküm projeleriniz için profesyonel ve güvenilir bir çözüm arıyorsanız, bizimle iletişime geçin. Projelerinizi hayata geçirmek için her zaman yanınızdayız!',
  },

  kaynak: {
    path: '/kaynak',
    heroTitle: 'Kaynak İşleri',
    image: '/assets/images/kaynak-isleri.webp',
    sidebarTitle: 'Lazer, Abkant, Kaynak',
    heading: 'MIG, TIG, Gaz Altı ve Argon Kaynak Hizmetleri',
    specs: [
      ['Kaynak yöntemleri', 'MIG, TIG (argon), gaz altı, ark ve punta kaynak'],
      ['Malzemeler', 'Çelik, paslanmaz çelik, alüminyum'],
      ['Uygulama', 'Teknik resimdeki kaynak direktiflerine uygun imalat'],
      ['Ek hizmet', 'Kaynak sonrası montaj, mamul veya yarı mamul teslim'],
    ],
    imageAlt: 'Metal konstrüksiyon üzerinde kaynak işçiliği',
    intro:
      'Firmamız, kaynak işlemleri konusunda uzmanlaşmış bir ekip ve modern teknolojilerle, projelerinizin dayanıklılık, estetik ve fonksiyonellik gereksinimlerini karşılamayı hedeflemektedir. Çelik, paslanmaz çelik, alüminyum ve diğer metal malzemelerde yüksek kaliteli kaynak çözümleri sunarak sektörde fark yaratıyoruz.',
    sections: [
      {
        title: 'Kaynak Hizmetlerimizin Özellikleri',
        items: [
          {
            lead: 'Farklı Kaynak Türleri:',
            text: 'Projenizin ihtiyaçlarına uygun olarak MIG, TIG, ark kaynağı ve gaz altı kaynak gibi çeşitli kaynak tekniklerini kullanıyoruz. Her proje için doğru yöntemi seçerek en iyi sonucu elde ediyoruz.',
          },
          {
            lead: 'Hassasiyet ve Güvenilirlik:',
            text: 'Kaynak işlemlerimizde, estetik ve sağlamlığı bir arada sunan yüksek hassasiyetli bir işçilik sağlıyoruz. Malzemeler arasında güçlü bağlantılar oluşturuyor ve uzun ömürlü çözümler üretiyoruz.',
          },
          {
            lead: 'Geniş Uygulama Alanı:',
            text: 'İnşaat, otomotiv, endüstriyel ekipman üretimi, makine parçaları ve dekoratif ürünler gibi birçok alanda kaynak hizmeti sunuyoruz.',
          },
          {
            lead: 'Modern Teknoloji:',
            text: 'İleri teknoloji kaynak makinelerimizle projelerinizi hızlı, ekonomik ve kaliteli bir şekilde tamamlıyoruz.',
          },
        ],
      },
      {
        title: 'Neden Bizi Tercih Etmelisiniz?',
        tight: true,
        items: [
          {
            lead: 'Deneyimli Ekip:',
            text: 'Alanında uzman kaynak ekibimiz, projenizin her aşamasında profesyonel çözümler sunar.',
          },
          {
            lead: 'Kalite Odaklı Çalışma:',
            text: 'En yüksek standartlarda, güvenli ve dayanıklı kaynak işlemleri gerçekleştiriyoruz.',
          },
          {
            lead: 'Hızlı ve Zamanında Teslimat:',
            text: 'Projelerinizi tam zamanında ve sorunsuz şekilde teslim ediyoruz.',
          },
        ],
      },
    ],
    closing:
      'Kaynak hizmetlerimiz, işinizin ihtiyaçlarına göre özelleştirilebilir ve her ölçekten projeye uygun olarak sunulur. Kaliteli ve güvenilir bir kaynak hizmeti arıyorsanız, bizimle iletişime geçebilir, projelerinizi güvenle teslim edebilirsiniz!',
  },

  giyotin: {
    path: '/giyotin',
    heroTitle: 'Giyotin Kesim',
    image: '/assets/images/giyotin-kesim.webp',
    sidebarTitle: 'Lazer, Abkant, Kaynak',
    heading: 'Hassas Giyotin Sac Kesim Hizmeti',
    // TODO(teknik bilgi): giyotin makas kesim boyu ve azami kalınlık
    specs: [
      ['Malzemeler', 'Çelik, paslanmaz çelik, alüminyum sac levhalar'],
      ['Ölçüler', 'Farklı kalınlık ve ölçülerde düz kesim'],
      ['Üretim', 'Küçük partilerden seri üretime'],
    ],
    imageAlt: 'Giyotin makas ile sac levha kesimi',
    intro:
      'Giyotin kesim hizmetimiz, metal işleme süreçlerinde hız ve hassasiyet gerektiren projeler için mükemmel bir çözümdür. Modern giyotin kesim makinelerimizle, farklı kalınlık ve ölçülerdeki metal levhaları en doğru şekilde keserek projelerinize uygun hale getiriyoruz.',
    sections: [
      {
        title: 'Hizmetimizin Özellikleri',
        items: [
          {
            lead: 'Yüksek Kesim Hassasiyeti:',
            text: 'Giyotin kesim makinelerimiz, malzeme yüzeyinde pürüzsüz ve düzgün bir kesim sağlayarak en hassas sonuçları sunar.',
          },
          {
            lead: 'Geniş Malzeme Çeşitliliği:',
            text: 'Çelik, paslanmaz çelik, alüminyum gibi farklı metallerde yüksek performansla çalışıyoruz. Malzemenin özelliklerine göre kesim işlemini özelleştiriyoruz.',
          },
          {
            lead: 'Hızlı ve Verimli Çözümler:',
            text: 'Seri üretimden küçük ölçekli projelere kadar, tüm işleriniz için hızlı ve güvenilir kesim hizmeti sunuyoruz.',
          },
          {
            lead: 'Farklı Kalınlık ve Ölçülere Uygunluk:',
            text: 'Çeşitli kalınlık ve boyutlardaki sac levhaları, projelerinizin ihtiyaçlarına göre en uygun şekilde kesiyoruz.',
          },
        ],
      },
      {
        title: 'Hangi Sektörlere Hitap Ediyoruz?',
        text: 'Giyotin kesim hizmetlerimiz; inşaat, otomotiv, mobilya üretimi, endüstriyel ekipman imalatı ve daha birçok sektör için özelleştirilmiş çözümler sunar. Hem küçük ölçekli hem de seri üretim projelerde yüksek kalite standartlarımızı koruyoruz.',
      },
      {
        title: 'Neden Bizi Tercih Etmelisiniz?',
        tight: true,
        items: [
          {
            lead: 'Uzman Kadro:',
            text: 'Deneyimli ekibimiz, kesim işlemlerinizde profesyonel destek sağlar.',
          },
          {
            lead: 'Modern Teknoloji:',
            text: 'Yeni nesil makinelerimizle, projelerinize en uygun ve ekonomik çözümleri sunarız.',
          },
          {
            lead: 'Zamanında Teslimat:',
            text: 'İşlerinizi söz verdiğimiz sürede ve kusursuz bir şekilde teslim ederiz.',
          },
        ],
      },
    ],
    closing:
      'Projeniz için kaliteli, hızlı ve hassas giyotin kesim çözümleri arıyorsanız, bizimle iletişime geçebilirsiniz. Giyotin kesim ihtiyaçlarınızda her zaman yanınızdayız!',
  },
}

export const aboutParagraphs = [
  [
    { text: 'Eski adıyla ', strong: false },
    { text: '3A Lazer', strong: true },
    { text: ' olarak bilinen firmamız, Elartek iştiraki olarak ', strong: false },
    { text: 'Elartek Metal', strong: true },
    {
      text: ' adıyla Esenyurt / İstanbul’daki atölyemizde lazer kesim, abkant büküm, kaynak ve giyotin kesim hizmeti vermeye devam etmektedir.',
      strong: false,
    },
  ],
  [
    { text: 'Firmamız, ', strong: false },
    { text: 'lazer kesim', strong: true },
    { text: ' ve ', strong: false },
    { text: 'abkant büküm', strong: true },
    {
      text: ' hizmetlerinde sektörün öncüsü olma hedefiyle yola çıkmıştır. Modern teknolojilerle donatılmış üretim tesisimiz ve alanında uzman ekibimizle, müşterilerimize en kaliteli ve hassas çözümleri sunmayı amaçlıyoruz.',
      strong: false,
    },
  ],
  [
    {
      text: 'Lazer kesim hizmetlerimizde, en karmaşık ve detaylı projelerde dahi yüksek hassasiyetle çalışarak beklentilerinizi karşılıyoruz. Çelik, paslanmaz çelik, alüminyum ve daha birçok malzeme üzerinde gerçekleştirdiğimiz kesim işlemlerinde, hem hızlı hem de ekonomik çözümler sunuyoruz.',
      strong: false,
    },
  ],
  [
    { text: 'Abkant büküm', strong: true },
    {
      text: ' hizmetlerimizle, çeşitli ölçü ve kalınlıklarda malzemeleri istenilen forma getiriyor, projeleriniz için özel ve kaliteli çözümler üretiyoruz. Tüm üretim süreçlerimizde müşteri taleplerine uygun, esnek ve güvenilir bir iş modeli benimsemekteyiz.',
      strong: false,
    },
  ],
  [
    {
      text: 'Müşteri memnuniyetini temel ilke olarak benimseyen firmamız, projelerinizi tam zamanında ve kusursuz şekilde teslim etmek için çalışmaktadır. Kaliteyi, güvenilirliği ve yenilikçiliği bir araya getirerek, iş ortaklarımızla uzun vadeli ilişkiler kurmayı hedefliyoruz.',
      strong: false,
    },
  ],
  [
    {
      text: 'Siz de lazer kesim ve abkant büküm ihtiyaçlarınızda profesyonel ve yenilikçi çözümler arıyorsanız, bizimle iletişime geçebilir ve projelerinizi güvenle teslim edebilirsiniz.',
      strong: false,
    },
  ],
]

export const workshops = [
  {
    title: 'Lazer Kesim Atölyesi',
    lines: ['30 mm’ye kadar tüm ölçülerde, çeşitli alaşımlarda', 'sorunsuz metal kesim kabiliyeti.'],
    strong: '6 kW FLY Lazer',
  },
  {
    title: 'Kaynak Atölyesi',
    lines: [
      'Bünyemizde bulunan punta, gaz altı ve argon kaynaklarıyla',
      'teknik resimlerdeki kaynak direktiflerine uygun',
      'operasyon yapılabilmektedir.',
    ],
    strong: '',
  },
  {
    title: 'Büküm Atölyesi',
    lines: [
      "Tüm hassas ölçülerde ve mevcut ‘k’ faktörlerine sadık kalınarak hedeflenen büküm hassasiyeti titizlikle yakalanabilmektedir.",
    ],
    strong: 'DURMAZLAR abkant tezgâhları',
  },
  {
    title: 'Montaj Atölyesi',
    lines: [
      'Müşterilerimizin talebi doğrultusunda projelerinin ilgili kısımlarının montajı, uzman kadrolarımızca yapılmaktadır. Müşterilerimize talepleri doğrultusunda; isterlerse mamul, isterlerse yarı mamul olacak şekilde ürün hizmeti sunabilmekteyiz.',
    ],
    strong: '',
  },
]
