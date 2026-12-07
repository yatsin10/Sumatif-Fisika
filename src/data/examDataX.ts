import { ExamQuestion, Stimulus } from '../types/exam';

export const ESSAY_NUMBERS_X = [23, 27, 31, 35] as const;

export const STIMULI_X: Stimulus[] = [
  {
    id: 1,
    title: 'Kepadatan Fitoplankton di Danau Limboto',
    questionRange: 'Untuk soal nomor 1–3',
    paragraphs: [
      'Fitoplankton merupakan produsen utama di perairan Danau Limboto, Provinsi Gorontalo. Sekelompok siswa menghitung kepadatan fitoplankton (sel per liter air) pada tiga stasiun pengamatan dan menuliskan hasilnya dalam notasi ilmiah. Data berikut merupakan data simulasi.',
    ],
    table: {
      headers: ['Stasiun', 'Lokasi', 'Kepadatan (sel/liter)'],
      rows: [
        ['I', 'Dekat muara sungai', '6 × 10⁵'],
        ['II', 'Bagian tengah danau', '3 × 10³'],
        ['III', 'Tepi danau', '2 × 10⁵'],
      ],
    },
    note: 'Catatan: data pada stimulus merupakan data simulasi untuk keperluan soal.',
  },
  {
    id: 2,
    title: 'Dua Petak Ladang Jagung Pak Hamid',
    questionRange: 'Untuk soal nomor 4–6',
    paragraphs: [
      'Pak Hamid adalah petani jagung di Gorontalo. Ia memiliki dua petak ladang. Petak A berbentuk persegi dengan luas 200 m². Petak B berbentuk persegi panjang dengan panjang √18 meter dan lebar √8 meter. Ukuran petak pada soal ini adalah ukuran simulasi.',
    ],
    visualType: 'x_stimulus_2_plots',
    note: 'Catatan: ukuran petak pada stimulus merupakan ukuran simulasi untuk keperluan soal.',
  },
  {
    id: 3,
    title: 'Bak Penampungan Air di Balai Pelatihan Perikanan',
    questionRange: 'Untuk soal nomor 7–9',
    paragraphs: [
      'Sebuah balai pelatihan perikanan di pesisir Gorontalo memiliki tiga bak penampungan air berbentuk kubus untuk pembenihan ikan. Volume setiap bak dicatat pada tabel berikut (data simulasi). Panjang rusuk kubus yang volumenya V adalah V^(1/3).',
    ],
    table: {
      headers: ['Bak', 'Volume (m³)', 'Bentuk'],
      rows: [
        ['P', 64, 'Kubus'],
        ['Q', 125, 'Kubus'],
        ['R', 216, 'Kubus'],
      ],
    },
    note: 'Catatan: data pada stimulus merupakan data simulasi untuk keperluan soal.',
  },
  {
    id: 4,
    title: 'Harga Ikan di Pasar Danau Limboto',
    questionRange: 'Untuk soal nomor 10–12',
    paragraphs: [
      'Pak Yusuf, nelayan Danau Limboto, menjual ikan nila dan ikan mujair di pasar. Harga per kilogram setiap jenis ikan tetap. Catatan dua transaksi pembeli disajikan pada tabel berikut (data simulasi).',
    ],
    table: {
      headers: ['Hari', 'Ikan nila (kg)', 'Ikan mujair (kg)', 'Total pembayaran'],
      rows: [
        ['Senin', 3, 2, 'Rp140.000'],
        ['Selasa', 2, 5, 'Rp185.000'],
      ],
    },
    extraLines: [
      'Misalkan x adalah harga 1 kg ikan nila dan y adalah harga 1 kg ikan mujair (dalam rupiah).',
    ],
    note: 'Catatan: data pada stimulus merupakan data simulasi untuk keperluan soal.',
  },
  {
    id: 5,
    title: 'Produksi Kerajinan Karawo',
    questionRange: 'Untuk soal nomor 13–15',
    paragraphs: [
      'Seorang pengrajin karawo di Gorontalo membuat dua produk setiap bulan: kemeja sebanyak x buah dan selendang sebanyak y buah. Kebutuhan kain, waktu pengerjaan, dan keuntungan setiap produk ditunjukkan pada tabel berikut (data simulasi).',
    ],
    table: {
      headers: ['Produk', 'Kain per buah (meter)', 'Waktu per buah (hari)', 'Keuntungan per buah'],
      rows: [
        ['Kemeja', 2, 1, 'Rp40.000'],
        ['Selendang', 1, 2, 'Rp30.000'],
      ],
    },
    extraLines: [
      'Persediaan kain 20 meter dan waktu pengerjaan yang tersedia 16 hari. Dengan demikian, batasan produksi adalah 2x + y ≤ 20, x + 2y ≤ 16, x ≥ 0, dan y ≥ 0.',
    ],
    note: 'Catatan: data pada stimulus merupakan data simulasi untuk keperluan soal.',
  },
  {
    id: 6,
    title: 'Peluncuran Roket Air pada Kegiatan Sains',
    questionRange: 'Untuk soal nomor 16–18',
    paragraphs: [
      'Pada kegiatan ekstrakurikuler sains, siswa meluncurkan roket air dari permukaan sebuah panggung kecil. Tinggi roket h (dalam meter) pada t detik setelah peluncuran dimodelkan dengan h(t) = −5t² + 20t + 5. Model berlaku sampai roket mendarat, yaitu saat h(t) = 0.',
    ],
    note: 'Data simulasi untuk keperluan soal.',
  },
  {
    id: 7,
    title: 'Pertumbuhan Eceng Gondok di Teluk Danau Limboto',
    questionRange: 'Untuk soal nomor 19–23',
    paragraphs: [
      'Eceng gondok dapat berkembang sangat cepat dan menutupi permukaan danau sehingga mengurangi kadar oksigen di dalam air. Sekelompok peneliti muda memantau luas tutupan eceng gondok pada sebuah teluk kecil di Danau Limboto selama 12 minggu. Data berikut merupakan data simulasi.',
    ],
    table: {
      headers: ['Minggu ke-', '0', '3', '6', '9', '12'],
      rows: [['Luas tutupan (hektare)', 4, 8, 16, 32, 64]],
    },
    visualType: 'x_stimulus_7_hyacinth_growth',
    extraLines: [
      'Pola pertumbuhan tersebut dimodelkan dengan L(t) = 4 · 2^(t/3), dengan L(t) adalah luas tutupan (hektare) dan t adalah waktu (minggu). Luas teluk yang dipantau adalah 2.048 hektare.',
    ],
    note: 'Catatan: data pada stimulus merupakan data simulasi untuk keperluan soal.',
  },
  {
    id: 8,
    title: 'Usaha Olahan Jagung Kelompok Ibu Rumah Tangga',
    questionRange: 'Untuk soal nomor 24–27',
    paragraphs: [
      'Sebuah kelompok usaha ibu rumah tangga di Gorontalo membuat dua produk olahan jagung: keripik jagung dan marning. Kebutuhan bahan, waktu pengerjaan, dan keuntungan per kantong ditunjukkan pada tabel berikut (data simulasi).',
    ],
    table: {
      headers: ['Produk', 'Jagung per kantong (kg)', 'Waktu per kantong (jam)', 'Keuntungan per kantong'],
      rows: [
        ['Keripik jagung', 2, 1, 'Rp15.000'],
        ['Marning', 1, 2, 'Rp10.000'],
      ],
    },
    extraLines: [
      'Persediaan jagung 24 kg dan waktu pengerjaan yang tersedia 18 jam. Misalkan x adalah banyak kantong keripik jagung dan y adalah banyak kantong marning.',
    ],
    note: 'Catatan: data pada stimulus merupakan data simulasi untuk keperluan soal.',
  },
  {
    id: 9,
    title: 'Keramba di Tepi Dermaga Danau Limboto',
    questionRange: 'Untuk soal nomor 28–31',
    paragraphs: [
      'Seorang pembudidaya ikan di Danau Limboto memiliki jaring sepanjang 40 meter untuk membuat keramba berbentuk persegi panjang. Salah satu sisi keramba berimpit dengan tepi dermaga sehingga tidak memerlukan jaring. Misalkan lebar keramba (dua sisi yang tegak lurus dermaga) adalah x meter dan panjang sisi yang berimpit dengan dermaga adalah y meter. Panjang sisi yang berimpit dengan dermaga tidak boleh lebih dari 15 meter karena keterbatasan panjang dermaga.',
    ],
    visualType: 'x_stimulus_9_cage_dock',
    note: 'Skenario simulasi untuk keperluan soal.',
  },
  {
    id: 10,
    title: 'Populasi Siput Bakau di Kawasan Mangrove Pesisir',
    questionRange: 'Untuk soal nomor 32–35',
    paragraphs: [
      'Sekelompok peneliti muda memantau populasi siput bakau di sebuah kawasan mangrove pesisir. Hasil pemantauan (data simulasi) ditunjukkan pada tabel dan diagram berikut.',
    ],
    table: {
      headers: ['Bulan ke-', '2', '4', '6', '8'],
      rows: [['Banyak siput (ekor)', 300, 600, '1.200', '2.400']],
    },
    visualType: 'x_stimulus_10_snail_scatter',
    extraLines: [
      'Pola pertumbuhan populasi dianggap mengikuti fungsi eksponensial N(t) = a · 2^(t/2), dengan N(t) adalah banyak siput (ekor), t adalah waktu dalam bulan sejak pemantauan dimulai, dan a adalah konstanta. Berdasarkan hasil kajian, kawasan tersebut hanya mampu menampung paling banyak 9.600 ekor siput.',
    ],
    note: 'Catatan: data pada stimulus merupakan data simulasi untuk keperluan soal.',
  },
];

