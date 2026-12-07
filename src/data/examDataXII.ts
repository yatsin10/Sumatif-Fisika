import { ExamQuestion, Stimulus } from '../types/exam';

export const ESSAY_NUMBERS_XII = [23, 27, 31, 35] as const;

export const STIMULI_XII: Stimulus[] = [
  {
    id: 1,
    title: 'Eceng Gondok dan Hasil Tangkapan Nelayan Danau Limboto',
    questionRange: 'Untuk soal nomor 1–3',
    paragraphs: [
      'Eceng gondok yang menutupi permukaan Danau Limboto, Provinsi Gorontalo, dapat mengurangi kadar oksigen di dalam air sehingga memengaruhi hasil tangkapan ikan nelayan. Sebuah kelompok nelayan mencatat persentase tutupan eceng gondok (x) dan rata-rata hasil tangkapan ikan per hari (y) pada lima titik pengamatan. Data berikut merupakan data simulasi.',
    ],
    table: {
      headers: ['Pengamatan', 'Tutupan eceng gondok, x (%)', 'Hasil tangkapan, y (kg/hari)'],
      rows: [
        [1, 10, 49],
        [2, 20, 46],
        [3, 30, 41],
        [4, 40, 34],
        [5, 50, 30],
      ],
    },
    visualType: 'xii_stimulus_1_scatter',
    extraLines: [
      'Kelompok nelayan tersebut beranggotakan 7 orang. Dinas Perikanan meminta kelompok membentuk tim pembersih eceng gondok yang terdiri atas 3 orang anggota.',
    ],
    note: 'Catatan: data pada stimulus merupakan data simulasi untuk keperluan soal.',
  },
  {
    id: 2,
    title: 'Mangrove sebagai Peredam Gelombang di Pesisir Gorontalo',
    questionRange: 'Untuk soal nomor 4–6',
    paragraphs: [
      'Kawasan mangrove di pesisir berfungsi meredam gelombang sehingga mengurangi abrasi. Sekelompok siswa menganalisis hubungan antara kerapatan mangrove (x, pohon per 100 m²) dan tinggi gelombang yang mencapai garis pantai (y, cm) pada lima lokasi. Data berikut merupakan data simulasi.',
    ],
    table: {
      headers: ['Lokasi', 'Kerapatan mangrove, x (pohon/100 m²)', 'Tinggi gelombang, y (cm)'],
      rows: [
        ['A', 5, 60],
        ['B', 10, 52],
        ['C', 15, 45],
        ['D', 20, 38],
        ['E', 25, 30],
      ],
    },
    visualType: 'xii_stimulus_2_scatter',
    note: 'Catatan: data pada stimulus merupakan data simulasi untuk keperluan soal.',
  },
  {
    id: 3,
    title: 'Pupuk Kompos dan Hasil Panen Cabai Rawit',
    questionRange: 'Untuk soal nomor 7–9',
    paragraphs: [
      'Sebuah kelompok tani di Gorontalo menguji 100 petak cabai rawit. Separuh petak diberi pupuk kompos dan separuh lainnya tidak. Hasil panen setiap petak dikategorikan tinggi atau rendah. Data berikut merupakan data simulasi.',
    ],
    table: {
      headers: ['Perlakuan', 'Hasil tinggi', 'Hasil rendah', 'Jumlah'],
      rows: [
        ['Dengan kompos', 36, 14, 50],
        ['Tanpa kompos', 20, 30, 50],
        ['Jumlah', 56, 44, 100],
      ],
    },
    note: 'Catatan: data pada stimulus merupakan data simulasi untuk keperluan soal.',
  },
  {
    id: 4,
    title: 'Festival Danau Limboto',
    questionRange: 'Untuk soal nomor 10–12',
    paragraphs: [
      'Setiap tahun Festival Danau Limboto menampilkan atraksi budaya. Pada tahun ini panitia mengundi urutan tampil 5 sanggar tari. Selain itu, 7 tim perahu hias mengikuti lomba dan panitia akan menetapkan juara 1, juara 2, dan juara 3.',
    ],
    note: 'Skenario untuk keperluan soal.',
  },
  {
    id: 5,
    title: 'Patroli Relawan Mangrove',
    questionRange: 'Untuk soal nomor 13–15',
    paragraphs: [
      'Sebuah komunitas peduli lingkungan di pesisir Gorontalo memiliki 8 relawan, yaitu 5 laki-laki dan 3 perempuan. Setiap akhir pekan dibentuk tim patroli penanaman mangrove beranggotakan 4 relawan yang dipilih dari 8 relawan tersebut. Urutan pemilihan anggota tidak diperhatikan.',
    ],
    note: 'Skenario simulasi.',
  },
  {
    id: 6,
    title: 'Kode Produk Kain Karawo',
    questionRange: 'Untuk soal nomor 16–18',
    paragraphs: [
      'Sebuah sanggar sulam karawo, kerajinan khas Gorontalo, memberi kode pada produknya dengan menyusun huruf-huruf dari kata KARAWO. Seluruh huruf dipakai pada setiap kode, dan satu kode berupa satu susunan huruf (tidak harus bermakna).',
    ],
    note: 'Skenario untuk keperluan soal.',
  },
  {
    id: 7,
    title: 'Dosis Pupuk Urea dan Hasil Panen Jagung',
    questionRange: 'Untuk soal nomor 19–23',
    paragraphs: [
      'Jagung merupakan komoditas penting di Gorontalo. Seorang penyuluh pertanian mencatat dosis pupuk urea (x, kg/ha) dan hasil panen jagung pipilan kering (y, ton/ha) pada lima lahan percobaan. Data berikut merupakan data simulasi.',
    ],
    table: {
      headers: ['Lahan', 'Dosis urea, x (kg/ha)', 'Hasil panen, y (ton/ha)'],
      rows: [
        [1, 50, '4,2'],
        [2, 100, '5,0'],
        [3, 150, '6,0'],
        [4, 200, '6,2'],
        [5, 250, '7,6'],
      ],
    },
    visualType: 'xii_stimulus_7_regression',
    extraLines: ['Hasil analisis regresi: ŷ = 3,4 + 0,016x dengan koefisien korelasi r ≈ 0,98.'],
    note: 'Catatan: data pada stimulus merupakan data simulasi untuk keperluan soal.',
  },
  {
    id: 8,
    title: 'Es Kelapa Muda dan Kasus Kulit Terbakar di Pantai',
    questionRange: 'Untuk soal nomor 24–27',
    paragraphs: [
      'Di sebuah kawasan wisata pantai di Gorontalo, pengelola mencatat suhu udara siang hari (x, °C), penjualan es kelapa muda (y, gelas per hari), dan jumlah pengunjung yang mengalami kulit terbakar matahari (z, orang per hari) selama lima hari. Data berikut merupakan data simulasi.',
    ],
    table: {
      headers: ['Hari', 'Suhu, x (°C)', 'Penjualan es kelapa, y (gelas)', 'Kulit terbakar, z (orang)'],
      rows: [
        [1, 28, 42, 2],
        [2, 30, 50, 3],
        [3, 32, 62, 4],
        [4, 34, 68, 5],
        [5, 36, 78, 6],
      ],
    },
    visualType: 'xii_stimulus_8_scatter',
    extraLines: [
      'Hasil analisis: koefisien korelasi antara penjualan es kelapa (y) dan kasus kulit terbakar (z) adalah r ≈ 0,996. Regresi penjualan es kelapa terhadap suhu: ŷ = −84 + 4,5x.',
    ],
    note: 'Catatan: data pada stimulus merupakan data simulasi untuk keperluan soal.',
  },
  {
    id: 9,
    title: 'Kerja Bakti OSIS di Tepian Danau Limboto',
    questionRange: 'Untuk soal nomor 28–31',
    paragraphs: [
      'OSIS sebuah SMA di Gorontalo memiliki 10 pengurus inti, yaitu 6 putra dan 4 putri. OSIS akan menyelenggarakan kerja bakti membersihkan tepian Danau Limboto dan perlu menyusun kepanitiaan.',
    ],
    note: 'Skenario simulasi.',
  },
  {
    id: 10,
    title: 'Pertumbuhan Bibit Mangrove di Persemaian Pesisir',
    questionRange: 'Untuk soal nomor 32–35',
    paragraphs: [
      'Tim peneliti muda mengamati tinggi bibit mangrove (y, cm) pada lima kelompok umur (x, bulan) di sebuah persemaian pesisir. Data berikut merupakan data simulasi.',
    ],
    table: {
      headers: ['Kelompok', 'Umur bibit, x (bulan)', 'Tinggi bibit, y (cm)'],
      rows: [
        [1, 2, 18],
        [2, 4, 30],
        [3, 6, 45],
        [4, 8, 52],
        [5, 10, 65],
      ],
    },
    visualType: 'xii_stimulus_10_scatter',
    extraLines: ['Hasil analisis regresi: ŷ = 7,2 + 5,8x.'],
    note: 'Catatan: data pada stimulus merupakan data simulasi untuk keperluan soal.',
  },
];

