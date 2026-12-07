import { ExamQuestion, Stimulus } from '../types/exam';

/**
 * Bank Soal Asesmen Sumatif Akhir Semester (ASAS) — Bahasa Inggris Kelas XI (Fase F)
 * SMA Negeri 1 Batudaa Pantai · T.P. 2025/2026
 * Sumber: 2. Fix Soal ASAS XI.pdf (Dokumen 7: Kunci Jawaban dan Pembahasan)
 *
 * 35 Butir Soal dari 8 Stimulus (Total Skor Maksimal = 100):
 * - 10 Pilihan Ganda (No. 1, 2, 6, 7, 10, 16, 21, 25, 29, 33) × 2 = 20 poin
 * - 6 Pilihan Ganda Kompleks (No. 11, 17, 22, 26, 30, 31) × 3 = 18 poin
 * - 15 Benar–Salah (No. 3, 4, 8, 9, 12, 13, 18, 19, 23, 24, 27, 28, 32, 34, 35) × 2 = 30 poin
 * - 4 Uraian (No. 5, 14, 15, 20) × 8 = 32 poin
 */

export const STIMULI_BING_XI: Stimulus[] = [
  {
    id: 1,
    title: 'My First Night at Sea',
    questionRange: 'Untuk soal nomor 1–5',
    paragraphs: [
      "Last Saturday, I joined my uncle, Pak Hasan, for the first time on his fishing boat. My name is Rafli, and I am a student in Batudaa Pantai. I had always listened to my grandfather's stories about the sea, so I wanted to try it myself.",
      'We left the beach at 5 p.m. The sky was orange and the wind was calm. Two hours later, Pak Hasan turned on a bright lamp to attract the small fish. At 9 p.m., the net felt heavy. Together, we pulled it into the boat and found many skipjack tuna. At midnight, we ate rice and grilled fish under the stars. We returned to the beach at 4 a.m., and my mother was waiting there with hot tea.',
      'Now I understand why my uncle respects the sea. I was very tired, but I felt proud, and I want to go again next month.',
    ],
    visualType: 'bing_xi_stimulus_1_sea',
    note: 'This text is fictional and was made for assessment.',
  },
  {
    id: 2,
    title: 'The Observation Notebook',
    questionRange: 'Untuk soal nomor 6–9',
    paragraphs: [
      'On Thursday morning, three Class XI students, Nia, Arman, and Dewi, visited Taman Wisata Religius Bubohu to collect information for a descriptive text. They carried notebooks and a camera. Their teacher, Ms. Lina, told them, “Use your eyes, ears, and nose. Then check your facts.”',
      'Arman looked at the pond and wrote, “There are hundreds of pigeons here.” Ms. Lina asked, “How do you know?” Arman did not answer. He counted the birds around the pond. There were 15 pigeons. “Oh, my first sentence was not accurate,” he said.',
      'Dewi wrote, “Brown wooden cottages with steep roofs stand around the green pond.” Nia took a photo of the cottages.',
      'Back at school, the group wrote their text. It began with an introduction: “Taman Wisata Religius Bubohu is a religious and nature park in Desa Bongo.” Then they added details from their notes. The next day, Nia showed the photo, and Dewi spoke slowly and clearly while the group presented their text to the class.',
    ],
    visualType: 'bing_xi_stimulus_2_bubohu',
    note: 'The characters and conversations are fictional.',
  },
  {
    id: 3,
    title: 'Our Sunday at Pantai Dulanga and Bubohu',
    questionRange: 'Untuk soal nomor 10–15',
    paragraphs: [
      'Posted by Sinta, 13 November',
      'Last Sunday, my family and I visited Pantai Dulanga and Taman Wisata Bubohu in Desa Bongo, Batudaa Pantai. We wanted to relax after a busy week.',
      'First, we arrived at Dulanga at 8 a.m. The sand was white and the water was clear, so my brother swam for an hour. Then we walked to Bubohu at 11 a.m. The entrance ticket was Rp 5,000 per person, as written on the sign. Because it was noon and very hot, we sat near the pond and ate lunch. At 3 p.m., we took a photo in front of the wooden cottages, and then we went home.',
      'Overall, it was a wonderful day. Bubohu was crowded, but Dulanga was quiet in the morning. Next time, I will bring a hat and come earlier.',
    ],
    visualType: 'bing_xi_stimulus_3_dulanga',
    note: 'Personal blog post recount text — Desa Bongo, Batudaa Pantai.',
  },
  {
    id: 4,
    title: 'Wisata Religius Bubohu (Audio Script)',
    questionRange: 'Untuk soal nomor 16–20',
    paragraphs: [
      'Read the following spoken audio script carefully:',
      '“Good morning, everyone. Welcome to Taman Wisata Religius Bubohu in Desa Bongo, Batudaa Pantai, Gorontalo. This park is a place for religious, cultural, and nature tourism. It is open every day from 8 a.m. to 5 p.m. It takes about 25 to 30 minutes to get here from the city centre of Gorontalo.”',
      '“Here, you can see many pigeons. Visitors can buy corn, and the pigeons love it. When you bring corn, the birds quickly gather around you.”',
      '“There is also a big green pond in the park. Around the pond, there are wooden cottages with steep roofs and many green plants. It is a calm and beautiful place. Enjoy your visit!”',
    ],
    visualType: 'bing_xi_stimulus_2_bubohu',
    note: 'Audio guide script describing Taman Wisata Religius Bubohu.',
  },
  {
    id: 5,
    title: 'Masjid Walima Emas',
    questionRange: 'Untuk soal nomor 21–24',
    paragraphs: [
      'Masjid Walima Emas is an iconic mosque and a religious tourism destination in Desa Bongo, Batudaa Pantai, Gorontalo. It stands on a limestone hill about 250 feet above sea level.',
      'The mosque has a large golden dome in the middle and two smaller domes with black and gold stripes on both sides. Its walls are black, and the door has a yellow frame. Long stone stairs lead up to the entrance, and black blocks stand along the steps. Many visitors come to this mosque to pray and to enjoy its beautiful appearance.',
    ],
    visualType: 'bing_xi_stimulus_5_masjid',
    note: "Information about the location and height is based on the teacher's information. Details of the building are based on a photo.",
  },
  {
    id: 6,
    title: 'Our Walima Day',
    questionRange: 'Untuk soal nomor 25–28',
    paragraphs: [
      'Written by Fitri',
      'Last year, my family joined the Walima tradition to celebrate Maulid Nabi Muhammad SAW in our village. In the morning, my mother and aunts came to our house to prepare kolombengi cakes.',
      'First, we baked the cakes and let them cool. Then, we put them in a tolangga, a tall decorated container, and decorated it with colourful paper and flowers. After the afternoon prayer, young men carried the tolangga in a parade to the mosque. Many neighbours followed and sang salawat. Finally, the cakes were shared with the people at the mosque.',
      'At the end of the day, I felt proud because I helped to keep our tradition alive.',
    ],
    visualType: 'bing_xi_stimulus_6_walima',
    note: 'Personal recount text about the Walima cultural tradition in Gorontalo.',
  },
  {
    id: 7,
    title: 'Poster and Visitor Data',
    questionRange: 'Untuk soal nomor 29–32',
    paragraphs: [
      'The school English Club wants to make tourism posters about Pantai Dulanga and Taman Wisata Bubohu. Study Data 1, Data 2, and Data 3 below.',
    ],
    visualType: 'bing_xi_stimulus_7_poster_data',
    extraLines: [
      'Data 1 (Visitor chart): Number of visitors to Pantai Dulanga and Taman Wisata Bubohu in one week (simulated data).',
      'Data 2 (Poster size): The paper is 20 cm wide and 30 cm long. The picture is 10 cm by 10 cm.',
      'Data 3 (Printing cost): One poster costs Rp 2,000 to print. The club has Rp 50,000.',
    ],
    note: 'Simulated data for contextual numeracy assessment.',
  },
  {
    id: 8,
    title: 'Karawo Group “Mawar”',
    questionRange: 'Untuk soal nomor 33–35',
    paragraphs: [
      'Karawo is a handmade embroidered cloth from Gorontalo. A group of mothers, “Mawar”, makes and sells karawo cloth in Batudaa Pantai.',
    ],
    table: {
      caption: 'Data 1 — Number of karawo sheets made and sold (July–December)',
      headers: ['Month', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      rows: [
        ['Made', 12, 15, 18, 21, 24, 27],
        ['Sold', 12, 15, 18, 20, 20, 18],
      ],
    },
    visualType: 'bing_xi_stimulus_8_karawo',
    extraLines: ['Data 2 — Price: Rp 100,000 for one sheet.'],
    note: 'Simulated data for contextual numeracy assessment.',
  },
];

export const STIMULUS_MAP_BING_XI: Record<number, Stimulus> = STIMULI_BING_XI.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<number, Stimulus>
);