export const QUESTIONS_X: ExamQuestion[] = [
  // Stimulus 1 (No. 1–3)
  {
    number: 1,
    stimulusId: 1,
    type: 'pg',
    level: 'L1',
    domain: 'numerasi',
    topic: 'Operasi Notasi Ilmiah & Eksponen',
    prompt: 'Kepadatan fitoplankton di Stasiun I adalah ... kali kepadatan di Stasiun II.',
    options: [
      { letter: 'A', text: '2 × 10⁸' },
      { letter: 'B', text: '2 × 10²' },
      { letter: 'C', text: '2 × 10¹⁵' },
      { letter: 'D', text: '1,8 × 10⁹' },
      { letter: 'E', text: '5 × 10⁻³' },
    ],
    correctAnswer: 'B',
    maxScore: 2,
    explanation:
      'Perbandingan = (6 × 10⁵) ÷ (3 × 10³) = (6 ÷ 3) × 10⁵⁻³ = 2 × 10² = 200 kali.',
  },
  {
    number: 2,
    stimulusId: 1,
    type: 'pg_kompleks',
    level: 'L1',
    domain: 'literasi',
    topic: 'Notasi Ilmiah & Penjumlahan Bilangan Baku',
    instruction: 'Pilih tepat tiga jawaban yang benar.',
    prompt: 'Pernyataan yang sesuai dengan data pada stimulus adalah ...',
    options: [
      { letter: 'A', text: 'Kepadatan fitoplankton di Stasiun I sama dengan 600.000 sel/liter.' },
      { letter: 'B', text: 'Kepadatan fitoplankton di Stasiun II sama dengan 30.000 sel/liter.' },
      { letter: 'C', text: 'Kepadatan fitoplankton di Stasiun III lebih besar daripada di Stasiun II.' },
      { letter: 'D', text: 'Jumlah kepadatan Stasiun I dan Stasiun III adalah 8 × 10⁵ sel/liter.' },
      { letter: 'E', text: 'Jumlah kepadatan Stasiun I dan Stasiun III adalah 8 × 10¹⁰ sel/liter.' },
    ],
    correctAnswers: ['A', 'C', 'D'],
    maxScore: 3,
    explanation:
      'A benar (6 × 10⁵ = 600.000). B salah (3 × 10³ = 3.000, bukan 30.000). C benar (200.000 > 3.000). D benar (6 × 10⁵ + 2 × 10⁵ = 8 × 10⁵). E salah (pangkat sepuluh tetap saat penjumlahan).',
  },
  {
    number: 3,
    stimulusId: 1,
    type: 'benar_salah',
    level: 'L1',
    domain: 'literasi',
    topic: 'Sifat Perkalian & Pembagian Bilangan Berpangkat',
    prompt: 'Tentukan Benar atau Salah untuk setiap pernyataan berikut.',
    statements: [
      {
        index: 1,
        text: '(6 × 10⁵) ÷ (2 × 10⁵) = 3, sehingga kepadatan Stasiun I tiga kali kepadatan Stasiun III.',
        correct: 'B',
      },
      {
        index: 2,
        text: 'Jika kepadatan Stasiun II dikalikan 10², hasilnya 3 × 10⁵ sel/liter.',
        correct: 'B',
      },
      {
        index: 3,
        text: 'Jika kepadatan Stasiun III dibagi 10², hasilnya 2 × 10⁷ sel/liter.',
        correct: 'S',
      },
    ],
    maxScore: 2,
    explanation:
      '1 Benar: (6 ÷ 2) × 10⁵⁻⁵ = 3. 2 Benar: 3 × 10³ × 10² = 3 × 10⁵. 3 Salah: 2 × 10⁵ ÷ 10² = 2 × 10³, bukan 2 × 10⁷.',
  },

  // Stimulus 2 (No. 4–6)
  {
    number: 4,
    stimulusId: 2,
    type: 'pg',
    level: 'L1',
    domain: 'literasi',
    topic: 'Penyederhanaan Bentuk Akar',
    prompt: 'Panjang sisi petak A dalam bentuk akar paling sederhana adalah ... meter.',
    options: [
      { letter: 'A', text: '2√10' },
      { letter: 'B', text: '4√5' },
      { letter: 'C', text: '20√2' },
      { letter: 'D', text: '10√2' },
      { letter: 'E', text: '100' },
    ],
    correctAnswer: 'D',
    maxScore: 2,
    explanation: 'Luas persegi = s², sehingga s = √200 = √(100 × 2) = 10√2 meter.',
  },
  {
    number: 5,
    stimulusId: 2,
    type: 'pg_kompleks',
    level: 'L1',
    domain: 'literasi',
    topic: 'Operasi Penjumlahan, Perkalian & Perbandingan Bentuk Akar',
    instruction: 'Pilih tepat tiga jawaban yang benar.',
    prompt: 'Pernyataan yang benar tentang petak B adalah ...',
    options: [
      { letter: 'A', text: '√18 + √8 = √26' },
      { letter: 'B', text: '√18 + √8 = 5√2' },
      { letter: 'C', text: 'Luas petak B adalah √18 × √8 = 12 m².' },
      { letter: 'D', text: '√18 − √8 = √10' },
      { letter: 'E', text: 'Perbandingan panjang terhadap lebar petak B adalah 3 : 2.' },
    ],
    correctAnswers: ['B', 'C', 'E'],
    maxScore: 3,
    explanation:
      '√18 = 3√2 dan √8 = 2√2. B benar (3√2 + 2√2 = 5√2). C benar (√144 = 12 m²). E benar (3√2 : 2√2 = 3 : 2). A dan D salah karena bentuk akar berbeda tidak bisa dijumlah/dikurang di dalam akar.',
  },
  {
    number: 6,
    stimulusId: 2,
    type: 'benar_salah',
    level: 'L1',
    domain: 'literasi',
    topic: 'Aplikasi Bentuk Akar (Keliling, Diagonal & Perbandingan)',
    prompt: 'Tentukan Benar atau Salah untuk setiap pernyataan berikut.',
    statements: [
      { index: 1, text: 'Keliling petak B adalah √52 meter.', correct: 'S' },
      { index: 2, text: 'Panjang diagonal petak B adalah √26 meter.', correct: 'B' },
      {
        index: 3,
        text: 'Panjang sisi petak A lebih panjang daripada panjang petak B.',
        correct: 'B',
      },
    ],
    maxScore: 2,
    explanation:
      '1 Salah: keliling = 2(3√2 + 2√2) = 10√2 m (bukan √52). 2 Benar: √((√18)² + (√8)²) = √(18 + 8) = √26 m. 3 Benar: 10√2 > 3√2.',
  },

  // Stimulus 3 (No. 7–9)
  {
    number: 7,
    stimulusId: 3,
    type: 'pg',
    level: 'L1',
    domain: 'numerasi',
    topic: 'Pangkat Pecahan & Geometri Kubus',
    prompt: 'Luas satu sisi bak R adalah ... m².',
    options: [
      { letter: 'A', text: '36' },
      { letter: 'B', text: '6' },
      { letter: 'C', text: '216' },
      { letter: 'D', text: '72' },
      { letter: 'E', text: '18' },
    ],
    correctAnswer: 'A',
    maxScore: 2,
    explanation: 'Rusuk bak R = 216^(1/3) = 6 m. Luas satu sisi = 6 × 6 = 36 m².',
  },
  {
    number: 8,
    stimulusId: 3,
    type: 'pg_kompleks',
    level: 'L1',
    domain: 'literasi',
    topic: 'Sifat Pangkat Rasional',
    instruction: 'Pilih tepat tiga jawaban yang benar.',
    prompt: 'Pernyataan yang benar adalah ...',
    options: [
      { letter: 'A', text: 'Panjang rusuk bak P adalah 64^(1/3) = 4 m.' },
      { letter: 'B', text: 'Panjang rusuk bak Q adalah 125 ÷ 3 meter.' },
      { letter: 'C', text: 'Luas satu sisi bak P adalah 64^(2/3) = 16 m².' },
      { letter: 'D', text: '125^(2/3) = 125 × 2/3.' },
      { letter: 'E', text: 'Panjang rusuk bak R lebih panjang daripada rusuk bak Q.' },
    ],
    correctAnswers: ['A', 'C', 'E'],
    maxScore: 3,
    explanation:
      'A benar (4³ = 64). B salah (125^(1/3) = 5, bukan dibagi 3). C benar ((64^(1/3))² = 4² = 16 m²). D salah (125^(2/3) = 5² = 25). E benar (6 m > 5 m).',
  },
  {
    number: 9,
    stimulusId: 3,
    type: 'benar_salah',
    level: 'L1',
    domain: 'literasi',
    topic: 'Evaluasi Nilai Bilangan Berpangkat Pecahan',
    prompt: 'Tentukan Benar atau Salah untuk setiap pernyataan berikut.',
    statements: [
      { index: 1, text: 'Panjang rusuk bak R adalah 216^(1/3) = 6 meter.', correct: 'B' },
      { index: 2, text: 'Nilai 8^(2/3) adalah 16.', correct: 'S' },
      { index: 3, text: 'Nilai 16^(3/4) adalah 8.', correct: 'B' },
    ],
    maxScore: 2,
    explanation:
      '1 Benar: 6³ = 216. 2 Salah: 8^(2/3) = (8^(1/3))² = 2² = 4, bukan 16. 3 Benar: 16^(3/4) = (16^(1/4))³ = 2³ = 8.',
  },

  // Stimulus 4 (No. 10–12)
  {
    number: 10,
    stimulusId: 4,
    type: 'pg',
    level: 'L1',
    domain: 'literasi',
    topic: 'Pemodelan Sistem Persamaan Linear Dua Variabel (SPLDV)',
    prompt: 'Sistem persamaan linear dua variabel yang sesuai dengan situasi tersebut adalah ...',
    options: [
      { letter: 'A', text: '2x + 3y = 140.000 dan 5x + 2y = 185.000' },
      { letter: 'B', text: '3x + 2y = 185.000 dan 2x + 5y = 140.000' },
      { letter: 'C', text: '3x + 5y = 140.000 dan 2x + 2y = 185.000' },
      { letter: 'D', text: '3x + 2y = 140.000 dan 5x + 2y = 185.000' },
      { letter: 'E', text: '3x + 2y = 140.000 dan 2x + 5y = 185.000' },
    ],
    correctAnswer: 'E',
    maxScore: 2,
    explanation:
      'Senin: 3 kg nila + 2 kg mujair = Rp140.000 → 3x + 2y = 140.000. Selasa: 2 kg nila + 5 kg mujair = Rp185.000 → 2x + 5y = 185.000.',
  },
  {
    number: 11,
    stimulusId: 4,
    type: 'pg_kompleks',
    level: 'L1',
    domain: 'literasi',
    topic: 'Penyelesaian SPLDV Kontekstual',
    instruction: 'Pilih tepat tiga jawaban yang benar.',
    prompt: 'Pernyataan yang benar berdasarkan situasi pada stimulus adalah ...',
    options: [
      { letter: 'A', text: 'Harga 1 kg ikan mujair adalah Rp30.000.' },
      { letter: 'B', text: 'Harga 1 kg ikan nila adalah Rp30.000.' },
      {
        letter: 'C',
        text: 'Pembeli yang membeli 4 kg ikan nila dan 1 kg ikan mujair membayar Rp140.000.',
      },
      { letter: 'D', text: 'Selisih harga 1 kg ikan nila dan 1 kg ikan mujair adalah Rp5.000.' },
      {
        letter: 'E',
        text: 'Pembeli yang membeli 1 kg ikan nila dan 2 kg ikan mujair membayar Rp80.000.',
      },
    ],
    correctAnswers: ['B', 'D', 'E'],
    maxScore: 3,
    explanation:
      'Eliminasi x dari 3x + 2y = 140.000 dan 2x + 5y = 185.000 memberi 11y = 275.000 → y = Rp25.000 (mujair) dan x = Rp30.000 (nila). Maka B benar, D benar (30.000 − 25.000 = 5.000), E benar (30.000 + 2(25.000) = 80.000). C salah karena 4(30.000) + 25.000 = Rp145.000.',
  },
  {
    number: 12,
    stimulusId: 4,
    type: 'benar_salah',
    level: 'L1',
    domain: 'literasi',
    topic: 'Metode Eliminasi SPLDV',
    prompt: 'Tentukan Benar atau Salah untuk setiap pernyataan berikut.',
    statements: [
      {
        index: 1,
        text: 'Variabel y dapat dieliminasi dengan mengalikan persamaan pertama dengan 2 dan persamaan kedua dengan 3, lalu mengurangkannya.',
        correct: 'S',
      },
      {
        index: 2,
        text: 'Setelah x dieliminasi diperoleh 7y = 275.000, sehingga y kurang lebih Rp39.286.',
        correct: 'S',
      },
      {
        index: 3,
        text: 'Jika harga ikan nila turun menjadi Rp25.000 per kg dan harga ikan mujair tetap, pembayaran 3 kg ikan nila dan 2 kg ikan mujair adalah Rp125.000.',
        correct: 'B',
      },
    ],
    maxScore: 2,
    explanation:
      '1 Salah: mengalikan pers.1 dengan 2 dan pers.2 dengan 3 mengeliminasi x (6x + 4y = 280.000 dan 6x + 15y = 555.000), bukan y. 2 Salah: selisihnya 11y = 275.000 (y = 25.000), bukan 7y. 3 Benar: 3(25.000) + 2(25.000) = Rp125.000.',
  },

  // Stimulus 5 (No. 13–15)
  {
    number: 13,
    stimulusId: 5,
    type: 'pg',
    level: 'L1',
    domain: 'literasi',
    topic: 'Uji Titik pada Sistem Pertidaksamaan Linear Dua Variabel',
    prompt:
      'Pasangan banyak kemeja dan selendang (x, y) yang dapat dibuat pengrajin tanpa melanggar batasan adalah ...',
    options: [
      { letter: 'A', text: '(8, 5)' },
      { letter: 'B', text: '(2, 8)' },
      { letter: 'C', text: '(6, 4)' },
      { letter: 'D', text: '(10, 2)' },
      { letter: 'E', text: '(9, 3)' },
    ],
    correctAnswer: 'C',
    maxScore: 2,
    explanation:
      'Untuk (6, 4): 2(6) + 4 = 16 ≤ 20 dan 6 + 2(4) = 14 ≤ 16 (memenuhi keduanya). Opsi lain melanggar salah satu batas.',
  },
  {
    number: 14,
    stimulusId: 5,
    type: 'pg_kompleks',
    level: 'L2',
    domain: 'literasi',
    topic: 'Daerah Penyelesaian & Fungsi Tujuan SPtLDV',
    instruction: 'Pilih tepat tiga jawaban yang benar.',
    prompt: 'Pernyataan yang benar adalah ...',
    options: [
      { letter: 'A', text: 'Titik (8, 4) merupakan titik potong kedua garis batas.' },
      { letter: 'B', text: 'Titik (9, 2) memenuhi kedua pertidaksamaan.' },
      { letter: 'C', text: 'Titik (4, 7) memenuhi kedua pertidaksamaan.' },
      { letter: 'D', text: 'Daerah penyelesaian memiliki tiga titik sudut.' },
      { letter: 'E', text: 'Keuntungan pada produksi 8 kemeja dan 4 selendang adalah Rp440.000.' },
    ],
    correctAnswers: ['A', 'B', 'E'],
    maxScore: 3,
    explanation:
      'A benar (2(8) + 4 = 20 dan 8 + 2(4) = 16). B benar (20 ≤ 20 dan 13 ≤ 16). C salah (4 + 2(7) = 18 > 16). D salah (ada 4 titik sudut: (0,0), (10,0), (8,4), (0,8)). E benar (40.000(8) + 30.000(4) = Rp440.000).',
  },
  {
    number: 15,
    stimulusId: 5,
    type: 'benar_salah',
    level: 'L2',
    domain: 'literasi',
    topic: 'Kendala Batas Daerah Penyelesaian',
    prompt: 'Tentukan Benar atau Salah untuk setiap pernyataan berikut.',
    statements: [
      { index: 1, text: 'Titik (0, 8) memenuhi kedua pertidaksamaan.', correct: 'B' },
      { index: 2, text: 'Pengrajin dapat membuat 10 kemeja dan 1 selendang.', correct: 'S' },
      {
        index: 3,
        text: 'Jika hanya membuat selendang, pengrajin dapat membuat paling banyak 10 selendang.',
        correct: 'S',
      },
    ],
    maxScore: 2,
    explanation:
      '1 Benar: 2(0) + 8 = 8 ≤ 20 dan 0 + 16 = 16 ≤ 16. 2 Salah: 2(10) + 1 = 21 > 20. 3 Salah: untuk x = 0 batas waktu 2y ≤ 16 memberi maksimal 8 selendang.',
  },

  // Stimulus 6 (No. 16–18)
  {
    number: 16,
    stimulusId: 6,
    type: 'pg',
    level: 'L1',
    domain: 'literasi',
    topic: 'Nilai Maksimum Fungsi Kuadrat',
    prompt: 'Tinggi maksimum yang dicapai roket adalah ... meter.',
    options: [
      { letter: 'A', text: '5' },
      { letter: 'B', text: '25' },
      { letter: 'C', text: '20' },
      { letter: 'D', text: '45' },
      { letter: 'E', text: '40' },
    ],
    correctAnswer: 'B',
    maxScore: 2,
    explanation:
      'Sumbu simetri t = −b/(2a) = −20/(−10) = 2 detik. h(2) = −5(4) + 20(2) + 5 = 25 meter.',
  },
  {
    number: 17,
    stimulusId: 6,
    type: 'pg_kompleks',
    level: 'L3',
    domain: 'literasi',
    topic: 'Karakteristik Parabola & Akar Persamaan Kuadrat',
    instruction: 'Pilih tepat tiga jawaban yang benar.',
    prompt: 'Pernyataan yang benar tentang gerak roket tersebut adalah ...',
    options: [
      { letter: 'A', text: 'Roket mencapai tinggi maksimum pada detik ke-4.' },
      { letter: 'B', text: 'Roket diluncurkan dari ketinggian 20 meter.' },
      { letter: 'C', text: 'Roket mencapai tinggi maksimum pada detik ke-2.' },
      {
        letter: 'D',
        text: 'Roket berada pada ketinggian yang sama pada detik ke-1 dan detik ke-3.',
      },
      { letter: 'E', text: 'Roket sudah mendarat sebelum detik ke-5.' },
    ],
    correctAnswers: ['C', 'D', 'E'],
    maxScore: 3,
    explanation:
      'A salah & C benar (puncak di t = 2). B salah (h(0) = 5 m). D benar (h(1) = h(3) = 20 m, simetris terhadap t = 2). E benar (h(t) = 0 → t = 2 + √5 ≈ 4,24 detik < 5).',
  },
  {
    number: 18,
    stimulusId: 6,
    type: 'benar_salah',
    level: 'L2',
    domain: 'literasi',
    topic: 'Persamaan Kuadrat & Nilai Fungsi h(t)',
    prompt: 'Tentukan Benar atau Salah untuk setiap pernyataan berikut.',
    statements: [
      { index: 1, text: 'Roket mendarat tepat pada detik ke-4.', correct: 'S' },
      { index: 2, text: 'Waktu roket mendarat memenuhi persamaan t² − 4t − 1 = 0.', correct: 'B' },
      { index: 3, text: 'Tinggi roket pada detik ke-3 adalah 25 meter.', correct: 'S' },
    ],
    maxScore: 2,
    explanation:
      '1 Salah: h(4) = 5 m (mendarat pada t ≈ 4,24 detik). 2 Benar: −5t² + 20t + 5 = 0 dibagi −5 menjadi t² − 4t − 1 = 0. 3 Salah: h(3) = 20 meter.',
  },

  // Stimulus 7 (No. 19–23)
  {
    number: 19,
    stimulusId: 7,
    type: 'pg',
    level: 'L1',
    domain: 'numerasi',
    topic: 'Substitusi Model Fungsi Eksponensial',
    prompt:
      'Berdasarkan model pada stimulus, luas tutupan eceng gondok pada minggu ke-15 adalah ... hektare.',
    options: [
      { letter: 'A', text: '20' },
      { letter: 'B', text: '40' },
      { letter: 'C', text: '64' },
      { letter: 'D', text: '96' },
      { letter: 'E', text: '128' },
    ],
    correctAnswer: 'E',
    maxScore: 2,
    explanation: 'L(15) = 4 · 2^(15/3) = 4 · 2⁵ = 4 · 32 = 128 hektare.',
  },
  {
    number: 20,
    stimulusId: 7,
    type: 'benar_salah',
    level: 'L1',
    domain: 'numerasi',
    topic: 'Rasio Pertumbuhan Eksponensial',
    prompt: 'Tentukan Benar atau Salah untuk setiap pernyataan berikut.',
    statements: [
      { index: 1, text: 'Luas tutupan eceng gondok menjadi dua kali lipat setiap 3 minggu.', correct: 'B' },
      { index: 2, text: 'Pada minggu ke-9 luas tutupan eceng gondok adalah 32 hektare.', correct: 'B' },
      {
        index: 3,
        text: 'Pertambahan luas tutupan dari minggu ke-6 ke minggu ke-9 sama dengan dari minggu ke-9 ke minggu ke-12.',
        correct: 'S',
      },
    ],
    maxScore: 2,
    explanation:
      '1 Benar: rasio tiap 3 minggu adalah 2. 2 Benar: dari tabel/grafik L(9) = 32 ha. 3 Salah: pertambahan minggu 6→9 adalah 16 ha, sedangkan minggu 9→12 adalah 32 ha.',
  },
  {
    number: 21,
    stimulusId: 7,
    type: 'benar_salah',
    level: 'L1',
    domain: 'literasi',
    topic: 'Sifat Grafik Fungsi Eksponensial',
    prompt: 'Tentukan Benar atau Salah untuk setiap pernyataan berikut.',
    statements: [
      { index: 1, text: 'Grafik fungsi L(t) = 4 · 2^(t/3) menurun seiring bertambahnya waktu.', correct: 'S' },
      { index: 2, text: 'Nilai L(t) pada t = 0 adalah 4 hektare.', correct: 'B' },
      {
        index: 3,
        text: 'Karena basisnya 2 (lebih dari 1), fungsi L(t) merupakan fungsi eksponensial naik.',
        correct: 'B',
      },
    ],
    maxScore: 2,
    explanation:
      '1 Salah: karena basis 2 > 1, nilainya naik. 2 Benar: L(0) = 4 · 2⁰ = 4 hektare. 3 Benar: basis > 1 menghasilkan pertumbuhan eksponensial naik.',
  },
  {
    number: 22,
    stimulusId: 7,
    type: 'benar_salah',
    level: 'L2',
    domain: 'literasi',
    topic: 'Persamaan Eksponensial & Laju Pertambahan Rata-Rata',
    prompt: 'Tentukan Benar atau Salah untuk setiap pernyataan berikut.',
    statements: [
      { index: 1, text: 'Luas tutupan mencapai 512 hektare pada minggu ke-21.', correct: 'B' },
      {
        index: 2,
        text: 'Rata-rata pertambahan luas tutupan per minggu pada minggu ke-0 sampai ke-6 sama dengan pada minggu ke-6 sampai ke-12.',
        correct: 'S',
      },
      {
        index: 3,
        text: 'Jika pengamatan dilakukan setiap 3 minggu, luas tutupan pertama kali melebihi 1.000 hektare pada minggu ke-24.',
        correct: 'B',
      },
    ],
    maxScore: 2,
    explanation:
      '1 Benar: 4 · 2^(21/3) = 4 · 128 = 512 ha. 2 Salah: minggu 0–6 rata-ratanya (16 − 4)/6 = 2 ha/minggu, sedangkan minggu 6–12 (64 − 16)/6 = 8 ha/minggu. 3 Benar: L(21) = 512 < 1.000 dan L(24) = 1.024 > 1.000.',
  },
  {
    number: 23,
    stimulusId: 7,
    type: 'uraian',
    level: 'L3',
    domain: 'numerasi',
    topic: 'Persamaan Eksponensial (Batas Pembersihan 25% Teluk)',
    prompt:
      'Pengelola menetapkan bahwa pembersihan eceng gondok harus dimulai ketika luas tutupan mencapai 25% dari luas teluk. Tentukan pada minggu ke berapa pembersihan harus dimulai. Tuliskan langkah penyelesaianmu dan simpulkan hasilnya.',
    idealAnswer: [
      '1) Batas pembersihan: 25% × 2.048 = 512 hektare.',
      '2) Susun persamaan: 4 · 2^(t/3) = 512 → 2^(t/3) = 128.',
      '3) Samakan basis: 128 = 2⁷, sehingga 2^(t/3) = 2⁷ → t/3 = 7 → t = 21.',
      '4) Pemeriksaan: L(21) = 4 · 2⁷ = 512 hektare.',
      '5) Kesimpulan: pembersihan harus dimulai pada minggu ke-21 (saat luas tutupan mencapai 512 hektare).',
    ],
    alternativeAnswers: [
      'Menggandakan luas tiap 3 minggu secara bertahap (12→64, 15→128, 18→256, 21→512 hektare) lalu menyimpulkan minggu ke-21 diterima apabila batas 512 hektare dan langkahnya lengkap.',
    ],
    rubric: [
      {
        id: 'r23-1',
        aspectName: 'Menghitung batas pembersihan 25% × 2.048 = 512 hektare',
        maxScore: 2,
        score2Desc: 'Batas 512 hektare dihitung benar dengan langkah jelas',
        score1Desc: 'Persentase benar tetapi salah hitung',
        score0Desc: 'Tidak menghitung batas pembersihan',
      },
      {
        id: 'r23-2',
        aspectName: 'Menyusun persamaan 4 · 2^(t/3) = 512 dan menyederhanakan menjadi 2^(t/3) = 128',
        maxScore: 2,
        score2Desc: 'Persamaan dan penyederhanaan 2^(t/3) = 128 benar',
        score1Desc: 'Persamaan disusun tetapi penyederhanaan kurang tepat',
        score0Desc: 'Tidak ada persamaan yang benar',
      },
      {
        id: 'r23-3',
        aspectName: 'Menyamakan basis (128 = 2⁷) dan memperoleh t = 21',
        maxScore: 2,
        score2Desc: 'Penyamakan basis dan hasil t = 21 benar',
        score1Desc: 'Ada kesalahan hitung eksponen kecil',
        score0Desc: 'Tidak memperoleh t = 21',
      },
      {
        id: 'r23-4',
        aspectName: 'Memeriksa hasil L(21) = 512 dan menyimpulkan secara kontekstual (minggu ke-21)',
        maxScore: 2,
        score2Desc: 'Ada pemeriksaan dan kesimpulan kontekstual minggu ke-21',
        score1Desc: 'Kesimpulan ada tanpa pemeriksaan atau kurang lengkap',
        score0Desc: 'Tidak ada kesimpulan',
      },
    ],
    maxScore: 8,
    explanation:
      'Batas = 25% × 2.048 = 512 ha. 4 · 2^(t/3) = 512 → 2^(t/3) = 128 = 2⁷ → t/3 = 7 → t = 21. Jadi pembersihan dimulai pada minggu ke-21.',
  },

  // Stimulus 8 (No. 24–27)
  {
    number: 24,
    stimulusId: 8,
    type: 'pg',
    level: 'L1',
    domain: 'numerasi',
    topic: 'Model Matematika Program Linear (SPtLDV)',
    prompt:
      'Model matematika yang sesuai dengan batasan persediaan jagung dan waktu pengerjaan adalah ...',
    options: [
      { letter: 'A', text: '2x + y ≤ 24 dan x + 2y ≤ 18' },
      { letter: 'B', text: 'x + 2y ≤ 24 dan 2x + y ≤ 18' },
      { letter: 'C', text: '2x + y ≥ 24 dan x + 2y ≥ 18' },
      { letter: 'D', text: '2x + 2y ≤ 24 dan x + y ≤ 18' },
      { letter: 'E', text: '2x + y ≤ 18 dan x + 2y ≤ 24' },
    ],
    correctAnswer: 'A',
    maxScore: 2,
    explanation:
      'Jagung: 2 kg keripik + 1 kg marning ≤ 24 kg → 2x + y ≤ 24. Waktu: 1 jam keripik + 2 jam marning ≤ 18 jam → x + 2y ≤ 18.',
  },
  {
    number: 25,
    stimulusId: 8,
    type: 'benar_salah',
    level: 'L2',
    domain: 'literasi',
    topic: 'Titik Potong & Titik Sudut Daerah Penyelesaian',
    prompt: 'Tentukan Benar atau Salah untuk setiap pernyataan berikut.',
    statements: [
      { index: 1, text: 'Titik potong kedua garis batas adalah (4, 10).', correct: 'S' },
      { index: 2, text: 'Daerah penyelesaian memiliki tiga titik sudut.', correct: 'S' },
      { index: 3, text: 'Titik (10, 4) memenuhi kedua pertidaksamaan batasan produksi.', correct: 'B' },
    ],
    maxScore: 2,
    explanation:
      '1 Salah: titik potongnya (10, 4), bukan (4, 10). 2 Salah: ada empat titik sudut, yaitu (0, 0), (12, 0), (10, 4), dan (0, 9). 3 Benar: 2(10) + 4 = 24 ≤ 24 dan 10 + 2(4) = 18 ≤ 18.',
  },
  {
    number: 26,
    stimulusId: 8,
    type: 'benar_salah',
    level: 'L3',
    domain: 'literasi',
    topic: 'Analisis Kepekaan Fungsi Tujuan Program Linear',
    prompt: 'Tentukan Benar atau Salah untuk setiap pernyataan berikut.',
    statements: [
      {
        index: 1,
        text: 'Keuntungan jika dibuat 12 kantong keripik jagung dan tidak ada marning adalah Rp180.000.',
        correct: 'B',
      },
      {
        index: 2,
        text: 'Keuntungan maksimum diperoleh jika dibuat 9 kantong marning dan tidak ada keripik jagung.',
        correct: 'S',
      },
      {
        index: 3,
        text: 'Jika keuntungan keripik jagung naik menjadi Rp25.000 per kantong (marning tetap Rp10.000), keuntungan maksimum tetap dicapai pada produksi 10 kantong keripik jagung dan 4 kantong marning.',
        correct: 'S',
      },
    ],
    maxScore: 2,
    explanation:
      '1 Benar: f(12, 0) = 15.000(12) = Rp180.000. 2 Salah: f(0, 9) = Rp90.000 < f(10, 4) = Rp190.000. 3 Salah: bila f(x, y) = 25.000x + 10.000y, f(12, 0) = Rp300.000 > f(10, 4) = Rp290.000.',
  },
  {
    number: 27,
    stimulusId: 8,
    type: 'uraian',
    level: 'L2',
    domain: 'numerasi',
    topic: 'Optimasi Keuntungan Usaha Olahan Jagung (Program Linear)',
    prompt:
      'Tentukan keuntungan maksimum yang dapat diperoleh kelompok usaha tersebut. Tuliskan model matematikanya dan langkah penyelesaianmu.',
    idealAnswer: [
      '1) Model kendala: 2x + y ≤ 24 (jagung), x + 2y ≤ 18 (waktu), x ≥ 0, y ≥ 0. Fungsi tujuan: f(x, y) = 15.000x + 10.000y.',
      '2) Titik sudut daerah penyelesaian: (0, 0), (12, 0), (0, 9), dan titik potong kedua garis batas.',
      '3) Mencari titik potong: y = 24 − 2x disubstitusikan ke x + 2y = 18 → x + 48 − 4x = 18 → 3x = 30 → x = 10, y = 4 → (10, 4).',
      '4) Uji fungsi tujuan: f(0,0) = 0; f(12,0) = Rp180.000; f(0,9) = Rp90.000; f(10,4) = 150.000 + 40.000 = Rp190.000.',
      '5) Kesimpulan: keuntungan maksimum Rp190.000 diperoleh dengan membuat 10 kantong keripik jagung dan 4 kantong marning.',
    ],
    alternativeAnswers: [
      'Mencari titik potong dengan metode eliminasi langsung maupun grafik daerah fisibel dan garis selidik diterima selama keempat titik sudut dan nilai maksimum Rp190.000 di (10, 4) ditunjukkan.',
    ],
    rubric: [
      {
        id: 'r27-1',
        aspectName: 'Menyusun model kendala (2x + y ≤ 24, x + 2y ≤ 18, x ≥ 0, y ≥ 0) dan fungsi tujuan f(x,y) = 15.000x + 10.000y',
        maxScore: 2,
        score2Desc: 'Semua pertidaksamaan kendala dan fungsi tujuan benar',
        score1Desc: 'Sebagian kendala atau fungsi tujuan kurang lengkap',
        score0Desc: 'Model tidak ada atau keliru',
      },
      {
        id: 'r27-2',
        aspectName: 'Menentukan keempat titik sudut, termasuk titik potong (10, 4)',
        maxScore: 2,
        score2Desc: 'Keempat titik sudut (0,0), (12,0), (0,9), dan (10,4) diperoleh benar',
        score1Desc: 'Hanya sebagian titik sudut atau titik potong (10,4) belum tepat',
        score0Desc: 'Tidak menentukan titik sudut',
      },
      {
        id: 'r27-3',
        aspectName: 'Menghitung nilai fungsi tujuan pada setiap titik sudut',
        maxScore: 2,
        score2Desc: 'Nilai f pada semua titik sudut dihitung tepat (0; 180.000; 90.000; 190.000)',
        score1Desc: 'Perhitungan hanya pada sebagian titik atau ada salah hitung kecil',
        score0Desc: 'Tidak ada perhitungan nilai fungsi tujuan',
      },
      {
        id: 'r27-4',
        aspectName: 'Menyimpulkan keuntungan maksimum Rp190.000 beserta komposisi produksinya (10 keripik jagung, 4 marning)',
        maxScore: 2,
        score2Desc: 'Kesimpulan Rp190.000 dan komposisi (10, 4) tepat',
        score1Desc: 'Menyebut Rp190.000 tanpa komposisi atau sebaliknya',
        score0Desc: 'Tidak ada kesimpulan yang tepat',
      },
    ],
    maxScore: 8,
    explanation:
      'Kendala: 2x + y ≤ 24, x + 2y ≤ 18, x ≥ 0, y ≥ 0. Titik sudut: (0,0), (12,0), (0,9), dan (10,4). Nilai f(x,y) = 15.000x + 10.000y maksimum di (10,4) sebesar Rp190.000.',
  },

  // Stimulus 9 (No. 28–31)
  {
    number: 28,
    stimulusId: 9,
    type: 'pg',
    level: 'L2',
    domain: 'literasi',
    topic: 'Optimasi Luas Fungsi Kuadrat (Tanpa Batas Dermaga)',
    prompt:
      'Jika batas panjang dermaga (15 meter) diabaikan, luas keramba maksimum yang dapat dibuat adalah ... m².',
    options: [
      { letter: 'A', text: '100' },
      { letter: 'B', text: '150' },
      { letter: 'C', text: '200' },
      { letter: 'D', text: '400' },
      { letter: 'E', text: '800' },
    ],
    correctAnswer: 'C',
    maxScore: 2,
    explanation:
      '2x + y = 40 → y = 40 − 2x. A(x) = x(40 − 2x) = −2x² + 40x. Puncak di x = −40/(2·(−2)) = 10, sehingga A(10) = −2(100) + 400 = 200 m².',
  },
  {
    number: 29,
    stimulusId: 9,
    type: 'benar_salah',
    level: 'L2',
    domain: 'literasi',
    topic: 'Pemodelan & Diskriminan Persamaan Kuadrat Keramba',
    prompt: 'Tentukan Benar atau Salah untuk setiap pernyataan berikut.',
    statements: [
      {
        index: 1,
        text: 'Hubungan antara panjang jaring dan ukuran keramba dinyatakan dengan x + 2y = 40.',
        correct: 'S',
      },
      {
        index: 2,
        text: 'Luas keramba 150 m² dapat dicapai karena persamaan −2x² + 40x = 150 memiliki dua akar real, yaitu x = 5 dan x = 15.',
        correct: 'B',
      },
      {
        index: 3,
        text: 'Luas keramba 250 m² dapat dicapai karena persamaan −2x² + 40x = 250 memiliki akar real.',
        correct: 'S',
      },
    ],
    maxScore: 2,
    explanation:
      '1 Salah: jaring dipakai untuk 2 sisi lebar (x) dan 1 sisi panjang (y), sehingga 2x + y = 40. 2 Benar: x² − 20x + 75 = (x − 5)(x − 15) = 0. 3 Salah: D = 400 − 500 = −100 < 0 (imajiner).',
  },
  {
    number: 30,
    stimulusId: 9,
    type: 'benar_salah',
    level: 'L3',
    domain: 'literasi',
    topic: 'Optimasi Fungsi Kuadrat dengan Domain Terbatas',
    prompt: 'Tentukan Benar atau Salah untuk setiap pernyataan berikut.',
    statements: [
      {
        index: 1,
        text: 'Dengan batas panjang dermaga 15 meter, lebar keramba x harus memenuhi x ≥ 12,5 meter.',
        correct: 'B',
      },
      {
        index: 2,
        text: 'Keramba berukuran lebar 10 meter dan panjang sisi dermaga 20 meter tidak diperbolehkan.',
        correct: 'B',
      },
      {
        index: 3,
        text: 'Dengan batas panjang dermaga 15 meter, luas keramba maksimum tetap 200 m².',
        correct: 'S',
      },
    ],
    maxScore: 2,
    explanation:
      '1 Benar: y = 40 − 2x ≤ 15 → 2x ≥ 25 → x ≥ 12,5 m. 2 Benar: y = 20 > 15 m melanggar batas dermaga. 3 Salah: pada x ≥ 12,5 nilai A(x) menurun sehingga maksimum adalah A(12,5) = 187,5 m².',
  },
  {
    number: 31,
    stimulusId: 9,
    type: 'uraian',
    level: 'L3',
    domain: 'literasi',
    topic: 'Optimasi Luas Keramba dengan Kendala Batas Dermaga',
    prompt:
      'Tentukan luas maksimum keramba yang dapat dibuat dengan memperhatikan batas panjang dermaga. Tuliskan model fungsi kuadratnya dan langkah penyelesaianmu.',
    idealAnswer: [
      '1) Hubungan panjang jaring: 2x + y = 40, sehingga y = 40 − 2x.',
      '2) Model fungsi luas: A(x) = x · y = x(40 − 2x) = −2x² + 40x.',
      '3) Titik puncak tanpa kendala: x = −40/(2·(−2)) = 10 m, A(10) = 200 m², y = 20 m. Namun y = 20 > 15 m melanggar batas dermaga.',
      '4) Terapkan kendala y ≤ 15: 40 − 2x ≤ 15 → x ≥ 12,5 (dan y > 0 → x < 20), sehingga domain berlaku 12,5 ≤ x < 20.',
      '5) Parabola terbuka ke bawah dengan puncak di x = 10. Untuk x ≥ 12,5 (di kanan puncak), A(x) terus menurun, sehingga maksimum dicapai pada x = 12,5 m (dengan y = 15 m).',
      '6) Luas maksimum: A(12,5) = −2(156,25) + 40(12,5) = −312,5 + 500 = 187,5 m².',
    ],
    alternativeAnswers: [
      'Menguji beberapa nilai x ≥ 12,5 (misalnya 12,5; 13; 14; 15) disertai alasan bahwa parabola menurun di kanan puncak x = 10 dan membuktikan y = 15 m memberi 187,5 m² diterima.',
    ],
    rubric: [
      {
        id: 'r31-1',
        aspectName: 'Menyusun hubungan 2x + y = 40 (y = 40 − 2x) dan fungsi luas A(x) = −2x² + 40x',
        maxScore: 2,
        score2Desc: 'Kedua persamaan hubungan jaring dan fungsi luas A(x) = −2x² + 40x benar',
        score1Desc: 'Salah satu persamaan benar atau terdapat kesalahan tanda aljabar kecil',
        score0Desc: 'Tidak menyusun model fungsi kuadrat',
      },
      {
        id: 'r31-2',
        aspectName: 'Menentukan puncak x = 10 (A = 200 m², y = 20 m) & menerapkan kendala y ≤ 15 → x ≥ 12,5',
        maxScore: 2,
        score2Desc: 'Puncak x = 10 diidentifikasi melanggar y ≤ 15 dan kendala x ≥ 12,5 diturunkan benar',
        score1Desc: 'Menurunkan salah satu (hanya puncak atau hanya pertidaksamaan x ≥ 12,5)',
        score0Desc: 'Tidak menerapkan batas panjang dermaga',
      },
      {
        id: 'r31-3',
        aspectName: 'Menalar bahwa maksimum dicapai di x = 12,5 karena A(x) menurun di kanan puncak',
        maxScore: 2,
        score2Desc: 'Penalaran monoton turun di kanan puncak x = 10 dijelaskan jelas',
        score1Desc: 'Langsung memakai x = 12,5 (atau y = 15) tanpa penjelasan grafik/puncak',
        score0Desc: 'Tidak ada penalaran pemilihan x = 12,5',
      },
      {
        id: 'r31-4',
        aspectName: 'Menghitung A(12,5) = 187,5 m² beserta ukuran (x = 12,5 m, y = 15 m) dan satuan benar',
        maxScore: 2,
        score2Desc: 'Hasil 187,5 m² dan kesimpulan ukuran tepat bersatuan',
        score1Desc: 'Ada kesalahan hitung kecil atau lupa satuan',
        score0Desc: 'Tidak memperoleh 187,5 m²',
      },
    ],
    maxScore: 8,
    explanation:
      'A(x) = −2x² + 40x berpuncak di x = 10 (y = 20 > 15, tidak berlaku). Kendala y ≤ 15 memberi x ≥ 12,5. Di kanan puncak nilai A(x) menurun, sehingga luas maksimum = A(12,5) = 187,5 m² (x = 12,5 m, y = 15 m).',
  },

  // Stimulus 10 (No. 32–35)
  {
    number: 32,
    stimulusId: 10,
    type: 'pg',
    level: 'L1',
    domain: 'numerasi',
    topic: 'Pembacaan Tabel & Selisih Populasi',
    prompt: 'Pertambahan banyak siput bakau dari bulan ke-4 sampai bulan ke-8 adalah ... ekor.',
    options: [
      { letter: 'A', text: '300' },
      { letter: 'B', text: '600' },
      { letter: 'C', text: '1.200' },
      { letter: 'D', text: '1.800' },
      { letter: 'E', text: '3.000' },
    ],
    correctAnswer: 'D',
    maxScore: 2,
    explanation: 'Pertambahan = populasi bulan ke-8 − populasi bulan ke-4 = 2.400 − 600 = 1.800 ekor.',
  },
  {
    number: 33,
    stimulusId: 10,
    type: 'benar_salah',
    level: 'L1',
    domain: 'numerasi',
    topic: 'Rasio Pertumbuhan & Pembacaan Diagram Titik',
    prompt: 'Tentukan Benar atau Salah untuk setiap pernyataan berikut.',
    statements: [
      {
        index: 1,
        text: 'Banyak siput bakau pada bulan ke-6 adalah dua kali banyak siput bakau pada bulan ke-4.',
        correct: 'B',
      },
      {
        index: 2,
        text: 'Pertambahan populasi dari bulan ke-2 ke bulan ke-4 sama dengan dari bulan ke-4 ke bulan ke-6.',
        correct: 'S',
      },
      { index: 3, text: 'Pada bulan ke-8 populasi siput bakau adalah 2.400 ekor.', correct: 'B' },
    ],
    maxScore: 2,
    explanation:
      '1 Benar: 1.200 ÷ 600 = 2. 2 Salah: bulan 2→4 bertambah 300 ekor, sedangkan bulan 4→6 bertambah 600 ekor. 3 Benar: tercatat 2.400 ekor pada tabel dan diagram.',
  },
  {
    number: 34,
    stimulusId: 10,
    type: 'benar_salah',
    level: 'L3',
    domain: 'literasi',
    topic: 'Keterbatasan Model Eksponensial & Ekstrapolasi',
    prompt: 'Tentukan Benar atau Salah untuk setiap pernyataan berikut.',
    statements: [
      {
        index: 1,
        text: 'Model eksponensial dapat dipakai memprediksi populasi untuk waktu berapa pun tanpa batas karena sumber daya kawasan selalu mencukupi.',
        correct: 'S',
      },
      {
        index: 2,
        text: 'Prediksi populasi untuk bulan ke-24 berdasarkan model perlu ditafsirkan dengan hati-hati karena daya tampung kawasan membatasi pertumbuhan.',
        correct: 'B',
      },
      {
        index: 3,
        text: 'Karena data hanya memuat empat waktu pengamatan, prediksi jauh di luar rentang data menjadi kurang pasti.',
        correct: 'B',
      },
    ],
    maxScore: 2,
    explanation:
      '1 Salah: sumber daya dan ruang terbatas (daya tampung 9.600 ekor). 2 Benar: prediksi jangka panjang berisiko melampaui daya tampung. 3 Benar: ekstrapolasi jauh dari 4 titik data memiliki ketidakpastian besar.',
  },
  {
    number: 35,
    stimulusId: 10,
    type: 'uraian',
    level: 'L3',
    domain: 'numerasi',
    topic: 'Pemodelan Eksponensial N(t) = a · 2^(t/2) & Batas Daya Tampung',
    prompt:
      'Tentukan pada bulan ke berapa populasi siput bakau mencapai batas daya tampung kawasan tersebut. Tuliskan langkah penyelesaianmu.',
    idealAnswer: [
      '1) Menentukan konstanta a dari N(2) = 300: a · 2^(2/2) = 300 → 2a = 300 → a = 150.',
      '2) Model: N(t) = 150 · 2^(t/2). Pemeriksaan: N(4) = 600, N(6) = 1.200, N(8) = 2.400 (sesuai tabel).',
      '3) Syarat daya tampung: 150 · 2^(t/2) = 9.600 → 2^(t/2) = 64.',
      '4) Samakan basis: 64 = 2⁶, sehingga 2^(t/2) = 2⁶ → t/2 = 6 → t = 12.',
      '5) Kesimpulan: populasi mencapai batas daya tampung (9.600 ekor) pada bulan ke-12 (pemeriksaan: N(12) = 150 · 64 = 9.600).',
    ],
    alternativeAnswers: [
      'Melanjutkan pola penggandaan tiap 2 bulan dari bulan ke-8 (8→2.400, 10→4.800, 12→9.600) diterima dengan catatan model N(t) atau konsistensi rasio ×2 per 2 bulan ditunjukkan jelas.',
    ],
    rubric: [
      {
        id: 'r35-1',
        aspectName: 'Menentukan konstanta a = 150, menuliskan N(t) = 150 · 2^(t/2), dan memeriksanya dengan data lain',
        maxScore: 2,
        score2Desc: 'Nilai a = 150, rumus N(t) = 150 · 2^(t/2), dan pengecekan data benar',
        score1Desc: 'Nilai a = 150 diperoleh tanpa pemeriksaan, atau rumus kurang lengkap',
        score0Desc: 'Tidak menentukan model N(t)',
      },
      {
        id: 'r35-2',
        aspectName: 'Menyusun persamaan 150 · 2^(t/2) = 9.600 dan menyederhanakan menjadi 2^(t/2) = 64',
        maxScore: 2,
        score2Desc: 'Persamaan daya tampung dan penyederhanaan 2^(t/2) = 64 benar',
        score1Desc: 'Persamaan benar tetapi salah pembagian saat menyederhanakan',
        score0Desc: 'Tidak menyusun persamaan daya tampung',
      },
      {
        id: 'r35-3',
        aspectName: 'Menyamakan basis (64 = 2⁶) sehingga t/2 = 6 dan memperoleh t = 12',
        maxScore: 2,
        score2Desc: 'Penyamakan basis dan penyelesaian t = 12 benar',
        score1Desc: 'Salah hitung kecil pada t/2 = 6',
        score0Desc: 'Tidak memperoleh t = 12',
      },
      {
        id: 'r35-4',
        aspectName: 'Menyimpulkan secara kontekstual (bulan ke-12 mencapai 9.600 ekor)',
        maxScore: 2,
        score2Desc: 'Kesimpulan kontekstual bulan ke-12 tepat dan jelas',
        score1Desc: 'Hanya menulis angka 12 tanpa konteks/satuan bulan',
        score0Desc: 'Tidak ada kesimpulan',
      },
    ],
    maxScore: 8,
    explanation:
      'Dari N(2) = 300 diperoleh a = 150, sehingga N(t) = 150 · 2^(t/2). Untuk N(t) = 9.600: 150 · 2^(t/2) = 9.600 → 2^(t/2) = 64 = 2⁶ → t/2 = 6 → t = 12. Populasi mencapai daya tampung pada bulan ke-12.',
  },
];

export const STIMULUS_MAP_X: Record<number, Stimulus> = STIMULI_X.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<number, Stimulus>
);