export const QUESTIONS_XII: ExamQuestion[] = [
  // Stimulus 1 (No. 1-3)
  {
    number: 1,
    stimulusId: 1,
    type: 'pg',
    level: 'L2',
    domain: 'numerasi',
    topic: 'Persamaan Regresi Linear',
    prompt:
      'Persamaan regresi linear ŷ = a + bx yang paling sesuai untuk memprediksi hasil tangkapan berdasarkan persentase tutupan eceng gondok adalah ...',
    options: [
      { letter: 'A', text: 'ŷ = 55 + 0,5x' },
      { letter: 'B', text: 'ŷ = 40 − 0,5x' },
      { letter: 'C', text: 'ŷ = 55 − 0,5x' },
      { letter: 'D', text: 'ŷ = 50 − 0,5x' },
      { letter: 'E', text: 'ŷ = 55 − 2x' },
    ],
    correctAnswer: 'C',
    maxScore: 2,
    explanation:
      'Diketahui n = 5, Σx = 150, Σy = 200, Σxy = 5.500, Σx² = 5.500. b = (27.500 − 30.000) / (27.500 − 22.500) = −2.500 / 5.000 = −0,5. a = ȳ − b·x̄ = 40 − (−0,5)(30) = 55, sehingga ŷ = 55 − 0,5x.',
  },
  {
    number: 2,
    stimulusId: 1,
    type: 'pg_kompleks',
    level: 'L3',
    domain: 'literasi',
    topic: 'Interpretasi Diagram Pencar, Regresi & Korelasi',
    instruction: 'Pilih tepat tiga jawaban yang benar.',
    prompt: 'Pernyataan yang sesuai dengan data pada stimulus adalah ...',
    options: [
      {
        letter: 'A',
        text: 'Diagram pencar menunjukkan hubungan negatif antara tutupan eceng gondok dan hasil tangkapan.',
      },
      {
        letter: 'B',
        text: 'Setiap kenaikan tutupan eceng gondok 10%, hasil tangkapan diperkirakan naik 5 kg per hari.',
      },
      {
        letter: 'C',
        text: 'Koefisien korelasi r mendekati −1, sehingga hubungan linear kedua variabel sangat kuat.',
      },
      {
        letter: 'D',
        text: 'Pada tutupan eceng gondok 25%, hasil tangkapan diprediksi sebesar 42,5 kg per hari.',
      },
      {
        letter: 'E',
        text: 'Koefisien korelasi bernilai positif karena kedua variabel sama-sama berupa data kuantitatif.',
      },
    ],
    correctAnswers: ['A', 'C', 'D'],
    maxScore: 3,
    explanation:
      'A benar (titik-titik turun dari kiri ke kanan). B salah (b = −0,5 berarti justru turun 5 kg/hari). C benar (r ≈ −0,99). D benar (ŷ = 55 − 0,5(25) = 42,5 kg/hari). E salah (tanda r ditentukan oleh arah hubungan, bukan jenis data).',
  },
  {
    number: 3,
    stimulusId: 1,
    type: 'benar_salah',
    level: 'L2',
    domain: 'literasi',
    topic: 'Kombinasi, Permutasi & Korelasi vs Kausalitas',
    prompt: 'Tentukan Benar atau Salah untuk setiap pernyataan berikut.',
    statements: [
      {
        index: 1,
        text: 'Banyak cara memilih 3 anggota tim dari 7 anggota kelompok, tanpa memperhatikan peran, adalah 35.',
        correct: 'B',
      },
      {
        index: 2,
        text: 'Jika ketiga orang terpilih diberi tiga peran berbeda (ketua, sekretaris, bendahara), banyak susunan yang mungkin adalah 35.',
        correct: 'S',
      },
      {
        index: 3,
        text: 'Walaupun koefisien korelasi mendekati −1, data tersebut belum cukup untuk menyimpulkan bahwa eceng gondok pasti menyebabkan penurunan hasil tangkapan.',
        correct: 'B',
      },
    ],
    maxScore: 2,
    explanation:
      '1) Benar: C(7,3) = 7!/(3!·4!) = 35. 2) Salah: peran berbeda memakai permutasi P(7,3) = 7×6×5 = 210. 3) Benar: korelasi kuat hanya menunjukkan asosiasi, sebab-akibat perlu penyelidikan lebih lanjut.',
  },

  // Stimulus 2 (No. 4-6)
  {
    number: 4,
    stimulusId: 2,
    type: 'pg',
    level: 'L1',
    domain: 'literasi',
    topic: 'Pola Hubungan Diagram Pencar',
    prompt:
      'Pola hubungan antara kerapatan mangrove dan tinggi gelombang berdasarkan diagram pencar adalah ...',
    options: [
      {
        letter: 'A',
        text: 'Korelasi negatif; semakin rapat mangrove, tinggi gelombang cenderung semakin rendah',
      },
      {
        letter: 'B',
        text: 'Korelasi positif; semakin rapat mangrove, tinggi gelombang cenderung semakin tinggi',
      },
      { letter: 'C', text: 'Tidak ada korelasi karena titik-titik tersebar acak' },
      { letter: 'D', text: 'Korelasi positif sempurna' },
      { letter: 'E', text: 'Tidak dapat ditentukan karena data hanya berasal dari lima lokasi' },
    ],
    correctAnswer: 'A',
    maxScore: 2,
    explanation:
      'Titik-titik bergerak turun dari kiri ke kanan: kerapatan mangrove naik, tinggi gelombang turun, sehingga korelasinya negatif.',
  },
  {
    number: 5,
    stimulusId: 2,
    type: 'pg_kompleks',
    level: 'L1',
    domain: 'literasi',
    topic: 'Variabel Bivariat & Korelasi',
    instruction: 'Pilih tepat tiga jawaban yang benar.',
    prompt: 'Pernyataan yang benar mengenai data pada stimulus adalah ...',
    options: [
      {
        letter: 'A',
        text: 'Kerapatan mangrove adalah variabel bebas dan tinggi gelombang adalah variabel terikat.',
      },
      {
        letter: 'B',
        text: 'Tinggi gelombang merupakan variabel kategorik karena hanya memiliki dua nilai.',
      },
      { letter: 'C', text: 'Kedua variabel merupakan variabel numerik (kuantitatif).' },
      { letter: 'D', text: 'Titik-titik pada diagram pencar naik dari kiri bawah ke kanan atas.' },
      { letter: 'E', text: 'Koefisien korelasi data tersebut mendekati −1.' },
    ],
    correctAnswers: ['A', 'C', 'E'],
    maxScore: 3,
    explanation:
      'A benar (kerapatan dianggap memengaruhi tinggi gelombang). B salah (tinggi gelombang bernilai numerik dalam cm). C benar. D salah (titik bergerak turun). E benar (r ≈ −0,9996).',
  },
  {
    number: 6,
    stimulusId: 2,
    type: 'benar_salah',
    level: 'L1',
    domain: 'literasi',
    topic: 'Membaca Tabel & Diagram Pencar',
    prompt: 'Tentukan Benar atau Salah untuk setiap pernyataan berikut.',
    statements: [
      { index: 1, text: 'Koefisien korelasi data ini mendekati +1.', correct: 'S' },
      {
        index: 2,
        text: 'Pada lokasi dengan kerapatan 10 pohon per 100 m², tinggi gelombang yang mencapai pantai adalah 52 cm.',
        correct: 'B',
      },
      {
        index: 3,
        text: 'Titik-titik pada diagram pencar cenderung menurun dari kiri ke kanan.',
        correct: 'B',
      },
    ],
    maxScore: 2,
    explanation:
      '1) Salah (hubungan menurun sehingga r mendekati −1). 2) Benar (sesuai baris lokasi B). 3) Benar (kerapatan bertambah, tinggi gelombang berkurang).',
  },

  // Stimulus 3 (No. 7-9)
  {
    number: 7,
    stimulusId: 3,
    type: 'pg',
    level: 'L1',
    domain: 'numerasi',
    topic: 'Tabel Kontingensi Dua Arah',
    prompt:
      'Persentase petak berkompos yang menghasilkan panen tinggi terhadap seluruh petak berkompos adalah ...',
    options: [
      { letter: 'A', text: '36%' },
      { letter: 'B', text: '72%' },
      { letter: 'C', text: '64%' },
      { letter: 'D', text: '56%' },
      { letter: 'E', text: '50%' },
    ],
    correctAnswer: 'B',
    maxScore: 2,
    explanation: 'Petak berkompos = 50, hasil tinggi = 36. Persentase = 36/50 × 100% = 72%.',
  },
  {
    number: 8,
    stimulusId: 3,
    type: 'pg_kompleks',
    level: 'L2',
    domain: 'literasi',
    topic: 'Asosiasi Variabel Kategorik',
    instruction: 'Pilih tepat tiga jawaban yang benar.',
    prompt: 'Pernyataan yang benar berdasarkan tabel pada stimulus adalah ...',
    options: [
      {
        letter: 'A',
        text: 'Tidak ada asosiasi antara pemberian kompos dan kategori hasil panen karena jumlah petak kedua kelompok sama.',
      },
      {
        letter: 'B',
        text: 'Persentase petak berhasil panen tinggi pada kelompok tanpa kompos adalah 40%.',
      },
      {
        letter: 'C',
        text: 'Selisih persentase panen tinggi antara kelompok berkompos dan tanpa kompos adalah 32 poin persentase.',
      },
      {
        letter: 'D',
        text: 'Berdasarkan tabel, dapat dipastikan bahwa kompos adalah satu-satunya penyebab hasil panen tinggi.',
      },
      {
        letter: 'E',
        text: 'Terdapat asosiasi antara pemberian kompos dan kategori hasil panen.',
      },
    ],
    correctAnswers: ['B', 'C', 'E'],
    maxScore: 3,
    explanation:
      'A salah (yang dibandingkan persentasenya). B benar (20/50 = 40%). C benar (72% − 40% = 32 poin persentase). D salah (asosiasi belum membuktikan penyebab tunggal). E benar (72% vs 40% berbeda jelas).',
  },
  {
    number: 9,
    stimulusId: 3,
    type: 'benar_salah',
    level: 'L1',
    domain: 'literasi',
    topic: 'Analisis Data Kategorik',
    prompt: 'Tentukan Benar atau Salah untuk setiap pernyataan berikut.',
    statements: [
      {
        index: 1,
        text: 'Pemberian kompos dan kategori hasil panen merupakan dua variabel kategorik.',
        correct: 'B',
      },
      {
        index: 2,
        text: 'Banyak petak dengan hasil panen rendah seluruhnya adalah 34.',
        correct: 'S',
      },
      {
        index: 3,
        text: 'Persentase petak berhasil panen rendah pada kelompok tanpa kompos (60%) lebih kecil daripada pada kelompok berkompos (28%).',
        correct: 'S',
      },
    ],
    maxScore: 2,
    explanation:
      '1) Benar. 2) Salah (14 + 30 = 44, bukan 34). 3) Salah (tanpa kompos 30/50 = 60% lebih besar daripada berkompos 14/50 = 28%).',
  },

  // Stimulus 4 (No. 10-12)
  {
    number: 10,
    stimulusId: 4,
    type: 'pg',
    level: 'L1',
    domain: 'literasi',
    topic: 'Permutasi Unsur Berbeda',
    prompt: 'Banyak susunan urutan tampil 5 sanggar tari yang berbeda adalah ...',
    options: [
      { letter: 'A', text: '5' },
      { letter: 'B', text: '25' },
      { letter: 'C', text: '60' },
      { letter: 'D', text: '120' },
      { letter: 'E', text: '720' },
    ],
    correctAnswer: 'D',
    maxScore: 2,
    explanation: 'Menyusun 5 objek berbeda dalam satu baris: 5! = 5 × 4 × 3 × 2 × 1 = 120.',
  },
  {
    number: 11,
    stimulusId: 4,
    type: 'pg_kompleks',
    level: 'L2',
    domain: 'literasi',
    topic: 'Permutasi dengan Syarat & Faktorial',
    instruction: 'Pilih tepat tiga jawaban yang benar.',
    prompt: 'Pernyataan yang benar adalah ...',
    options: [
      {
        letter: 'A',
        text: 'Banyak cara menetapkan juara 1, 2, dan 3 dari 7 tim adalah C(7,3) = 35.',
      },
      {
        letter: 'B',
        text: 'Jika sanggar P harus tampil pertama dan sanggar Q harus tampil kedua, banyak urutan tampil adalah 3! = 6.',
      },
      { letter: 'C', text: 'Nilai 0! sama dengan 0.' },
      {
        letter: 'D',
        text: 'Jika sebuah sanggar tertentu harus tampil pertama, banyak urutan tampil adalah 4! = 24.',
      },
      {
        letter: 'E',
        text: 'Banyak cara menetapkan juara 1, 2, dan 3 dari 7 tim adalah 7 × 6 × 5 = 210.',
      },
    ],
    correctAnswers: ['B', 'D', 'E'],
    maxScore: 3,
    explanation:
      'A salah (juara 1, 2, 3 memperhatikan urutan → permutasi). B benar (3! = 6). C salah (0! = 1). D benar (4! = 24). E benar (P(7,3) = 7×6×5 = 210).',
  },
  {
    number: 12,
    stimulusId: 4,
    type: 'benar_salah',
    level: 'L1',
    domain: 'literasi',
    topic: 'Konsep Faktorial',
    prompt: 'Tentukan Benar atau Salah untuk setiap pernyataan berikut.',
    statements: [
      { index: 1, text: '6! = 720.', correct: 'B' },
      { index: 2, text: '0! = 1.', correct: 'B' },
      { index: 3, text: '5! = 60.', correct: 'S' },
    ],
    maxScore: 2,
    explanation: '1) Benar (6! = 720). 2) Benar (definisi 0! = 1). 3) Salah (5! = 120, bukan 60).',
  },

  // Stimulus 5 (No. 13-15)
  {
    number: 13,
    stimulusId: 5,
    type: 'pg',
    level: 'L2',
    domain: 'literasi',
    topic: 'Kombinasi Tanpa Syarat',
    prompt: 'Banyak cara membentuk tim patroli 4 orang dari 8 relawan tanpa syarat tambahan adalah ...',
    options: [
      { letter: 'A', text: '32' },
      { letter: 'B', text: '56' },
      { letter: 'C', text: '24' },
      { letter: 'D', text: '1.680' },
      { letter: 'E', text: '70' },
    ],
    correctAnswer: 'E',
    maxScore: 2,
    explanation: 'Urutan tidak diperhatikan, sehingga C(8,4) = 8! / (4!·4!) = 70.',
  },
  {
    number: 14,
    stimulusId: 5,
    type: 'pg_kompleks',
    level: 'L3',
    domain: 'literasi',
    topic: 'Kombinasi dengan Syarat',
    instruction: 'Pilih tepat tiga jawaban yang benar.',
    prompt: 'Pernyataan yang benar adalah ...',
    options: [
      {
        letter: 'A',
        text: 'Banyak tim yang terdiri atas 2 laki-laki dan 2 perempuan adalah 30.',
      },
      { letter: 'B', text: 'Banyak tim yang semua anggotanya laki-laki adalah 5.' },
      { letter: 'C', text: 'Banyak tim dengan tepat 3 perempuan adalah 15.' },
      {
        letter: 'D',
        text: 'Banyak tim yang memuat paling sedikit satu perempuan adalah 65.',
      },
      {
        letter: 'E',
        text: 'Banyak tim yang terdiri atas 2 laki-laki dan 2 perempuan adalah C(5,2) + C(3,2) = 13.',
      },
    ],
    correctAnswers: ['A', 'B', 'D'],
    maxScore: 3,
    explanation:
      'A benar: C(5,2)×C(3,2) = 10×3 = 30. B benar: C(5,4) = 5. C salah: C(3,3)×C(5,1) = 1×5 = 5. D benar: 70 − 5 = 65. E salah: harus perkalian, bukan penjumlahan.',
  },
  {
    number: 15,
    stimulusId: 5,
    type: 'benar_salah',
    level: 'L2',
    domain: 'literasi',
    topic: 'Sifat & Perhitungan Kombinasi',
    prompt: 'Tentukan Benar atau Salah untuk setiap pernyataan berikut.',
    statements: [
      {
        index: 1,
        text: 'Banyak tim 4 orang yang memuat relawan bernama Rina adalah C(8,3) = 56.',
        correct: 'S',
      },
      { index: 2, text: 'C(8,3) = C(8,5).', correct: 'B' },
      { index: 3, text: 'C(8,3) = 56.', correct: 'B' },
    ],
    maxScore: 2,
    explanation:
      '1) Salah (Rina sudah terpilih sehingga tersisa memilih 3 dari 7 relawan lain: C(7,3) = 35). 2) Benar (sifat C(n,r) = C(n,n−r)). 3) Benar (C(8,3) = 56).',
  },

  // Stimulus 6 (No. 16-18)
  {
    number: 16,
    stimulusId: 6,
    type: 'pg',
    level: 'L2',
    domain: 'literasi',
    topic: 'Permutasi Unsur Sama',
    prompt: 'Banyak kode berbeda yang dapat dibuat dari seluruh huruf pada kata KARAWO adalah ...',
    options: [
      { letter: 'A', text: '720' },
      { letter: 'B', text: '360' },
      { letter: 'C', text: '120' },
      { letter: 'D', text: '60' },
      { letter: 'E', text: '24' },
    ],
    correctAnswer: 'B',
    maxScore: 2,
    explanation: 'KARAWO memiliki 6 huruf dengan huruf A muncul 2 kali: 6!/2! = 720/2 = 360.',
  },
  {
    number: 17,
    stimulusId: 6,
    type: 'pg_kompleks',
    level: 'L3',
    domain: 'literasi',
    topic: 'Permutasi Bersyarat dengan Unsur Sama',
    instruction: 'Pilih tepat tiga jawaban yang benar.',
    prompt: 'Pernyataan yang benar tentang kode dari huruf KARAWO adalah ...',
    options: [
      { letter: 'A', text: 'Banyak kode yang diawali huruf K adalah 5!/2! = 60.' },
      { letter: 'B', text: 'Banyak kode yang diawali huruf K adalah 5! = 120.' },
      {
        letter: 'C',
        text: 'Banyak kode dengan kedua huruf A berdampingan adalah 2 × 5! = 240.',
      },
      { letter: 'D', text: 'Banyak kode yang diawali dan diakhiri huruf A adalah 4! = 24.' },
      {
        letter: 'E',
        text: 'Banyak kode dengan kedua huruf A berdampingan adalah 5! = 120.',
      },
    ],
    correctAnswers: ['A', 'D', 'E'],
    maxScore: 3,
    explanation:
      'A benar (sisa A,R,A,W,O: 5!/2! = 60). B salah (masih ada A ganda). C salah (kedua A identik, tidak dikali 2). D benar (A di awal & akhir, sisa K,R,W,O = 4! = 24). E benar (AA satu unit + 4 huruf = 5! = 120).',
  },
  {
    number: 18,
    stimulusId: 6,
    type: 'benar_salah',
    level: 'L1',
    domain: 'literasi',
    topic: 'Permutasi Kata Berulang',
    prompt: 'Tentukan Benar atau Salah untuk setiap pernyataan berikut.',
    statements: [
      { index: 1, text: 'Banyak susunan huruf kata MAMA adalah 4! = 24.', correct: 'S' },
      { index: 2, text: 'Banyak susunan huruf kata RAWA adalah 4!/2! = 6.', correct: 'S' },
      {
        index: 3,
        text: 'Banyak susunan huruf kata GORONTALO adalah 9!/3! = 60.480.',
        correct: 'B',
      },
    ],
    maxScore: 2,
    explanation:
      '1) Salah (MAMA: 4!/(2!·2!) = 6). 2) Salah (4!/2! = 24/2 = 12, bukan 6). 3) Benar (GORONTALO 9 huruf dengan 3 huruf O: 362.880/6 = 60.480).',
  },

  // Stimulus 7 (No. 19-23)
  {
    number: 19,
    stimulusId: 7,
    type: 'pg',
    level: 'L1',
    domain: 'numerasi',
    topic: 'Interpretasi Gradien Regresi',
    prompt:
      'Setiap penambahan dosis urea sebesar 50 kg/ha, hasil panen jagung diperkirakan bertambah sebesar ...',
    options: [
      { letter: 'A', text: '0,016 ton/ha' },
      { letter: 'B', text: '0,08 ton/ha' },
      { letter: 'C', text: '3,4 ton/ha' },
      { letter: 'D', text: '0,8 ton/ha' },
      { letter: 'E', text: '8 ton/ha' },
    ],
    correctAnswer: 'D',
    maxScore: 2,
    explanation:
      'Gradien b = 0,016 ton/ha per 1 kg/ha urea. Untuk 50 kg/ha: 0,016 × 50 = 0,8 ton/ha.',
  },
  {
    number: 20,
    stimulusId: 7,
    type: 'benar_salah',
    level: 'L1',
    domain: 'literasi',
    topic: 'Interpretasi Konstanta, Gradien & Ekstrapolasi',
    prompt: 'Tentukan Benar atau Salah untuk setiap pernyataan berikut.',
    statements: [
      {
        index: 1,
        text: 'Diagram pencar menunjukkan korelasi positif antara dosis urea dan hasil panen.',
        correct: 'B',
      },
      {
        index: 2,
        text: 'Nilai 3,4 pada persamaan menyatakan perkiraan hasil panen (ton/ha) jika tanpa pupuk urea.',
        correct: 'B',
      },
      {
        index: 3,
        text: 'Pada dosis 300 kg/ha, hasil panen pasti tepat 8,2 ton/ha sesuai persamaan regresi.',
        correct: 'S',
      },
    ],
    maxScore: 2,
    explanation:
      '1) Benar (titik-titik naik dan b > 0). 2) Benar (pada x = 0, ŷ = a = 3,4). 3) Salah (persamaan hanya prediksi, terlebih 300 kg/ha di luar rentang data 50–250).',
  },
  {
    number: 21,
    stimulusId: 7,
    type: 'benar_salah',
    level: 'L1',
    domain: 'literasi',
    topic: 'Koefisien Determinasi & Residu',
    prompt: 'Tentukan Benar atau Salah untuk setiap pernyataan berikut.',
    statements: [
      { index: 1, text: 'Koefisien korelasi pada data ini bernilai sekitar −0,98.', correct: 'S' },
      {
        index: 2,
        text: 'Sekitar 96% variasi hasil panen dapat dijelaskan oleh dosis urea melalui model linear (r² ≈ 0,96).',
        correct: 'B',
      },
      {
        index: 3,
        text: 'Pada dosis 250 kg/ha, selisih antara hasil panen aktual dan hasil prediksi adalah 0,2 ton/ha.',
        correct: 'B',
      },
    ],
    maxScore: 2,
    explanation:
      '1) Salah (hubungan positif sehingga r ≈ +0,98). 2) Benar (r² = 0,98² ≈ 0,96 = 96%). 3) Benar (prediksi 3,4 + 0,016(250) = 7,4; aktual 7,6; selisih 0,2 ton/ha).',
  },
  {
    number: 22,
    stimulusId: 7,
    type: 'benar_salah',
    level: 'L1',
    domain: 'numerasi',
    topic: 'Prediksi dengan Persamaan Regresi',
    prompt: 'Tentukan Benar atau Salah untuk setiap pernyataan berikut.',
    statements: [
      { index: 1, text: 'Prediksi hasil panen pada dosis 125 kg/ha adalah 5,8 ton/ha.', correct: 'S' },
      { index: 2, text: 'Prediksi hasil panen pada dosis 175 kg/ha adalah 6,2 ton/ha.', correct: 'B' },
      {
        index: 3,
        text: 'Dosis urea agar prediksi hasil panen mencapai 7,0 ton/ha adalah 225 kg/ha.',
        correct: 'B',
      },
    ],
    maxScore: 2,
    explanation:
      '1) Salah: 3,4 + 0,016(125) = 5,4 ton/ha. 2) Benar: 3,4 + 0,016(175) = 6,2 ton/ha. 3) Benar: 7,0 = 3,4 + 0,016x → x = 3,6/0,016 = 225 kg/ha.',
  },
  {
    number: 23,
    stimulusId: 7,
    type: 'uraian',
    level: 'L3',
    domain: 'numerasi',
    topic: 'Aplikasi Regresi Linear untuk Analisis Usaha Tani',
    prompt:
      'Seorang petani memiliki lahan jagung seluas 2 hektar dan berencana menaikkan dosis urea dari 100 kg/ha menjadi 200 kg/ha. Harga jual jagung pipilan Rp5.000 per kg dan harga urea Rp2.500 per kg. Gunakan persamaan regresi pada stimulus untuk menentukan tambahan keuntungan bersih (tambahan hasil penjualan dikurangi tambahan biaya pupuk) yang diprediksi untuk seluruh lahan, kemudian simpulkan apakah rencana petani menguntungkan. (1 ton = 1.000 kg)',
    idealAnswer: [
      '1) ŷ(100) = 3,4 + 0,016(100) = 5,0 ton/ha; ŷ(200) = 3,4 + 0,016(200) = 6,6 ton/ha.',
      '2) Tambahan hasil = 6,6 − 5,0 = 1,6 ton/ha = 1.600 kg/ha; untuk 2 ha = 3.200 kg.',
      '3) Tambahan pendapatan = 3.200 × Rp5.000 = Rp16.000.000.',
      '4) Tambahan pupuk = 100 kg/ha × 2 ha = 200 kg; biaya = 200 × Rp2.500 = Rp500.000.',
      '5) Tambahan keuntungan bersih = Rp16.000.000 − Rp500.000 = Rp15.500.000.',
      '6) Kesimpulan: rencana menguntungkan (prediksi, bukan kepastian, dengan dosis masih dalam rentang data 50–250 kg/ha).',
    ],
    alternativeAnswers: [
      'Menghitung per hektar (tambahan bersih Rp7.750.000/ha, lalu dikali 2 ha) atau memakai selisih langsung 0,016 × 100 = 1,6 ton/ha diterima.',
    ],
    rubric: [
      {
        id: 'r23_1',
        aspectName: 'Prediksi hasil panen untuk dosis 100 dan 200 kg/ha',
        maxScore: 2,
        score2Desc: 'Kedua prediksi benar (5,0 dan 6,6 ton/ha)',
        score1Desc: 'Satu prediksi benar atau ada kesalahan hitung kecil',
        score0Desc: 'Tidak ada yang benar',
      },
      {
        id: 'r23_2',
        aspectName: 'Tambahan hasil dan pendapatan tambahan',
        maxScore: 2,
        score2Desc: 'Tambahan 1,6 ton/ha → 3.200 kg → Rp16.000.000 benar, satuan benar',
        score1Desc: 'Sebagian langkah benar (mis. lupa konversi atau luas lahan)',
        score0Desc: 'Tidak ada langkah benar',
      },
      {
        id: 'r23_3',
        aspectName: 'Biaya tambahan pupuk',
        maxScore: 2,
        score2Desc: 'Rp500.000 dengan langkah benar',
        score1Desc: 'Cara benar tetapi hasil salah, atau lupa luas lahan',
        score0Desc: 'Tidak ada',
      },
      {
        id: 'r23_4',
        aspectName: 'Keuntungan bersih dan kesimpulan',
        maxScore: 2,
        score2Desc: 'Rp15.500.000 dan kesimpulan menguntungkan disertai catatan prediksi',
        score1Desc: 'Hasil benar tanpa kesimpulan, atau kesimpulan sesuai tanpa hasil benar',
        score0Desc: 'Tidak ada',
      },
    ],
    maxScore: 8,
    explanation:
      'Dengan ŷ(100) = 5,0 ton/ha dan ŷ(200) = 6,6 ton/ha, tambahan panen 2 ha adalah 3.200 kg senilai Rp16.000.000. Biaya tambahan 200 kg urea adalah Rp500.000, sehingga tambahan keuntungan bersih diprediksi Rp15.500.000 (menguntungkan).',
  },

  // Stimulus 8 (No. 24-27)
  {
    number: 24,
    stimulusId: 8,
    type: 'pg',
    level: 'L1',
    domain: 'literasi',
    topic: 'Korelasi vs Sebab-Akibat (Variabel Perancu)',
    prompt:
      'Koefisien korelasi antara penjualan es kelapa muda dan kasus kulit terbakar adalah r ≈ 0,996. Kesimpulan yang paling tepat adalah ...',
    options: [
      { letter: 'A', text: 'Penjualan es kelapa muda menyebabkan pengunjung kulit terbakar' },
      {
        letter: 'B',
        text: 'Tidak ada hubungan karena keduanya merupakan jenis data yang berbeda',
      },
      {
        letter: 'C',
        text: 'Kedua variabel berasosiasi positif kuat, tetapi hubungan tersebut belum tentu sebab-akibat',
      },
      {
        letter: 'D',
        text: 'Kasus kulit terbakar menyebabkan penjualan es kelapa muda meningkat',
      },
      { letter: 'E', text: 'Kedua variabel berkorelasi negatif kuat' },
    ],
    correctAnswer: 'C',
    maxScore: 2,
    explanation:
      'r ≈ 0,996 menunjukkan asosiasi positif sangat kuat, tetapi asosiasi tidak otomatis berarti sebab-akibat karena suhu/pengunjung memengaruhi keduanya.',
  },
  {
    number: 25,
    stimulusId: 8,
    type: 'benar_salah',
    level: 'L1',
    domain: 'literasi',
    topic: 'Evaluasi Klaim Kausalitas dari Korelasi',
    prompt: 'Tentukan Benar atau Salah untuk setiap pernyataan berikut.',
    statements: [
      {
        index: 1,
        text: 'Jika penjualan es kelapa muda dihentikan, kasus kulit terbakar pasti berkurang.',
        correct: 'S',
      },
      {
        index: 2,
        text: 'Koefisien korelasi yang mendekati +1 menunjukkan hubungan linear negatif yang kuat.',
        correct: 'S',
      },
      {
        index: 3,
        text: 'Suhu udara yang tinggi dapat menjadi variabel lain yang memengaruhi penjualan es kelapa muda maupun kasus kulit terbakar.',
        correct: 'B',
      },
    ],
    maxScore: 2,
    explanation:
      '1) Salah (tidak ada bukti sebab-akibat). 2) Salah (r mendekati +1 berarti hubungan linear positif kuat). 3) Benar (pada tabel, suhu naik diikuti naiknya penjualan dan kasus).',
  },
  {
    number: 26,
    stimulusId: 8,
    type: 'benar_salah',
    level: 'L2',
    domain: 'numerasi',
    topic: 'Prediksi Persamaan Regresi Linear',
    prompt: 'Tentukan Benar atau Salah untuk setiap pernyataan berikut.',
    statements: [
      {
        index: 1,
        text: 'Prediksi penjualan es kelapa muda pada suhu 33 °C adalah 74,5 gelas.',
        correct: 'S',
      },
      {
        index: 2,
        text: 'Setiap kenaikan suhu 1 °C, penjualan es kelapa muda diperkirakan bertambah 4,5 gelas.',
        correct: 'B',
      },
      {
        index: 3,
        text: 'Prediksi penjualan es kelapa muda pada suhu 29 °C adalah 46,5 gelas.',
        correct: 'B',
      },
    ],
    maxScore: 2,
    explanation:
      '1) Salah: −84 + 4,5(33) = 64,5 gelas. 2) Benar: gradien b = 4,5. 3) Benar: −84 + 4,5(29) = 46,5 gelas.',
  },
  {
    number: 27,
    stimulusId: 8,
    type: 'uraian',
    level: 'L3',
    domain: 'numerasi',
    topic: 'Perhitungan Korelasi Pearson & Evaluasi Kesimpulan',
    prompt:
      'Pengelola pantai menyimpulkan: "Penjualan es kelapa muda menyebabkan pengunjung kulit terbakar, sehingga penjualannya harus dihentikan." Untuk suhu (x) dan penjualan es kelapa muda (y) diketahui n = 5, Σx = 160, Σy = 300, Σxy = 9.780, Σx² = 5.160, dan Σy² = 18.816. (a) Hitunglah koefisien korelasi r antara suhu dan penjualan es kelapa muda (gunakan hampiran √816.000 ≈ 903). (b) Dengan memanfaatkan hasil (a) dan data pada tabel, nilailah kesimpulan pengelola tersebut.',
    idealAnswer: [
      '1) r = (nΣxy − ΣxΣy) / √[(nΣx² − (Σx)²)(nΣy² − (Σy)²)].',
      '2) Pembilang = 5(9.780) − (160)(300) = 48.900 − 48.000 = 900.',
      '3) Penyebut = √[(25.800 − 25.600)(94.080 − 90.000)] = √(200 × 4.080) = √816.000 ≈ 903.',
      '4) r ≈ 900/903 ≈ 0,997 (≈ 0,996 jika memakai 903,3): korelasi positif sangat kuat antara suhu dan penjualan es kelapa muda.',
      '5) Pada tabel, kasus kulit terbakar juga naik seiring suhu (2 → 6 orang). Jadi suhu/jumlah pengunjung dapat menjadi variabel lain yang memengaruhi penjualan es kelapa maupun kasus kulit terbakar.',
      '6) Kesimpulan pengelola kurang tepat: korelasi bukan bukti sebab-akibat; larangan menjual es kelapa tidak beralasan. Penanganan yang lebih tepat: edukasi pelindung sinar matahari dan penyelidikan lanjutan dengan variabel terkendali.',
    ],
    alternativeAnswers: [
      'Hasil r antara 0,99 dan 1,00 diterima. Alasan variabel lain boleh berupa suhu, jumlah pengunjung, atau lama berjemur.',
    ],
    rubric: [
      {
        id: 'r27_1',
        aspectName: 'Substitusi rumus korelasi',
        maxScore: 2,
        score2Desc: 'Pembilang dan penyebut tersusun benar',
        score1Desc: 'Rumus benar tetapi substitusi sebagian salah',
        score0Desc: 'Tidak ada',
      },
      {
        id: 'r27_2',
        aspectName: 'Nilai dan tafsiran r',
        maxScore: 2,
        score2Desc: 'r ≈ 0,996–0,997 dan ditafsirkan sebagai korelasi positif sangat kuat',
        score1Desc: 'Nilai r benar tanpa tafsiran, atau tafsiran benar dengan nilai r salah',
        score0Desc: 'Tidak ada',
      },
      {
        id: 'r27_3',
        aspectName: 'Identifikasi variabel lain dari data',
        maxScore: 2,
        score2Desc: 'Menunjukkan suhu naik diikuti naiknya penjualan dan kasus',
        score1Desc: 'Menyebut variabel lain tanpa merujuk data',
        score0Desc: 'Tidak ada',
      },
      {
        id: 'r27_4',
        aspectName: 'Evaluasi kesimpulan pengelola',
        maxScore: 2,
        score2Desc: 'Menjelaskan korelasi ≠ sebab-akibat, menolak kesimpulan, dan memberi saran',
        score1Desc: 'Menolak kesimpulan tanpa alasan lengkap',
        score0Desc: 'Tidak ada',
      },
    ],
    maxScore: 8,
    explanation:
      'r = 900 / √816.000 ≈ 0,997 menunjukkan korelasi positif sangat kuat antara suhu dan penjualan es kelapa. Suhu tinggi juga berkaitan dengan meningkatnya kasus kulit terbakar, sehingga kesimpulan pengelola keliru karena menyamakan korelasi dengan sebab-akibat.',
  },

  // Stimulus 9 (No. 28-31)
  {
    number: 28,
    stimulusId: 9,
    type: 'pg',
    level: 'L1',
    domain: 'literasi',
    topic: 'Permutasi Jabatan Panitia',
    prompt:
      'OSIS akan menunjuk ketua, sekretaris, dan bendahara dari 10 pengurus (satu orang untuk satu jabatan). Banyak susunan panitia yang mungkin adalah ...',
    options: [
      { letter: 'A', text: '720' },
      { letter: 'B', text: '120' },
      { letter: 'C', text: '1.000' },
      { letter: 'D', text: '30' },
      { letter: 'E', text: '360' },
    ],
    correctAnswer: 'A',
    maxScore: 2,
    explanation: 'Jabatan berbeda sehingga urutan diperhatikan: P(10,3) = 10 × 9 × 8 = 720.',
  },
  {
    number: 29,
    stimulusId: 9,
    type: 'benar_salah',
    level: 'L1',
    domain: 'literasi',
    topic: 'Hubungan Permutasi dan Kombinasi',
    prompt: 'Tentukan Benar atau Salah untuk setiap pernyataan berikut.',
    statements: [
      {
        index: 1,
        text: 'Memilih 3 pengurus tanpa membedakan jabatan dapat dilakukan dengan C(10,3) = 120 cara.',
        correct: 'B',
      },
      { index: 2, text: 'P(10,3) = 6 × C(10,3).', correct: 'B' },
      { index: 3, text: 'C(10,3) lebih besar daripada P(10,3).', correct: 'S' },
    ],
    maxScore: 2,
    explanation:
      '1) Benar: C(10,3) = 120. 2) Benar: P(10,3) = 720 = 3! × 120 = 6 × C(10,3). 3) Salah: 120 lebih kecil daripada 720.',
  },
  {
    number: 30,
    stimulusId: 9,
    type: 'benar_salah',
    level: 'L3',
    domain: 'literasi',
    topic: 'Kombinasi Tim dengan Komplemen',
    prompt:
      'Tentukan Benar atau Salah untuk setiap pernyataan berikut. (Tim yang dimaksud beranggotakan 4 orang yang dipilih dari 10 pengurus.)',
    statements: [
      { index: 1, text: 'Banyak tim yang semua anggotanya putra adalah 15.', correct: 'B' },
      { index: 2, text: 'Banyak tim 4 orang tanpa syarat adalah 840.', correct: 'S' },
      {
        index: 3,
        text: 'Banyak tim yang memuat paling sedikit satu putri adalah 195.',
        correct: 'B',
      },
    ],
    maxScore: 2,
    explanation:
      '1) Benar: C(6,4) = 15. 2) Salah: tanpa urutan adalah C(10,4) = 210 (840 adalah P(10,4)). 3) Benar: 210 − 15 = 195.',
  },
  {
    number: 31,
    stimulusId: 9,
    type: 'uraian',
    level: 'L3',
    domain: 'numerasi',
    topic: 'Kaidah Pencacahan Dua Tahap (Kombinasi & Permutasi)',
    prompt:
      'OSIS membentuk panitia inti 5 orang yang terdiri atas 3 putra dan 2 putri dari 6 putra dan 4 putri. Setelah panitia terbentuk, dari 5 anggota tersebut dipilih seorang ketua dan seorang wakil ketua (orangnya berbeda). Tentukan banyak cara berbeda membentuk panitia beserta penetapan ketua dan wakil ketua, lalu jelaskan mengapa tahap pertama menggunakan kombinasi dan tahap kedua menggunakan permutasi.',
    idealAnswer: [
      '1) Tahap 1 (memilih anggota, urutan tidak penting): putra C(6,3) = 20; putri C(4,2) = 6.',
      '2) Banyak panitia = 20 × 6 = 120.',
      '3) Tahap 2 (ketua dan wakil berbeda, urutan penting): P(5,2) = 5 × 4 = 20.',
      '4) Total = 120 × 20 = 2.400 cara.',
      '5) Alasan: tahap 1 hanya menentukan siapa yang masuk panitia, sehingga kombinasi; tahap 2 menentukan jabatan yang berbeda, sehingga urutan diperhatikan dan memakai permutasi.',
    ],
    alternativeAnswers: [
      'Menghitung tahap kedua sebagai 5 × 4 diterima. Hasil akhir tetap 2.400 cara.',
    ],
    rubric: [
      {
        id: 'r31_1',
        aspectName: 'Banyak panitia (kombinasi)',
        maxScore: 2,
        score2Desc: 'C(6,3) = 20, C(4,2) = 6, dan 120 benar',
        score1Desc: 'Satu komponen benar atau ada kesalahan hitung kecil',
        score0Desc: 'Tidak ada',
      },
      {
        id: 'r31_2',
        aspectName: 'Pemilihan ketua dan wakil (permutasi)',
        maxScore: 2,
        score2Desc: 'P(5,2) = 20 dengan alasan langkah benar',
        score1Desc: 'Cara benar tetapi hasil salah',
        score0Desc: 'Tidak ada',
      },
      {
        id: 'r31_3',
        aspectName: 'Hasil akhir',
        maxScore: 2,
        score2Desc: '2.400 cara dengan satuan benar',
        score1Desc: 'Memakai penjumlahan, atau hasil dari dua tahap tidak dikalikan dengan benar',
        score0Desc: 'Tidak ada',
      },
      {
        id: 'r31_4',
        aspectName: 'Penjelasan pemilihan konsep',
        maxScore: 2,
        score2Desc: 'Menjelaskan urutan tidak penting (kombinasi) dan urutan penting (permutasi)',
        score1Desc: 'Penjelasan sebagian',
        score0Desc: 'Tidak ada',
      },
    ],
    maxScore: 8,
    explanation:
      'Tahap 1 menggunakan kombinasi karena urutan pemilihan anggota tidak penting: C(6,3)×C(4,2) = 20×6 = 120. Tahap 2 menggunakan permutasi karena jabatan ketua dan wakil berbeda: P(5,2) = 20. Total = 120 × 20 = 2.400 cara.',
  },

  // Stimulus 10 (No. 32-35)
  {
    number: 32,
    stimulusId: 10,
    type: 'pg',
    level: 'L1',
    domain: 'literasi',
    topic: 'Rata-rata Data Bivariat',
    prompt: 'Rata-rata tinggi bibit mangrove dari kelima kelompok umur adalah ...',
    options: [
      { letter: 'A', text: '36 cm' },
      { letter: 'B', text: '40 cm' },
      { letter: 'C', text: '45 cm' },
      { letter: 'D', text: '210 cm' },
      { letter: 'E', text: '42 cm' },
    ],
    correctAnswer: 'E',
    maxScore: 2,
    explanation: 'Rata-rata = (18 + 30 + 45 + 52 + 65) / 5 = 210 / 5 = 42 cm.',
  },
  {
    number: 33,
    stimulusId: 10,
    type: 'benar_salah',
    level: 'L1',
    domain: 'literasi',
    topic: 'Identifikasi Variabel & Diagram Pencar',
    prompt: 'Tentukan Benar atau Salah untuk setiap pernyataan berikut.',
    statements: [
      {
        index: 1,
        text: 'Variabel terikat dalam pengamatan ini adalah umur bibit mangrove.',
        correct: 'S',
      },
      {
        index: 2,
        text: 'Pada kelompok umur 8 bulan, tinggi bibit mangrove adalah 52 cm.',
        correct: 'B',
      },
      {
        index: 3,
        text: 'Titik-titik pada diagram pencar cenderung naik dari kiri bawah ke kanan atas.',
        correct: 'B',
      },
    ],
    maxScore: 2,
    explanation:
      '1) Salah (variabel terikat adalah tinggi bibit, umur adalah variabel bebas). 2) Benar (sesuai baris kelompok 4). 3) Benar (umur bertambah, tinggi bertambah).',
  },
  {
    number: 34,
    stimulusId: 10,
    type: 'benar_salah',
    level: 'L1',
    domain: 'numerasi',
    topic: 'Prediksi & Interpretasi Parameter Regresi',
    prompt: 'Tentukan Benar atau Salah untuk setiap pernyataan berikut.',
    statements: [
      { index: 1, text: 'Prediksi tinggi bibit pada umur 12 bulan adalah 76,8 cm.', correct: 'B' },
      {
        index: 2,
        text: 'Pertambahan tinggi bibit rata-rata diperkirakan 7,2 cm per bulan.',
        correct: 'S',
      },
      {
        index: 3,
        text: 'Nilai 7,2 pada persamaan menunjukkan bahwa pada x = 0 bulan model memprediksi tinggi 0 cm.',
        correct: 'S',
      },
    ],
    maxScore: 2,
    explanation:
      '1) Benar: 7,2 + 5,8(12) = 76,8 cm. 2) Salah: pertambahan per bulan adalah gradien 5,8 cm, sedangkan 7,2 adalah konstanta. 3) Salah: pada x = 0, ŷ = 7,2 cm, bukan 0.',
  },
  {
    number: 35,
    stimulusId: 10,
    type: 'uraian',
    level: 'L3',
    domain: 'numerasi',
    topic: 'Korelasi Pearson & Evaluasi Ekstrapolasi Regresi',
    prompt:
      'Untuk data pada stimulus diketahui n = 5, Σx = 30, Σy = 210, Σxy = 1.492, Σx² = 220, dan Σy² = 10.178. (a) Hitunglah koefisien korelasi r (gunakan hampiran √1.358.000 ≈ 1.165) dan tafsirkan hasilnya. (b) Seorang peneliti memakai persamaan regresi pada stimulus untuk memprediksi tinggi bibit berumur 12 bulan. Hitunglah prediksinya dan jelaskan mengapa hasil tersebut perlu ditafsirkan dengan hati-hati.',
    idealAnswer: [
      '1) r = (5·1.492 − 30·210) / √[(5·220 − 30²)(5·10.178 − 210²)] = (7.460 − 6.300) / √(200 × 6.790) = 1.160 / √1.358.000.',
      '2) r ≈ 1.160/1.165 ≈ 0,995: korelasi positif sangat kuat (semakin tua bibit, semakin tinggi).',
      '3) ŷ(12) = 7,2 + 5,8(12) = 7,2 + 69,6 = 76,8 cm.',
      '4) Umur 12 bulan berada di luar rentang data (2–10 bulan), sehingga merupakan ekstrapolasi; pola pertumbuhan belum tentu tetap linear (dapat melambat) dan dapat dipengaruhi faktor lain, sehingga prediksi kurang andal.',
    ],
    alternativeAnswers: [
      'Nilai r antara 0,99 dan 1,00 diterima. Alasan boleh berupa ekstrapolasi, pertumbuhan tidak selalu linear, atau data hanya lima titik.',
    ],
    rubric: [
      {
        id: 'r35_1',
        aspectName: 'Substitusi rumus korelasi',
        maxScore: 2,
        score2Desc: 'Pembilang 1.160 dan penyebut √(200×6.790) benar',
        score1Desc: 'Rumus benar, substitusi sebagian salah',
        score0Desc: 'Tidak ada',
      },
      {
        id: 'r35_2',
        aspectName: 'Nilai dan tafsiran r',
        maxScore: 2,
        score2Desc: 'r ≈ 0,995 dan korelasi positif sangat kuat',
        score1Desc: 'Nilai r benar tanpa tafsiran, atau sebaliknya',
        score0Desc: 'Tidak ada',
      },
      {
        id: 'r35_3',
        aspectName: 'Prediksi umur 12 bulan',
        maxScore: 2,
        score2Desc: '76,8 cm dengan langkah benar',
        score1Desc: 'Cara benar, hasil salah',
        score0Desc: 'Tidak ada',
      },
      {
        id: 'r35_4',
        aspectName: 'Keterbatasan prediksi',
        maxScore: 2,
        score2Desc: 'Menyebut ekstrapolasi (di luar 2–10 bulan) dan/atau pertumbuhan tak selalu linear',
        score1Desc: 'Alasan umum tanpa merujuk data',
        score0Desc: 'Tidak ada',
      },
    ],
    maxScore: 8,
    explanation:
      'r = 1.160 / √1.358.000 ≈ 0,995 menunjukkan korelasi positif sangat kuat. Prediksi umur 12 bulan adalah 76,8 cm, namun termasuk ekstrapolasi di luar rentang data 2–10 bulan dan pertumbuhan biologis belum tentu tetap linear.',
  },
];

export const STIMULUS_MAP_XII: Record<number, Stimulus> = Object.fromEntries(
  STIMULI_XII.map((s) => [s.id, s])
);