export const QUESTIONS_BING_XI: ExamQuestion[] = [
  // ================= STIMULUS 1: My First Night at Sea (No. 1–5) =================
  {
    number: 1,
    stimulusId: 1,
    type: 'pg',
    level: 'L1',
    domain: 'literasi',
    topic: 'Recount Text — Specific Information',
    prompt: 'What time did Rafli and his uncle leave the beach?',
    options: [
      { letter: 'A', text: 'At 4 a.m.' },
      { letter: 'B', text: 'At 5 p.m.' },
      { letter: 'C', text: 'At 7 p.m.' },
      { letter: 'D', text: 'At 9 p.m.' },
      { letter: 'E', text: 'At midnight.' },
    ],
    correctAnswer: 'B',
    maxScore: 2,
    explanation:
      'Kunci: B. Pada paragraf kedua tertulis secara eksplisit: "We left the beach at 5 p.m." Adapun 4 a.m. adalah waktu pulang, 7 p.m. (two hours later) menyalakan lampu, 9 p.m. menarik jaring, dan midnight makan malam.',
  },
  {
    number: 2,
    stimulusId: 1,
    type: 'pg',
    level: 'L1',
    domain: 'literasi',
    topic: 'Recount Text — Generic Structure (Reorientation)',
    prompt: 'Which sentence belongs to the reorientation of the text “My First Night at Sea”?',
    options: [
      { letter: 'A', text: 'Now I understand why my uncle respects the sea.' },
      {
        letter: 'B',
        text: 'Last Saturday, I joined my uncle, Pak Hasan, for the first time on his fishing boat.',
      },
      { letter: 'C', text: 'We left the beach at 5 p.m.' },
      { letter: 'D', text: 'At 9 p.m., the net felt heavy.' },
      { letter: 'E', text: 'At midnight, we ate rice and grilled fish under the stars.' },
    ],
    correctAnswer: 'A',
    maxScore: 2,
    explanation:
      'Kunci: A. Reorientation berada di bagian penutup recount text dan berisi komentar pribadi/refleksi penulis ("Now I understand why my uncle respects the sea."). Opsi B adalah orientation, sedangkan C, D, dan E adalah rangkaian events.',
  },
  {
    number: 3,
    stimulusId: 1,
    type: 'benar_salah',
    level: 'L1',
    domain: 'literasi',
    topic: 'Recount Text — Factual Details',
    prompt: 'Decide whether each statement about “My First Night at Sea” is True or False.',
    statements: [
      { index: 1, text: 'Rafli went to the sea with his uncle, Pak Hasan.', correct: 'B' },
      { index: 2, text: "Rafli's mother joined them on the boat.", correct: 'S' },
      { index: 3, text: 'They found many skipjack tuna in the net.', correct: 'B' },
    ],
    maxScore: 2,
    explanation:
      'Kunci: 1-Benar, 2-Salah, 3-Benar. (1) Benar, Rafli ikut pamannya Pak Hasan melaut. (2) Salah, ibu Rafli menunggu di pantai dengan teh hangat, bukan ikut naik perahu. (3) Benar, mereka menemukan banyak ikan cakalang (skipjack tuna) di jaring.',
  },
  {
    number: 4,
    stimulusId: 1,
    type: 'benar_salah',
    level: 'L2',
    domain: 'literasi',
    topic: 'Recount Text — Chronological Order',
    prompt:
      'Decide whether each statement about the order of events in “My First Night at Sea” is True or False.',
    statements: [
      {
        index: 1,
        text: 'Rafli helped to pull the net before they ate at midnight.',
        correct: 'B',
      },
      {
        index: 2,
        text: 'They returned to the beach before Pak Hasan turned on the lamp.',
        correct: 'S',
      },
      {
        index: 3,
        text: "Rafli's mother was waiting at the beach when they came back.",
        correct: 'B',
      },
    ],
    maxScore: 2,
    explanation:
      'Kunci: 1-Benar, 2-Salah, 3-Benar. Urutan waktu: berangkat 5 p.m. → lampu dinyalakan 7 p.m. (two hours later) → menarik jaring 9 p.m. → makan tengah malam (midnight) → kembali ke pantai 4 a.m. saat ibu menunggu.',
  },
  {
    number: 5,
    stimulusId: 1,
    type: 'uraian',
    level: 'L2',
    domain: 'literasi',
    topic: 'Recount Text — Retelling Past Events',
    prompt:
      'Based on “My First Night at Sea”, retell in ONE paragraph (3–5 sentences) what Rafli did from 5 p.m. until he came back to the beach. Use past tense and time words.',
    idealAnswer: [
      'They left the beach at 5 p.m. Two hours later, Pak Hasan turned on a bright lamp. At 9 p.m., Rafli and his uncle pulled the heavy net into the boat and found many skipjack tuna. At midnight, they ate rice and grilled fish. Finally, they returned to the beach at 4 a.m.',
    ],
    alternativeAnswers: [
      'Parafrase lain dalam 1 paragraf (3–5 kalimat) berbahasa Inggris diterima penuh selama memuat 5 peristiwa utama secara berurutan (berangkat 5 p.m., menyalakan lampu, menarik jaring/mendapat ikan, makan tengah malam, kembali 4 a.m.) menggunakan past tense dan penanda waktu.',
    ],
    rubric: [
      {
        id: '5a',
        aspectName: 'A. Kelengkapan peristiwa utama',
        maxScore: 2,
        score2Desc:
          'Memuat 5 peristiwa utama secara lengkap: berangkat (5 p.m.), menyalakan lampu, menarik jaring/mendapat ikan cakalang, makan tengah malam, dan kembali ke pantai (4 a.m.).',
        score1Desc: 'Hanya memuat 3–4 peristiwa utama atau sebagian rincian hilang.',
        score0Desc: 'Memuat kurang dari 3 peristiwa, salah isi, atau kosong.',
      },
      {
        id: '5b',
        aspectName: 'B. Ketepatan urutan dan kata penunjuk waktu',
        maxScore: 2,
        score2Desc:
          'Urutan kronologis tepat dan menggunakan penanda waktu yang sesuai (mis. at 5 p.m., two hours later, then, at 9 p.m., at midnight, finally, at 4 a.m.).',
        score1Desc:
          'Urutan cukup tepat tetapi penanda waktu terbatas/kurang bervariasi, atau ada sedikit ketidakurutan.',
        score0Desc: 'Urutan acak tanpa penanda waktu atau kosong.',
      },
      {
        id: '5c',
        aspectName: 'C. Penggunaan simple past tense',
        maxScore: 2,
        score2Desc:
          'Menggunakan kata kerja past tense secara konsisten dan tepat (left, turned on, pulled, found, ate, returned).',
        score1Desc:
          'Sebagian besar sudah past tense tetapi masih terdapat 1–3 kesalahan bentuk kata kerja.',
        score0Desc: 'Tidak menggunakan past tense dengan tepat atau kosong.',
      },
      {
        id: '5d',
        aspectName: 'D. Kejelasan kalimat, ejaan, dan format paragraf',
        maxScore: 2,
        score2Desc:
          'Ditulis dalam satu paragraf utuh (3–5 kalimat), kalimat jelas mudah dipahami, serta ejaan dan tanda baca tepat.',
        score1Desc:
          'Makna masih dapat dipahami tetapi format kurang sesuai (di luar 3–5 kalimat/berupa poin) atau ada beberapa kesalahan ejaan/tanda baca.',
        score0Desc: 'Kalimat tidak dapat dipahami atau kosong.',
      },
    ],
    maxScore: 8,
    explanation:
      'Jawaban ideal memuat kelima peristiwa kronologis (5 p.m. berangkat → 7 p.m. menyalakan lampu → 9 p.m. menarik jaring & mendapat skipjack tuna → tengah malam makan nasi & ikan bakar → 4 a.m. kembali ke pantai) dalam satu paragraf 3–5 kalimat menggunakan simple past tense dan time words.',
  },

  // ================= STIMULUS 2: The Observation Notebook (No. 6–9) =================
  {
    number: 6,
    stimulusId: 2,
    type: 'pg',
    level: 'L2',
    domain: 'literasi',
    topic: 'Descriptive Text — Fact-Checking & Evidence',
    prompt: 'Why did Ms. Lina ask, “How do you know?”',
    options: [
      { letter: 'A', text: 'She wanted Arman to stop writing his notes.' },
      { letter: 'B', text: 'She thought there were no pigeons at the park.' },
      { letter: 'C', text: 'She wanted Dewi to take a photo of the pond.' },
      { letter: 'D', text: 'She wanted Arman to support his sentence with evidence.' },
      { letter: 'E', text: "She did not understand Arman's handwriting." },
    ],
    correctAnswer: 'D',
    maxScore: 2,
    explanation:
      'Kunci: D. Sebelumnya Ms. Lina berpesan “Then check your facts.” Ketika Arman menulis perkiraan berlebihan (“hundreds of pigeons”), Ms. Lina bertanya “How do you know?” agar Arman membuktikan kalimatnya dengan data/fakta nyata (lalu ia menghitung dan menemukan 15 merpati).',
  },
  {
    number: 7,
    stimulusId: 2,
    type: 'pg',
    level: 'L2',
    domain: 'literasi',
    topic: 'Descriptive Text — Revising Accurate Facts',
    prompt:
      'Which sentence is the best revision of Arman\'s first sentence, “There are hundreds of pigeons here”?',
    options: [
      { letter: 'A', text: 'There are very, very many pigeons here.' },
      { letter: 'B', text: 'There are about 15 pigeons around the pond.' },
      { letter: 'C', text: 'Arman thinks there are many pigeons.' },
      { letter: 'D', text: 'There are many pigeons because Ms. Lina asked about them.' },
      { letter: 'E', text: 'There are no pigeons around the pond.' },
    ],
    correctAnswer: 'B',
    maxScore: 2,
    explanation:
      'Kunci: B. Setelah dihitung langsung, terdapat 15 burung merpati di sekitar kolam (“There were 15 pigeons.”). Opsi B paling akurat, spesifik, dan sesuai bukti observasi.',
  },
  {
    number: 8,
    stimulusId: 2,
    type: 'benar_salah',
    level: 'L2',
    domain: 'literasi',
    topic: 'Descriptive Text — Structure & Observation',
    prompt: 'Decide whether each statement about “The Observation Notebook” is True or False.',
    statements: [
      {
        index: 1,
        text: "The group's text began with the steps for counting birds.",
        correct: 'S',
      },
      {
        index: 2,
        text: 'Arman changed his idea after he counted the pigeons.',
        correct: 'B',
      },
      {
        index: 3,
        text: "Dewi's sentence describes what she could see at the park.",
        correct: 'B',
      },
    ],
    maxScore: 2,
    explanation:
      'Kunci: 1-Salah, 2-Benar, 3-Benar. (1) Salah, teks mereka diawali pengenalan tempat (introduction/identification), bukan langkah menghitung burung. (2) Benar, Arman menyadari kalimat pertamanya tidak akurat setelah menghitung 15 merpati. (3) Benar, Dewi mendeskripsikan pondok kayu cokelat beratap curam di sekitar kolam hijau.',
  },
  {
    number: 9,
    stimulusId: 2,
    type: 'benar_salah',
    level: 'L1',
    domain: 'literasi',
    topic: 'Oral Presentation — Multimodal Support',
    prompt:
      'Decide whether each statement about the group\'s presentation in “The Observation Notebook” is True or False.',
    statements: [
      {
        index: 1,
        text: 'Dewi spoke too fast, so the class could not understand the presentation.',
        correct: 'S',
      },
      {
        index: 2,
        text: "Nia's photo helped the audience see the cottages.",
        correct: 'B',
      },
      {
        index: 3,
        text: 'The group used a picture to support their oral presentation.',
        correct: 'B',
      },
    ],
    maxScore: 2,
    explanation:
      'Kunci: 1-Salah, 2-Benar, 3-Benar. Pada kalimat terakhir tertulis: “Nia showed the photo, and Dewi spoke slowly and clearly while the group presented their text to the class.”',
  },

  // ================= STIMULUS 3: Our Sunday at Pantai Dulanga and Bubohu (No. 10–15) =================
  {
    number: 10,
    stimulusId: 3,
    type: 'pg',
    level: 'L2',
    domain: 'literasi',
    topic: 'Recount Text — Social Function & Text Type',
    prompt: "Which statement best explains why Sinta's blog post is a recount text?",
    options: [
      {
        letter: 'A',
        text: "It retells past events in order and ends with the writer's personal comment.",
      },
      {
        letter: 'B',
        text: 'It describes the physical features of one place without telling any events.',
      },
      {
        letter: 'C',
        text: 'It tells the reader how to travel to the beach step by step.',
      },
      { letter: 'D', text: 'It explains why birds gather around people.' },
      { letter: 'E', text: 'It persuades the reader to buy a ticket for the park.' },
    ],
    correctAnswer: 'A',
    maxScore: 2,
    explanation:
      'Kunci: A. Recount text berfungsi menceritakan kembali rangkaian peristiwa masa lampau secara kronologis (orientation → events) dan diakhiri komentar pribadi penulis (reorientation).',
  },
  {
    number: 11,
    stimulusId: 3,
    type: 'pg_kompleks',
    level: 'L2',
    domain: 'literasi',
    topic: 'Recount Text — Language Features & Evidence',
    instruction: 'Pilih tepat 3 opsi jawaban yang benar.',
    prompt: "Choose THREE pieces of evidence that show Sinta's blog post is a recount text.",
    options: [
      {
        letter: 'A',
        text: 'It uses mainly present tense to describe a place that never changes.',
      },
      {
        letter: 'B',
        text: 'It uses past tense verbs, such as arrived, sat, and went.',
      },
      {
        letter: 'C',
        text: 'It uses commands, such as “Bring a hat!”, as the main content.',
      },
      {
        letter: 'D',
        text: 'It uses time words, such as First, Then, and At 3 p.m., to order the events.',
      },
      {
        letter: 'E',
        text: "It begins with who, when, and where, and ends with the writer's comment.",
      },
    ],
    correctAnswers: ['B', 'D', 'E'],
    maxScore: 3,
    explanation:
      'Kunci: B, D, E. Ciri recount text pada tulisan Sinta: memakai past tense (arrived, sat, went), memakai penanda waktu kronologis (First, Then, At 3 p.m.), serta diawali orientation (who, when, where) dan diakhiri komentar pribadi (reorientation). Opsi A adalah ciri descriptive, opsi C ciri procedure.',
  },
  {
    number: 12,
    stimulusId: 3,
    type: 'benar_salah',
    level: 'L3',
    domain: 'literasi',
    topic: 'Critical Reading — Evaluating Claims & Evidence',
    prompt: "Decide whether each evaluation of Sinta's blog post is True or False.",
    statements: [
      {
        index: 1,
        text: "Sinta's advice “bring a hat” is supported by her experience of hot weather at noon.",
        correct: 'B',
      },
      {
        index: 2,
        text: 'Her story gives enough evidence to prove that Dulanga is the best beach in Indonesia.',
        correct: 'S',
      },
      {
        index: 3,
        text: 'The ticket price of Rp 5,000 is a fact because she says it was written on the sign.',
        correct: 'B',
      },
    ],
    maxScore: 2,
    explanation:
      'Kunci: 1-Benar, 2-Salah, 3-Benar. (1) Benar, cuaca siang sangat panas sehingga membawa topi logis. (2) Salah, pengalaman pribadi Sinta tidak cukup untuk mengklaim Dulanga pantai terbaik se-Indonesia. (3) Benar, harga tiket Rp 5.000 adalah fakta yang tercantum di papan pengumuman.',
  },
  {
    number: 13,
    stimulusId: 3,
    type: 'benar_salah',
    level: 'L3',
    domain: 'literasi',
    topic: 'Recount Text — Evaluating Draft Quality',
    prompt: "Decide whether each evaluation of Sinta's draft recount is True or False.",
    statements: [
      {
        index: 1,
        text: 'Changing all verbs to present tense would make the recount more accurate.',
        correct: 'S',
      },
      {
        index: 2,
        text: 'The orientation is complete because it tells who, when, where, and why.',
        correct: 'B',
      },
      {
        index: 3,
        text: 'The reorientation already includes her feeling and her plan for the next visit.',
        correct: 'B',
      },
    ],
    maxScore: 2,
    explanation:
      'Kunci: 1-Salah, 2-Benar, 3-Benar. (1) Salah, recount menceritakan masa lampau sehingga harus memakai past tense, bukan present tense. (2) Benar, paragraf 1 memuat who (my family and I), when (last Sunday), where (Pantai Dulanga & Bubohu, Desa Bongo), dan why (wanted to relax). (3) Benar, paragraf akhir memuat kesan (“wonderful day”) dan rencana (“bring a hat and come earlier”).',
  },
  {
    number: 14,
    stimulusId: 3,
    type: 'uraian',
    level: 'L3',
    domain: 'literasi',
    topic: 'Recount Text — Giving Opinion with Text Evidence',
    prompt:
      'Sinta visited the two places on a Sunday. Do you think Sunday is a good day to visit? Write ONE paragraph (3–5 sentences) with your opinion and TWO reasons from the text.',
    idealAnswer: [
      'I think Sunday is not the best day to visit. First, Sinta said that Bubohu was crowded, so visitors may not enjoy the park comfortably. Second, Dulanga was quiet in the morning, so a quieter day or an earlier time would be better. Therefore, I would go in the morning on a weekday.',
    ],
    alternativeAnswers: [
      'Pendapat SETUJU bahwa hari Minggu baik untuk berkunjung juga diterima penuh jika didukung DUA alasan logis dari teks, misalnya: (1) keluarga bisa bersantai setelah pekan yang sibuk ("relax after a busy week"), dan (2) Pantai Dulanga masih tenang di pagi hari ("quiet in the morning") serta Sinta merasakan hari yang menyenangkan ("wonderful day").',
    ],
    rubric: [
      {
        id: '14a',
        aspectName: 'A. Kejelasan pendapat (stance)',
        maxScore: 2,
        score2Desc:
          'Menyatakan pendapat secara jelas dan tegas (setuju atau tidak setuju bahwa Minggu hari yang baik untuk berkunjung).',
        score1Desc: 'Pendapat tersirat atau kurang tegas/mendua tanpa simpulan jelas.',
        score0Desc: 'Tidak menyatakan pendapat atau kosong.',
      },
      {
        id: '14b',
        aspectName: 'B. Ketepatan dua alasan dari teks',
        maxScore: 2,
        score2Desc:
          'Menyertakan dua alasan akurat yang bersumber langsung dari teks (mis. Bubohu ramai, Dulanga tenang di pagi hari, cuaca panas saat siang, atau waktu bersantai setelah pekan sibuk).',
        score1Desc: 'Hanya menyertakan satu alasan yang sesuai teks, atau alasan kedua di luar teks.',
        score0Desc: 'Tidak ada alasan yang relevan dengan teks atau kosong.',
      },
      {
        id: '14c',
        aspectName: 'C. Penalaran dan keterkaitan argumen',
        maxScore: 2,
        score2Desc:
          'Menghubungkan pendapat dengan alasan secara logis menggunakan kata hubung sebab-akibat/urutan yang tepat (first, second, because, so, therefore).',
        score1Desc: 'Alasan cukup relevan tetapi penalaran kurang padu atau minim kata hubung.',
        score0Desc: 'Tidak logis, tidak saling terkait, atau kosong.',
      },
      {
        id: '14d',
        aspectName: 'D. Ketepatan bahasa dan format paragraf',
        maxScore: 2,
        score2Desc:
          'Ditulis dalam satu paragraf utuh (3–5 kalimat), tata bahasa, kosakata, dan ejaan bahasa Inggris jelas dan tepat.',
        score1Desc:
          'Makna dapat dipahami tetapi ada beberapa kesalahan tata bahasa/ejaan atau di luar rentang 3–5 kalimat.',
        score0Desc: 'Kalimat tidak dapat dipahami atau kosong.',
      },
    ],
    maxScore: 8,
    explanation:
      'Siswa boleh menjawab tidak setuju (mis. Bubohu ramai pada Minggu, lebih nyaman pagi hari/hari kerja) ataupun setuju (cocok untuk bersantai setelah pekan sibuk dan Dulanga tenang di pagi hari), selama menulis 1 paragraf (3–5 kalimat) dengan 2 alasan akurat dari teks.',
  },
  {
    number: 15,
    stimulusId: 3,
    type: 'uraian',
    level: 'L2',
    domain: 'literasi',
    topic: 'Recount Text — Explaining Development & Feeling',
    prompt:
      "Based on Sinta's blog post, explain in ONE paragraph (3–5 sentences) how her day developed from the morning until the afternoon and how she felt at the end.",
    idealAnswer: [
      "Sinta's day began at Dulanga at 8 a.m., where the sand was white, the water was clear, and her brother swam for an hour. At 11 a.m., the family walked to Bubohu and, because it was hot at noon, they ate lunch near the pond. At 3 p.m., they took a photo in front of the wooden cottages and went home. In the end, Sinta felt happy and called it a wonderful day, and she planned to come earlier next time.",
    ],
    alternativeAnswers: [
      'Parafrase lain dalam 1 paragraf (3–5 kalimat) diterima penuh selama merangkum alur pagi (8 a.m. Dulanga), siang (11 a.m. Bubohu & makan siang dekat kolam karena panas), sore (3 p.m. berfoto & pulang), serta perasaan akhir Sinta (senang/wonderful day).',
    ],
    rubric: [
      {
        id: '15a',
        aspectName: 'A. Ketepatan alur peristiwa (pagi–siang–sore)',
        maxScore: 2,
        score2Desc:
          'Menjelaskan perkembangan hari secara runtut meliputi pagi (Dulanga), siang (Bubohu/makan siang), dan sore (berfoto lalu pulang).',
        score1Desc: 'Hanya memuat 2 bagian waktu (mis. pagi dan sore saja) atau sedikit kurang runtut.',
        score0Desc: 'Alur tidak sesuai teks, hanya 1 bagian, atau kosong.',
      },
      {
        id: '15b',
        aspectName: 'B. Penafsiran perasaan akhir penulis',
        maxScore: 2,
        score2Desc:
          'Menjelaskan perasaan akhir Sinta secara tepat (senang/puas/menganggapnya "wonderful day", serta dapat menyebut rencana membawa topi/datang lebih awal).',
        score1Desc: 'Menyebut perasaan secara sangat umum tanpa mengaitkan keterangan teks.',
        score0Desc: 'Tidak menyebutkan perasaan akhir, salah tafsir, atau kosong.',
      },
      {
        id: '15c',
        aspectName: 'C. Dukungan bukti dari teks (waktu/kegiatan)',
        maxScore: 2,
        score2Desc:
          'Menyertakan bukti spesifik waktu dan kegiatan (8 a.m. berenang 1 jam, 11 a.m. jalan ke Bubohu/makan siang karena panas, 3 p.m. berfoto di depan pondok kayu).',
        score1Desc: 'Menyertakan sebagian bukti waktu atau kegiatan saja.',
        score0Desc: 'Tidak ada bukti spesifik dari teks atau kosong.',
      },
      {
        id: '15d',
        aspectName: 'D. Ketepatan bahasa (past tense, kalimat utuh, ejaan)',
        maxScore: 2,
        score2Desc:
          'Ditulis dalam satu paragraf (3–5 kalimat) dengan past tense konsisten, kalimat utuh, dan ejaan/tanda baca tepat.',
        score1Desc:
          'Dapat dipahami namun terdapat beberapa kesalahan past tense/ejaan atau format kurang sesuai.',
        score0Desc: 'Tidak dapat dipahami atau kosong.',
      },
    ],
    maxScore: 8,
    explanation:
      'Penjelasan mencakup perkembangan dari pagi (8 a.m. di Pantai Dulanga, adik berenang), siang (11 a.m. berjalan ke Bubohu, makan siang di dekat kolam karena panas), sore (3 p.m. foto di depan pondok kayu lalu pulang), hingga perasaan akhir Sinta (senang/wonderful day dan berencana datang lebih awal membawa topi).',
  },

  // ================= STIMULUS 4: Wisata Religius Bubohu — Audio Script (No. 16–20) =================
  {
    number: 16,
    stimulusId: 4,
    type: 'pg',
    level: 'L1',
    domain: 'literasi',
    topic: 'Spoken Descriptive Text — Detail Information',
    prompt: 'What can visitors buy to feed the pigeons?',
    options: [
      { letter: 'A', text: 'Rice' },
      { letter: 'B', text: 'Corn' },
      { letter: 'C', text: 'Bread' },
      { letter: 'D', text: 'Fish' },
      { letter: 'E', text: 'Peanuts' },
    ],
    correctAnswer: 'B',
    maxScore: 2,
    explanation:
      'Kunci: B. Pada naskah audio paragraf kedua disebutkan: “Visitors can buy corn, and the pigeons love it.”',
  },
  {
    number: 17,
    stimulusId: 4,
    type: 'pg_kompleks',
    level: 'L1',
    domain: 'literasi',
    topic: 'Spoken Descriptive Text — Identifying Features',
    instruction: 'Pilih tepat 3 opsi jawaban yang benar.',
    prompt:
      'Choose THREE features of Taman Wisata Religius Bubohu that are mentioned in the script.',
    options: [
      { letter: 'A', text: 'A tall waterfall' },
      { letter: 'B', text: 'Many pigeons' },
      { letter: 'C', text: 'A big green pond' },
      { letter: 'D', text: 'A sandy beach' },
      { letter: 'E', text: 'Wooden cottages with steep roofs' },
    ],
    correctAnswers: ['B', 'C', 'E'],
    maxScore: 3,
    explanation:
      'Kunci: B, C, E. Naskah menyebutkan many pigeons, a big green pond, dan wooden cottages with steep roofs (serta tanaman hijau). Air terjun (A) dan pantai berpasir (D) tidak disebutkan dalam skrip Bubohu.',
  },
  {
    number: 18,
    stimulusId: 4,
    type: 'benar_salah',
    level: 'L1',
    domain: 'literasi',
    topic: 'Spoken Descriptive Text — Visitor Info',
    prompt: 'Decide whether each statement about the audio script is True or False.',
    statements: [
      {
        index: 1,
        text: 'The park is open every day from 8 a.m. to 5 p.m.',
        correct: 'B',
      },
      {
        index: 2,
        text: 'It takes about 25 to 30 minutes to get there from the city centre of Gorontalo.',
        correct: 'B',
      },
      {
        index: 3,
        text: 'The pigeons stay away when visitors bring corn.',
        correct: 'S',
      },
    ],
    maxScore: 2,
    explanation:
      'Kunci: 1-Benar, 2-Benar, 3-Salah. (1) Benar, buka setiap hari pukul 08.00–17.00. (2) Benar, jarak tempuh sekitar 25–30 menit dari pusat Kota Gorontalo. (3) Salah, burung merpati justru cepat berkumpul mendekat (“quickly gather around you”) saat pengunjung membawa jagung.',
  },
  {
    number: 19,
    stimulusId: 4,
    type: 'benar_salah',
    level: 'L1',
    domain: 'literasi',
    topic: 'Spoken Descriptive Text — Physical Details',
    prompt: 'Decide whether each statement about the audio script is True or False.',
    statements: [
      {
        index: 1,
        text: 'The pigeons gather around visitors who bring corn.',
        correct: 'B',
      },
      { index: 2, text: 'The pond in the park is small and dry.', correct: 'S' },
      { index: 3, text: 'The wooden cottages have steep roofs.', correct: 'B' },
    ],
    maxScore: 2,
    explanation:
      'Kunci: 1-Benar, 2-Salah, 3-Benar. Kolam di taman tersebut besar dan hijau (“a big green pond”), bukan kecil dan kering.',
  },
  {
    number: 20,
    stimulusId: 4,
    type: 'uraian',
    level: 'L2',
    domain: 'literasi',
    topic: 'Spoken Descriptive Text — Explaining Attractions',
    prompt:
      'Based on the audio script, explain in ONE paragraph (3–5 sentences) why the pigeons and the pond are attractions of Taman Wisata Religius Bubohu.',
    idealAnswer: [
      'The pigeons and the pond make the park special. Visitors can buy corn, and the pigeons quickly gather around them, so people can enjoy feeding the birds. The big green pond, the wooden cottages, and the green plants make the park calm and beautiful.',
    ],
    alternativeAnswers: [
      'Jawaban lain dalam 1 paragraf (3–5 kalimat) diterima penuh selama menjelaskan daya tarik merpati (pengunjung bisa membeli jagung dan merpati berkumpul untuk diberi makan) serta daya tarik kolam hijau besar (dikelilingi pondok kayu beratap curam dan tanaman hijau sehingga suasananya tenang dan indah).',
    ],
    rubric: [
      {
        id: '20a',
        aspectName: 'A. Ketepatan informasi dari teks lisan',
        maxScore: 2,
        score2Desc:
          'Memuat informasi akurat dari skrip tentang merpati, jagung, dan kolam hijau besar di Bubohu.',
        score1Desc: 'Hanya membahas salah satu (merpati saja atau kolam saja) dengan akurat.',
        score0Desc: 'Informasi keliru, tidak berdasarkan skrip, atau kosong.',
      },
      {
        id: '20b',
        aspectName: 'B. Penjelasan sebab-akibat daya tarik',
        maxScore: 2,
        score2Desc:
          'Menjelaskan hubungan sebab-akibat dengan jelas (merpati menyukai jagung sehingga cepat berkumpul dan menarik untuk diberi makan; area kolam membuat suasana tenang dan indah).',
        score1Desc: 'Hubungan sebab-akibat hanya dijelaskan untuk satu objek atau masih tersirat.',
        score0Desc: 'Tidak ada penjelasan mengapa keduanya menjadi daya tarik, atau kosong.',
      },
      {
        id: '20c',
        aspectName: 'C. Kelengkapan rincian pendukung',
        maxScore: 2,
        score2Desc:
          'Menyertakan rincian pendukung dari teks (kolam hijau besar, pondok kayu beratap curam, dan banyak tanaman hijau).',
        score1Desc: 'Hanya menyertakan 1 rincian pendukung.',
        score0Desc: 'Tidak ada rincian pendukung atau kosong.',
      },
      {
        id: '20d',
        aspectName: 'D. Ketepatan bahasa (present tense, kalimat utuh, ejaan)',
        maxScore: 2,
        score2Desc:
          'Ditulis dalam satu paragraf utuh (3–5 kalimat) menggunakan simple present tense secara tepat dengan ejaan dan tanda baca jelas.',
        score1Desc:
          'Dapat dipahami tetapi terdapat beberapa kesalahan present tense/ejaan atau di luar rentang 3–5 kalimat.',
        score0Desc: 'Tidak dapat dipahami atau kosong.',
      },
    ],
    maxScore: 8,
    explanation:
      'Merpati menarik karena pengunjung dapat membeli jagung lalu merpati segera berkumpul sehingga menyenangkan untuk diberi makan. Kolam hijau besar yang dikelilingi pondok kayu beratap curam dan tanaman hijau menjadikan taman terasa tenang (calm) dan indah (beautiful).',
  },

  // ================= STIMULUS 5: Masjid Walima Emas (No. 21–24) =================
  {
    number: 21,
    stimulusId: 5,
    type: 'pg',
    level: 'L2',
    domain: 'literasi',
    topic: 'Descriptive Text — Identification Function',
    prompt: 'What is the main function of the first paragraph of the text “Masjid Walima Emas”?',
    options: [
      { letter: 'A', text: 'To list the physical details of the mosque' },
      { letter: 'B', text: 'To tell the events of a visit in order' },
      { letter: 'C', text: 'To introduce the mosque and where it is' },
      { letter: 'D', text: 'To give instructions for visiting the mosque' },
      { letter: 'E', text: 'To persuade people to build a new mosque' },
    ],
    correctAnswer: 'C',
    maxScore: 2,
    explanation:
      'Kunci: C. Paragraf pertama merupakan bagian identification pada descriptive text yang memperkenalkan objek (Masjid Walima Emas) beserta lokasinya (Desa Bongo, Batudaa Pantai, Gorontalo, di atas bukit kapur ±250 kaki dpl).',
  },
  {
    number: 22,
    stimulusId: 5,
    type: 'pg_kompleks',
    level: 'L1',
    domain: 'literasi',
    topic: 'Descriptive Text — Physical Appearance Details',
    instruction: 'Pilih tepat 3 opsi jawaban yang benar.',
    prompt: 'Choose THREE details that describe the physical appearance of the mosque.',
    options: [
      { letter: 'A', text: 'A large golden dome' },
      { letter: 'B', text: 'An iconic religious tourism destination' },
      { letter: 'C', text: 'Two smaller domes with black and gold stripes' },
      { letter: 'D', text: 'Many visitors come to pray' },
      { letter: 'E', text: 'Long stone stairs to the entrance' },
    ],
    correctAnswers: ['A', 'C', 'E'],
    maxScore: 3,
    explanation:
      'Kunci: A, C, E. Ketiganya menggambarkan tampilan fisik bangunan masjid (kubah emas besar, dua kubah kecil bergaris hitam-emas, dan tangga batu panjang menuju pintu masuk). Opsi B adalah status/fungsi umum dan D adalah aktivitas pengunjung.',
  },
  {
    number: 23,
    stimulusId: 5,
    type: 'benar_salah',
    level: 'L2',
    domain: 'literasi',
    topic: 'Descriptive Text — Adjectives & Reference',
    prompt: 'Decide whether each statement about “Masjid Walima Emas” is True or False.',
    statements: [
      {
        index: 1,
        text: 'The text is mainly a story of events in time order.',
        correct: 'S',
      },
      {
        index: 2,
        text: 'The text uses adjectives such as large, golden, and black.',
        correct: 'B',
      },
      {
        index: 3,
        text: 'The word “Its” in “Its walls are black” refers to the mosque.',
        correct: 'B',
      },
    ],
    maxScore: 2,
    explanation:
      'Kunci: 1-Salah, 2-Benar, 3-Benar. (1) Salah, teks ini descriptive text, bukan cerita urutan peristiwa (recount). (2) Benar, memakai kata sifat deskriptif large, golden, black. (3) Benar, kata ganti kepemilikan “Its” merujuk pada “The mosque”.',
  },
  {
    number: 24,
    stimulusId: 5,
    type: 'benar_salah',
    level: 'L2',
    domain: 'literasi',
    topic: 'Descriptive Text — Tense & Structure',
    prompt:
      'Decide whether each statement about the language and structure of “Masjid Walima Emas” is True or False.',
    statements: [
      { index: 1, text: 'The text mainly uses simple present tense.', correct: 'B' },
      {
        index: 2,
        text: 'The text uses “was” and “went” to show the order of events.',
        correct: 'S',
      },
      { index: 3, text: 'The first paragraph tells where the mosque is.', correct: 'B' },
    ],
    maxScore: 2,
    explanation:
      'Kunci: 1-Benar, 2-Salah, 3-Benar. Teks deskriptif memakai simple present tense (is, stands, has, are, lead, come), tidak memakai “was” dan “went”.',
  },

  // ================= STIMULUS 6: Our Walima Day (No. 25–28) =================
  {
    number: 25,
    stimulusId: 6,
    type: 'pg',
    level: 'L3',
    domain: 'literasi',
    topic: 'Evaluating Genre Classification',
    prompt:
      'Rina says, “‘Our Walima Day’ is a descriptive text because it talks about a tradition.” Which evaluation is correct?',
    options: [
      {
        letter: 'A',
        text: 'She is correct, because the text talks about a tradition and a place.',
      },
      {
        letter: 'B',
        text: 'She is correct, because the text describes how the cakes look in detail.',
      },
      {
        letter: 'C',
        text: 'She is not correct, because the text tells readers how to make a cake.',
      },
      {
        letter: 'D',
        text: 'She is not correct, because the text has no beginning and no ending.',
      },
      {
        letter: 'E',
        text: 'She is not correct, because the text tells past events in time order.',
      },
    ],
    correctAnswer: 'E',
    maxScore: 2,
    explanation:
      'Kunci: E. Pendapat Rina keliru karena jenis teks ditentukan oleh tujuan dan strukturnya, bukan sekadar topiknya. “Our Walima Day” adalah recount text karena menceritakan pengalaman masa lampau (“Last year...”) secara kronologis (First, Then, After the afternoon prayer, Finally) dan ditutup perasaan pribadi.',
  },
  {
    number: 26,
    stimulusId: 6,
    type: 'pg_kompleks',
    level: 'L3',
    domain: 'literasi',
    topic: 'Recount Text — Improving a Draft',
    instruction: 'Pilih tepat 3 opsi jawaban yang benar.',
    prompt: 'Fitri wants to improve her recount text. Choose THREE suggestions that are appropriate.',
    options: [
      { letter: 'A', text: 'Add the name of her village in the orientation.' },
      { letter: 'B', text: 'Use past tense for all events.' },
      {
        letter: 'C',
        text: 'Use present tense to show the events are happening now.',
      },
      {
        letter: 'D',
        text: 'Add more time words, such as after that and a few hours later.',
      },
      { letter: 'E', text: 'Change the text into step-by-step instructions.' },
    ],
    correctAnswers: ['A', 'B', 'D'],
    maxScore: 3,
    explanation:
      'Kunci: A, B, D. Perbaikan yang tepat untuk recount text adalah melengkapi latar tempat di orientation (A), konsisten memakai past tense (B), dan memperkaya penanda waktu kronologis (D). Opsi C dan E mengubah genre teks.',
  },
  {
    number: 27,
    stimulusId: 6,
    type: 'benar_salah',
    level: 'L2',
    domain: 'literasi',
    topic: 'Recount Text — Evaluating Content',
    prompt: 'Decide whether each evaluation of “Our Walima Day” is True or False.',
    statements: [
      {
        index: 1,
        text: 'The text is useful for readers who want to know how a family joins the Walima tradition.',
        correct: 'B',
      },
      {
        index: 2,
        text: 'The text gives the exact price of each kolombengi cake.',
        correct: 'S',
      },
      {
        index: 3,
        text: "The last paragraph shows Fitri's personal feeling about the tradition.",
        correct: 'B',
      },
    ],
    maxScore: 2,
    explanation:
      'Kunci: 1-Benar, 2-Salah, 3-Benar. (1) Benar, teks memberi gambaran nyata keterlibatan keluarga dalam tradisi Walima. (2) Salah, tidak ada informasi harga kue kolombengi. (3) Benar, paragraf penutup menyebut “I felt proud...”.',
  },
  {
    number: 28,
    stimulusId: 6,
    type: 'benar_salah',
    level: 'L1',
    domain: 'literasi',
    topic: 'Recount Text — Sequence of Events',
    prompt: 'Decide whether each statement about the order of events in “Our Walima Day” is True or False.',
    statements: [
      {
        index: 1,
        text: 'The parade happened before the tolangga was decorated.',
        correct: 'S',
      },
      {
        index: 2,
        text: 'The cakes were baked before they were put in the tolangga.',
        correct: 'B',
      },
      {
        index: 3,
        text: 'The cakes were shared after the parade.',
        correct: 'B',
      },
    ],
    maxScore: 2,
    explanation:
      'Kunci: 1-Salah, 2-Benar, 3-Benar. Urutan kegiatan: memanggang kue & mendinginkan → memasukkan ke tolangga & menghias → arak-arakan (parade) ke masjid → membagikan kue kepada warga di masjid.',
  },

  // ================= STIMULUS 7: Poster and Visitor Data (No. 29–32, Numerasi) =================
  {
    number: 29,
    stimulusId: 7,
    type: 'pg',
    level: 'L1',
    domain: 'numerasi',
    topic: 'Reading Grouped Bar Chart — Total',
    prompt:
      'Use Data 1. How many visitors came to Pantai Dulanga and Taman Wisata Bubohu on Saturday in total?',
    options: [
      { letter: 'A', text: '30' },
      { letter: 'B', text: '120' },
      { letter: 'C', text: '150' },
      { letter: 'D', text: '270' },
      { letter: 'E', text: '300' },
    ],
    correctAnswer: 'D',
    maxScore: 2,
    explanation:
      'Kunci: D. Pada hari Sabtu (Sat), Pantai Dulanga = 150 pengunjung dan Taman Wisata Bubohu = 120 pengunjung. Total = 150 + 120 = 270 pengunjung.',
  },
  {
    number: 30,
    stimulusId: 7,
    type: 'pg_kompleks',
    level: 'L2',
    domain: 'numerasi',
    topic: 'Interpreting Grouped Bar Chart',
    instruction: 'Pilih tepat 3 opsi jawaban yang benar.',
    prompt: 'Use Data 1. Choose THREE correct statements.',
    options: [
      {
        letter: 'A',
        text: 'Pantai Dulanga had more visitors than Taman Wisata Bubohu every day.',
      },
      {
        letter: 'B',
        text: 'On Tuesday, Taman Wisata Bubohu had 35 visitors.',
      },
      {
        letter: 'C',
        text: 'From Friday to Sunday, the number of visitors went up in both places.',
      },
      {
        letter: 'D',
        text: 'On Wednesday, Taman Wisata Bubohu had 45 visitors.',
      },
      {
        letter: 'E',
        text: 'On Monday, Pantai Dulanga had 40 visitors.',
      },
    ],
    correctAnswers: ['A', 'C', 'E'],
    maxScore: 3,
    explanation:
      'Kunci: A, C, E. (A) Benar, batang biru selalu lebih tinggi daripada hijau tiap hari. (B) Salah, Selasa Bubohu = 25 (35 adalah Dulanga). (C) Benar, Jumat→Sabtu→Minggu: Dulanga 80→150→170 dan Bubohu 60→120→140. (D) Salah, Rabu Bubohu = 30 (45 adalah Dulanga). (E) Benar, Senin Dulanga = 40.',
  },
  {
    number: 31,
    stimulusId: 7,
    type: 'pg_kompleks',
    level: 'L2',
    domain: 'numerasi',
    topic: 'Geometry — Area & Perimeter of Poster',
    instruction: 'Pilih tepat 3 opsi jawaban yang benar.',
    prompt: 'Use Data 2. Choose THREE correct statements.',
    options: [
      { letter: 'A', text: 'The area of the paper is 600 cm².' },
      { letter: 'B', text: 'The area of the picture is 100 cm².' },
      { letter: 'C', text: 'The picture is half of the paper.' },
      { letter: 'D', text: 'The paper outside the picture is 500 cm².' },
      { letter: 'E', text: 'The distance around the paper is 50 cm.' },
    ],
    correctAnswers: ['A', 'B', 'D'],
    maxScore: 3,
    explanation:
      'Kunci: A, B, D. Luas kertas = 20 × 30 = 600 cm² (A benar). Luas gambar = 10 × 10 = 100 cm² (B benar). Proporsi gambar = 100/600 = 1/6, bukan setengah (C salah). Luas di luar gambar = 600 − 100 = 500 cm² (D benar). Keliling kertas = 2 × (20 + 30) = 100 cm, bukan 50 cm (E salah).',
  },
  {
    number: 32,
    stimulusId: 7,
    type: 'benar_salah',
    level: 'L2',
    domain: 'numerasi',
    topic: 'Budget & Printing Cost Calculation',
    prompt: 'Use Data 3. The club prints 10 posters. Decide whether each statement is True or False.',
    statements: [
      {
        index: 1,
        text: 'The printing cost for 10 posters is Rp 20,000.',
        correct: 'B',
      },
      {
        index: 2,
        text: 'After printing, the club has Rp 40,000 left.',
        correct: 'S',
      },
      {
        index: 3,
        text: 'With Rp 50,000, the club can print at most 25 posters.',
        correct: 'B',
      },
    ],
    maxScore: 2,
    explanation:
      'Kunci: 1-Benar, 2-Salah, 3-Benar. (1) 10 × Rp 2.000 = Rp 20.000 (Benar). (2) Sisa uang = Rp 50.000 − Rp 20.000 = Rp 30.000, bukan Rp 40.000 (Salah). (3) Maksimal poster = 50.000 ÷ 2.000 = 25 poster (Benar).',
  },

  // ================= STIMULUS 8: Karawo Group “Mawar” (No. 33–35, Numerasi) =================
  {
    number: 33,
    stimulusId: 8,
    type: 'pg',
    level: 'L1',
    domain: 'numerasi',
    topic: 'Sales Revenue Calculation',
    prompt:
      'Use Data 1 and Data 2. How much money did the group get from the sheets sold in July and August?',
    options: [
      { letter: 'A', text: 'Rp 1.200.000' },
      { letter: 'B', text: 'Rp 1.500.000' },
      { letter: 'C', text: 'Rp 2.700.000' },
      { letter: 'D', text: 'Rp 3.000.000' },
      { letter: 'E', text: 'Rp 4.500.000' },
    ],
    correctAnswer: 'C',
    maxScore: 2,
    explanation:
      'Kunci: C. Kain terjual Juli = 12 lembar, Agustus = 15 lembar → total = 12 + 15 = 27 lembar. Pendapatan = 27 × Rp 100.000 = Rp 2.700.000.',
  },
  {
    number: 34,
    stimulusId: 8,
    type: 'benar_salah',
    level: 'L2',
    domain: 'numerasi',
    topic: 'Number Pattern Prediction',
    prompt:
      'Use the “Made” row in Data 1. Decide whether each statement is True or False. The pattern goes on.',
    statements: [
      { index: 1, text: 'Every month, the group makes 3 more sheets.', correct: 'B' },
      { index: 2, text: 'In January, the group makes 30 sheets.', correct: 'B' },
      { index: 3, text: 'In February, the group makes 34 sheets.', correct: 'S' },
    ],
    maxScore: 2,
    explanation:
      'Kunci: 1-Benar, 2-Benar, 3-Salah. Pola baris Made: 12, 15, 18, 21, 24, 27 (bertambah tetap +3 tiap bulan). Januari = 27 + 3 = 30 lembar (Benar). Februari = 30 + 3 = 33 lembar, bukan 34 (Salah).',
  },
  {
    number: 35,
    stimulusId: 8,
    type: 'benar_salah',
    level: 'L3',
    domain: 'numerasi',
    topic: 'Comparing Two Data Trends (Made vs Sold)',
    prompt: 'Use Data 1. Decide whether each conclusion is True or False.',
    statements: [
      {
        index: 1,
        text: 'From July to September, all the sheets that were made were sold.',
        correct: 'B',
      },
      {
        index: 2,
        text: 'Because the group makes more sheets every month, it sells more sheets every month.',
        correct: 'S',
      },
      {
        index: 3,
        text: 'In December, there were more unsold sheets than in November.',
        correct: 'B',
      },
    ],
    maxScore: 2,
    explanation:
      'Kunci: 1-Benar, 2-Salah, 3-Benar. (1) Jul 12/12, Agt 15/15, Sep 18/18 semuanya habis terjual (Benar). (2) Produksi selalu naik, tetapi penjualan stagnan di Nov (20) dan turun di Des (18) (Salah). (3) Tidak terjual: Nov = 24 − 20 = 4 lembar; Des = 27 − 18 = 9 lembar (9 > 4, Benar).',
  },
];

export const ESSAY_NUMBERS_BING_XI: readonly number[] = [5, 14, 15, 20];
