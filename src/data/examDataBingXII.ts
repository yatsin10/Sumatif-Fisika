import { ExamQuestion, Stimulus } from '../types/exam';

/**
 * Bank Soal Asesmen Sumatif Akhir Semester (ASAS) Ganjil — Bahasa Inggris Kelas XII (Fase F)
 * SMA Negeri 1 Batudaa Pantai · T.P. 2026/2027
 * Sumber: NASKAH SOAL ASAS BING XII.pdf (Dokumen 7 — Kunci Jawaban dan Pembahasan)
 *
 * 35 Butir Soal dari 8 Kelompok Stimulus (Total Skor Maksimal = 100):
 * - 10 Pilihan Ganda (No. 1, 2, 6, 10, 14, 18, 19, 23, 29, 33) × 2 = 20 poin
 * - 6 Pilihan Ganda Kompleks (No. 3, 7, 15, 24, 30, 31) × 3 = 18 poin
 * - 15 Benar–Salah (No. 4, 8, 9, 11, 12, 16, 20, 21, 22, 25, 26, 27, 32, 34, 35) × 2 = 30 poin
 * - 4 Uraian (No. 5, 13, 17, 28) × 8 = 32 poin
 */

export const STIMULI_BING_XII: Stimulus[] = [
  {
    id: 1,
    title: 'Text L1 — Rafi and the Red Ribbon Net',
    questionRange: 'Untuk soal nomor 1–5',
    paragraphs: [
      "Rafi lived in Bongo Village, next to the sea. His father, Pak Hamid, was a fisherman. Every morning before school, Rafi helped his father carry the boat engine and check the nets. Their old net had many holes, and for two weeks they had caught very few fish. Rafi's mother often counted their money at night and sighed.",
      'One Saturday, Rafi walked along the beach early in the morning. Near the rocks, he saw a big new net with a red ribbon tied to one corner. It was strong and had no holes. Nobody was around. Rafi\'s heart beat fast. "With this net, Father can catch many fish," he thought. "Nobody will know."',
      'He carried the net home, but he could not smile. At lunch, his father looked at it for a long time. "This is a good net," Pak Hamid said slowly, "but a red ribbon means it belongs to someone. A fisherman without his net is like a farmer without his field." Rafi looked down. He remembered how worried he felt when their own boat engine was lost last year.',
      'That afternoon, Rafi took the net to the village head. The next day, the owner, Pak Yunus, came to their house. He was very happy. "Thank you, Rafi. I looked for it everywhere," he said. He gave Rafi\'s father a good used net as a gift and asked him to fish together on his boat.',
      'That night, Rafi slept well. He understood that the best catch was a clean heart.',
    ],
    visualType: 'bing_xii_stimulus_1_rafi',
    note: 'Catatan kata: conscience/clean heart = hati nurani yang bersih · gift = hadiah',
  },
  {
    id: 2,
    title: "Text L2 — Grandfather's Story of the Lake Guardian",
    questionRange: 'Untuk soal nomor 6–9',
    paragraphs: [
      '(fiction inspired by local folktales)',
      'Grandfather Hasan: Come closer, Sari. I will tell you a story my grandfather told me. Long ago, there was a big, clear lake near our village. A giant fish, called the Lake Guardian, lived in its deep water. The people took only the fish they needed, so the lake stayed clear.',
      'One year, some men became greedy. They took too many fish and threw their rubbish into the water. The Lake Guardian became angry, and the water turned muddy. Soon, nobody could find fish. The villagers were afraid. They met under the big tree and made a promise: take only what you need, and keep the lake clean. After many months, the water became clear again, and the fish came back.',
      'Sari: Is the story true, Grandfather?',
      "Grandfather Hasan: Maybe it is only a story, Sari. But look at the lake today. It is muddier after the rain. Why don't you and your friends find out why?",
      'The next day, Sari and her classmates tested the water with a white plate tied to a rope. They lowered it until they could not see it. At the river mouth, the plate disappeared at 30 cm. In the middle of the lake, it disappeared at 80 cm. "The water near the river mouth is muddier," Sari said. "And there is more rubbish there." She told Grandfather what she found. He smiled. "So the old story still teaches us something," he said.',
    ],
    visualType: 'bing_xii_stimulus_2_lake',
    note: 'Catatan kata: greedy = serakah · rubbish = sampah · muddy = keruh · river mouth = muara sungai',
  },
  {
    id: 3,
    title: 'Text L3 — Nadia Leads Student Volunteers Before the Maulid Celebration',
    questionRange: 'Untuk soal nomor 10–13',
    paragraphs: [
      "BONGO — Nadia Putri, a Grade XI student, led 12 student volunteers to prepare the school for the Maulid celebration on Saturday morning. The team worked from 7 a.m. until 10 a.m. at the school's prayer room.",
      'The volunteers divided into three groups. One group swept the yard, one group arranged the chairs, and the last group made decorations from recycled paper. Nadia checked each group and helped when someone needed it.',
      'Nadia said she almost refused the job. "I was afraid I could not manage my friends and my homework at the same time," she said. After talking with her teacher, she decided to try. "I made a small schedule, so I could finish my homework on Friday night."',
      'The teacher in charge, Ibu Rina, said the activity taught students to be responsible. "Nadia showed that a big task becomes easier when it is shared," she said. The celebration will be held on Sunday morning, and the community is invited.',
    ],
    visualType: 'bing_xii_stimulus_3_maulid',
    note: 'Catatan kata: volunteer = relawan · manage = mengatur · responsible = bertanggung jawab',
  },
  {
    id: 4,
    title: 'Text L4 — Students Check Growth of Mangrove Seedlings at the Beach',
    questionRange: 'Untuk soal nomor 14–17',
    paragraphs: [
      'PANTAI OLELE — A group of science and English club students checked 50 mangrove seedlings on Sunday and found that 42 were growing well. The students measured the height of every seedling and counted its leaves.',
      'Three months ago, the club planted the seedlings after a storm damaged part of the beach. The students wanted to protect the shore from waves and to give young fish a safe place to live.',
      '"Seedlings with more leaves grew taller," said Dimas, the club leader. "The eight that did not grow well were planted in sandy soil." Coastal ranger Pak Anto said that mangrove roots can hold the soil and make waves weaker. "Regular checking is important," he said.',
      'The club will replace the eight seedlings next week and will check the others every month.',
    ],
    visualType: 'bing_xii_stimulus_4_mangrove',
    note: 'Catatan kata: seedling = bibit · shore = garis pantai · coastal ranger = petugas pesisir · replace = mengganti',
  },
  {
    id: 5,
    title: 'Texts L5 — Two Community News Items (Text 1 & Text 2)',
    questionRange: 'Untuk soal nomor 18–22',
    paragraphs: [
      'Text 1: Families in Bongo Prepare for the Walima Tradition',
      'BONGO — Many families in Bongo Village are busy preparing food and traditional cakes for the Walima tradition this week. The families will bring the food, decorated with colorful paper and flowers, to the village mosque on the night of Maulid.',
      'The Walima tradition has been held in the village for many years. It is a way to remember the birth of the Prophet Muhammad SAW and to share food with neighbors.',
      '"We start cooking three days before," said Ibu Salma, a member of the mosque committee. "The food is not only for our families. We share it with everyone who comes." After the prayers, the food will be shared with all visitors.',
      'Text 2: Students Give Food Packages to Elderly Neighbors',
      'BATUDAA PANTAI — Students of a senior high school gave 90 food packages to elderly neighbors on Friday morning. The students walked to the houses around the school and handed the packages to each family.',
      'The idea began three weeks ago, when the student council visited a nearby village and found that several elderly people lived alone. The students then collected rice, eggs, and cooking oil from their own families for two weeks.',
      '"Many of them do not have anyone to help them every day," said Bima, the student council chairman. "We want them to know that we care."',
      'The school counselor, Ibu Ratna, said the activity helped students learn to be sensitive to the people around them.',
    ],
    visualType: 'bing_xii_stimulus_5_dual',
    note: 'Catatan kata: tradition = tradisi · elderly = lanjut usia · counselor = guru BK · sensitive to = peka terhadap',
  },
  {
    id: 6,
    title: 'Texts L6 — Comparing Two Sources on Beach Cleaning',
    questionRange: 'Untuk soal nomor 23–28',
    paragraphs: [
      'Source 1: Local News Website — Volunteers Clean Bongo Beach',
      'BONGO — Forty volunteers cleaned Bongo Beach on Saturday morning and collected 120 kg of waste. According to the village office, 70 kg of the waste was plastic, 30 kg was wood, and 20 kg was other things. The volunteers included students, fishermen, and mothers from the village.',
      'The village head, Pak Idris, said the activity will be held once a month. "Waste from the sea and the river comes back after storms," he said, "so we need to clean regularly."',
      'Source 2: Blog Post — Why Cleaning the Beach Is a Waste of Time',
      'Every month there is another beach cleaning, and every month the beach is dirty again. It is obvious that fishermen are the ones who throw rubbish into the sea. Everybody in this village is lazy, and nobody cares. The volunteers just want to take photos. Cleaning the beach does not change anything, so we should stop doing it.',
    ],
    visualType: 'bing_xii_stimulus_6_beach',
    note: 'Catatan kata: waste/rubbish = sampah · volunteer = relawan · regularly = secara rutin · obvious = jelas/nyata',
  },
  {
    id: 7,
    title: 'Text N1 — Fish and Mangroves in Bongo Village',
    questionRange: 'Untuk soal nomor 29–32',
    paragraphs: [
      'Fishermen in Bongo Village catch fish every day. Students also plant mangrove seedlings on the beach. Here is the data for one week (data simulasi).',
    ],
    table: {
      caption: 'Table 1. Fish Catch (kg)',
      headers: ['Day', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
      rows: [['Fish (kg)', 40, 60, 30, 50, 70]],
    },
    extraTable: {
      caption: 'Table 2. Height of One Mangrove Seedling (cm)',
      headers: ['Week', '1', '2', '3', '4'],
      rows: [['Height (cm)', 20, 25, 30, 35]],
    },
    visualType: 'bing_xii_stimulus_7_fish_mangrove',
    extraLines: [
      'Planting area: The students plant mangroves in a rectangle. It is 8 m long and 5 m wide. They put a rope around the edge.',
    ],
    note: 'Key Words: catch = hasil tangkapan · seedling = bibit · total = jumlah · each = setiap · taller = lebih tinggi · rope = tali · area = luas · long = panjang · wide = lebar',
  },
  {
    id: 8,
    title: 'Text N2 — School Maulid Festival',
    questionRange: 'Untuk soal nomor 33–35',
    paragraphs: [
      "Our school will hold a Maulid Festival on Saturday. Students can buy food and join the activities. Raka's class also wants to order T-shirts for the festival. Here is the plan (data simulasi).",
    ],
    table: {
      caption: 'Table 1. Food Menu',
      headers: ['Item', 'Price'],
      rows: [
        ['Tea (1 cup)', 'Rp3.000'],
        ['Fried banana (1 pack)', 'Rp5.000'],
        ['Cake (1 box)', 'Rp12.000'],
      ],
    },
    extraTable: {
      caption: 'Table 2. Number of Participants',
      headers: ['Grade', 'Last year', 'This year'],
      rows: [
        ['Grade X', 40, 60],
        ['Grade XI', 50, 45],
        ['Grade XII', 30, 30],
      ],
    },
    extraLines: [
      'T-shirt price information: The shop charges Rp10.000 for the design. Each T-shirt costs Rp25.000.',
    ],
    note: 'Key Words: altogether = seluruhnya · price = harga · each = setiap · design = desain · participants = peserta · last year = tahun lalu · this year = tahun ini · increase = kenaikan',
  },
];

export const STIMULUS_MAP_BING_XII: Record<number, Stimulus> = STIMULI_BING_XII.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<number, Stimulus>
);

