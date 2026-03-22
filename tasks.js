// tasks.js - Tüm görevler burada tanımlanır (15 görev)
const TASKS = [
  {
    id: 1,
    title: "Sırasız Liste Açma Etiketi",
    description: "Bir sırasız liste oluşturmak için <code>&lt;ul&gt;</code> etiketini kullan. Aşağıdaki kodda eksik açılış etiketini tamamla.",
    hint: "Sırasız liste <ul> etiketi ile açılır.",
    starValue: 1,
    template: `___\n  <li>Elma</li>\n  <li>Armut</li>\n  <li>Muz</li>\n</ul>`,
    solution: `<ul>\n  <li>Elma</li>\n  <li>Armut</li>\n  <li>Muz</li>\n</ul>`,
    checkType: "dom"
  },
  {
    id: 2,
    title: "Sırasız Liste Kapama Etiketi",
    description: "Bir sırasız liste <code>&lt;/ul&gt;</code> etiketi ile kapatılır. Eksik kapama etiketini ekle.",
    hint: "Kapama etiketi / işareti içerir: &lt;/ul&gt;",
    starValue: 1,
    template: `<ul>\n  <li>Kalem</li>\n  <li>Defter</li>\n  <li>Silgi</li>\n___`,
    solution: `<ul>\n  <li>Kalem</li>\n  <li>Defter</li>\n  <li>Silgi</li>\n</ul>`,
    checkType: "dom"
  },
  {
    id: 3,
    title: "Sıralı Liste - ol",
    description: "Numaralı (sıralı) liste için <code>&lt;ol&gt;</code> etiketi kullanılır. Eksik açılış etiketini tamamla.",
    hint: "Ordered List = Sıralı Liste → yazman gereken: &lt;ol&gt;",
    starValue: 1,
    template: `___\n  <li>Birinci adım</li>\n  <li>İkinci adım</li>\n  <li>Üçüncü adım</li>\n</ol>`,
    solution: `<ol>\n  <li>Birinci adım</li>\n  <li>İkinci adım</li>\n  <li>Üçüncü adım</li>\n</ol>`,
    checkType: "dom"
  },
  {
    id: 4,
    title: "Liste Öğesi - li",
    description: "Her liste maddesi için <code>&lt;li&gt;</code> etiketi kullanılır. 'Mavi' kelimesini li etiketiyle yaz.",
    hint: "List Item = Liste Öğesi → &lt;li&gt;Mavi&lt;/li&gt;",
    starValue: 1,
    template: `<ul>\n  <li>Kırmızı</li>\n  ___Mavi___\n  <li>Yeşil</li>\n</ul>`,
    solution: `<ul>\n  <li>Kırmızı</li>\n  <li>Mavi</li>\n  <li>Yeşil</li>\n</ul>`,
    checkType: "dom"
  },
  {
    id: 5,
    title: "Başlık ile Liste",
    description: "Listenin üstüne <code>&lt;h2&gt;</code> başlığı ekle. Eksik açılış ve kapanış etiketlerini tamamla.",
    hint: "&lt;h2&gt; ikinci seviye başlık etiketidir. &lt;h2&gt;Başlık&lt;/h2&gt; şeklinde kullanılır.",
    starValue: 1,
    template: `___Meyvelerim___\n<ul>\n  <li>Çilek</li>\n  <li>Üzüm</li>\n  <li>Kiraz</li>\n</ul>`,
    solution: `<h2>Meyvelerim</h2>\n<ul>\n  <li>Çilek</li>\n  <li>Üzüm</li>\n  <li>Kiraz</li>\n</ul>`,
    checkType: "dom"
  },
  {
    id: 6,
    title: "İç İçe Liste (Nested)",
    description: "Bir liste içinde başka bir liste oluşturabilirsin. 'Hayvanlar' maddesinin içine <code>&lt;ul&gt;</code> ile alt liste ekle.",
    hint: "İç liste &lt;ul&gt; ile açılır, &lt;/ul&gt; ile kapanır. &lt;li&gt; içine yerleştirilir.",
    starValue: 2,
    template: `<ul>\n  <li>Hayvanlar\n    ___\n      <li>Kedi</li>\n      <li>Köpek</li>\n    ___\n  </li>\n  <li>Bitkiler</li>\n</ul>`,
    solution: `<ul>\n  <li>Hayvanlar\n    <ul>\n      <li>Kedi</li>\n      <li>Köpek</li>\n    </ul>\n  </li>\n  <li>Bitkiler</li>\n</ul>`,
    checkType: "dom"
  },
  {
    id: 7,
    title: "Sıralı İç İçe Liste",
    description: "Bir sırasız listenin içine sıralı liste ekle. 'Yapılacaklar' maddesinin altına <code>&lt;ol&gt;</code> ile numaralı liste ekle.",
    hint: "İç liste için &lt;ol&gt; ve &lt;/ol&gt; kullan.",
    starValue: 2,
    template: `<ul>\n  <li>Yapılacaklar\n    ___\n      <li>Ders çalış</li>\n      <li>Egzersiz yap</li>\n    ___\n  </li>\n</ul>`,
    solution: `<ul>\n  <li>Yapılacaklar\n    <ol>\n      <li>Ders çalış</li>\n      <li>Egzersiz yap</li>\n    </ol>\n  </li>\n</ul>`,
    checkType: "dom"
  },
  {
    id: 8,
    title: "type Attribute - Harf Listesi",
    description: "Sıralı listenin sayı yerine küçük harf kullanması için <code>type=\"a\"</code> attribute ekle.",
    hint: "ol etiketine type=\"a\" attribute ekle: &lt;ol type=\"a\"&gt;",
    starValue: 2,
    template: `<ol ___>\n  <li>Matematik</li>\n  <li>Türkçe</li>\n  <li>Fen</li>\n</ol>`,
    solution: `<ol type="a">\n  <li>Matematik</li>\n  <li>Türkçe</li>\n  <li>Fen</li>\n</ol>`,
    checkType: "dom"
  },
  {
    id: 9,
    title: "start Attribute",
    description: "Listenin 5'ten başlamasını istiyoruz. <code>start=\"5\"</code> attribute kullan.",
    hint: "ol etiketine start=\"5\" ekle: &lt;ol start=\"5\"&gt;",
    starValue: 2,
    template: `<ol ___>\n  <li>Beşinci madde</li>\n  <li>Altıncı madde</li>\n  <li>Yedinci madde</li>\n</ol>`,
    solution: `<ol start="5">\n  <li>Beşinci madde</li>\n  <li>Altıncı madde</li>\n  <li>Yedinci madde</li>\n</ol>`,
    checkType: "dom"
  },
  {
    id: 10,
    title: "reversed Attribute",
    description: "Liste geriye sayarak azalsın. <code>reversed</code> attribute kullan.",
    hint: "reversed attribute değer almaz, sadece 'reversed' olarak yazılır: &lt;ol reversed&gt;",
    starValue: 2,
    template: `<ol ___>\n  <li>Üçüncü</li>\n  <li>İkinci</li>\n  <li>Birinci</li>\n</ol>`,
    solution: `<ol reversed>\n  <li>Üçüncü</li>\n  <li>İkinci</li>\n  <li>Birinci</li>\n</ol>`,
    checkType: "dom"
  },
  {
    id: 11,
    title: "ul type - square",
    description: "Sırasız listenin madde işaretini kare (square) yap.",
    hint: "ul etiketine type=\"square\" ekle: &lt;ul type=\"square\"&gt;",
    starValue: 2,
    template: `<ul ___>\n  <li>Birinci</li>\n  <li>İkinci</li>\n  <li>Üçüncü</li>\n</ul>`,
    solution: `<ul type="square">\n  <li>Birinci</li>\n  <li>İkinci</li>\n  <li>Üçüncü</li>\n</ul>`,
    checkType: "dom"
  },
  {
    id: 12,
    title: "type ve start Birlikte",
    description: "Büyük harfli liste (A, B, C...) oluştur ve 3. harften (C) başlat.",
    hint: "type=\"A\" ve start=\"3\" attribute'larını birlikte kullan.",
    starValue: 3,
    template: `<ol type="A" ___>\n  <li>Üçüncü harf</li>\n  <li>Dördüncü harf</li>\n  <li>Beşinci harf</li>\n</ol>`,
    solution: `<ol type="A" start="3">\n  <li>Üçüncü harf</li>\n  <li>Dördüncü harf</li>\n  <li>Beşinci harf</li>\n</ol>`,
    checkType: "dom"
  },
  {
    id: 13,
    title: "Tarif Listesi",
    description: "Bir yemek tarifi için eksik <code>&lt;ul&gt;</code> ve <code>&lt;/ul&gt;</code> etiketlerini ekle.",
    hint: "Malzemeler listesi için &lt;ul&gt; ve &lt;/ul&gt; kullan.",
    starValue: 3,
    template: `<h2>Çay Tarifi</h2>\n<h3>Malzemeler</h3>\n___\n  <li>Su</li>\n  <li>Çay</li>\n  <li>Şeker</li>\n___\n<h3>Yapılış</h3>\n<ol>\n  <li>Suyu kaynat</li>\n  <li>Çayı demle</li>\n</ol>`,
    solution: `<h2>Çay Tarifi</h2>\n<h3>Malzemeler</h3>\n<ul>\n  <li>Su</li>\n  <li>Çay</li>\n  <li>Şeker</li>\n</ul>\n<h3>Yapılış</h3>\n<ol>\n  <li>Suyu kaynat</li>\n  <li>Çayı demle</li>\n</ol>`,
    checkType: "dom"
  },
  {
    id: 14,
    title: "Tam Sayfa Yapısı",
    description: "Bir web sayfası yapısı oluştur: h2 başlık, ul liste, sonra ol liste. Tüm eksik etiketleri tamamla.",
    hint: "Sırayla: &lt;h2&gt;&lt;/h2&gt;, &lt;ul&gt;&lt;/ul&gt;, &lt;ol&gt;&lt;/ol&gt;",
    starValue: 3,
    template: `___Hobiler___\n___\n  <li>Kitap okumak</li>\n  <li>Müzik dinlemek</li>\n  <li>Yüzmek</li>\n___\n___\n  <li>En sevdiğim: Kitap</li>\n  <li>İkinci: Müzik</li>\n___`,
    solution: `<h2>Hobiler</h2>\n<ul>\n  <li>Kitap okumak</li>\n  <li>Müzik dinlemek</li>\n  <li>Yüzmek</li>\n</ul>\n<ol>\n  <li>En sevdiğim: Kitap</li>\n  <li>İkinci: Müzik</li>\n</ol>`,
    checkType: "dom"
  },
  {
    id: 15,
    title: "🏆 BÜYÜK FİNAL: HTML Liste Ustası!",
    description: "Son görev! Tüm öğrendiklerini kullan: <code>h2</code>, <code>ul</code>, <code>ol</code>, <code>li</code> ve iç içe liste. Tüm eksik etiketleri tamamla!",
    hint: "Önce &lt;h2&gt;&lt;/h2&gt;, sonra &lt;ul&gt; aç, içine &lt;li&gt; ve iç &lt;ul&gt;&lt;/ul&gt; yerleştir, en sonda &lt;/ul&gt; kapat.",
    starValue: 5,
    template: `___HTML Etiket Rehberi___\n___\n  <li>Liste Etiketleri\n    <ol type="A">\n      <li>ul - sırasız liste</li>\n      <li>ol - sıralı liste</li>\n      <li>li - liste öğesi</li>\n    </ol>\n  </li>\n  <li>Başlık Etiketleri\n    ___\n      <li>h1 - en büyük</li>\n      <li>h2 - orta</li>\n    ___\n  </li>\n___`,
    solution: `<h2>HTML Etiket Rehberi</h2>\n<ul>\n  <li>Liste Etiketleri\n    <ol type="A">\n      <li>ul - sırasız liste</li>\n      <li>ol - sıralı liste</li>\n      <li>li - liste öğesi</li>\n    </ol>\n  </li>\n  <li>Başlık Etiketleri\n    <ul>\n      <li>h1 - en büyük</li>\n      <li>h2 - orta</li>\n    </ul>\n  </li>\n</ul>`,
    checkType: "dom"
  }
];
