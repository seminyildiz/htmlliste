// quiz.js - Test soruları
const QUIZ_QUESTIONS = [
  {
    id: 1,
    question: "HTML'de sırasız liste (madde işaretli) oluşturmak için hangi etiket kullanılır?",
    options: ["<ol>", "<ul>", "<li>", "<list>"],
    correct: 1,
    explanation: "<ul> (Unordered List) etiketi madde işaretli sırasız listeler oluşturur. Her madde <li> etiketi ile yazılır."
  },
  {
    id: 2,
    question: "Numaralı (sıralı) liste oluşturmak için hangi etiket kullanılır?",
    options: ["<ul>", "<nl>", "<ol>", "<numbered>"],
    correct: 2,
    explanation: "<ol> (Ordered List) etiketi 1, 2, 3... şeklinde numaralı listeler oluşturur."
  },
  {
    id: 3,
    question: "Liste öğelerini yazmak için hangi etiket kullanılır?",
    options: ["<item>", "<li>", "<list-item>", "<bullet>"],
    correct: 1,
    explanation: "<li> (List Item) etiketi hem <ul> hem de <ol> içindeki her maddeyi tanımlar."
  },
  {
    id: 4,
    question: "Aşağıdaki kodun çıktısı nasıl görünür?\n<ol type=\"a\"><li>Birinci</li></ol>",
    options: ["1. Birinci", "a. Birinci", "• Birinci", "A. Birinci"],
    correct: 1,
    explanation: "type=\"a\" attribute'u listeyi küçük harflerle gösterir: a, b, c... şeklinde."
  },
  {
    id: 5,
    question: "<ol start=\"3\"> etiketi ne işe yarar?",
    options: [
      "Listede 3 madde gösterir",
      "Listeyi 3'er 3'er sayar",
      "Liste numaralandırmasını 3'ten başlatır",
      "Listeyi 3 kez tekrarlar"
    ],
    correct: 2,
    explanation: "start attribute liste sayısının başlangıç değerini belirler. start=\"3\" ile liste 3, 4, 5... şeklinde devam eder."
  },
  {
    id: 6,
    question: "reversed attribute ne yapar?",
    options: [
      "Listeyi ters sırada gösterir (maddeleri ters çevirir)",
      "Numaralandırmayı azalan sırada yapar",
      "Liste işaretlerini tersine çevirir",
      "Listeyi sağdan sola yazar"
    ],
    correct: 1,
    explanation: "reversed attribute numaralandırmayı büyükten küçüğe yapar. 3 madde varsa 3, 2, 1 şeklinde sayar."
  },
  {
    id: 7,
    question: "İç içe (nested) liste nedir?",
    options: [
      "Yan yana duran listeler",
      "Çok uzun listeler",
      "Bir liste içinde başka bir liste",
      "Renkli listeler"
    ],
    correct: 2,
    explanation: "Nested liste, bir <li> elemanının içine yeni bir <ul> veya <ol> listesi yerleştirmektir. Alt kategoriler için kullanılır."
  },
  {
    id: 8,
    question: "Aşağıdaki kodun çıktısı nedir?\n<ol type=\"A\" start=\"3\"><li>Madde</li></ol>",
    options: ["1. Madde", "3. Madde", "C. Madde", "c. Madde"],
    correct: 2,
    explanation: "type=\"A\" büyük harf listesi yapar (A, B, C...) ve start=\"3\" üçüncü harften (C) başlar."
  }
];