export const QUESTIONS_BING_XII: ExamQuestion[] = [
  // ================= STIMULUS 1: Text L1 — Rafi and the Red Ribbon Net (No. 1–5) =================
  {
    number: 1,
    stimulusId: 1,
    type: 'pg',
    level: 'L1',
    domain: 'literasi',
    topic: 'Narrative Text — Explicit Cause',
    prompt: "Why did Rafi's family catch very few fish for two weeks?",
    options: [
      { letter: 'A', text: 'The sea was too rough.' },
      { letter: 'B', text: 'Their old net had many holes.' },
      { letter: 'C', text: 'Rafi did not help his father.' },
      { letter: 'D', text: 'The boat engine was broken.' },
      { letter: 'E', text: 'Pak Hamid was sick.' },
    ],
    correctAnswer: 'B',
    maxScore: 2,
    explanation:
      'Kunci: B. Paragraf 1 menyatakan secara tersurat bahwa jaring lama mereka berlubang ("Their old net had many holes") sehingga selama dua minggu hanya sedikit ikan yang tertangkap. Opsi lain tidak disebut dalam teks.',
  },
  {
    number: 2,
    stimulusId: 1,
    type: 'pg',
    level: 'L1',
    domain: 'literasi',
    topic: 'Narrative Text — Specific Detail (Setting)',
    prompt: 'Where did Rafi find the new net?',
    options: [
      { letter: 'A', text: 'In front of his house' },
      { letter: 'B', text: "On his father's boat" },
      { letter: 'C', text: 'Near the rocks on the beach' },
      { letter: 'D', text: "At the village head's office" },
      { letter: 'E', text: 'At the market' },
    ],
    correctAnswer: 'C',
    maxScore: 2,
    explanation:
      "Kunci: C. Paragraf 2 menyebutkan: 'Near the rocks, he saw a big new net' saat Rafi berjalan di pantai. Kantor kepala desa adalah tempat Rafi menyerahkan jaring tersebut.",
  },
  {
    number: 3,
    stimulusId: 1,
    type: 'pg_kompleks',
    level: 'L2',
    domain: 'literasi',
    topic: 'Narrative Text — Character Traits',
    instruction: 'Pilih tepat 3 jawaban yang benar.',
    prompt: 'Which THREE statements describe Rafi in the story? Choose THREE correct answers.',
    options: [
      { letter: 'A', text: 'He was tempted to keep the net at first.' },
      { letter: 'B', text: 'He understood how the owner of the net might feel.' },
      { letter: 'C', text: 'He chose to be honest in the end.' },
      { letter: 'D', text: 'He kept the net because his father asked him to.' },
      { letter: 'E', text: 'He was angry with his father for the advice.' },
    ],
    correctAnswers: ['A', 'B', 'C'],
    maxScore: 3,
    explanation:
      "Kunci: A, B, C. A benar: jantungnya berdebar dan ia berpikir 'Nobody will know'. B benar: ia teringat rasa khawatir saat mesin perahu mereka hilang. C benar: ia menyerahkan jaring kepada kepala desa. D salah: ayah hanya mengingatkan arti pita merah. E salah: Rafi menunduk dan merenung, bukan marah.",
  },
  {
    number: 4,
    stimulusId: 1,
    type: 'benar_salah',
    level: 'L2',
    domain: 'literasi',
    topic: 'Narrative Text — Generic Structure',
    prompt: 'Read the statements about the structure of the story. Are they true or false?',
    statements: [
      {
        index: 1,
        text: 'The complication begins when Rafi finds the net with a red ribbon.',
        correct: 'B',
      },
      {
        index: 2,
        text: 'The resolution happens when Pak Hamid buys a new net for Rafi.',
        correct: 'S',
      },
      {
        index: 3,
        text: 'The orientation introduces Rafi, his father, and the problem with the old net.',
        correct: 'B',
      },
    ],
    maxScore: 2,
    explanation:
      'Kunci: 1-Benar, 2-Salah, 3-Benar. (1) Konflik (tergoda menyimpan jaring) dimulai saat Rafi menemukan jaring bertanda pita merah (Benar). (2) Resolusi terjadi saat Rafi mengembalikan jaring dan pemilik memberi hadiah; ayah tidak membeli jaring (Salah). (3) Paragraf 1 memperkenalkan tokoh, latar, dan masalah jaring lama (Benar).',
  },
  {
    number: 5,
    stimulusId: 1,
    type: 'uraian',
    level: 'L3',
    domain: 'literasi',
    topic: 'Narrative Text — Moral Value & Application',
    prompt:
      'What moral lesson does the story teach? Explain how this lesson can be used in the daily life of students, using evidence from the story. (Answer in 2–4 sentences.)',
    idealAnswer: [
      "The story teaches us to be honest and respect other people's things. Rafi wanted to keep the net, but he remembered how it feels to lose something, so he returned it to the owner. Students can use this lesson, for example, by returning a lost wallet or phone to its owner.",
    ],
    alternativeAnswers: [
      'Jawaban berbahasa Inggris sederhana (2–4 kalimat) diterima penuh selama memuat pesan moral (kejujuran/empati/hati nurani bersih), bukti dari cerita Rafi, dan contoh penerapan nyata di kehidupan siswa (mis. mengembalikan barang temuan di sekolah, tidak mencontek). Kesalahan tata bahasa kecil tidak mengurangi skor bila gagasan dan buktinya tepat.',
    ],
    rubric: [
      {
        id: '5a',
        aspectName: 'A. Ketepatan pesan moral cerita',
        maxScore: 2,
        score2Desc:
          'Menyatakan pesan moral dengan jelas dan tepat (kejujuran, tidak mengambil barang orang lain, empati, atau ketenangan hati/clean heart).',
        score1Desc: 'Pesan moral terlalu umum atau kurang tegas (mis. hanya "be good").',
        score0Desc: 'Pesan moral tidak sesuai cerita atau kosong.',
      },
      {
        id: '5b',
        aspectName: 'B. Dukungan bukti dari cerita',
        maxScore: 2,
        score2Desc:
          'Menyertakan bukti spesifik dari cerita (Rafi sempat tergoda, teringat mesin perahu yang hilang/nasihat ayah, lalu menyerahkan jaring berpita merah ke kepala desa/pemiliknya).',
        score1Desc: 'Menyinggung cerita secara sangat singkat tanpa rincian bukti yang jelas.',
        score0Desc: 'Tidak ada bukti dari cerita, keliru, atau kosong.',
      },
      {
        id: '5c',
        aspectName: 'C. Penerapan dalam kehidupan sehari-hari siswa',
        maxScore: 2,
        score2Desc:
          'Memberikan contoh konkret yang relevan bagi siswa (mis. mengembalikan dompet/HP/alat tulis yang ditemukan di sekolah kepada pemilik atau guru).',
        score1Desc: 'Menyebut penerapan secara umum tanpa contoh konkret.',
        score0Desc: 'Tidak menjelaskan penerapan bagi siswa atau kosong.',
      },
      {
        id: '5d',
        aspectName: 'D. Keterbacaan & kesesuaian format (2–4 kalimat)',
        maxScore: 2,
        score2Desc:
          'Gagasan mudah dipahami dalam satu paragraf pendek (2–4 kalimat); kesalahan tata bahasa kecil dimaklumi sesuai petunjuk soal jika makna jelas.',
        score1Desc:
          'Dapat dipahami tetapi terlalu singkat (1 kalimat) atau berbelit-belit sehingga sebagian makna kurang jelas.',
        score0Desc: 'Tidak dapat dipahami atau kosong.',
      },
    ],
    maxScore: 8,
    explanation:
      "Contoh jawaban penuh: The story teaches us to be honest and respect other people's things. Rafi wanted to keep the net, but he remembered how it feels to lose something, so he returned it to the owner. Students can use this lesson, for example, by returning a lost wallet or phone to its owner.",
  },

  // ================= STIMULUS 2: Text L2 — Lake Guardian (No. 6–9) =================
  {
    number: 6,
    stimulusId: 2,
    type: 'pg',
    level: 'L1',
    domain: 'literasi',
    topic: 'Narrative Transcript — Specific Detail',
    prompt: 'At what depth did the white plate disappear at the river mouth?',
    options: [
      { letter: 'A', text: '10 cm' },
      { letter: 'B', text: '30 cm' },
      { letter: 'C', text: '50 cm' },
      { letter: 'D', text: '80 cm' },
      { letter: 'E', text: '100 cm' },
    ],
    correctAnswer: 'B',
    maxScore: 2,
    explanation:
      'Kunci: B. Paragraf terakhir: di muara sungai (river mouth) piring putih menghilang pada kedalaman 30 cm. Adapun 80 cm adalah hasil pengukuran di tengah danau.',
  },
  {
    number: 7,
    stimulusId: 2,
    type: 'pg_kompleks',
    level: 'L2',
    domain: 'literasi',
    topic: 'Narrative Transcript — True Statements',
    instruction: 'Pilih tepat 3 jawaban yang benar.',
    prompt: 'Which THREE statements are true according to the transcript? Choose THREE correct answers.',
    options: [
      {
        letter: 'A',
        text: 'In the story, the water turned muddy after some greedy men took too many fish and threw rubbish into the lake.',
      },
      {
        letter: 'B',
        text: 'The villagers made a promise to take only what they needed and to keep the lake clean.',
      },
      { letter: 'C', text: 'Grandfather Hasan said that the story was surely true.' },
      {
        letter: 'D',
        text: "Sari's test showed that the water at the river mouth was muddier than in the middle of the lake.",
      },
      {
        letter: 'E',
        text: 'The white plate disappeared deeper at the river mouth than in the middle of the lake.',
      },
    ],
    correctAnswers: ['A', 'B', 'D'],
    maxScore: 3,
    explanation:
      "Kunci: A, B, D. A dan B sesuai alur cerita kakek (komplikasi dan resolusi). D sesuai hasil tes: 30 cm (muara) lebih dangkal daripada 80 cm (tengah), berarti air muara lebih keruh. C salah: kakek berkata 'Maybe it is only a story'. E salah: piring menghilang pada kedalaman lebih dangkal di muara.",
  },
  {
    number: 8,
    stimulusId: 2,
    type: 'benar_salah',
    level: 'L2',
    domain: 'literasi',
    topic: 'Narrative Transcript — Plot & Theme',
    prompt: 'Read the statements about the plot of the transcript. Are they true or false?',
    statements: [
      {
        index: 1,
        text: 'In the story, the Lake Guardian became angry because the villagers made a promise.',
        correct: 'S',
      },
      {
        index: 2,
        text: 'After the water turned muddy, the villagers promised to take only what they needed and to keep the lake clean.',
        correct: 'B',
      },
      {
        index: 3,
        text: "Sari's findings and Grandfather's story both point to a similar lesson about caring for the lake.",
        correct: 'B',
      },
    ],
    maxScore: 2,
    explanation:
      'Kunci: 1-Salah, 2-Benar, 3-Benar. (1) Penjaga danau marah karena orang-orang serakah dan membuang sampah, bukan karena janji (Salah). (2) Janji dibuat setelah air keruh (Benar). (3) Temuan Sari dan cerita kakek sama-sama menyiratkan pesan menjaga kebersihan danau (Benar).',
  },
  {
    number: 9,
    stimulusId: 2,
    type: 'benar_salah',
    level: 'L3',
    domain: 'literasi',
    topic: 'Narrative Craft — Author Technique & Evidence',
    prompt: 'Think about how the author wrote the story. Are the statements true or false?',
    statements: [
      {
        index: 1,
        text: 'The author uses a conversation between Sari and Grandfather to connect an old tale with a modern investigation.',
        correct: 'B',
      },
      {
        index: 2,
        text: "Sari's conclusion about the river mouth is supported by the plate test and her observation of rubbish.",
        correct: 'B',
      },
      {
        index: 3,
        text: 'The Lake Guardian is described as a real animal that Sari sees at the lake.',
        correct: 'S',
      },
    ],
    maxScore: 2,
    explanation:
      'Kunci: 1-Benar, 2-Benar, 3-Salah. (1) Dialog Sari–kakek menjembatani legenda dan penyelidikan modern (Benar). (2) Kesimpulan Sari didukung data piring putih (30 cm vs 80 cm) dan pengamatan sampah (Benar). (3) Penjaga danau hanya hadir dalam cerita kakek; Sari tidak melihatnya (Salah).',
  },

  // ================= STIMULUS 3: Text L3 — Nadia Leads Student Volunteers (No. 10–13) =================
  {
    number: 10,
    stimulusId: 3,
    type: 'pg',
    level: 'L1',
    domain: 'literasi',
    topic: 'News Item — Specific Information',
    prompt: 'How many student volunteers did Nadia lead?',
    options: [
      { letter: 'A', text: '3' },
      { letter: 'B', text: '10' },
      { letter: 'C', text: '12' },
      { letter: 'D', text: '13' },
      { letter: 'E', text: '15' },
    ],
    correctAnswer: 'C',
    maxScore: 2,
    explanation:
      'Kunci: C. Kalimat pertama menyatakan secara eksplisit: "Nadia Putri, a Grade XI student, led 12 student volunteers...". Angka 3 adalah jumlah kelompok; 13 muncul bila Nadia ikut dihitung (tidak disebut).',
  },
  {
    number: 11,
    stimulusId: 3,
    type: 'benar_salah',
    level: 'L1',
    domain: 'literasi',
    topic: 'News Item — Factual Details',
    prompt: 'Read the statements about the news item. Are they true or false?',
    statements: [
      {
        index: 1,
        text: 'Nadia decided to try the job after talking with her teacher.',
        correct: 'B',
      },
      {
        index: 2,
        text: 'Nadia finished her homework by making a small schedule.',
        correct: 'B',
      },
      {
        index: 3,
        text: 'Nadia almost refused the job because she did not like her friends.',
        correct: 'S',
      },
    ],
    maxScore: 2,
    explanation:
      'Kunci: 1-Benar, 2-Benar, 3-Salah. (1) Paragraf 3: setelah berbicara dengan guru ia memutuskan mencoba (Benar). (2) Ia membuat jadwal kecil agar PR selesai Jumat malam (Benar). (3) Alasannya takut tidak bisa mengatur teman dan PR sekaligus, bukan tidak menyukai temannya (Salah).',
  },
  {
    number: 12,
    stimulusId: 3,
    type: 'benar_salah',
    level: 'L3',
    domain: 'literasi',
    topic: 'News Item — Evaluating Text Quality',
    prompt: 'Think about the quality of the news item. Are the statements true or false?',
    statements: [
      {
        index: 1,
        text: 'The article does not tell where the preparation took place.',
        correct: 'S',
      },
      {
        index: 2,
        text: "The teacher's quote supports the idea that sharing a big task makes it easier.",
        correct: 'B',
      },
      {
        index: 3,
        text: "The article mostly uses the writer's own opinion instead of facts.",
        correct: 'S',
      },
    ],
    maxScore: 2,
    explanation:
      "Kunci: 1-Salah, 2-Benar, 3-Salah. (1) Artikel menyebut tempatnya: musala sekolah / the school's prayer room (Salah). (2) Kutipan Ibu Rina mendukung gagasan bahwa tugas besar menjadi mudah bila dibagi (Benar). (3) Artikel dominan memuat fakta (waktu, jumlah, kegiatan) dan kutipan narasumber, bukan opini penulis (Salah).",
  },
  {
    number: 13,
    stimulusId: 3,
    type: 'uraian',
    level: 'L3',
    domain: 'literasi',
    topic: 'News Item — Personal Stance with Evidence',
    prompt:
      'Nadia was afraid at first, but she decided to try the job. If you were offered a similar responsibility at school, would you accept it? Give your opinion and support it with at least one reason from the article. (Answer in 2–4 sentences.)',
    idealAnswer: [
      'I would accept it. Like Nadia, I can make a small schedule so that I can finish my homework. Also, the job is easier when it is shared with friends, so I will not feel afraid.',
    ],
    alternativeAnswers: [
      'Pendapat MENOLAK (atau menerima dengan syarat) juga dapat diterima penuh jika logis dan didukung minimal satu alasan/bukti dari artikel (mis. khawatir sulit mengatur teman dan pekerjaan rumah sekaligus seperti yang sempat dirasakan Nadia, sehingga perlu konsultasi guru atau jadwal dulu). Kesalahan tata bahasa kecil tidak mengurangi skor bila gagasan dan bukti tepat.',
    ],
    rubric: [
      {
        id: '13a',
        aspectName: 'A. Kejelasan pendapat pribadi',
        maxScore: 2,
        score2Desc:
          'Menyatakan sikap dengan jelas (bersedia menerima / tidak menerima tanggung jawab serupa).',
        score1Desc: 'Pendapat kurang tegas atau tersirat.',
        score0Desc: 'Tidak menyatakan pendapat atau kosong.',
      },
      {
        id: '13b',
        aspectName: 'B. Dukungan alasan/bukti dari artikel',
        maxScore: 2,
        score2Desc:
          'Mengutip/merujuk minimal satu bukti akurat dari artikel (mis. membuat jadwal kecil untuk PR, membagi tugas dalam kelompok sehingga lebih mudah, belajar bertanggung jawab, atau berdiskusi dengan guru).',
        score1Desc: 'Alasan masih berkaitan tetapi kurang merujuk informasi spesifik dari artikel.',
        score0Desc: 'Tidak ada alasan dari artikel atau keliru/kosong.',
      },
      {
        id: '13c',
        aspectName: 'C. Penalaran dan keterkaitan argumen',
        maxScore: 2,
        score2Desc:
          'Penalaran logis dan menghubungkan sikap dengan alasan/bukti secara padu (mis. menggunakan because, so, also).',
        score1Desc: 'Penalaran cukup masuk akal namun singkat atau kurang terhubung.',
        score0Desc: 'Tidak logis atau kosong.',
      },
      {
        id: '13d',
        aspectName: 'D. Keterbacaan & kesesuaian format (2–4 kalimat)',
        maxScore: 2,
        score2Desc:
          'Ditulis jelas dalam satu paragraf pendek (2–4 kalimat); kesalahan tata bahasa kecil tidak mengurangi skor jika makna tepat.',
        score1Desc: 'Dapat dipahami tetapi hanya 1 kalimat atau sebagian kalimat kurang jelas.',
        score0Desc: 'Tidak dapat dipahami atau kosong.',
      },
    ],
    maxScore: 8,
    explanation:
      'Contoh jawaban penuh: I would accept it. Like Nadia, I can make a small schedule so that I can finish my homework. Also, the job is easier when it is shared with friends, so I will not feel afraid.',
  },

  // ================= STIMULUS 4: Text L4 — Mangrove Seedlings (No. 14–17) =================
  {
    number: 14,
    stimulusId: 4,
    type: 'pg',
    level: 'L1',
    domain: 'literasi',
    topic: 'News Item — Specific Information',
    prompt: 'How many mangrove seedlings were growing well?',
    options: [
      { letter: 'A', text: '8' },
      { letter: 'B', text: '40' },
      { letter: 'C', text: '42' },
      { letter: 'D', text: '50' },
      { letter: 'E', text: '58' },
    ],
    correctAnswer: 'C',
    maxScore: 2,
    explanation:
      'Kunci: C. Kalimat pertama menyatakan: dari 50 bibit mangrove yang diperiksa, 42 tumbuh dengan baik ("42 were growing well"). Angka 8 adalah bibit yang tidak tumbuh baik; 50 adalah total seluruh bibit.',
  },
  {
    number: 15,
    stimulusId: 4,
    type: 'pg_kompleks',
    level: 'L2',
    domain: 'literasi',
    topic: 'News Item — Generic Structure',
    instruction: 'Pilih tepat 3 jawaban yang benar.',
    prompt:
      'Which THREE statements correctly describe the structure of the news item? Choose THREE correct answers.',
    options: [
      {
        letter: 'A',
        text: 'The first paragraph tells the newsworthy event (the main event).',
      },
      {
        letter: 'B',
        text: 'The second paragraph gives background events: why and when the seedlings were planted.',
      },
      {
        letter: 'C',
        text: 'The third paragraph gives sources through the words of Dimas and Pak Anto.',
      },
      { letter: 'D', text: 'The headline gives background events about the storm.' },
      { letter: 'E', text: 'The last paragraph tells the main event.' },
    ],
    correctAnswers: ['A', 'B', 'C'],
    maxScore: 3,
    explanation:
      'Kunci: A, B, C. Paragraf 1 memuat peristiwa utama (newsworthy event); paragraf 2 latar belakang (tiga bulan lalu, setelah badai); paragraf 3 sumber melalui kutipan Dimas dan Pak Anto. D salah: judul meringkas peristiwa utama, bukan latar belakang. E salah: paragraf terakhir berisi rencana tindak lanjut.',
  },
  {
    number: 16,
    stimulusId: 4,
    type: 'benar_salah',
    level: 'L3',
    domain: 'literasi',
    topic: 'News Item — Reliability & Evidence',
    prompt: 'Think about the quality of the news item. Are the statements true or false?',
    statements: [
      {
        index: 1,
        text: 'The report proves that mangroves grow well in sandy soil.',
        correct: 'S',
      },
      {
        index: 2,
        text: 'The report is not reliable because it has no quotes from people.',
        correct: 'S',
      },
      {
        index: 3,
        text: 'Numbers such as "42 of 50" make the report more specific.',
        correct: 'B',
      },
    ],
    maxScore: 2,
    explanation:
      'Kunci: 1-Salah, 2-Salah, 3-Benar. (1) Teks justru menyebut delapan bibit di tanah berpasir tidak tumbuh baik (Salah). (2) Laporan memuat kutipan Dimas dan Pak Anto sehingga sumbernya jelas (Salah). (3) Angka 42 dari 50 membuat informasi lebih spesifik dan dapat diperiksa (Benar).',
  },
  {
    number: 17,
    stimulusId: 4,
    type: 'uraian',
    level: 'L3',
    domain: 'literasi',
    topic: 'News Item — Making an Inference from Evidence',
    prompt:
      'Dimas said that the eight seedlings that did not grow well were planted in sandy soil. What can you infer about the best place to plant mangrove seedlings? Explain your answer using information from the article. (Answer in 2–4 sentences.)',
    idealAnswer: [
      'I think sandy soil is probably not the best place for mangrove seedlings. The article says the eight seedlings in sandy soil did not grow well, while 42 other seedlings grew well. So the club should plant seedlings in other kinds of soil.',
    ],
    alternativeAnswers: [
      'Jawaban lain diterima penuh selama menyimpulkan bahwa tanah berpasir bukan tempat terbaik bagi bibit mangrove (sebaiknya ditanam di jenis tanah lain/berlumpur yang sesuai di garis pantai) dengan bukti 8 bibit di tanah berpasir tidak tumbuh baik sedangkan 42 lainnya tumbuh baik (dapat juga menyebut pengecekan rutin / akar menahan tanah). Kesalahan tata bahasa kecil tidak mengurangi skor jika gagasan dan bukti tepat.',
    ],
    rubric: [
      {
        id: '17a',
        aspectName: 'A. Ketepatan inferensi lokasi tanam',
        maxScore: 2,
        score2Desc:
          'Menyimpulkan dengan tepat bahwa tanah berpasir bukan tempat terbaik untuk bibit mangrove dan sebaiknya ditanam di jenis tanah lain (tidak berpasir/berlumpur).',
        score1Desc: 'Inferensi masih ragu-ragu atau hanya mengulang kalimat Dimas tanpa simpulan.',
        score0Desc: 'Inferensi keliru (mis. menyarankan tanah berpasir) atau kosong.',
      },
      {
        id: '17b',
        aspectName: 'B. Dukungan bukti data dari artikel',
        maxScore: 2,
        score2Desc:
          'Menyertakan bukti akurat dari teks (8 bibit di tanah berpasir tidak tumbuh baik dibandingkan 42 bibit lain dari 50 yang tumbuh baik).',
        score1Desc: 'Hanya menyebut sebagian bukti (mis. menyebut 8 bibit saja tanpa perbandingan 42/50).',
        score0Desc: 'Tidak ada bukti dari artikel atau kosong.',
      },
      {
        id: '17c',
        aspectName: 'C. Penjelasan logis / saran tindak lanjut',
        maxScore: 2,
        score2Desc:
          'Menjelaskan keterkaitan bukti dengan inferensi secara logis dan/atau memberi saran tepat (memindahkan/mengganti 8 bibit ke tanah yang lebih cocok dan mengecek rutin).',
        score1Desc: 'Penjelasan sangat singkat namun arah penalarannya benar.',
        score0Desc: 'Penalaran tidak logis atau kosong.',
      },
      {
        id: '17d',
        aspectName: 'D. Keterbacaan & kesesuaian format (2–4 kalimat)',
        maxScore: 2,
        score2Desc:
          'Ditulis jelas dalam satu paragraf pendek (2–4 kalimat); kesalahan tata bahasa kecil tidak mengurangi skor bila makna jelas.',
        score1Desc: 'Dapat dipahami tetapi hanya 1 kalimat atau sedikit membingungkan.',
        score0Desc: 'Tidak dapat dipahami atau kosong.',
      },
    ],
    maxScore: 8,
    explanation:
      'Contoh jawaban penuh: I think sandy soil is probably not the best place for mangrove seedlings. The article says the eight seedlings in sandy soil did not grow well, while 42 other seedlings grew well. So the club should plant seedlings in other kinds of soil.',
  },

  // ================= STIMULUS 5: Texts L5 — Two Community News Items (No. 18–22) =================
  {
    number: 18,
    stimulusId: 5,
    type: 'pg',
    level: 'L1',
    domain: 'literasi',
    topic: 'News Item (Text 1) — Time Detail',
    prompt: 'According to Text 1, when will the families bring the food to the mosque?',
    options: [
      { letter: 'A', text: 'Three days before Maulid' },
      { letter: 'B', text: 'On the night of Maulid' },
      { letter: 'C', text: 'On Friday' },
      { letter: 'D', text: 'After the prayers' },
      { letter: 'E', text: 'Next week' },
    ],
    correctAnswer: 'B',
    maxScore: 2,
    explanation:
      "Kunci: B. Paragraf 1 Text 1 menyatakan makanan dibawa ke masjid pada malam Maulid ('on the night of Maulid'). 'Three days before' adalah waktu mulai memasak; 'after the prayers' adalah waktu makanan dibagikan.",
  },
  {
    number: 19,
    stimulusId: 5,
    type: 'pg',
    level: 'L1',
    domain: 'literasi',
    topic: 'News Item (Text 2) — Identifying Source',
    prompt: 'Who is Bima in Text 2?',
    options: [
      { letter: 'A', text: 'A teacher' },
      { letter: 'B', text: 'The school counselor' },
      { letter: 'C', text: 'The student council chairman' },
      { letter: 'D', text: 'A member of the mosque committee' },
      { letter: 'E', text: 'An elderly neighbor' },
    ],
    correctAnswer: 'C',
    maxScore: 2,
    explanation:
      "Kunci: C. Paragraf 3 Text 2: 'said Bima, the student council chairman'. Guru BK adalah Ibu Ratna; anggota panitia masjid adalah Ibu Salma (Text 1).",
  },
  {
    number: 20,
    stimulusId: 5,
    type: 'benar_salah',
    level: 'L2',
    domain: 'literasi',
    topic: 'Comparing Two News Items — Structure',
    prompt: 'Compare Text 1 and Text 2. Are the statements true or false?',
    statements: [
      {
        index: 1,
        text: 'Both texts tell the newsworthy event in the first paragraph.',
        correct: 'B',
      },
      {
        index: 2,
        text: 'Only Text 1 includes a quote from a person involved.',
        correct: 'S',
      },
      {
        index: 3,
        text: 'Text 2 does not give any background events.',
        correct: 'S',
      },
    ],
    maxScore: 2,
    explanation:
      'Kunci: 1-Benar, 2-Salah, 3-Salah. (1) Paragraf pertama kedua teks memuat peristiwa utama (Benar). (2) Text 2 juga memuat kutipan Bima dan pernyataan Ibu Ratna (Salah). (3) Paragraf 2 Text 2 menjelaskan latar belakang bagaimana ide kegiatan bermula tiga minggu sebelumnya (Salah).',
  },
  {
    number: 21,
    stimulusId: 5,
    type: 'benar_salah',
    level: 'L3',
    domain: 'literasi',
    topic: 'Evaluating Two News Items — Content & Evidence',
    prompt: 'Evaluate Text 1 and Text 2. Are the statements true or false?',
    statements: [
      {
        index: 1,
        text: 'The quote from Ibu Salma helps readers understand why the Walima tradition is important to the community.',
        correct: 'B',
      },
      {
        index: 2,
        text: 'Text 2 would be more reliable if it did not give the number of food packages.',
        correct: 'S',
      },
      {
        index: 3,
        text: 'Text 1 gives no reason for the Walima tradition.',
        correct: 'S',
      },
    ],
    maxScore: 2,
    explanation:
      'Kunci: 1-Benar, 2-Salah, 3-Salah. (1) Kutipan Ibu Salma menegaskan makna berbagi dalam tradisi (Benar). (2) Angka 90 paket makanan justru membuat informasi lebih spesifik dan dapat diperiksa (Salah). (3) Text 1 menyebut tradisi untuk mengenang kelahiran Nabi Muhammad SAW dan berbagi makanan dengan tetangga (Salah).',
  },
  {
    number: 22,
    stimulusId: 5,
    type: 'benar_salah',
    level: 'L3',
    domain: 'literasi',
    topic: 'Synthesizing Two News Items',
    prompt: 'Evaluate the two texts together. Are the statements true or false?',
    statements: [
      {
        index: 1,
        text: 'The headline of Text 2 does not match its main event.',
        correct: 'S',
      },
      {
        index: 2,
        text: 'Text 1 and Text 2 are opinion articles because they include quotes.',
        correct: 'S',
      },
      {
        index: 3,
        text: 'Together, the two texts show that community activities can be organized by different groups, such as families and students.',
        correct: 'B',
      },
    ],
    maxScore: 2,
    explanation:
      'Kunci: 1-Salah, 2-Salah, 3-Benar. (1) Judul Text 2 sesuai dengan peristiwa utamanya (Salah). (2) Keduanya adalah berita (news item); kutipan adalah sumber informasi, bukan tanda artikel opini (Salah). (3) Keluarga (Text 1) dan siswa (Text 2) sama-sama menggerakkan kegiatan berbagi di masyarakat (Benar).',
  },

  // ================= STIMULUS 6: Texts L6 — Comparing Two Sources (No. 23–28) =================
  {
    number: 23,
    stimulusId: 6,
    type: 'pg',
    level: 'L1',
    domain: 'literasi',
    topic: 'News Item (Source 1) — Quantitative Detail',
    prompt: 'According to Source 1, how much of the waste was plastic?',
    options: [
      { letter: 'A', text: '20 kg' },
      { letter: 'B', text: '30 kg' },
      { letter: 'C', text: '40 kg' },
      { letter: 'D', text: '70 kg' },
      { letter: 'E', text: '120 kg' },
    ],
    correctAnswer: 'D',
    maxScore: 2,
    explanation:
      'Kunci: D. Source 1 menyatakan: 70 kg sampah adalah plastik (30 kg kayu, 20 kg lainnya). Angka 120 kg adalah total sampah; 40 adalah jumlah relawan.',
  },
  {
    number: 24,
    stimulusId: 6,
    type: 'pg_kompleks',
    level: 'L2',
    domain: 'literasi',
    topic: 'Comparing Two Sources — Objectivity vs Bias',
    instruction: 'Pilih tepat 3 jawaban yang benar.',
    prompt:
      'Which THREE statements show a difference between Source 1 and Source 2? Choose THREE correct answers.',
    options: [
      { letter: 'A', text: 'Source 1 gives numbers about the waste; Source 2 does not.' },
      {
        letter: 'B',
        text: 'Source 1 quotes a named person; Source 2 does not quote any named source.',
      },
      {
        letter: 'C',
        text: 'Source 1 is about a beach cleaning; Source 2 is about a market.',
      },
      {
        letter: 'D',
        text: 'Source 2 uses strong words such as "lazy" about people; Source 1 reports facts.',
      },
      { letter: 'E', text: 'Both sources say that beach cleaning should stop.' },
    ],
    correctAnswers: ['A', 'B', 'D'],
    maxScore: 3,
    explanation:
      'Kunci: A, B, D. Ketiganya adalah perbedaan nyata (data angka, kutipan narasumber bernama, pilihan kata emosional/menyerang vs pelaporan fakta). C salah: keduanya membahas pembersihan pantai. E salah: hanya Source 2 yang menyarankan berhenti.',
  },
  {
    number: 25,
    stimulusId: 6,
    type: 'benar_salah',
    level: 'L1',
    domain: 'literasi',
    topic: 'News Item (Source 1) — Factual Verification',
    prompt: 'Read Source 1 again. Are the statements true or false?',
    statements: [
      {
        index: 1,
        text: 'The beach cleaning was held on Sunday morning.',
        correct: 'S',
      },
      {
        index: 2,
        text: 'Forty volunteers joined the beach cleaning.',
        correct: 'B',
      },
      {
        index: 3,
        text: 'The village head said the cleaning will be held every week.',
        correct: 'S',
      },
    ],
    maxScore: 2,
    explanation:
      'Kunci: 1-Salah, 2-Benar, 3-Salah. (1) Kegiatan dilakukan Sabtu pagi / Saturday morning (Salah). (2) Empat puluh relawan ikut membersihkan pantai (Benar). (3) Kepala desa menyebut kegiatan diadakan sebulan sekali / once a month, bukan setiap minggu (Salah).',
  },
  {
    number: 26,
    stimulusId: 6,
    type: 'benar_salah',
    level: 'L2',
    domain: 'literasi',
    topic: 'Comparing Two Sources — Claims & Evidence',
    prompt: 'Read both sources. Are the statements true or false?',
    statements: [
      {
        index: 1,
        text: 'Pak Idris believes regular cleaning is needed because waste comes back after storms.',
        correct: 'B',
      },
      {
        index: 2,
        text: 'The writer of Source 2 thinks that beach cleaning does not change anything.',
        correct: 'B',
      },
      {
        index: 3,
        text: 'Source 2 explains its opinion with data from the village office.',
        correct: 'S',
      },
    ],
    maxScore: 2,
    explanation:
      'Kunci: 1-Benar, 2-Benar, 3-Salah. (1) Sesuai kutipan Pak Idris di Source 1 (Benar). (2) Source 2 menyatakan pembersihan pantai tidak mengubah apa pun (Benar). (3) Source 2 tidak memuat data apa pun, apalagi dari kantor desa (Salah).',
  },
  {
    number: 27,
    stimulusId: 6,
    type: 'benar_salah',
    level: 'L2',
    domain: 'literasi',
    topic: 'Comparing Two Sources — Topic & Viewpoint',
    prompt: 'Compare the two sources. Are the statements true or false?',
    statements: [
      {
        index: 1,
        text: 'Source 2 says that students are the ones who throw the rubbish.',
        correct: 'S',
      },
      {
        index: 2,
        text: 'Source 1 and Source 2 both talk about the problem of beach waste.',
        correct: 'B',
      },
      {
        index: 3,
        text: 'The two sources have different opinions about whether cleaning the beach is useful.',
        correct: 'B',
      },
    ],
    maxScore: 2,
    explanation:
      'Kunci: 1-Salah, 2-Benar, 3-Benar. (1) Source 2 menuduh nelayan (fishermen), bukan siswa (Salah). (2) Keduanya membahas masalah sampah di pantai (Benar). (3) Source 1 menyiratkan pembersihan rutin diperlukan, sedangkan Source 2 menyebutnya tidak berguna (Benar).',
  },
  {
    number: 28,
    stimulusId: 6,
    type: 'uraian',
    level: 'L3',
    domain: 'literasi',
    topic: 'Critical Literacy — Evaluating Source Credibility',
    prompt:
      'Which source is more accurate and objective, Source 1 or Source 2? Explain your answer with TWO pieces of evidence from the texts. (Answer in 2–4 sentences.)',
    idealAnswer: [
      'Source 1 is more accurate and objective. It gives data from the village office, such as 120 kg of waste and 70 kg of plastic, and it quotes the village head. Source 2 uses opinions and strong words like "lazy" without any data.',
    ],
    alternativeAnswers: [
      'Jawaban lain diterima penuh selama memilih Source 1 dan menyertakan minimal DUA bukti perbandingan/objektivitas dari teks (mis. data kuantitatif 40 relawan / 120 kg sampah / 70 kg plastik dari kantor desa, kutipan sumber bernama Pak Idris, bahasa netral tanpa generalisasi; atau membandingkannya dengan Source 2 yang bias/menuduh nelayan/memakai kata "lazy" tanpa data). Kesalahan tata bahasa kecil tidak mengurangi skor bila gagasan dan buktinya tepat.',
    ],
    rubric: [
      {
        id: '28a',
        aspectName: 'A. Ketepatan pilihan sumber (Source 1)',
        maxScore: 2,
        score2Desc: 'Memilih Source 1 secara tegas sebagai sumber yang lebih akurat dan objektif.',
        score1Desc: 'Pilihan tersirat mengarah ke Source 1 tetapi tidak dinyatakan tegas.',
        score0Desc: 'Memilih Source 2, tidak memilih, atau kosong.',
      },
      {
        id: '28b',
        aspectName: 'B. Bukti pertama dari teks',
        maxScore: 2,
        score2Desc:
          'Menyajikan bukti pertama yang akurat dan spesifik (mis. data angka dari kantor desa: 40 relawan, 120 kg sampah, 70 kg plastik, 30 kg kayu, 20 kg lainnya).',
        score1Desc: 'Menyebut "has data/facts" secara umum tanpa contoh spesifik dari teks.',
        score0Desc: 'Tidak ada bukti akurat atau kosong.',
      },
      {
        id: '28c',
        aspectName: 'C. Bukti kedua dari teks / perbandingan dengan Source 2',
        maxScore: 2,
        score2Desc:
          'Menyajikan bukti kedua yang akurat dan spesifik (mis. mengutip narasumber bernama Pak Idris, atau membandingkan Source 2 yang memakai opini/tuduhan tanpa data & kata emosional seperti "lazy" / "nobody cares").',
        score1Desc: 'Menyinggung bukti kedua secara sangat umum tanpa rincian teks.',
        score0Desc: 'Tidak ada bukti kedua atau kosong.',
      },
      {
        id: '28d',
        aspectName: 'D. Keterbacaan & kesesuaian format (2–4 kalimat)',
        maxScore: 2,
        score2Desc:
          'Ditulis jelas dan padu dalam satu paragraf pendek (2–4 kalimat); kesalahan tata bahasa kecil tidak mengurangi skor bila gagasan tepat.',
        score1Desc: 'Dapat dipahami tetapi hanya 1 kalimat atau kurang padu.',
        score0Desc: 'Tidak dapat dipahami atau kosong.',
      },
    ],
    maxScore: 8,
    explanation:
      'Contoh jawaban penuh: Source 1 is more accurate and objective. It gives data from the village office, such as 120 kg of waste and 70 kg of plastic, and it quotes the village head. Source 2 uses opinions and strong words like "lazy" without any data.',
  },

  // ================= STIMULUS 7: Text N1 — Fish and Mangroves (No. 29–32, Numerasi) =================
  {
    number: 29,
    stimulusId: 7,
    type: 'pg',
    level: 'L1',
    domain: 'numerasi',
    topic: 'Reading Table/Bar Chart — Addition',
    prompt:
      'Use Table 1. How many kilograms of fish did the fishermen catch on Monday and Tuesday together?',
    options: [
      { letter: 'A', text: '70 kg' },
      { letter: 'B', text: '90 kg' },
      { letter: 'C', text: '100 kg' },
      { letter: 'D', text: '110 kg' },
      { letter: 'E', text: '130 kg' },
    ],
    correctAnswer: 'C',
    maxScore: 2,
    explanation:
      'Kunci: C. Senin = 40 kg, Selasa = 60 kg → total = 40 + 60 = 100 kg. Pengecoh: 90 (Selasa+Rabu), 110 (Senin+Jumat), 130 (Selasa+Jumat).',
  },
  {
    number: 30,
    stimulusId: 7,
    type: 'pg_kompleks',
    level: 'L2',
    domain: 'numerasi',
    topic: 'Linear Growth Pattern — Mangrove Height',
    instruction: 'Pilih tepat 3 jawaban yang benar.',
    prompt: 'Use Table 2. Choose THREE correct statements.',
    options: [
      { letter: 'A', text: 'The seedling grew 5 cm each week.' },
      { letter: 'B', text: 'The seedling was 30 cm in Week 2.' },
      { letter: 'C', text: 'In Week 4, the seedling was 15 cm taller than in Week 1.' },
      { letter: 'D', text: 'In Week 3, the seedling was 10 cm taller than in Week 1.' },
      { letter: 'E', text: 'The seedling was 40 cm in Week 4.' },
    ],
    correctAnswers: ['A', 'C', 'D'],
    maxScore: 3,
    explanation:
      'Kunci: A, C, D. Tinggi naik tetap 5 cm per minggu: 20 → 25 → 30 → 35 (A benar). Minggu 4 − Minggu 1 = 35 − 20 = 15 cm (C benar). Minggu 3 − Minggu 1 = 30 − 20 = 10 cm (D benar). B salah (Minggu 2 = 25 cm). E salah (Minggu 4 = 35 cm).',
  },
  {
    number: 31,
    stimulusId: 7,
    type: 'pg_kompleks',
    level: 'L2',
    domain: 'numerasi',
    topic: 'Geometry — Perimeter, Area & Unit Conversion',
    instruction: 'Pilih tepat 3 jawaban yang benar.',
    prompt: 'Use the planting area (8 m long and 5 m wide). Choose THREE correct statements.',
    options: [
      { letter: 'A', text: 'The rope around the area is 26 m long.' },
      { letter: 'B', text: 'The area is 40 square metres.' },
      { letter: 'C', text: 'The area is 13 square metres.' },
      { letter: 'D', text: 'The rope around the area is 40 m long.' },
      { letter: 'E', text: 'The length of the area is 800 cm.' },
    ],
    correctAnswers: ['A', 'B', 'E'],
    maxScore: 3,
    explanation:
      'Kunci: A, B, E. Keliling = 8 + 5 + 8 + 5 = 26 m (A benar). Luas = 8 × 5 = 40 m² (B benar). Konversi panjang: 8 m = 8 × 100 = 800 cm (E benar). C dan D salah karena menjumlahkan sisi untuk luas (13) dan menukar keliling dengan luas (40).',
  },
  {
    number: 32,
    stimulusId: 7,
    type: 'benar_salah',
    level: 'L2',
    domain: 'numerasi',
    topic: 'Data Comparison & Total — Fish Catch',
    prompt: 'Use Table 1. Are the statements true or false?',
    statements: [
      {
        index: 1,
        text: 'The catch on Friday was more than double the catch on Wednesday.',
        correct: 'B',
      },
      {
        index: 2,
        text: 'The catch on Thursday was half of the catch on Friday.',
        correct: 'S',
      },
      {
        index: 3,
        text: 'The total catch for all five days was 250 kg.',
        correct: 'B',
      },
    ],
    maxScore: 2,
    explanation:
      'Kunci: 1-Benar, 2-Salah, 3-Benar. (1) Dua kali Rabu = 2 × 30 = 60 kg, sedangkan Jumat = 70 kg > 60 kg (Benar). (2) Setengah dari Jumat (70 kg) = 35 kg, bukan 50 kg (Salah). (3) Total 5 hari = 40 + 60 + 30 + 50 + 70 = 250 kg (Benar).',
  },

  // ================= STIMULUS 8: Text N2 — School Maulid Festival (No. 33–35, Numerasi) =================
  {
    number: 33,
    stimulusId: 8,
    type: 'pg',
    level: 'L1',
    domain: 'numerasi',
    topic: 'Money Calculation — Total Bill',
    prompt:
      'Use Table 1. Raka buys 1 tea, 1 fried banana, and 1 cake box. How much does he pay altogether?',
    options: [
      { letter: 'A', text: 'Rp15.000' },
      { letter: 'B', text: 'Rp17.000' },
      { letter: 'C', text: 'Rp18.000' },
      { letter: 'D', text: 'Rp20.000' },
      { letter: 'E', text: 'Rp22.000' },
    ],
    correctAnswer: 'D',
    maxScore: 2,
    explanation:
      'Kunci: D. Rp3.000 + Rp5.000 + Rp12.000 = Rp20.000. Pengecoh Rp17.000 jika teh tidak dihitung; Rp15.000 jika pisang goreng tidak dihitung.',
  },
  {
    number: 34,
    stimulusId: 8,
    type: 'benar_salah',
    level: 'L2',
    domain: 'numerasi',
    topic: 'Linear Cost Model — Fixed + Variable Cost',
    prompt: 'Use the T-shirt price information. Are the statements true or false?',
    statements: [
      { index: 1, text: 'The cost for 1 T-shirt is Rp35.000.', correct: 'B' },
      { index: 2, text: 'The cost for 4 T-shirts is Rp110.000.', correct: 'B' },
      { index: 3, text: 'The cost for 3 T-shirts is Rp75.000.', correct: 'S' },
    ],
    maxScore: 2,
    explanation:
      'Kunci: 1-Benar, 2-Benar, 3-Salah. Rumus biaya = Rp10.000 (desain) + n × Rp25.000. (1) 1 kaus = 10.000 + 25.000 = Rp35.000 (Benar). (2) 4 kaus = 10.000 + 4 × 25.000 = Rp110.000 (Benar). (3) 3 kaus = 10.000 + 3 × 25.000 = Rp85.000, bukan Rp75.000 (lupa biaya desain) (Salah).',
  },
  {
    number: 35,
    stimulusId: 8,
    type: 'benar_salah',
    level: 'L2',
    domain: 'numerasi',
    topic: 'Comparing Two-Year Participation Data',
    prompt: 'Use Table 2. Are the statements true or false?',
    statements: [
      {
        index: 1,
        text: 'The number of participants from Grade XI increased this year.',
        correct: 'S',
      },
      {
        index: 2,
        text: 'Grade X had the biggest increase in participants.',
        correct: 'B',
      },
      {
        index: 3,
        text: 'The total number of participants this year was higher than last year.',
        correct: 'B',
      },
    ],
    maxScore: 2,
    explanation:
      'Kunci: 1-Salah, 2-Benar, 3-Benar. (1) Kelas XI turun dari 50 menjadi 45 (Salah). (2) Kelas X naik 20 peserta (40 → 60), kenaikan terbesar; Kelas XI turun (−5), Kelas XII tetap (0) (Benar). (3) Total tahun ini = 60 + 45 + 30 = 135; tahun lalu = 40 + 50 + 30 = 120, jadi 135 > 120 (Benar).',
  },
];

export const ESSAY_NUMBERS_BING_XII: readonly number[] = [5, 13, 17, 28];
