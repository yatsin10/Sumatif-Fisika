import { ExamQuestion, Stimulus } from '../types/exam';

export const EXAM_DURATION_SECONDS = 90 * 60; // default 90 menit = 5400 detik
export const MATH_EXAM_DURATION_SECONDS = 120 * 60; // khusus Matematika 120 menit = 7200 detik
export const PASSING_GRADE_SCORE = 75;

export const EXAM_METADATA = {
  title: 'Sumatif Akhir Semester Ganjil',
  subject: 'Matematika',
  school: 'SMA Negeri 1 Batudaa Pantai',
  academicYear: '2026/2027',
  durationMinutes: 90,
  mathDurationMinutes: 120,
  totalQuestions: 35,
  maxScore: 100,
};

export function getExamDurationMinutes(subject?: string | null): number {
  return subject === 'matematika'
    ? EXAM_METADATA.mathDurationMinutes
    : EXAM_METADATA.durationMinutes;
}

export function getExamDurationSeconds(subject?: string | null): number {
  return getExamDurationMinutes(subject) * 60;
}

export const STIMULI: Stimulus[] = [
  {
    id: 1,
    title: 'Modal Usaha Tambak Bandeng di Pesisir Batudaa Pantai',
    questionRange: 'Untuk soal nomor 1–3',
    paragraphs: [
      'Pak Rahman adalah pembudidaya bandeng di tambak pesisir Gorontalo. Setelah panen raya, ia memperoleh uang Rp10.000.000 yang akan disimpan sebagai modal musim tanam berikutnya. Koperasi Mina Bahari menawarkan dua skema simpanan berjangka:',
    ],
    extraLines: [
      'Skema A: bunga tunggal 12% per tahun, dihitung dari modal awal.',
      'Skema B: bunga majemuk 10% per tahun, bunga ditambahkan ke simpanan setiap akhir tahun.',
      'Koperasi memberikan simulasi nilai simpanan pada akhir tahun ke-0 sampai ke-5 berikut.',
    ],
    table: {
      caption: 'Tabel. Nilai simpanan (rupiah)',
      headers: ['Akhir tahun ke-', 'Skema A (bunga tunggal 12%)', 'Skema B (bunga majemuk 10%)'],
      rows: [
        [0, '10.000.000', '10.000.000'],
        [1, '11.200.000', '11.000.000'],
        [2, '12.400.000', '12.100.000'],
        [3, '13.600.000', '13.310.000'],
        [4, '14.800.000', '14.641.000'],
        [5, '16.000.000', '16.105.100'],
      ],
    },
    visualType: 'stimulus_1_line_chart',
    note: 'Catatan: data pada stimulus merupakan data simulasi untuk keperluan soal, bukan data resmi koperasi.',
  },
  {
    id: 2,
    title: 'Pola Sulaman Karawo',
    questionRange: 'Untuk soal nomor 4–6',
    paragraphs: [
      'Karawo adalah kerajinan sulam khas Gorontalo yang dikerjakan pada kain dengan pola kotak-kotak kecil. Di sebuah sanggar sulam, Ibu Hasna merancang hiasan taplak meja berupa susunan kotak bertingkat. Baris pertama (paling atas) terdiri atas 3 kotak, baris kedua 5 kotak, baris ketiga 7 kotak, dan seterusnya. Setiap baris berikutnya selalu memuat 2 kotak lebih banyak daripada baris di atasnya. Ibu Hasna merancang pola ini hingga baris ke-10. Gambar berikut menunjukkan empat baris pertama.',
    ],
    visualType: 'stimulus_2_karawo_blocks',
    note: 'Catatan: skenario dan data merupakan simulasi untuk keperluan soal.',
  },
  {
    id: 3,
    title: 'Pertumbuhan Eceng Gondok di Teluk Danau',
    questionRange: 'Untuk soal nomor 7–9',
    paragraphs: [
      'Eceng gondok adalah tumbuhan air yang dapat berkembang sangat cepat dan menutupi permukaan perairan. Tutupan yang terlalu luas menghalangi cahaya matahari masuk ke air dan mengurangi kadar oksigen, sehingga mengganggu kehidupan ikan dan aktivitas nelayan.',
      'Dalam sebuah simulasi pemantauan di suatu teluk kecil pada sebuah danau, luas tutupan eceng gondok pada awal pengamatan adalah 2 hektare (ha). Setelah itu, setiap bulan luas tutupan menjadi dua kali luas bulan sebelumnya. Luas seluruh permukaan teluk adalah 100 ha. Grafik berikut menunjukkan hasil simulasi selama empat bulan pertama.',
    ],
    visualType: 'stimulus_3_hyacinth_bar',
    note: 'Catatan: seluruh data merupakan data simulasi, bukan hasil pengukuran lapangan.',
  },
  {
    id: 4,
    title: 'Rencana Angsuran Pinjaman Pembudidaya Bandeng',
    questionRange: 'Untuk soal nomor 10–12',
    paragraphs: [
      'Kelompok Pembudidaya Bandeng “Mina Sejahtera” meminjam Rp9.930.000 dari koperasi untuk membeli benih dan pakan. Bunga pinjaman 10% per tahun dan dihitung dari sisa pinjaman pada awal tahun. Pinjaman dilunasi dengan angsuran tetap Rp3.993.000 setiap akhir tahun selama 3 tahun. Setiap angsuran terdiri atas bunga dan angsuran pokok. Rencana angsuran disajikan pada tabel berikut.',
    ],
    table: {
      caption: 'Tabel. Rencana angsuran (rupiah)',
      headers: ['Akhir tahun ke-', 'Angsuran', 'Angsuran pokok', 'Sisa pinjaman'],
      rows: [
        [0, '–', '–', '9.930.000'],
        [1, '3.993.000', '3.000.000', '6.930.000'],
        [2, '3.993.000', '3.300.000', '3.630.000'],
        [3, '3.993.000', '3.630.000', '0'],
      ],
    },
    visualType: 'stimulus_4_loan_bar',
    note: 'Catatan: nama kelompok dan seluruh data merupakan simulasi untuk keperluan soal.',
  },
  {
    id: 5,
    title: 'Bunga Tunggal dan Bunga Majemuk di Koperasi Sekolah',
    questionRange: 'Untuk soal nomor 13–15',
    paragraphs: [
      'Koperasi sekolah menyediakan layanan simpanan bagi siswa. Ada dua cara menghitung bunga simpanan. Pada bunga tunggal, bunga setiap periode dihitung hanya dari modal awal, sehingga besarnya selalu tetap. Pada bunga majemuk, bunga setiap periode dihitung dari saldo pada awal periode tersebut, yaitu modal ditambah bunga periode-periode sebelumnya, sehingga bunga yang diterima terus bertambah.',
      'Dina menyimpan Rp2.000.000 di koperasi sekolah dengan suku bunga 5% per tahun. Ia ingin membandingkan saldo simpanannya apabila koperasi menggunakan bunga tunggal dan apabila menggunakan bunga majemuk.',
    ],
    note: 'Catatan: data merupakan simulasi untuk keperluan soal.',
  },
  {
    id: 6,
    title: 'Memilih Periode Pembungaan',
    questionRange: 'Untuk soal nomor 16–18',
    paragraphs: [
      'Bu Aisyah, seorang pengrajin karawo, akan menyimpan Rp10.000.000 hasil penjualan di koperasi. Koperasi menetapkan suku bunga 12% per tahun dengan sistem bunga majemuk. Bunga dapat dibungakan dengan tiga pilihan periode: setiap tahun, setiap semester (6 bulan), atau setiap kuartal (3 bulan).',
      'Apabila bunga dibungakan lebih dari sekali dalam setahun, suku bunga per periode diperoleh dengan membagi suku bunga tahunan dengan banyak periode dalam setahun. Bu Aisyah ingin mengetahui pengaruh suku bunga dan periode pembungaan terhadap saldo simpanannya.',
    ],
    extraLines: [
      'Nilai bantu: (1,06)² = 1,1236; (1,06)⁴ ≈ 1,2625; (1,12)² = 1,2544; (1,03)⁴ ≈ 1,1255.',
    ],
    note: 'Catatan: data merupakan simulasi untuk keperluan soal.',
  },
  {
    id: 7,
    title: 'Hasil Panen Jagung Kelompok Tani',
    questionRange: 'Untuk soal nomor 19–22',
    paragraphs: [
      'Kelompok Tani Jagung “Harapan Tani” mencatat hasil panen jagung pipil kering pada lima musim tanam pertama. Pengurus mengamati bahwa kenaikan hasil panen dari satu musim ke musim berikutnya selalu sama, dan pola ini diperkirakan berlanjut pada musim-musim berikutnya.',
    ],
    table: {
      caption: 'Tabel. Hasil panen per musim tanam',
      headers: ['Musim tanam ke-', 'Hasil panen (kg)'],
      rows: [
        [1, '1.200'],
        [2, '1.350'],
        [3, '1.500'],
        [4, '1.650'],
        [5, '1.800'],
      ],
    },
    visualType: 'stimulus_7_corn_bar',
    note: 'Catatan: nama kelompok dan seluruh data merupakan simulasi untuk keperluan soal.',
  },
  {
    id: 8,
    title: 'Penanaman Mangrove di Kawasan Pesisir',
    questionRange: 'Untuk soal nomor 23–26',
    paragraphs: [
      'Hutan mangrove di pesisir berfungsi menahan abrasi, menjadi tempat berkembang biak berbagai biota laut, dan membantu menyerap karbon. Untuk menjaga kawasan pesisir, kelompok peduli pesisir “Mangrove Lestari” melakukan penanaman bibit mangrove setiap tahun.',
      'Pada tahun pertama, kelompok menanam 400 bibit. Karena jumlah relawan terus bertambah, banyak bibit yang ditanam setiap tahun adalah 1,5 kali banyak bibit yang ditanam pada tahun sebelumnya. Persemaian milik kelompok hanya mampu menyediakan paling banyak 2.500 bibit dalam satu tahun.',
    ],
    note: 'Catatan: nama kelompok dan seluruh data merupakan simulasi untuk keperluan soal.',
  },
  {
    id: 9,
    title: 'Tribun Tamu Festival Pesisir',
    questionRange: 'Untuk soal nomor 27–30',
    paragraphs: [
      'Sebuah festival karawo dan kuliner pesisir akan diselenggarakan di lapangan terbuka di tepi pantai. Panitia menyiapkan tribun tamu undangan berupa baris-baris kursi yang disusun ke belakang. Baris paling depan (baris ke-1) terdiri atas 15 kursi. Setiap baris di belakangnya memuat 3 kursi lebih banyak daripada baris di depannya. Panitia merencanakan 14 baris kursi. Gambar berikut menunjukkan empat baris pertama.',
    ],
    visualType: 'stimulus_9_tribune_seats',
    note: 'Catatan: nama kegiatan dan seluruh data merupakan simulasi untuk keperluan soal.',
  },
  {
    id: 10,
    title: 'Mengenal Angsuran Pinjaman Koperasi Nelayan',
    questionRange: 'Untuk soal nomor 31–35',
    paragraphs: [
      'Koperasi nelayan sering memberikan pinjaman modal untuk membeli jaring dan perahu. Salah satu skema pembayarannya adalah angsuran pokok tetap dengan bunga dari sisa pinjaman. Artinya, setiap bulan peminjam membayar angsuran pokok yang sama besar ditambah bunga yang dihitung dari sisa pinjaman pada awal bulan tersebut. Karena sisa pinjaman berkurang setiap bulan, bunga yang dibayar juga berkurang.',
      'Sebagai contoh, Pak Yusuf, seorang nelayan danau, meminjam Rp12.000.000 yang harus dilunasi dalam 12 bulan. Angsuran pokok setiap bulan Rp1.000.000 dan bunga 2% per bulan dari sisa pinjaman pada awal bulan. Pada bulan pertama, Pak Yusuf membayar Rp1.000.000 + (2% × Rp12.000.000) = Rp1.240.000. Pada bulan kedua, ia membayar Rp1.000.000 + (2% × Rp11.000.000) = Rp1.220.000, dan seterusnya.',
    ],
    note: 'Catatan: nama tokoh dan seluruh data merupakan simulasi untuk keperluan soal.',
  },
];

export const QUESTIONS: ExamQuestion[] = [
  // STIMULUS 1 (1–3)
  {
    number: 1,
    stimulusId: 1,
    type: 'pg',
    level: 'L2',
    domain: 'numerasi',
    topic: 'Bunga Tunggal (Barisan Aritmetika)',
    prompt: 'Jika Pak Rahman memilih Skema A, nilai simpanannya pada akhir tahun ke-8 adalah ….',
    options: [
      { letter: 'A', text: 'Rp9.600.000' },
      { letter: 'B', text: 'Rp18.400.000' },
      { letter: 'C', text: 'Rp19.600.000' },
      { letter: 'D', text: 'Rp20.800.000' },
      { letter: 'E', text: 'Rp24.760.000' },
    ],
    correctAnswer: 'C',
    maxScore: 2,
    explanation:
      'Bunga Skema A tetap setiap tahun: 12% × Rp10.000.000 = Rp1.200.000, sehingga nilai simpanan membentuk barisan aritmetika dengan beda b = Rp1.200.000. Nilai simpanan akhir tahun ke-8 = 10.000.000 + 8 × 1.200.000 = Rp19.600.000. (Pengecoh: A hanya total bunga; B memakai n=7; D memakai n=9; E memakai bunga majemuk 12%).',
  },
  {
    number: 2,
    stimulusId: 1,
    type: 'pg_kompleks',
    level: 'L2',
    domain: 'numerasi',
    topic: 'Perbandingan Bunga Tunggal vs Bunga Majemuk',
    prompt: 'Berdasarkan stimulus, pilih tepat tiga pernyataan yang benar!',
    instruction: 'Pilih tepat tiga jawaban yang benar!',
    options: [
      { letter: 'A', text: 'Nilai simpanan Skema B pada akhir tahun ke-3 adalah Rp13.310.000.' },
      { letter: 'B', text: 'Selisih nilai simpanan Skema A dan Skema B pada akhir tahun ke-4 adalah Rp159.000.' },
      { letter: 'C', text: 'Nilai simpanan Skema B membentuk barisan aritmetika karena bertambah setiap tahun.' },
      { letter: 'D', text: 'Pada akhir tahun ke-5, nilai simpanan Skema B telah melampaui nilai simpanan Skema A.' },
      { letter: 'E', text: 'Bunga yang diterima Pak Rahman pada Skema A bertambah besar setiap tahun.' },
    ],
    correctAnswers: ['A', 'B', 'D'],
    maxScore: 3,
    explanation:
      'A benar: 10.000.000 × (1,1)³ = 13.310.000. B benar: 14.800.000 − 14.641.000 = 159.000. C salah: Skema B memiliki rasio tetap 1,1 (barisan geometri, bukan aritmetika). D benar: pada tahun ke-5, 16.105.100 > 16.000.000. E salah: bunga tunggal tetap Rp1.200.000 per tahun.',
  },
  {
    number: 3,
    stimulusId: 1,
    type: 'benar_salah',
    level: 'L3',
    domain: 'numerasi',
    topic: 'Analisis Jangka Panjang Bunga Majemuk',
    prompt: 'Tentukan apakah setiap pernyataan berikut Benar (B) atau Salah (S)!',
    statements: [
      { index: 1, text: 'Nilai simpanan Skema B membentuk barisan geometri dengan rasio 1,1.', correct: 'B' },
      { index: 2, text: 'Selisih nilai simpanan Skema A dan Skema B bertambah besar setiap tahun selama 5 tahun pertama.', correct: 'S' },
      { index: 3, text: 'Pada akhir tahun ke-10, nilai simpanan Skema B lebih dari Rp25.000.000, sedangkan nilai simpanan Skema A tepat Rp22.000.000.', correct: 'B' },
    ],
    maxScore: 2,
    explanation:
      'Pernyataan 1 (Benar): rasio antartahun Skema B tetap 1,1. Pernyataan 2 (Salah): selisih (A − B) berturut-turut 200.000; 300.000; 290.000; 159.000; −105.100 (sempat naik lalu mengecil dan berbalik arah). Pernyataan 3 (Benar): Skema A = 10.000.000 + 10 × 1.200.000 = 22.000.000; Skema B = 10.000.000 × (1,1)¹⁰ ≈ Rp25.937.425 (> Rp25.000.000).',
  },

  // STIMULUS 2 (4–6)
  {
    number: 4,
    stimulusId: 2,
    type: 'pg',
    level: 'L1',
    domain: 'literasi',
    topic: 'Identifikasi Barisan Aritmetika',
    prompt: 'Banyak kotak pada setiap baris pola sulaman Ibu Hasna membentuk ….',
    options: [
      { letter: 'A', text: 'barisan aritmetika dengan beda 2' },
      { letter: 'B', text: 'barisan aritmetika dengan beda 3' },
      { letter: 'C', text: 'barisan geometri dengan rasio 2' },
      { letter: 'D', text: 'barisan geometri dengan rasio 5/3' },
      { letter: 'E', text: 'bukan barisan aritmetika maupun barisan geometri' },
    ],
    correctAnswer: 'A',
    maxScore: 2,
    explanation:
      'Banyak kotak per baris: 3, 5, 7, 9, …. Selisih antarsuku berurutan tetap, yaitu 5 − 3 = 7 − 5 = 9 − 7 = 2, sehingga membentuk barisan aritmetika dengan beda 2.',
  },
  {
    number: 5,
    stimulusId: 2,
    type: 'pg_kompleks',
    level: 'L1',
    domain: 'literasi',
    topic: 'Rumus Suku ke-n Barisan Aritmetika',
    prompt: 'Berdasarkan stimulus, pilih tepat tiga pernyataan yang benar!',
    instruction: 'Pilih tepat tiga jawaban yang benar!',
    options: [
      { letter: 'A', text: 'Suku pertama barisan banyak kotak adalah 3.' },
      { letter: 'B', text: 'Baris ke-10 memuat 21 kotak.' },
      { letter: 'C', text: 'Banyak kotak pada baris ke-n dapat dinyatakan dengan rumus Un = 2n + 1.' },
      { letter: 'D', text: 'Beda barisan banyak kotak adalah 3.' },
      { letter: 'E', text: 'Banyak kotak pada baris ke-10 adalah dua kali banyak kotak pada baris ke-5.' },
    ],
    correctAnswers: ['A', 'B', 'C'],
    maxScore: 3,
    explanation:
      'A benar: a = 3. B benar: U₁₀ = 3 + 9 × 2 = 21. C benar: Un = 3 + (n − 1) × 2 = 2n + 1. D salah: bedanya 2. E salah: U₅ = 11, sedangkan U₁₀ = 21 ≠ 22.',
  },
  {
    number: 6,
    stimulusId: 2,
    type: 'benar_salah',
    level: 'L1',
    domain: 'literasi',
    topic: 'Perhitungan Suku & Deret Pola Karawo',
    prompt: 'Tentukan apakah setiap pernyataan berikut Benar (B) atau Salah (S)!',
    statements: [
      { index: 1, text: 'Banyak kotak pada baris ke-1 sampai baris ke-3 seluruhnya adalah 15.', correct: 'B' },
      { index: 2, text: 'Baris ke-8 memuat 18 kotak.', correct: 'S' },
      { index: 3, text: 'Selisih banyak kotak antara dua baris yang berurutan selalu sama, sehingga banyak kotak per baris membentuk barisan aritmetika.', correct: 'B' },
    ],
    maxScore: 2,
    explanation:
      'Pernyataan 1 (Benar): 3 + 5 + 7 = 15. Pernyataan 2 (Salah): U₈ = 3 + 7 × 2 = 17, bukan 18. Pernyataan 3 (Benar): selisih antarbaris tetap 2 sehingga merupakan barisan aritmetika.',
  },

  // STIMULUS 3 (7–9)
  {
    number: 7,
    stimulusId: 3,
    type: 'pg',
    level: 'L1',
    domain: 'literasi',
    topic: 'Identifikasi Barisan Geometri',
    prompt: 'Luas tutupan eceng gondok pada awal pengamatan, akhir bulan ke-1, bulan ke-2, dan seterusnya membentuk ….',
    options: [
      { letter: 'A', text: 'barisan aritmetika dengan beda 2 ha' },
      { letter: 'B', text: 'barisan aritmetika dengan beda 4 ha' },
      { letter: 'C', text: 'barisan geometri dengan rasio 2' },
      { letter: 'D', text: 'barisan geometri dengan rasio 4' },
      { letter: 'E', text: 'barisan geometri dengan rasio 1/2' },
    ],
    correctAnswer: 'C',
    maxScore: 2,
    explanation:
      'Luas tutupan: 2, 4, 8, 16, 32, …. Perbandingan antarsuku tetap: 4/2 = 8/4 = 16/8 = 2, sehingga merupakan barisan geometri dengan rasio 2.',
  },
  {
    number: 8,
    stimulusId: 3,
    type: 'pg_kompleks',
    level: 'L1',
    domain: 'literasi',
    topic: 'Model Pertumbuhan Eksponensial (Geometri)',
    prompt: 'Berdasarkan stimulus, pilih tepat tiga pernyataan yang benar!',
    instruction: 'Pilih tepat tiga jawaban yang benar!',
    options: [
      { letter: 'A', text: 'Luas tutupan pada akhir bulan ke-3 adalah 16 ha.' },
      { letter: 'B', text: 'Luas tutupan bertambah 2 ha setiap bulan.' },
      { letter: 'C', text: 'Luas tutupan pada akhir bulan ke-5 adalah 64 ha.' },
      { letter: 'D', text: 'Luas tutupan pada akhir bulan ke-5 sudah melebihi 100 ha.' },
      { letter: 'E', text: 'Luas tutupan pada akhir bulan ke-n dapat dinyatakan dengan 2 × 2ⁿ ha.' },
    ],
    correctAnswers: ['A', 'C', 'E'],
    maxScore: 3,
    explanation:
      'A benar: 2 × 2³ = 16 ha. B salah: luas berlipat dua setiap bulan (pertambahannya 2, 4, 8, 16 ha). C benar: 2 × 2⁵ = 64 ha. D salah: 64 ha < 100 ha. E benar: awal (n=0) adalah 2 ha dan rasio 2, sehingga akhir bulan ke-n adalah 2 × 2ⁿ ha.',
  },
  {
    number: 9,
    stimulusId: 3,
    type: 'benar_salah',
    level: 'L2',
    domain: 'literasi',
    topic: 'Batas Kapasitas Pertumbuhan Geometri',
    prompt: 'Tentukan apakah setiap pernyataan berikut Benar (B) atau Salah (S)!',
    statements: [
      { index: 1, text: 'Pertambahan luas tutupan dari akhir bulan ke-3 sampai akhir bulan ke-4 adalah 16 ha.', correct: 'B' },
      { index: 2, text: 'Pertambahan luas tutupan setiap bulan selalu sama besar.', correct: 'S' },
      { index: 3, text: 'Menurut model, luas tutupan pertama kali mencapai atau melampaui luas teluk (100 ha) pada akhir bulan ke-6.', correct: 'B' },
    ],
    maxScore: 2,
    explanation:
      'Pernyataan 1 (Benar): 32 − 16 = 16 ha. Pernyataan 2 (Salah): pertambahan tiap bulan terus membesar (2, 4, 8, 16, … ha). Pernyataan 3 (Benar): akhir bulan ke-5 = 64 ha (< 100 ha), akhir bulan ke-6 = 2 × 2⁶ = 128 ha (≥ 100 ha).',
  },

  // STIMULUS 4 (10–12)
  {
    number: 10,
    stimulusId: 4,
    type: 'pg',
    level: 'L1',
    domain: 'numerasi',
    topic: 'Bunga Pinjaman Anuitas',
    prompt: 'Besar bunga yang dibayar kelompok pada tahun ke-2 adalah ….',
    options: [
      { letter: 'A', text: 'Rp363.000' },
      { letter: 'B', text: 'Rp693.000' },
      { letter: 'C', text: 'Rp993.000' },
      { letter: 'D', text: 'Rp3.300.000' },
      { letter: 'E', text: 'Rp6.930.000' },
    ],
    correctAnswer: 'B',
    maxScore: 2,
    explanation:
      'Bunga tahun ke-2 = 10% × sisa pinjaman awal tahun ke-2 = 10% × Rp6.930.000 = Rp693.000. Cek: angsuran − angsuran pokok = 3.993.000 − 3.300.000 = 693.000.',
  },
  {
    number: 11,
    stimulusId: 4,
    type: 'pg_kompleks',
    level: 'L2',
    domain: 'numerasi',
    topic: 'Komponen Angsuran & Pola Angsuran Pokok',
    prompt: 'Berdasarkan stimulus, pilih tepat tiga pernyataan yang benar!',
    instruction: 'Pilih tepat tiga jawaban yang benar!',
    options: [
      { letter: 'A', text: 'Total angsuran selama 3 tahun adalah Rp11.979.000.' },
      { letter: 'B', text: 'Total bunga yang dibayar selama 3 tahun adalah Rp2.049.000.' },
      { letter: 'C', text: 'Angsuran pokok tiap tahun membentuk barisan geometri dengan rasio 1,1.' },
      { letter: 'D', text: 'Bunga yang dibayar setiap tahun sama besar karena angsuran tetap.' },
      { letter: 'E', text: 'Angsuran pokok tiap tahun membentuk barisan aritmetika dengan beda Rp300.000.' },
    ],
    correctAnswers: ['A', 'B', 'C'],
    maxScore: 3,
    explanation:
      'A benar: 3 × 3.993.000 = 11.979.000. B benar: 11.979.000 − 9.930.000 = 2.049.000 (atau 993.000 + 693.000 + 363.000). C benar: 3.300.000 / 3.000.000 = 3.630.000 / 3.300.000 = 1,1. D salah: bunga menurun. E salah: selisih angsuran pokok 300.000 lalu 330.000 (tidak tetap).',
  },
  {
    number: 12,
    stimulusId: 4,
    type: 'benar_salah',
    level: 'L3',
    domain: 'numerasi',
    topic: 'Sensitivitas Angsuran terhadap Total Bunga',
    prompt: 'Tentukan apakah setiap pernyataan berikut Benar (B) atau Salah (S)!',
    statements: [
      { index: 1, text: 'Pada tahun ke-3, bunga yang dibayar kurang dari 10% dari besar angsuran pada tahun tersebut.', correct: 'B' },
      { index: 2, text: 'Angsuran pokok tahun ke-3 lebih besar 20% daripada angsuran pokok tahun ke-1.', correct: 'S' },
      { index: 3, text: 'Jika angsuran tetap diperbesar menjadi Rp4.500.000 per tahun, total bunga yang dibayar kelompok kurang dari Rp2.049.000.', correct: 'B' },
    ],
    maxScore: 2,
    explanation:
      'Pernyataan 1 (Benar): bunga tahun ke-3 = 363.000; 363.000 : 3.993.000 = 1/11 ≈ 9,09% < 10%. Pernyataan 2 (Salah): 3.630.000 : 3.000.000 = 1,21 (naik 21%, bukan 20%). Pernyataan 3 (Benar): dengan angsuran 4.500.000, sisa pinjaman cepat berkurang sehingga total bunga menjadi 993.000 + 642.300 + 256.530 = 1.891.830 < 2.049.000.',
  },

  // STIMULUS 5 (13–15)
  {
    number: 13,
    stimulusId: 5,
    type: 'pg',
    level: 'L1',
    domain: 'literasi',
    topic: 'Rumus Umum Bunga Majemuk',
    prompt: 'Jika modal awal M, suku bunga i per periode, dan lama menabung n periode, saldo akhir dengan bunga majemuk dinyatakan dengan ….',
    options: [
      { letter: 'A', text: 'M(1 + n·i)' },
      { letter: 'B', text: 'M(1 + i)ⁿ' },
      { letter: 'C', text: 'M·i·n' },
      { letter: 'D', text: 'M(1 − i)ⁿ' },
      { letter: 'E', text: 'M + iⁿ' },
    ],
    correctAnswer: 'B',
    maxScore: 2,
    explanation:
      'Pada bunga majemuk, saldo setiap periode dikali (1 + i), sehingga setelah n periode saldo akhir = M(1 + i)ⁿ. (A adalah bunga tunggal; C hanya total bunga tunggal; D penyusutan).',
  },
  {
    number: 14,
    stimulusId: 5,
    type: 'pg_kompleks',
    level: 'L1',
    domain: 'literasi',
    topic: 'Konsep Bunga Tunggal vs Bunga Majemuk',
    prompt: 'Berdasarkan stimulus, pilih tepat tiga pernyataan yang benar!',
    instruction: 'Pilih tepat tiga jawaban yang benar!',
    options: [
      { letter: 'A', text: 'Pada bunga tunggal, bunga setiap periode besarnya tetap.' },
      { letter: 'B', text: 'Pada bunga majemuk, bunga periode berikutnya dihitung dari modal ditambah bunga periode sebelumnya.' },
      { letter: 'C', text: 'Saldo simpanan pada bunga tunggal membentuk barisan aritmetika.' },
      { letter: 'D', text: 'Saldo simpanan pada bunga majemuk membentuk barisan aritmetika.' },
      { letter: 'E', text: 'Untuk satu periode, bunga majemuk selalu lebih besar daripada bunga tunggal.' },
    ],
    correctAnswers: ['A', 'B', 'C'],
    maxScore: 3,
    explanation:
      'A, B, dan C benar sesuai definisi bunga tunggal (barisan aritmetika) dan bunga majemuk (barisan geometri). D salah karena bunga majemuk membentuk barisan geometri. E salah karena untuk n=1 periode, bunga tunggal dan majemuk sama besar.',
  },
  {
    number: 15,
    stimulusId: 5,
    type: 'benar_salah',
    level: 'L1',
    domain: 'literasi',
    topic: 'Simulasi Simpanan Koperasi Sekolah',
    prompt: 'Tentukan apakah setiap pernyataan berikut Benar (B) atau Salah (S)!',
    statements: [
      { index: 1, text: 'Dengan bunga tunggal, bunga yang diterima Dina pada tahun pertama adalah Rp100.000.', correct: 'B' },
      { index: 2, text: 'Dengan bunga tunggal, saldo simpanan Dina setelah 3 tahun adalah Rp2.300.000.', correct: 'B' },
      { index: 3, text: 'Dengan bunga majemuk, saldo simpanan Dina setelah 2 tahun adalah Rp2.200.000.', correct: 'S' },
    ],
    maxScore: 2,
    explanation:
      'Pernyataan 1 (Benar): 5% × 2.000.000 = 100.000. Pernyataan 2 (Benar): 2.000.000 × (1 + 3 × 0,05) = 2.300.000. Pernyataan 3 (Salah): dengan bunga majemuk, saldo 2 tahun = 2.000.000 × (1,05)² = 2.205.000, bukan 2.200.000.',
  },

  // STIMULUS 6 (16–18)
  {
    number: 16,
    stimulusId: 6,
    type: 'pg',
    level: 'L1',
    domain: 'literasi',
    topic: 'Suku Bunga per Periode Pembungaan',
    prompt: 'Jika bunga dibungakan setiap semester, suku bunga per semester yang digunakan adalah ….',
    options: [
      { letter: 'A', text: '3%' },
      { letter: 'B', text: '6%' },
      { letter: 'C', text: '12%' },
      { letter: 'D', text: '24%' },
      { letter: 'E', text: '1%' },
    ],
    correctAnswer: 'B',
    maxScore: 2,
    explanation:
      'Dalam setahun ada 2 semester, sehingga suku bunga per semester = 12% : 2 = 6%.',
  },
  {
    number: 17,
    stimulusId: 6,
    type: 'pg_kompleks',
    level: 'L2',
    domain: 'literasi',
    topic: 'Frekuensi Pembungaan Majemuk',
    prompt: 'Berdasarkan stimulus, pilih tepat tiga pernyataan yang benar!',
    instruction: 'Pilih tepat tiga jawaban yang benar!',
    options: [
      { letter: 'A', text: 'Jika dibungakan setiap semester, saldo setelah 1 tahun adalah Rp11.236.000.' },
      { letter: 'B', text: 'Jika dibungakan setiap kuartal, saldo setelah 1 tahun mendekati Rp11.255.000.' },
      { letter: 'C', text: 'Dengan modal dan suku bunga tahunan yang sama, semakin sering bunga dibungakan dalam setahun, semakin besar saldo akhir.' },
      { letter: 'D', text: 'Pembungaan setiap kuartal dan setiap semester menghasilkan saldo yang sama setelah 1 tahun.' },
      { letter: 'E', text: 'Jika dibungakan setiap tahun, saldo setelah 1 tahun adalah Rp11.000.000.' },
    ],
    correctAnswers: ['A', 'B', 'C'],
    maxScore: 3,
    explanation:
      'A benar: 10.000.000 × (1,06)² = 11.236.000. B benar: 10.000.000 × (1,03)⁴ ≈ 11.255.000. C benar: tahunan 11.200.000 < semester 11.236.000 < kuartal ≈11.255.000. D salah. E salah: pembungaan tahunan menghasilkan 11.200.000.',
  },
  {
    number: 18,
    stimulusId: 6,
    type: 'benar_salah',
    level: 'L3',
    domain: 'literasi',
    topic: 'Analisis Selisih Periode Pembungaan',
    prompt: 'Tentukan apakah setiap pernyataan berikut Benar (B) atau Salah (S)!',
    statements: [
      { index: 1, text: 'Jika suku bunga tahunan dinaikkan dari 12% menjadi 15% (dibungakan tahunan), saldo akhir tahun pertama bertambah Rp300.000.', correct: 'B' },
      { index: 2, text: 'Pada akhir tahun pertama, selisih saldo antara pembungaan per semester dan per tahun adalah Rp360.000.', correct: 'S' },
      { index: 3, text: 'Pada akhir tahun kedua, selisih saldo antara pembungaan per semester dan per tahun lebih besar daripada selisih pada akhir tahun pertama.', correct: 'B' },
    ],
    maxScore: 2,
    explanation:
      'Pernyataan 1 (Benar): 11.500.000 − 11.200.000 = 300.000. Pernyataan 2 (Salah): 11.236.000 − 11.200.000 = Rp36.000, bukan Rp360.000. Pernyataan 3 (Benar): akhir tahun ke-2, semester ≈ 12.625.000 dan tahunan = 12.544.000 sehingga selisihnya ≈ Rp81.000 > Rp36.000.',
  },

  // STIMULUS 7 (19–22)
  {
    number: 19,
    stimulusId: 7,
    type: 'pg',
    level: 'L1',
    domain: 'numerasi',
    topic: 'Suku ke-n Barisan Aritmetika Panen Jagung',
    prompt: 'Jika pola kenaikan hasil panen berlanjut, hasil panen pada musim tanam ke-8 adalah … kg.',
    options: [
      { letter: 'A', text: '1.800' },
      { letter: 'B', text: '2.100' },
      { letter: 'C', text: '2.250' },
      { letter: 'D', text: '2.400' },
      { letter: 'E', text: '2.550' },
    ],
    correctAnswer: 'C',
    maxScore: 2,
    explanation:
      'Barisan aritmetika dengan a = 1.200 dan b = 150. U₈ = 1.200 + (8 − 1) × 150 = 1.200 + 1.050 = 2.250 kg.',
  },
  {
    number: 20,
    stimulusId: 7,
    type: 'benar_salah',
    level: 'L1',
    domain: 'numerasi',
    topic: 'Pola & Jumlah Hasil Panen Jagung',
    prompt: 'Tentukan apakah setiap pernyataan berikut Benar (B) atau Salah (S)!',
    statements: [
      { index: 1, text: 'Hasil panen musim ke-1 sampai ke-5 membentuk barisan aritmetika dengan beda 150 kg.', correct: 'B' },
      { index: 2, text: 'Hasil panen musim ke-10 adalah 2.700 kg.', correct: 'S' },
      { index: 3, text: 'Jumlah hasil panen musim ke-1 sampai ke-3 adalah 4.050 kg.', correct: 'B' },
    ],
    maxScore: 2,
    explanation:
      'Pernyataan 1 (Benar): selisih antarmusim tetap 150 kg. Pernyataan 2 (Salah): U₁₀ = 1.200 + 9 × 150 = 2.550 kg, bukan 2.700 kg. Pernyataan 3 (Benar): 1.200 + 1.350 + 1.500 = 4.050 kg.',
  },
  {
    number: 21,
    stimulusId: 7,
    type: 'benar_salah',
    level: 'L2',
    domain: 'numerasi',
    topic: 'Deret Aritmetika & Rata-rata Hasil Panen',
    prompt: 'Tentukan apakah setiap pernyataan berikut Benar (B) atau Salah (S)!',
    statements: [
      { index: 1, text: 'Jumlah hasil panen pada 10 musim tanam pertama adalah 18.750 kg.', correct: 'B' },
      { index: 2, text: 'Rata-rata hasil panen per musim pada 10 musim tanam pertama adalah 2.000 kg.', correct: 'S' },
      { index: 3, text: 'Hasil panen pada musim tanam ke-12 kurang dari 3.000 kg.', correct: 'B' },
    ],
    maxScore: 2,
    explanation:
      'Pernyataan 1 (Benar): S₁₀ = 10/2 × (2 × 1.200 + 9 × 150) = 5 × 3.750 = 18.750 kg. Pernyataan 2 (Salah): rata-rata = 18.750 : 10 = 1.875 kg, bukan 2.000 kg. Pernyataan 3 (Benar): U₁₂ = 1.200 + 11 × 150 = 2.850 kg < 3.000 kg.',
  },
  {
    number: 22,
    stimulusId: 7,
    type: 'uraian',
    level: 'L3',
    domain: 'numerasi',
    topic: 'Target Kumulatif Deret Aritmetika',
    prompt:
      'Pengurus kelompok tani menargetkan jumlah hasil panen seluruh musim tanam paling sedikit 30.000 kg. Jika pola kenaikan hasil panen berlanjut, setelah berapa musim tanam target tersebut pertama kali tercapai? Tuliskan model matematika, langkah perhitungan, dan interpretasi hasilnya!',
    maxScore: 8,
    idealAnswer: [
      '1) Diketahui barisan aritmetika dengan a = 1.200 dan b = 150. Target: Sn ≥ 30.000.',
      '2) Sn = n/2 × (2a + (n − 1)b) = n/2 × (2.400 + 150(n − 1)) = 1.125n + 75n².',
      '3) 1.125n + 75n² ≥ 30.000 → n² + 15n − 400 ≥ 0 → n ≥ (−15 + √1.825)/2 ≈ 13,86, sehingga n terkecil yang bulat adalah 14.',
      '4) Pengecekan: S₁₃ = 27.300 kg (< 30.000) dan S₁₄ = 30.450 kg (≥ 30.000).',
      '5) Interpretasi: target pertama kali tercapai setelah 14 musim tanam, dengan kelebihan 450 kg dari target.',
    ],
    alternativeAnswers: [
      'Siswa boleh mendaftar suku-suku dan jumlah kumulatif sampai musim ke-14 dalam tabel, asalkan perhitungan benar dan kesimpulan 14 musim.',
      'Siswa boleh memakai rumus Sn = n/2 × (a + Un) dengan Un = 1.050 + 150n.',
    ],
    rubric: [
      {
        id: 'model',
        aspectName: 'Mengidentifikasi pola dan model (a = 1.200, b = 150, Sn ≥ 30.000)',
        maxScore: 2,
        score2Desc: 'Tepat semua dan model Sn benar',
        score1Desc: 'Sebagian tepat atau model belum lengkap',
        score0Desc: 'Tidak ada/keliru',
      },
      {
        id: 'strategy',
        aspectName: 'Menyusun persamaan atau pertidaksamaan, atau strategi sistematis',
        maxScore: 2,
        score2Desc: 'Pertidaksamaan/strategi tepat dan lengkap',
        score1Desc: 'Strategi ada tetapi kurang sistematis',
        score0Desc: 'Tidak ada/keliru',
      },
      {
        id: 'calculation',
        aspectName: 'Perhitungan dan pengecekan (S₁₃, S₁₄, n = 14)',
        maxScore: 2,
        score2Desc: 'Perhitungan benar dan dicek',
        score1Desc: 'Ada kesalahan hitung kecil',
        score0Desc: 'Perhitungan salah/tidak ada',
      },
      {
        id: 'interpretation',
        aspectName: 'Interpretasi dan kesimpulan dengan satuan',
        maxScore: 2,
        score2Desc: 'Kesimpulan tepat, berkonteks, bersatuan',
        score1Desc: 'Kesimpulan kurang lengkap',
        score0Desc: 'Tidak ada kesimpulan',
      },
    ],
    explanation:
      'Menggunakan model deret aritmetika Sn ≥ 30.000 dengan a = 1.200 dan b = 150, diperoleh n ≥ 13,86 sehingga n = 14 musim tanam (S₁₃ = 27.300 kg, S₁₄ = 30.450 kg).',
  },

  // STIMULUS 8 (23–26)
  {
    number: 23,
    stimulusId: 8,
    type: 'pg',
    level: 'L1',
    domain: 'literasi',
    topic: 'Rasio Barisan Geometri Mangrove',
    prompt: 'Banyak bibit mangrove yang ditanam setiap tahun membentuk barisan geometri dengan rasio ….',
    options: [
      { letter: 'A', text: '0,5' },
      { letter: 'B', text: '1,2' },
      { letter: 'C', text: '1,5' },
      { letter: 'D', text: '2' },
      { letter: 'E', text: '400' },
    ],
    correctAnswer: 'C',
    maxScore: 2,
    explanation:
      'Banyak bibit setiap tahun adalah 1,5 kali tahun sebelumnya, sehingga rasio r = 1,5 (barisan: 400, 600, 900, 1.350, …).',
  },
  {
    number: 24,
    stimulusId: 8,
    type: 'benar_salah',
    level: 'L1',
    domain: 'literasi',
    topic: 'Suku ke-n Penanaman Mangrove',
    prompt: 'Tentukan apakah setiap pernyataan berikut Benar (B) atau Salah (S)!',
    statements: [
      { index: 1, text: 'Banyak bibit yang ditanam pada tahun ke-3 adalah 900.', correct: 'B' },
      { index: 2, text: 'Banyak bibit yang ditanam pada tahun ke-4 adalah 1.200.', correct: 'S' },
      { index: 3, text: 'Banyak bibit yang ditanam setiap tahun membentuk barisan geometri.', correct: 'B' },
    ],
    maxScore: 2,
    explanation:
      'Pernyataan 1 (Benar): U₃ = 400 × 1,5² = 900. Pernyataan 2 (Salah): U₄ = 400 × 1,5³ = 1.350, bukan 1.200. Pernyataan 3 (Benar): perbandingan antartahun tetap (1,5).',
  },
  {
    number: 25,
    stimulusId: 8,
    type: 'benar_salah',
    level: 'L2',
    domain: 'literasi',
    topic: 'Deret Geometri Penanaman Mangrove',
    prompt: 'Tentukan apakah setiap pernyataan berikut Benar (B) atau Salah (S)!',
    statements: [
      { index: 1, text: 'Banyak bibit yang ditanam pada tahun ke-5 adalah 2.025.', correct: 'B' },
      { index: 2, text: 'Total bibit yang ditanam selama 4 tahun pertama adalah 3.350.', correct: 'S' },
      { index: 3, text: 'Jika kelompok menargetkan total 5.000 bibit, target tersebut pertama kali tercapai pada tahun ke-5.', correct: 'B' },
    ],
    maxScore: 2,
    explanation:
      'Pernyataan 1 (Benar): U₅ = 400 × 1,5⁴ = 2.025. Pernyataan 2 (Salah): 400 + 600 + 900 + 1.350 = 3.250, bukan 3.350. Pernyataan 3 (Benar): total 4 tahun = 3.250 (< 5.000), total 5 tahun = 3.250 + 2.025 = 5.275 (≥ 5.000).',
  },
  {
    number: 26,
    stimulusId: 8,
    type: 'uraian',
    level: 'L3',
    domain: 'literasi',
    topic: 'Kapasitas Maksimum & Deret Geometri',
    prompt:
      'Berdasarkan pola penanaman dan kapasitas persemaian pada stimulus, pada tahun ke berapa pola penanaman tersebut terakhir kali dapat dilaksanakan? Berapa total bibit yang telah ditanam sampai tahun tersebut? Tuliskan langkah perhitungan dan interpretasi hasilnya!',
    maxScore: 8,
    idealAnswer: [
      '1) Barisan geometri: a = 400, r = 1,5, Un = 400 × 1,5^(n−1). Kapasitas persemaian: 2.500 bibit per tahun.',
      '2) U₅ = 400 × 1,5⁴ = 2.025 ≤ 2.500 (dapat dilaksanakan); U₆ = 400 × 1,5⁵ = 3.037,5 > 2.500 (tidak dapat dilaksanakan).',
      '3) Total sampai tahun ke-5: S₅ = 400 × (1,5⁵ − 1)/(1,5 − 1) = 400 × 6,59375 / 0,5 = 5.275 bibit.',
      '4) Interpretasi: pola terakhir dapat dilaksanakan pada tahun ke-5 dengan total 5.275 bibit; mulai tahun ke-6 kebutuhan (± 3.038 bibit) melebihi kapasitas persemaian.',
    ],
    alternativeAnswers: [
      'Siswa boleh menjumlahkan langsung 400 + 600 + 900 + 1.350 + 2.025 = 5.275.',
      'Siswa boleh mencari tahun terakhir dengan mendaftar suku-suku sampai melebihi 2.500.',
    ],
    rubric: [
      {
        id: 'model',
        aspectName: 'Mengidentifikasi barisan geometri (a, r) dan batas kapasitas',
        maxScore: 2,
        score2Desc: 'a, r, dan batas tepat',
        score1Desc: 'Sebagian tepat',
        score0Desc: 'Tidak ada/keliru',
      },
      {
        id: 'limit_year',
        aspectName: 'Menentukan tahun terakhir yang masih memenuhi kapasitas',
        maxScore: 2,
        score2Desc: 'Tahun ke-5 dengan alasan U₅ dan U₆ tepat',
        score1Desc: 'Hasil benar tanpa alasan lengkap atau alasan benar dengan hasil keliru',
        score0Desc: 'Tidak ada/keliru',
      },
      {
        id: 'total_sum',
        aspectName: 'Menghitung total bibit (S₅ = 5.275)',
        maxScore: 2,
        score2Desc: 'Perhitungan benar',
        score1Desc: 'Ada kesalahan hitung kecil',
        score0Desc: 'Salah/tidak ada',
      },
      {
        id: 'interpretation',
        aspectName: 'Interpretasi dan kesimpulan',
        maxScore: 2,
        score2Desc: 'Kesimpulan tepat, menyebut keterbatasan persemaian',
        score1Desc: 'Kesimpulan kurang lengkap',
        score0Desc: 'Tidak ada kesimpulan',
      },
    ],
    explanation:
      'U₅ = 2.025 ≤ 2.500 masih terpenuhi, sedangkan U₆ = 3.037,5 > 2.500 melebihi kapasitas persemaian. Jadi pola terakhir terlaksana pada tahun ke-5 dengan total S₅ = 5.275 bibit.',
  },

  // STIMULUS 9 (27–30)
  {
    number: 27,
    stimulusId: 9,
    type: 'pg',
    level: 'L1',
    domain: 'literasi',
    topic: 'Suku ke-n Barisan Aritmetika Tribun',
    prompt: 'Banyak kursi pada baris ke-6 adalah ….',
    options: [
      { letter: 'A', text: '24' },
      { letter: 'B', text: '27' },
      { letter: 'C', text: '30' },
      { letter: 'D', text: '33' },
      { letter: 'E', text: '36' },
    ],
    correctAnswer: 'C',
    maxScore: 2,
    explanation:
      'Barisan aritmetika dengan a = 15 dan b = 3. U₆ = 15 + (6 − 1) × 3 = 30 kursi.',
  },
  {
    number: 28,
    stimulusId: 9,
    type: 'benar_salah',
    level: 'L1',
    domain: 'literasi',
    topic: 'Identifikasi Susunan Kursi Tribun',
    prompt: 'Tentukan apakah setiap pernyataan berikut Benar (B) atau Salah (S)!',
    statements: [
      { index: 1, text: 'Banyak kursi setiap baris membentuk barisan aritmetika dengan beda 3.', correct: 'B' },
      { index: 2, text: 'Baris ke-10 memuat 45 kursi.', correct: 'S' },
      { index: 3, text: 'Jumlah kursi pada baris ke-1 dan baris ke-2 adalah 33.', correct: 'B' },
    ],
    maxScore: 2,
    explanation:
      'Pernyataan 1 (Benar): beda tetap 3. Pernyataan 2 (Salah): U₁₀ = 15 + 9 × 3 = 42, bukan 45. Pernyataan 3 (Benar): 15 + 18 = 33.',
  },
  {
    number: 29,
    stimulusId: 9,
    type: 'benar_salah',
    level: 'L2',
    domain: 'literasi',
    topic: 'Total Kursi & Selisih Baris Tribun',
    prompt: 'Tentukan apakah setiap pernyataan berikut Benar (B) atau Salah (S)!',
    statements: [
      { index: 1, text: 'Jumlah seluruh kursi pada 14 baris yang direncanakan adalah 483.', correct: 'B' },
      { index: 2, text: 'Baris ke-14 memuat 57 kursi.', correct: 'S' },
      { index: 3, text: 'Selisih banyak kursi antara baris ke-14 dan baris ke-7 adalah 21.', correct: 'B' },
    ],
    maxScore: 2,
    explanation:
      'Pernyataan 1 (Benar): S₁₄ = 14/2 × (2 × 15 + 13 × 3) = 7 × 69 = 483. Pernyataan 2 (Salah): U₁₄ = 15 + 13 × 3 = 54, bukan 57 (57 adalah baris ke-15). Pernyataan 3 (Benar): U₁₄ − U₇ = 54 − 33 = 21 (atau 7 × 3 = 21).',
  },
  {
    number: 30,
    stimulusId: 9,
    type: 'uraian',
    level: 'L3',
    domain: 'literasi',
    topic: 'Optimasi Jumlah Baris Kursi Tribun',
    prompt:
      'Panitia ingin agar tribun dapat menampung paling sedikit 500 tamu undangan, dengan satu tamu menempati satu kursi. Berapa banyak baris kursi minimal yang harus disiapkan? Tuliskan model matematika, langkah perhitungan, dan interpretasi hasilnya!',
    maxScore: 8,
    idealAnswer: [
      '1) Barisan aritmetika dengan a = 15 dan b = 3. Syarat: Sn ≥ 500.',
      '2) Sn = n/2 × (2 × 15 + (n − 1) × 3) = n(3n + 27)/2.',
      '3) n(3n + 27)/2 ≥ 500 → 3n² + 27n − 1.000 ≥ 0 → n ≥ (−27 + √12.729)/6 ≈ 14,3, sehingga n terkecil yang bulat adalah 15.',
      '4) Pengecekan: S₁₄ = 483 (< 500) dan S₁₅ = 15 × 72/2 = 540 (≥ 500).',
      '5) Interpretasi: panitia harus menyiapkan minimal 15 baris kursi; dengan 15 baris tersedia 540 kursi (kelebihan 40 kursi), sedangkan rencana awal 14 baris (483 kursi) belum mencukupi.',
    ],
    alternativeAnswers: [
      'Siswa boleh mendaftar jumlah kumulatif kursi baris demi baris sampai melebihi 500 dan menyimpulkan 15 baris.',
      'Siswa boleh memakai Sn = n/2 × (a + Un) dengan Un = 3n + 12.',
    ],
    rubric: [
      {
        id: 'model',
        aspectName: 'Mengidentifikasi barisan dan model (a = 15, b = 3, Sn ≥ 500)',
        maxScore: 2,
        score2Desc: 'Tepat semua dan model Sn benar',
        score1Desc: 'Sebagian tepat',
        score0Desc: 'Tidak ada/keliru',
      },
      {
        id: 'strategy',
        aspectName: 'Menyusun pertidaksamaan atau strategi sistematis',
        maxScore: 2,
        score2Desc: 'Tepat dan lengkap',
        score1Desc: 'Ada tetapi kurang sistematis',
        score0Desc: 'Tidak ada/keliru',
      },
      {
        id: 'calculation',
        aspectName: 'Perhitungan dan pengecekan (S₁₄, S₁₅, n = 15)',
        maxScore: 2,
        score2Desc: 'Benar dan dicek',
        score1Desc: 'Ada kesalahan hitung kecil',
        score0Desc: 'Salah/tidak ada',
      },
      {
        id: 'interpretation',
        aspectName: 'Interpretasi dan kesimpulan',
        maxScore: 2,
        score2Desc: 'Kesimpulan tepat dan berkonteks (15 baris, 540 kursi)',
        score1Desc: 'Kesimpulan kurang lengkap',
        score0Desc: 'Tidak ada kesimpulan',
      },
    ],
    explanation:
      'Karena rencana awal 14 baris hanya menampung 483 kursi (< 500), panitia perlu menambah menjadi minimal 15 baris (540 kursi).',
  },

  // STIMULUS 10 (31–35)
  {
    number: 31,
    stimulusId: 10,
    type: 'pg',
    level: 'L1',
    domain: 'literasi',
    topic: 'Angsuran Bunga Sisa Pinjaman',
    prompt: 'Besar angsuran total yang dibayar Pak Yusuf pada bulan ke-3 adalah ….',
    options: [
      { letter: 'A', text: 'Rp1.180.000' },
      { letter: 'B', text: 'Rp1.200.000' },
      { letter: 'C', text: 'Rp1.220.000' },
      { letter: 'D', text: 'Rp1.240.000' },
      { letter: 'E', text: 'Rp1.260.000' },
    ],
    correctAnswer: 'B',
    maxScore: 2,
    explanation:
      'Awal bulan ke-3 sisa pinjaman = 12.000.000 − 2 × 1.000.000 = 10.000.000. Angsuran total = 1.000.000 + 2% × 10.000.000 = Rp1.200.000.',
  },
  {
    number: 32,
    stimulusId: 10,
    type: 'benar_salah',
    level: 'L1',
    domain: 'literasi',
    topic: 'Bunga & Sisa Pinjaman Koperasi Nelayan',
    prompt: 'Tentukan apakah setiap pernyataan berikut Benar (B) atau Salah (S)!',
    statements: [
      { index: 1, text: 'Bunga yang dibayar Pak Yusuf pada bulan pertama adalah Rp240.000.', correct: 'B' },
      { index: 2, text: 'Bunga yang dibayar Pak Yusuf sama besar setiap bulan karena suku bunganya 2% per bulan.', correct: 'S' },
      { index: 3, text: 'Sisa pinjaman pada awal bulan ke-5 adalah Rp8.000.000.', correct: 'B' },
    ],
    maxScore: 2,
    explanation:
      'Pernyataan 1 (Benar): 2% × 12.000.000 = 240.000. Pernyataan 2 (Salah): bunga dihitung dari sisa pinjaman yang terus berkurang. Pernyataan 3 (Benar): setelah 4 kali angsuran pokok, sisa = 12.000.000 − 4 × 1.000.000 = 8.000.000.',
  },
  {
    number: 33,
    stimulusId: 10,
    type: 'benar_salah',
    level: 'L1',
    domain: 'literasi',
    topic: 'Barisan Aritmetika Angsuran Total',
    prompt: 'Tentukan apakah setiap pernyataan berikut Benar (B) atau Salah (S)!',
    statements: [
      { index: 1, text: 'Angsuran total bulan ke-4 adalah Rp1.180.000.', correct: 'B' },
      { index: 2, text: 'Angsuran total setiap bulan membentuk barisan aritmetika dengan beda −Rp20.000.', correct: 'B' },
      { index: 3, text: 'Angsuran total bulan ke-12 adalah Rp1.040.000.', correct: 'S' },
    ],
    maxScore: 2,
    explanation:
      'Pernyataan 1 (Benar): 1.000.000 + 2% × 9.000.000 = 1.180.000. Pernyataan 2 (Benar): tiap bulan bunga turun 2% × 1.000.000 = 20.000. Pernyataan 3 (Salah): U₁₂ = 1.240.000 + 11 × (−20.000) = 1.020.000, bukan 1.040.000.',
  },
  {
    number: 34,
    stimulusId: 10,
    type: 'benar_salah',
    level: 'L3',
    domain: 'literasi',
    topic: 'Total Bunga & Percepatan Pelunasan',
    prompt: 'Tentukan apakah setiap pernyataan berikut Benar (B) atau Salah (S)!',
    statements: [
      { index: 1, text: 'Total bunga yang dibayar Pak Yusuf selama 12 bulan adalah Rp1.560.000.', correct: 'B' },
      { index: 2, text: 'Total seluruh angsuran yang dibayar Pak Yusuf selama 12 bulan adalah Rp13.200.000.', correct: 'S' },
      { index: 3, text: 'Jika Pak Yusuf melunasi dalam 6 bulan dengan angsuran pokok Rp2.000.000 per bulan (bunga tetap 2% per bulan dari sisa pinjaman), total bunga yang dibayar kurang dari Rp1.000.000.', correct: 'B' },
    ],
    maxScore: 2,
    explanation:
      'Pernyataan 1 (Benar): S₁₂ = 6 × (2 × 1.240.000 − 11 × 20.000) = 13.560.000; total bunga = 13.560.000 − 12.000.000 = 1.560.000. Pernyataan 2 (Salah): total angsuran 13.560.000, bukan 13.200.000. Pernyataan 3 (Benar): total bunga 6 bulan = 2% × (12 + 10 + 8 + 6 + 4 + 2) juta = 2% × 42.000.000 = 840.000 < 1.000.000.',
  },
  {
    number: 35,
    stimulusId: 10,
    type: 'uraian',
    level: 'L3',
    domain: 'literasi',
    topic: 'Perbandingan Skema Bunga Efektif vs Bunga Flat',
    prompt:
      'Koperasi lain menawarkan pinjaman Rp12.000.000 dengan jangka waktu 12 bulan, angsuran pokok Rp1.000.000 per bulan, dan bunga flat 1,5% per bulan yang selalu dihitung dari pinjaman awal (Rp12.000.000). Bandingkan total bunga skema ini dengan skema koperasi nelayan pada stimulus. Skema mana yang lebih menguntungkan bagi Pak Yusuf, dan berapa selisih total bunganya? Tuliskan langkah perhitungan dan kesimpulannya!',
    maxScore: 8,
    idealAnswer: [
      '1) Skema koperasi nelayan (bunga dari sisa pinjaman): bunga tiap bulan 2% × sisa pinjaman, yaitu 240.000; 220.000; …; 20.000 (deret aritmetika, a = 240.000, b = −20.000, n = 12). Total bunga = 12/2 × (240.000 + 20.000) = 6 × 260.000 = 1.560.000.',
      '2) Skema koperasi lain (bunga flat): bunga per bulan = 1,5% × 12.000.000 = 180.000 (tetap). Total bunga = 12 × 180.000 = 2.160.000.',
      '3) Selisih = 2.160.000 − 1.560.000 = 600.000.',
      '4) Kesimpulan: skema koperasi nelayan lebih menguntungkan karena total bunganya Rp600.000 lebih kecil, meskipun suku bunganya (2%) tampak lebih besar daripada 1,5%.',
    ],
    alternativeAnswers: [
      'Siswa boleh menghitung total bunga skema pertama dengan 2% × (12 + 11 + … + 1) juta = 2% × 78.000.000 = 1.560.000.',
      'Siswa boleh membandingkan total angsuran: 13.560.000 (skema nelayan) dengan 14.160.000 (skema flat), selisih tetap 600.000.',
    ],
    rubric: [
      {
        id: 'nelayan_interest',
        aspectName: 'Menghitung total bunga skema koperasi nelayan (1.560.000)',
        maxScore: 2,
        score2Desc: 'Model deret dan hasil benar',
        score1Desc: 'Model benar, hasil keliru, atau sebaliknya',
        score0Desc: 'Tidak ada/keliru',
      },
      {
        id: 'flat_interest',
        aspectName: 'Menghitung total bunga skema bunga flat (2.160.000)',
        maxScore: 2,
        score2Desc: 'Model dan hasil benar',
        score1Desc: 'Sebagian benar',
        score0Desc: 'Tidak ada/keliru',
      },
      {
        id: 'difference',
        aspectName: 'Menentukan selisih dan membandingkan (600.000)',
        maxScore: 2,
        score2Desc: 'Selisih benar dan perbandingan tepat',
        score1Desc: 'Selisih keliru tetapi perbandingan logis',
        score0Desc: 'Tidak ada/keliru',
      },
      {
        id: 'conclusion',
        aspectName: 'Kesimpulan dan alasan (menyadari bunga dihitung dari dasar yang berbeda)',
        maxScore: 2,
        score2Desc: 'Kesimpulan tepat disertai alasan',
        score1Desc: 'Kesimpulan tanpa alasan',
        score0Desc: 'Tidak ada kesimpulan',
      },
    ],
    explanation:
      'Total bunga skema koperasi nelayan Rp1.560.000 (sisa pinjaman) jauh lebih hemat Rp600.000 dibanding skema flat 1,5% sebesar Rp2.160.000 (pinjaman awal).',
  },
];

export const STIMULUS_MAP: Record<number, Stimulus> = Object.fromEntries(
  STIMULI.map((s) => [s.id, s])
);

export const QUESTION_MAP: Record<number, ExamQuestion> = Object.fromEntries(
  QUESTIONS.map((q) => [q.number, q])
);
