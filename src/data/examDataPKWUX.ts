import { ExamQuestion, Stimulus } from '../types/exam';

export const ESSAY_NUMBERS_PKWU_X = [5, 14, 19, 26] as const;

export const STIMULI_PKWU_X: Stimulus[] = [
  {
    id: 1,
    title: 'Tas Pembawa Pelajaran (1): Keluhan dan Saran Perajin',
    questionRange: 'Nomor 1–2',
    paragraphs: [
      'Sejak minggu pertama semester ganjil, Rafi memakai tas anyaman eceng gondok hadiah ulang tahun dari bibinya. Tas itu cantik dan sering dipuji teman-temannya. Namun, setiap pulang sekolah bahunya terasa nyeri. Tali tas hanya selebar 2 cm, kaku, dan permukaannya kasar sehingga meninggalkan bekas merah di bahu kirinya.',
      '“Mungkin tasnya memang tidak cocok untuk anak sekolah,” keluh Rafi kepada Dimas, sahabatnya.',
      '“Buang saja, belikan ransel pabrikan,” saran Dimas.',
      'Rafi ragu. Ia teringat pelajaran PKWU tentang ergonomi: produk yang baik harus sesuai dengan pemakainya. Ia memutuskan menyelidiki lebih dahulu sebelum mengambil keputusan.',
      'Malam itu Rafi menimbang isi tasnya: buku dan alat tulis 2,8 kg, laptop kecil 1,1 kg, dan botol minum 0,6 kg. Tas kosongnya sendiri 0,7 kg. Sabtu pagi ia membawa tas itu ke bengkel Bu Mutia, perajin anyaman di kampung sebelah.',
      'Bu Mutia memeriksa tas itu dengan teliti. “Anyamannya rapi dan kuat,” katanya. “Masalahnya ada pada tali. Tali yang sempit memusatkan beban pada satu garis kecil di bahumu. Kalau talinya lebih lebar dan diberi bantalan, beban akan tersebar lebih luas.” Ia menawarkan penggantian tali dengan anyaman pipih selebar 5 cm yang dilapisi kain katun. Biayanya Rp35.000, sedangkan ransel pabrikan yang diincar Dimas berharga sekitar Rp180.000.',
    ],
    note: 'Tokoh, tempat, dan peristiwa dalam cerita ini fiktif untuk keperluan asesmen.',
  },
  {
    id: 2,
    title: 'Tas Pembawa Pelajaran (2): Ujicoba Tali Baru',
    questionRange: 'Nomor 3–5',
    paragraphs: [
      'Rafi memakai tas anyaman eceng gondok yang membuat bahunya nyeri. Ia sempat mengira tasnya memang tidak cocok untuk anak sekolah, dan Dimas menyarankan agar tas itu diganti dengan ransel pabrikan. Namun, Rafi lebih dahulu menemui Bu Mutia, perajin anyaman. Menurut Bu Mutia, anyaman tas itu rapi dan kuat; masalahnya hanya pada tali yang sempit karena beban terpusat pada satu garis kecil di bahu. Ia menawarkan tali pengganti dari anyaman pipih selebar 5 cm yang dilapisi kain katun dengan biaya Rp35.000.',
      'Rafi mencoba tali baru itu selama seminggu dan mencatat rasa nyamannya setiap sore. Pada hari pertama ia menulis “agak pegal”, hari ketiga “hampir tidak terasa”, dan hari ketujuh “nyaman”. Ia lalu memotret tasnya dan memasang foto itu di mading kelas bersama catatan ujicobanya.',
      '“Ternyata bukan tasnya yang harus dibuang,” kata Rafi sambil tersenyum kepada Dimas. “Aku hanya perlu tahu bagian mana yang bermasalah.”',
    ],
    note: 'Tokoh, tempat, dan peristiwa dalam cerita ini fiktif untuk keperluan asesmen.',
  },
  {
    id: 3,
    title: 'Percobaan Klobot Salsa (1): Percobaan yang Gagal dan Rancangan Percobaan',
    questionRange: 'Nomor 6–7',
    paragraphs: [
      'Di bengkel PKWU sekolah, kelompok Salsa, Imran, dan Putri mendapat tantangan: memodifikasi limbah klobot (kulit) jagung menjadi tatakan gelas yang layak dijual di bazar sekolah.',
      'Percobaan pertama gagal. Klobot yang dijemur di bawah terik matahari tanpa ditahan mengering dengan cepat dan melengkung, sehingga anyaman tatakan menjadi miring dan tidak rata. “Kita perlu mengeringkannya sambil ditekan,” usul Putri. Sejak itu, klobot dikeringkan di tempat teduh selama dua hari dengan ditindih papan.',
      'Pada percobaan kedua, Salsa ingin tahu pelapis permukaan mana yang paling baik. Ia membuat tiga tatakan berdiameter sama, yaitu 10 cm, dari klobot sejenis dengan lama pengeringan yang sama. Perlakuan A tanpa pelapis, Perlakuan B dilapisi lem kayu encer, dan Perlakuan C dilapisi pernis berbahan dasar air. Masing-masing perlakuan hanya dibuat satu tatakan. Mereka merendam tiap tatakan selama 10 menit untuk mengukur pertambahan massanya, lalu menyimpannya di kotak lembap untuk mengamati tumbuhnya jamur. Salsa mencatat hasilnya di buku laboratorium.',
    ],
    note: 'Tokoh dan peristiwa dalam cerita ini fiktif.',
  },
  {
    id: 4,
    title: 'Percobaan Klobot Salsa (2): Hasil dan Kesimpulan',
    questionRange: 'Nomor 8–9',
    paragraphs: [
      'Pada percobaan kedua, kelompok Salsa, Imran, dan Putri membuat tiga tatakan berdiameter sama, yaitu 10 cm, dari klobot sejenis dengan lama pengeringan yang sama. Perlakuan A tanpa pelapis, Perlakuan B dilapisi lem kayu encer, dan Perlakuan C dilapisi pernis berbahan dasar air. Masing-masing perlakuan hanya dibuat satu tatakan. Tiap tatakan direndam selama 10 menit untuk mengukur pertambahan massanya, lalu disimpan di kotak lembap untuk mengamati tumbuhnya jamur.',
      '“Hasilnya jelas! Pernis paling baik,” seru Imran. “Tapi ini baru dari satu tatakan untuk setiap perlakuan,” kata Salsa hati-hati. “Sebaiknya kita ulangi dulu sebelum menyimpulkan.” Namun, Imran sudah menulis di draf poster: “Pernis aman untuk produk apa pun, termasuk wadah makanan.”',
      'Salsa menyarankan agar kalimat itu dihapus karena kelompok belum menguji hal tersebut. Imran setuju dan menggantinya dengan: “Pernis berbahan dasar air mengurangi penyerapan air dan hambatan jamur pada tatakan klobot dalam uji ini.”',
    ],
    table: {
      caption: 'Buku Laboratorium Salsa (data simulasi)',
      headers: [
        'Perlakuan',
        'Pertambahan massa setelah direndam 10 menit',
        'Jamur pertama tampak',
      ],
      rows: [
        ['A: tanpa pelapis', '38%', 'hari ke-3'],
        ['B: lem kayu encer', '22%', 'hari ke-5'],
        ['C: pernis berbahan dasar air', '6%', 'tidak tampak hingga hari ke-7'],
      ],
    },
    note: 'Tokoh dan peristiwa dalam cerita ini fiktif. Data pada tabel merupakan data simulasi.',
  },
  {
    id: 5,
    title: 'Memilih Tas Anyaman untuk Sekolah (1): Kebutuhan Alya dan Katalog',
    questionRange: 'Nomor 10–12',
    paragraphs: [
      'Kebutuhan Alya. Alya, siswa kelas X, ingin membeli tas anyaman nusantara untuk membawa buku dan botol minum dengan total bobot sekitar 2,5 kg setiap hari. Anggaran maksimal Alya Rp250.000. Ia sering berangkat sekolah saat gerimis ringan. Ia membandingkan tiga produk dari katalog sebuah galeri kerajinan.',
    ],
    table: {
      caption: 'Tabel Perbandingan Tiga Tas Anyaman (data simulasi)',
      headers: ['Aspek', 'Tas rotan', 'Tas pandan', 'Tas eceng gondok'],
      rows: [
        ['Bahan utama', 'Kulit dan inti rotan', 'Daun pandan kering', 'Batang eceng gondok kering terpilin'],
        ['Teknik anyam', 'Anyaman kisi berkerangka', 'Anyaman tikar sederhana', 'Anyaman pilin dua warna'],
        ['Waktu pengerjaan', '14 jam', '6 jam', '9 jam'],
        ['Bobot tas kosong', '900 g', '450 g', '650 g'],
        ['Lebar tali', '3 cm', '2 cm', '4 cm'],
        ['Beban nyaman maksimum', '3,5 kg', '1,5 kg', '3,0 kg'],
        [
          'Petunjuk perawatan',
          'Lap kain lembap, lalu keringkan; permukaan berlapis pernis',
          'Hindari air dan lipatan; simpan di tempat kering',
          'Dilap kering; hindari terendam; jemur di tempat teduh',
        ],
        ['Harga', 'Rp320.000', 'Rp135.000', 'Rp215.000'],
      ],
    },
    note: 'Seluruh data pada tabel merupakan data simulasi untuk keperluan asesmen.',
  },
  {
    id: 6,
    title: 'Memilih Tas Anyaman untuk Sekolah (2): Ulasan Penjual',
    questionRange: 'Nomor 13–14',
    paragraphs: [
      'Sebuah galeri kerajinan memasang ringkasan katalog tiga tas anyaman nusantara untuk pembeli, disertai ulasan dari penjual tas eceng gondok.',
    ],
    table: {
      caption: 'Ringkasan Katalog Tiga Tas Anyaman (data simulasi)',
      headers: ['Aspek', 'Tas rotan', 'Tas pandan', 'Tas eceng gondok'],
      rows: [
        ['Bahan utama', 'Kulit dan inti rotan', 'Daun pandan kering', 'Batang eceng gondok kering terpilin'],
        ['Teknik anyam', 'Anyaman kisi berkerangka', 'Anyaman tikar sederhana', 'Anyaman pilin dua warna'],
        ['Bobot tas kosong', '900 g', '450 g', '650 g'],
        ['Lebar tali', '3 cm', '2 cm', '4 cm'],
        ['Harga', 'Rp320.000', 'Rp135.000', 'Rp215.000'],
      ],
    },
    extraLines: [
      'Ulasan penjual tas eceng gondok: “Tas kami paling ringan dan paling murah dibanding tas anyaman lain!”',
    ],
    note: 'Seluruh data pada tabel merupakan data simulasi untuk keperluan asesmen.',
  },
  {
    id: 7,
    title: 'Laporan Kajian Eceng Gondok (1): Pengeringan Batang',
    questionRange: 'Nomor 15–16',
    paragraphs: [
      'Pendahuluan. Eceng gondok (Eichhornia crassipes) tumbuh cepat di perairan tenang dan sering dianggap gulma air. Banyak orang menyebutnya bahan kerajinan terbaik untuk semua jenis produk. Kajian ini menguji sifat batang eceng gondok yang dikeringkan agar dapat digunakan sebagai bahan anyaman.',
      'Metode. Batang dipanen dari satu lokasi perairan, dicuci, lalu dipotong sepanjang 60 cm dan dijemur di tempat terbuka yang berangin. Kadar air ditimbang setiap dua hari pada tiga sampel dan dirata-rata. Batang dinyatakan siap dianyam apabila kadar airnya 15% atau kurang. Batang kering kemudian dipilah berdasarkan keseragaman warna dan ukuran (penyortiran). Urutan kerja ditunjukkan pada Gambar 1.',
    ],
    visualType: 'pkwu_x_stimulus_7_flowchart',
    table: {
      caption: 'Tabel 1. Kadar air batang selama penjemuran (rata-rata tiga sampel; data simulasi)',
      headers: ['Hari ke-', '0', '2', '4', '6', '8'],
      rows: [['Kadar air (%)', 90, 55, 28, 14, 12]],
    },
    note: 'Data pada tabel merupakan data simulasi untuk keperluan asesmen.',
  },
  {
    id: 8,
    title: 'Laporan Kajian Eceng Gondok (2): Uji Tarik Pilinan',
    questionRange: 'Nomor 17–19',
    paragraphs: [
      'Pendahuluan. Eceng gondok (Eichhornia crassipes) tumbuh cepat di perairan tenang dan sering dianggap gulma air. Banyak orang menyebutnya bahan kerajinan terbaik untuk semua jenis produk. Bagian laporan ini menguji kekuatan pilinan batang eceng gondok kering yang akan dipakai sebagai bahan anyaman.',
      'Metode. Sebelum dipilin, batang yang sudah siap dianyam dilembapkan ringan karena batang yang terlalu kering mudah patah. Pilinan dibuat dalam tiga ketebalan, lalu diuji tarik sebanyak tiga ulangan dan hasilnya dirata-rata.',
    ],
    table: {
      caption: 'Tabel 2. Hasil uji tarik pilinan (rata-rata tiga ulangan; data simulasi)',
      headers: [
        'Ketebalan pilinan (mm)',
        'Gaya tarik maksimum (N)',
        'Kebutuhan bahan per meter (g)',
        'Keterangan kelenturan',
      ],
      rows: [
        ['3', 38, 18, 'sangat lentur'],
        ['5', 61, 30, 'lentur'],
        ['7', 74, 46, 'agak kaku'],
      ],
    },
    extraLines: [
      'Keterbatasan. Kajian ini memakai batang dari satu lokasi perairan dan satu periode panen.',
    ],
    note: 'Data pada tabel merupakan data simulasi untuk keperluan asesmen.',
  },
  {
    id: 9,
    title: 'Wawancara Perajin Karawo (1): Kendala Kerja dan Pendapat Perajin',
    questionRange: 'Nomor 20–21',
    paragraphs: [
      'Karawo adalah kerajinan sulam khas Gorontalo. Pembuatannya dilakukan dengan mengiris sebagian benang kain, lalu mengisi bagian yang diiris dengan sulaman. Berikut kutipan wawancara kelompok kajian PKWU dengan Bu Hasna, perajin karawo.',
      'Siswa: Apa kendala yang Ibu rasakan saat bekerja?',
      'Bu Hasna: Dulu saya menyulam sambil membungkuk dan kain hanya dipegang tangan. Punggung dan mata cepat lelah. Sekarang saya memakai bingkai penyangga kain yang tingginya dapat disetel, ditambah lampu meja. Posisi duduk jadi lebih tegak dan sulaman lebih rapi. Hasil kerja pun lebih cepat selesai.',
      'Siswa: Apakah menurut Ibu semua orang menyukai karawo?',
      'Bu Hasna: Menurut saya semua orang pasti menyukai karawo. Buktinya, pelanggan saya tidak pernah mengeluh.',
    ],
    note: 'Wawancara ini disusun untuk keperluan asesmen; tokoh Bu Hasna fiktif.',
  },
  {
    id: 10,
    title: 'Wawancara Perajin Karawo (2): Proses dan Pemasaran',
    questionRange: 'Nomor 22–23',
    paragraphs: [
      'Karawo adalah kerajinan sulam khas Gorontalo. Pembuatannya dilakukan dengan mengiris sebagian benang kain, lalu mengisi bagian yang diiris dengan sulaman. Berikut kutipan wawancara kelompok kajian PKWU dengan Bu Hasna, perajin karawo.',
      'Siswa: Bagaimana tahap pembuatan karawo, Bu?',
      'Bu Hasna: Ada empat tahap: menggambar pola di kain, mengiris benang, menyulam, lalu menyelesaikan tepi dan menyetrika. Satu taplak ukuran sedang saya kerjakan sekitar 40 jam dengan tangan, sehingga harganya lebih tinggi daripada taplak bordir mesin.',
      'Siswa: Bagaimana Ibu menjaga agar produk tetap diminati?',
      'Bu Hasna: Motif warisan orang tua tetap saya pertahankan karena itulah ciri khasnya, dan wisatawan tertarik pada motif itu. Tetapi taplak saja tidak cukup. Saya mulai membuat tas kecil dan sarung bantal sehingga pembelinya tidak hanya orang yang membutuhkan taplak. Pesanan biasanya naik menjelang pameran di daerah. Setiap akhir pekan saya juga mengajak anak-anak muda belajar di bengkel agar keterampilan ini tidak berhenti pada generasi saya.',
    ],
    note: 'Wawancara ini disusun untuk keperluan asesmen; tokoh Bu Hasna fiktif.',
  },
  {
    id: 11,
    title: 'Poster Pameran Kriya Nusantara',
    questionRange: 'Nomor 24–26',
    paragraphs: [
      'Panitia sebuah pameran kerajinan membuat poster untuk mengundang masyarakat.',
    ],
    visualType: 'pkwu_x_stimulus_11_poster',
    note: 'Poster simulasi untuk keperluan asesmen.',
  },
  {
    id: 12,
    title: 'Penilaian Pengunjung terhadap Tiga Tas Anyaman',
    questionRange: 'Nomor 27–28',
    paragraphs: [
      'Pada hari pertama pameran, panitia meminta 40 pengunjung menilai tiga tas anyaman dari daerah berbeda.',
    ],
    table: {
      caption: 'Tabel Hasil Penilaian 40 Pengunjung (skala 1–5; 5 = sangat baik; data simulasi)',
      headers: [
        'Aspek penilaian',
        'Tas eceng gondok (Gorontalo)',
        'Tas purun (Kalimantan Selatan)',
        'Tas lontar (Nusa Tenggara Timur)',
      ],
      rows: [
        ['Kenyamanan tali', '3,6', '4,2', '3,9'],
        ['Kekuatan', '4,1', '3,8', '4,0'],
        ['Tampilan visual', '4,4', '4,0', '4,3'],
        ['Kemudahan perawatan', '3,5', '3,7', '3,4'],
      ],
    },
    note: 'Data pada tabel merupakan data simulasi.',
  },
  {
    id: 13,
    title: 'Data Usaha Anyaman Eceng Gondok Mina Karya (1): Uji Tali dan Biaya Produksi',
    questionRange: 'Nomor 29–30',
    paragraphs: [
      'Kelompok perajin Mina Karya membuat tas anyaman dari batang eceng gondok kering. Berikut data yang dikumpulkan kelompok tersebut. Seluruh data merupakan data simulasi.',
      'Bagian A. Uji beban tali. Dua jenis tali diuji. Tali P adalah pilinan dua lapis, Tali Q pilinan tiga lapis. Setiap tali diuji lima kali sampai putus (lihat Tabel 1).',
      'Bagian B. Rincian biaya produksi satu tas. Koperasi perajin menetapkan harga jual satu tas sama dengan biaya produksi ditambah laba sebesar 35% dari biaya produksi (lihat Tabel 2).',
    ],
    table: {
      caption: 'Tabel 1. Beban maksimum (kg) sebelum tali putus',
      headers: ['Percobaan ke-', 'Tali P', 'Tali Q'],
      rows: [
        [1, 9, 15],
        [2, 11, 14],
        [3, 10, 16],
        [4, 12, 15],
        [5, 8, 15],
      ],
    },
    extraTable: {
      caption: 'Tabel 2. Biaya produksi satu tas',
      headers: ['Komponen', 'Perhitungan', 'Biaya (Rp)'],
      rows: [
        ['Batang eceng gondok kering', '0,6 kg × Rp15.000 per kg', '9.000'],
        ['Pewarna alami dan pelapis', '—', '4.000'],
        ['Kain furing (lapisan dalam)', '—', '11.000'],
        ['Resleting dan aksesori', '—', '6.000'],
        ['Tenaga kerja', '6 jam × Rp10.000 per jam', '60.000'],
        ['Kemasan, alat, dan transportasi', '—', '10.000'],
      ],
    },
    note: 'Seluruh data merupakan data simulasi.',
  },
  {
    id: 14,
    title: 'Data Usaha Anyaman Eceng Gondok Mina Karya (2): Penjualan dan Ukuran Tas',
    questionRange: 'Nomor 31–32',
    paragraphs: [
      'Kelompok perajin Mina Karya membuat tas anyaman dari batang eceng gondok kering. Berikut data yang dikumpulkan kelompok tersebut. Seluruh data merupakan data simulasi.',
      'Bagian A. Penjualan enam bulan. Pada bulan Oktober, kelompok mengikuti bazar festival daerah (lihat Grafik 1).',
      'Bagian B. Ukuran tas standar. Tas standar berbentuk balok tanpa tutup, yaitu hanya empat dinding dan alas yang dianyam, dengan panjang 30 cm, lebar 10 cm, dan tinggi 25 cm. Tas ini membutuhkan 0,6 kg batang eceng gondok kering. Kebutuhan bahan sebanding dengan luas anyaman. Tali dan sambungan diabaikan (lihat Gambar 2).',
    ],
    visualType: 'pkwu_x_stimulus_14_sales_and_box',
    note: 'Seluruh data merupakan data simulasi.',
  },
  {
    id: 15,
    title: 'Bengkel Tempurung Kelapa Dani',
    questionRange: 'Nomor 33–35',
    paragraphs: [
      'Dani membuat mangkuk dari tempurung kelapa di bengkel keluarganya. Ia ingin memodifikasi alat dan prosedur kerja agar lebih efisien dan ramah lingkungan. Seluruh data berikut merupakan data simulasi.',
      'Bagian A. Ujicoba alat bantu. Dani membandingkan pembuatan mangkuk tanpa alat bantu dan dengan jig (penahan tempurung) saat pemotongan dan pengamplasan (lihat Tabel 1).',
      'Bagian B. Biaya dan harga. Jig dan perlengkapan keselamatan (masker dan sarung tangan) dibeli sekali seharga Rp600.000 dan tidak habis dipakai. Biaya bahan dan kemasan sebesar Rp8.000 untuk setiap mangkuk. Harga jual Rp20.000 per mangkuk. Upah Dani sendiri tidak diperhitungkan sebagai biaya.',
      'Bagian C. Survei pilihan desain. Dani menawarkan tiga desain kepada 40 responden. Setiap responden memilih satu desain (lihat Tabel 2).',
    ],
    table: {
      caption: 'Tabel 1. Perbandingan sebelum dan sesudah memakai jig',
      headers: ['Indikator', 'Tanpa jig', 'Dengan jig'],
      rows: [
        ['Waktu pengerjaan satu mangkuk', '50 menit', '35 menit'],
        ['Tempurung retak dari 20 tempurung', '5 buah', '2 buah'],
      ],
    },
    extraTable: {
      caption: 'Tabel 2. Jumlah responden yang memilih setiap desain',
      headers: ['Desain', 'Siswa (30 orang)', 'Wisatawan (10 orang)', 'Seluruh responden'],
      rows: [
        ['A: polos dan halus', 12, 1, 13],
        ['B: berukir motif', 8, 6, 14],
        ['C: paket mangkuk dan sendok', 10, 3, 13],
      ],
    },
    note: 'Seluruh data merupakan data simulasi.',
  },
];

export const STIMULUS_MAP_PKWU_X: Record<number, Stimulus> = STIMULI_PKWU_X.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<number, Stimulus>
);

export const QUESTIONS_PKWU_X: ExamQuestion[] = [
  // ================= STIMULUS 1 (No. 1 - 2) =================
  {
    number: 1,
    stimulusId: 1,
    type: 'pg',
    level: 'L1',
    domain: 'literasi',
    topic: 'Ergonomi Produk Kerajinan Anyaman',
    prompt:
      'Menurut Bu Mutia, apa penyebab utama bahu Rafi terasa nyeri setelah memakai tas anyamannya?',
    options: [
      { letter: 'A', text: 'Anyaman badan tas kurang rapat sehingga isi tas mudah bergeser.' },
      { letter: 'B', text: 'Tali yang sempit memusatkan beban pada bagian bahu yang kecil.' },
      { letter: 'C', text: 'Bobot tas kosong yang terlalu besar bagi seorang pelajar.' },
      { letter: 'D', text: 'Pewarna alami pada tali yang membuat kulit mengalami iritasi.' },
      { letter: 'E', text: 'Laptop di dalam tas yang melebihi daya tampung tas.' },
    ],
    correctAnswer: 'B',
    maxScore: 2,
    explanation:
      'Pada paragraf keenam, Bu Mutia menegaskan bahwa anyamannya rapi dan kuat, sedangkan masalahnya ada pada tali yang sempit (2 cm) sehingga memusatkan beban pada satu garis kecil di bahu.',
  },
  {
    number: 2,
    stimulusId: 1,
    type: 'benar_salah',
    level: 'L1',
    domain: 'literasi',
    topic: 'Identifikasi Informasi Teks Ergonomi Produk',
    prompt: 'Tentukan benar atau salah setiap pernyataan berikut berdasarkan cerita “Tas Pembawa Pelajaran”!',
    statements: [
      {
        index: 1,
        text: 'Sebelum dimodifikasi, tali tas Rafi lebarnya 2 cm.',
        correct: 'B',
      },
      {
        index: 2,
        text: 'Tali pengganti yang ditawarkan Bu Mutia lebarnya 4 cm.',
        correct: 'S',
      },
      {
        index: 3,
        text: 'Bu Mutia menyarankan Rafi membeli ransel pabrikan karena tali tas tidak dapat diperbaiki.',
        correct: 'S',
      },
    ],
    maxScore: 2,
    explanation:
      '(1) Benar: tali awal lebarnya 2 cm. (2) Salah: tali pengganti yang ditawarkan Bu Mutia selebar 5 cm, bukan 4 cm. (3) Salah: Dimas yang menyarankan membeli ransel pabrikan, sedangkan Bu Mutia menawarkan perbaikan/penggantian tali.',
  },

  // ================= STIMULUS 2 (No. 3 - 5) =================
  {
    number: 3,
    stimulusId: 2,
    type: 'pg',
    level: 'L2',
    domain: 'literasi',
    topic: 'Pemecahan Masalah & Sikap Ilmiah Wirausaha',
    prompt: 'Perubahan sikap Rafi dalam cerita paling tepat digambarkan sebagai ....',
    options: [
      { letter: 'A', text: 'dari menerima saran Dimas menjadi menolak seluruh pendapat temannya.' },
      {
        letter: 'B',
        text: 'dari menganggap tasnya bermasalah secara keseluruhan menjadi mencari bagian yang bermasalah melalui pengamatan dan ujicoba.',
      },
      { letter: 'C', text: 'dari kecewa terhadap hadiah bibinya menjadi ingin menyembunyikan tasnya.' },
      { letter: 'D', text: 'dari mengutamakan ergonomi menjadi hanya mempertimbangkan harga.' },
      { letter: 'E', text: 'dari mengandalkan penilaian perajin menjadi tidak memercayai perajin.' },
    ],
    correctAnswer: 'B',
    maxScore: 2,
    explanation:
      'Awalnya Rafi mengira tasnya memang tidak cocok untuk anak sekolah, namun berkat prinsip ergonomi ia menyelidiki komponen bermasalah bersama Bu Mutia dan menguji coba tali baru selama seminggu.',
  },
  {
    number: 4,
    stimulusId: 2,
    type: 'benar_salah',
    level: 'L2',
    domain: 'literasi',
    topic: 'Evaluasi Konsep Ergonomi & Modifikasi Komponen',
    prompt:
      'Berdasarkan keseluruhan cerita “Tas Pembawa Pelajaran”, tentukan benar atau salah pernyataan berikut!',
    statements: [
      {
        index: 1,
        text: 'Bu Mutia memandang ergonomi berkaitan dengan cara beban tersebar pada tubuh pemakai, bukan hanya penampilan produk.',
        correct: 'B',
      },
      {
        index: 2,
        text: 'Catatan harian Rafi menunjukkan tali baru langsung terasa nyaman sejak hari pertama.',
        correct: 'S',
      },
      {
        index: 3,
        text: 'Keluhan Rafi diatasi dengan mengubah satu komponen produk, bukan mengganti seluruh produk.',
        correct: 'B',
      },
    ],
    maxScore: 2,
    explanation:
      '(1) Benar: Bu Mutia menilai distribusi beban oleh tali pada bahu. (2) Salah: hari pertama masih “agak pegal”, baru pada hari ketujuh tertulis “nyaman”. (3) Benar: hanya bagian tali yang diganti menjadi anyaman pipih 5 cm berlapis kain katun.',
  },
  {
    number: 5,
    stimulusId: 2,
    type: 'uraian',
    level: 'L2',
    domain: 'literasi',
    topic: 'Dokumentasi dan Ujicoba Perbaikan Produk',
    prompt:
      'Mengapa Rafi mencatat rasa nyamannya setiap sore selama seminggu setelah memasang tali baru? Jelaskan alasannya berdasarkan cerita!',
    idealAnswer: [
      '1. Untuk menguji dan memantau secara langsung tingkat kenyamanan tali pengganti (anyaman pipih 5 cm berlapis kain katun) dalam penggunaan nyata sehari-hari selama satu minggu.',
      '2. Untuk mengamati perubahan kondisi bahu secara bertahap dari waktu ke waktu (hari ke-1 "agak pegal", hari ke-3 "hampir tidak terasa", hingga hari ke-7 "nyaman").',
      '3. Untuk membuktikan secara objektif bahwa keluhan nyeri teratasi hanya dengan memperbaiki satu komponen yang bermasalah (tali tas), tanpa harus membuang atau membeli ransel baru.',
      '4. Sebagai dokumentasi hasil ujicoba yang dipasang bersama foto tas di mading kelas.',
    ],
    alternativeAnswers: [
      'Menjelaskan tujuan verifikasi kenyamanan bertahap selama 7 hari serta pembuktian bahwa perbaikan komponen tali menyelesaikan masalah nyeri bahu diterima penuh.',
    ],
    rubric: [
      {
        id: 'tujuan_uji',
        aspectName: 'Tujuan ujicoba kenyamanan tali pengganti',
        maxScore: 2,
        score2Desc: 'Menjelaskan tujuan menguji/memantau kenyamanan tali baru dalam pemakaian harian selama seminggu',
        score1Desc: 'Menyebut mencoba tali baru namun kurang mengaitkan dengan tujuan evaluasi kenyamanan',
        score0Desc: 'Tidak relevan atau kosong',
      },
      {
        id: 'perkembangan_harian',
        aspectName: 'Pemantauan perubahan rasa nyaman bertahap (data catatan)',
        maxScore: 2,
        score2Desc: 'Menjelaskan perubahan rasa nyaman dari hari ke-1 (agak pegal), hari ke-3 (hampir tidak terasa), ke hari ke-7 (nyaman)',
        score1Desc: 'Menyebut pemantauan harian tanpa merinci progres hari ke-1 s.d. ke-7',
        score0Desc: 'Tidak menyinggung perkembangan harian',
      },
      {
        id: 'bukti_perbaikan',
        aspectName: 'Pembuktian perbaikan satu komponen produk',
        maxScore: 2,
        score2Desc: 'Menjelaskan pencatatan membuktikan bukan tasnya yang dibuang melainkan cukup mengganti bagian tali yang bermasalah',
        score1Desc: 'Menyinggung tas berhasil diperbaiki namun kurang eksplisit tentang fokus komponen',
        score0Desc: 'Tidak menjelaskan pembuktian perbaikan',
      },
      {
        id: 'dokumentasi',
        aspectName: 'Dokumentasi hasil ujicoba (foto dan catatan mading)',
        maxScore: 2,
        score2Desc: 'Menjelaskan catatan digunakan sebagai bukti/dokumentasi ujicoba untuk dipasang di mading kelas atau ditunjukkan kepada Dimas',
        score1Desc: 'Menyebut dokumentasi secara umum saja',
        score0Desc: 'Tidak relevan atau kosong',
      },
    ],
    maxScore: 8,
    explanation:
      'Pencatatan harian dilakukan Rafi untuk menguji dan memantau perubahan kenyamanan tali baru secara bertahap (hari 1 agak pegal → hari 3 hampir tidak terasa → hari 7 nyaman), membuktikan bahwa masalah terselesaikan hanya dengan mengganti tali tanpa membuang tas, serta mendokumentasikan hasil ujicoba di mading kelas.',
  },

  // ================= STIMULUS 3 (No. 6 - 7) =================
  {
    number: 6,
    stimulusId: 3,
    type: 'pg',
    level: 'L2',
    domain: 'literasi',
    topic: 'Analisis Penyebab Kegagalan Proses Produksi',
    prompt:
      'Setelah percobaan pertama gagal, kelompok Salsa mengeringkan klobot di tempat teduh dengan ditindih papan. Perubahan cara ini menunjukkan bahwa penyebab kegagalan percobaan pertama adalah ....',
    options: [
      { letter: 'A', text: 'ketebalan klobot yang tidak seragam.' },
      { letter: 'B', text: 'perekat yang dipakai tidak cocok dengan klobot.' },
      { letter: 'C', text: 'klobot terlalu lama direndam sebelum dianyam.' },
      { letter: 'D', text: 'pengeringan cepat di bawah terik tanpa ditahan sehingga klobot melengkung.' },
      { letter: 'E', text: 'ukuran tatakan yang dibuat terlalu besar.' },
    ],
    correctAnswer: 'D',
    maxScore: 2,
    explanation:
      'Pada paragraf kedua dijelaskan klobot yang dijemur di bawah terik matahari tanpa ditahan mengering cepat dan melengkung sehingga tatakan miring dan tidak rata.',
  },
  {
    number: 7,
    stimulusId: 3,
    type: 'pg',
    level: 'L1',
    domain: 'literasi',
    topic: 'Variabel Bebas dalam Percobaan Produk',
    prompt: 'Pada percobaan kedua, hal yang sengaja dibedakan antara ketiga tatakan adalah ....',
    options: [
      { letter: 'A', text: 'diameter tatakan.' },
      { letter: 'B', text: 'jenis klobot yang dianyam.' },
      { letter: 'C', text: 'lama pengeringan klobot.' },
      { letter: 'D', text: 'lama perendaman di dalam air.' },
      { letter: 'E', text: 'jenis pelapis permukaan.' },
    ],
    correctAnswer: 'E',
    maxScore: 2,
    explanation:
      'Diameter (10 cm), jenis klobot, lama pengeringan, dan lama perendaman (10 menit) dibuat sama (variabel kontrol), sedangkan jenis pelapis permukaan dibedakan antara Perlakuan A, B, dan C.',
  },

  // ================= STIMULUS 4 (No. 8 - 9) =================
  {
    number: 8,
    stimulusId: 4,
    type: 'benar_salah',
    level: 'L2',
    domain: 'numerasi',
    topic: 'Membaca & Membandingkan Data Tabel Uji Bahan',
    prompt:
      'Perhatikan tabel buku laboratorium Salsa. Tentukan apakah setiap pernyataan berikut Benar atau Salah!',
    statements: [
      {
        index: 1,
        text: 'Pada ketiga perlakuan, semakin kecil pertambahan massa setelah direndam, semakin lambat jamur tampak.',
        correct: 'B',
      },
      {
        index: 2,
        text: 'Lem kayu encer memberikan perlindungan terbaik terhadap air dan jamur.',
        correct: 'S',
      },
      {
        index: 3,
        text: 'Tatakan tanpa pelapis menyerap air paling banyak dan paling cepat ditumbuhi jamur.',
        correct: 'B',
      },
    ],
    maxScore: 2,
    explanation:
      '(1) Benar: 38% → hari ke-3, 22% → hari ke-5, 6% → belum tampak hingga hari ke-7. (2) Salah: yang terbaik adalah pernis berbahan dasar air (C), bukan lem kayu encer (B). (3) Benar: perlakuan A tanpa pelapis pertambahan massanya tertinggi (38%) dan jamur paling cepat tampak (hari ke-3).',
  },
  {
    number: 9,
    stimulusId: 4,
    type: 'benar_salah',
    level: 'L3',
    domain: 'literasi',
    topic: 'Validitas Uji Produk dan Generalisasi Klaim',
    prompt:
      'Nilailah percobaan dan kesimpulan kelompok Salsa. Tentukan apakah setiap pernyataan berikut Benar atau Salah!',
    statements: [
      {
        index: 1,
        text: 'Perbandingan antarperlakuan tergolong adil karena ukuran tatakan, jenis klobot, lama pengeringan, dan lama perendaman dibuat sama.',
        correct: 'B',
      },
      {
        index: 2,
        text: 'Data pada buku laboratorium cukup untuk menyimpulkan bahwa pernis aman dipakai pada wadah makanan.',
        correct: 'S',
      },
      {
        index: 3,
        text: 'Karena Perlakuan C paling baik, percobaan tidak perlu diulang lagi.',
        correct: 'S',
      },
    ],
    maxScore: 2,
    explanation:
      '(1) Benar: variabel kontrol dijaga seragam sehingga perbandingan adil. (2) Salah: kelompok belum melakukan uji keamanan pangan (food safety). (3) Salah: tiap perlakuan baru diuji satu tatakan sehingga perlu pengulangan (replikasi) agar kesimpulan lebih sahih.',
  },

  // ================= STIMULUS 5 (No. 10 - 12) =================
  {
    number: 10,
    stimulusId: 5,
    type: 'pg_kompleks',
    level: 'L2',
    domain: 'literasi',
    topic: 'Seleksi Informasi Katalog Berdasarkan Kebutuhan Konsumen',
    instruction: 'Pilih tepat tiga jawaban yang benar!',
    prompt:
      'Alya perlu memilih tas yang sesuai dengan kebutuhannya. Informasi apa saja pada tabel yang paling relevan untuk menentukan pilihan Alya? Pilih tepat tiga jawaban yang benar!',
    options: [
      { letter: 'A', text: 'Waktu pengerjaan setiap tas.' },
      { letter: 'B', text: 'Beban nyaman maksimum setiap tas.' },
      { letter: 'C', text: 'Harga setiap tas.' },
      { letter: 'D', text: 'Teknik anyam yang digunakan setiap tas.' },
      { letter: 'E', text: 'Petunjuk perawatan setiap tas terhadap air.' },
    ],
    correctAnswers: ['B', 'C', 'E'],
    maxScore: 3,
    explanation:
      'Kebutuhan Alya meliputi bobot bawaan ~2,5 kg (relevan dengan beban nyaman maksimum → B), anggaran maksimal Rp250.000 (relevan dengan harga → C), dan sering berangkat saat gerimis ringan (relevan dengan ketahanan/perawatan terhadap air → E).',
  },
  {
    number: 11,
    stimulusId: 5,
    type: 'benar_salah',
    level: 'L1',
    domain: 'numerasi',
    topic: 'Membaca Data Spesifikasi Produk pada Tabel',
    prompt:
      'Perhatikan tabel perbandingan tiga tas anyaman. Tentukan apakah setiap pernyataan berikut Benar atau Salah!',
    statements: [
      {
        index: 1,
        text: 'Tas rotan memiliki harga paling tinggi di antara ketiga tas.',
        correct: 'B',
      },
      {
        index: 2,
        text: 'Tali tas eceng gondok memiliki lebar 4 cm.',
        correct: 'B',
      },
      {
        index: 3,
        text: 'Tas pandan memerlukan waktu pengerjaan 9 jam.',
        correct: 'S',
      },
    ],
    maxScore: 2,
    explanation:
      '(1) Benar: Rp320.000 paling mahal dibanding Rp215.000 dan Rp135.000. (2) Benar: lebar tali tas eceng gondok tercantum 4 cm. (3) Salah: waktu pengerjaan tas pandan adalah 6 jam (9 jam adalah milik tas eceng gondok).',
  },
  {
    number: 12,
    stimulusId: 5,
    type: 'benar_salah',
    level: 'L3',
    domain: 'numerasi',
    topic: 'Evaluasi Keputusan Pembelian Berdasarkan Kendala Ganda',
    prompt:
      'Gunakan kebutuhan Alya dan tabel perbandingan. Tentukan apakah setiap pernyataan berikut Benar atau Salah!',
    statements: [
      {
        index: 1,
        text: 'Menyingkirkan tas pandan merupakan keputusan yang beralasan jika Alya memerlukan tas yang nyaman membawa beban 2,5 kg.',
        correct: 'B',
      },
      {
        index: 2,
        text: 'Dengan anggaran Rp250.000, tas rotan tetap layak dipertimbangkan Alya.',
        correct: 'S',
      },
      {
        index: 3,
        text: 'Tabel sudah cukup untuk menjamin tas eceng gondok tahan hujan deras selama satu tahun.',
        correct: 'S',
      },
    ],
    maxScore: 2,
    explanation:
      '(1) Benar: beban nyaman maksimum tas pandan hanya 1,5 kg (< 2,5 kg) serta harus menghindari air. (2) Salah: harga tas rotan Rp320.000 melebihi anggaran Rp250.000. (3) Salah: petunjuk perawatan justru menyebut “hindari terendam”, dan tabel tidak menguji ketahanan hujan deras jangka 1 tahun.',
  },

  // ================= STIMULUS 6 (No. 13 - 14) =================
  {
    number: 13,
    stimulusId: 6,
    type: 'pg',
    level: 'L2',
    domain: 'literasi',
    topic: 'Verifikasi Klaim Promosi Penjual terhadap Data Katalog',
    prompt:
      'Penjual tas eceng gondok menulis, “Tas kami paling ringan dan paling murah dibanding tas anyaman lain!” Bagaimana penilaian yang paling tepat terhadap klaim tersebut berdasarkan tabel?',
    options: [
      { letter: 'A', text: 'Akurat, karena tas eceng gondok memiliki tali terlebar di antara ketiga tas.' },
      { letter: 'B', text: 'Akurat sebagian, karena tas eceng gondok paling murah tetapi bukan yang paling ringan.' },
      { letter: 'C', text: 'Tidak akurat, karena tas pandan lebih ringan dan lebih murah daripada tas eceng gondok.' },
      { letter: 'D', text: 'Tidak akurat, karena tas rotan lebih ringan tetapi harganya lebih tinggi.' },
      { letter: 'E', text: 'Tidak dapat dinilai, karena tabel tidak memuat bobot dan harga tas.' },
    ],
    correctAnswer: 'C',
    maxScore: 2,
    explanation:
      'Tas pandan memiliki bobot kosong 450 g (lebih ringan dari 650 g) dan harga Rp135.000 (lebih murah dari Rp215.000), sehingga kedua bagian klaim penjual tas eceng gondok tidak akurat.',
  },
  {
    number: 14,
    stimulusId: 6,
    type: 'uraian',
    level: 'L2',
    domain: 'literasi',
    topic: 'Analisis Hubungan Bahan Baku, Teknik Anyam, dan Harga Produk',
    prompt:
      'Jelaskan mengapa harga tas rotan lebih tinggi daripada harga tas pandan dengan menghubungkan data bahan dan teknik anyam pada tabel!',
    idealAnswer: [
      '1. Berdasarkan tabel, harga tas rotan adalah Rp320.000 sedangkan harga tas pandan Rp135.000.',
      '2. Dari segi bahan utama, tas rotan dibuat dari kulit dan inti rotan yang lebih kokoh, padat, awet, dan umumnya bernilai bahan baku lebih tinggi dibandingkan daun pandan kering.',
      '3. Dari segi teknik anyam, tas rotan menggunakan anyaman kisi berkerangka yang lebih rumit, membutuhkan ketelitian dan kerangka penyangga khusus, dibandingkan anyaman tikar sederhana pada tas pandan.',
      '4. Kombinasi bahan rotan yang lebih kuat dan teknik anyam berkerangka yang lebih kompleks menuntut keterampilan serta proses pembuatan yang lebih berat sehingga biaya dan harga jualnya jauh lebih tinggi.',
    ],
    alternativeAnswers: [
      'Menghubungkan kulit/inti rotan dan anyaman kisi berkerangka dengan tingkat kerumitan, daya tahan produk, serta nilai jual lebih tinggi dibanding daun pandan dengan anyaman tikar sederhana.',
    ],
    rubric: [
      {
        id: 'data_harga',
        aspectName: 'Kesesuaian data harga kedua tas dari tabel',
        maxScore: 2,
        score2Desc: 'Menyebutkan harga tas rotan Rp320.000 dan tas pandan Rp135.000 (atau selisihnya) dengan benar',
        score1Desc: 'Hanya menyebut tas rotan lebih mahal tanpa mencantumkan angka harga',
        score0Desc: 'Keliru atau tidak menyebut perbandingan harga',
      },
      {
        id: 'analisis_bahan',
        aspectName: 'Penghubungan data bahan utama (rotan vs daun pandan)',
        maxScore: 2,
        score2Desc: 'Membandingkan bahan kulit dan inti rotan dengan daun pandan kering beserta karakter kekuatan/nilai bahannya',
        score1Desc: 'Menyebut jenis bahan kedua tas tanpa menjelaskan implikasinya',
        score0Desc: 'Tidak menyebut data bahan',
      },
      {
        id: 'analisis_teknik',
        aspectName: 'Penghubungan data teknik anyam (kisi berkerangka vs tikar sederhana)',
        maxScore: 2,
        score2Desc: 'Membandingkan anyaman kisi berkerangka pada rotan (lebih rumit/kokoh) dengan anyaman tikar sederhana pada pandan',
        score1Desc: 'Menyebut teknik anyam tanpa membandingkan tingkat kerumitannya',
        score0Desc: 'Tidak menyebut teknik anyam',
      },
      {
        id: 'koherensi_kausal',
        aspectName: 'Alasan logis yang mengaitkan bahan dan teknik dengan harga',
        maxScore: 2,
        score2Desc: 'Menyimpulkan secara runtut mengapa bahan lebih kuat dan teknik lebih rumit mendorong biaya/harga tas rotan lebih tinggi',
        score1Desc: 'Kesimpulan ada tetapi kurang runtut',
        score0Desc: 'Tidak ada alasan kausal yang logis',
      },
    ],
    maxScore: 8,
    explanation:
      'Tas rotan berharga Rp320.000 (> Rp135.000) karena memakai bahan kulit & inti rotan yang lebih kokoh serta teknik anyaman kisi berkerangka yang jauh lebih kompleks dibanding daun pandan kering beranyam tikar sederhana.',
  },

  // ================= STIMULUS 7 (No. 15 - 16) =================
  {
    number: 15,
    stimulusId: 7,
    type: 'pg',
    level: 'L1',
    domain: 'numerasi',
    topic: 'Pembacaan Tabel Ambang Batas Kadar Air Pengeringan',
    prompt:
      'Laporan menetapkan batas kadar air batang yang siap dianyam. Pada hari keberapa batang pertama kali memenuhi batas tersebut?',
    options: [
      { letter: 'A', text: 'Hari ke-2' },
      { letter: 'B', text: 'Hari ke-4' },
      { letter: 'C', text: 'Hari ke-6' },
      { letter: 'D', text: 'Hari ke-8' },
      { letter: 'E', text: 'Tidak pernah memenuhi selama pengamatan' },
    ],
    correctAnswer: 'C',
    maxScore: 2,
    explanation:
      'Batas siap dianyam adalah kadar air ≤ 15%. Pada hari ke-4 masih 28%, sedangkan pada hari ke-6 turun menjadi 14% (pertama kali memenuhi batas ≤ 15%).',
  },
  {
    number: 16,
    stimulusId: 7,
    type: 'benar_salah',
    level: 'L1',
    domain: 'literasi',
    topic: 'Membaca Diagram Alir dan Tabel Proses Pengolahan Bahan Alam',
    prompt:
      'Perhatikan laporan kajian eceng gondok beserta Tabel 1 dan Gambar 1. Tentukan apakah setiap pernyataan berikut Benar atau Salah!',
    statements: [
      {
        index: 1,
        text: 'Batang eceng gondok dipotong sepanjang 60 cm sebelum dijemur.',
        correct: 'B',
      },
      {
        index: 2,
        text: 'Kadar air batang pada hari ke-4 adalah 55%.',
        correct: 'S',
      },
      {
        index: 3,
        text: 'Tahap penyortiran dilakukan sebelum tahap penjemuran.',
        correct: 'S',
      },
    ],
    maxScore: 2,
    explanation:
      '(1) Benar: langkah 3 adalah pemotongan 60 cm lalu langkah 4 penjemuran. (2) Salah: kadar air hari ke-4 adalah 28%, sedangkan 55% terjadi pada hari ke-2. (3) Salah: pada Gambar 1, tahap 5 penyortiran dilakukan setelah tahap 4 penjemuran.',
  },

  // ================= STIMULUS 8 (No. 17 - 19) =================
  {
    number: 17,
    stimulusId: 8,
    type: 'pg_kompleks',
    level: 'L2',
    domain: 'numerasi',
    topic: 'Penarikan Simpulan Berbasis Tabel Uji Tarik Bahan',
    instruction: 'Pilih tepat tiga jawaban yang benar!',
    prompt:
      'Pilih simpulan yang didukung oleh data pada Tabel 2! Pilih tepat tiga jawaban yang benar!',
    options: [
      {
        letter: 'A',
        text: 'Pada rentang ketebalan 3–7 mm, semakin tebal pilinan semakin besar gaya tarik maksimumnya.',
      },
      {
        letter: 'B',
        text: 'Pilinan 7 mm paling efisien memanfaatkan bahan karena gaya tariknya paling besar.',
      },
      {
        letter: 'C',
        text: 'Semakin tebal pilinan, semakin banyak bahan yang diperlukan untuk setiap meter pilinan.',
      },
      {
        letter: 'D',
        text: 'Jika pilinan setebal 9 mm dibuat, gaya tarik maksimumnya pasti 87 N.',
      },
      {
        letter: 'E',
        text: 'Pilinan 3 mm paling lentur sekaligus paling hemat bahan di antara ketiga ketebalan.',
      },
    ],
    correctAnswers: ['A', 'C', 'E'],
    maxScore: 3,
    explanation:
      'A benar (38 N → 61 N → 74 N). B salah (rasio gaya/gram paling kecil pada 7 mm: 74/46 ≈ 1,61 N/g vs 3 mm: 38/18 ≈ 2,11 N/g dan 5 mm: 61/30 ≈ 2,03 N/g). C benar (18 g → 30 g → 46 g). D salah (ekstrapolasi linier 74 + 13 = 87 tidak berdasar karena kenaikan 23 N lalu 13 N tidak linear dan di luar uji). E benar (sangat lentur dan hanya 18 g/m).',
  },
  {
    number: 18,
    stimulusId: 8,
    type: 'benar_salah',
    level: 'L3',
    domain: 'literasi',
    topic: 'Evaluasi Keterbatasan Kajian & Opini vs Fakta',
    prompt:
      'Nilailah isi laporan kajian eceng gondok. Tentukan apakah setiap pernyataan berikut Benar atau Salah!',
    statements: [
      {
        index: 1,
        text: 'Laporan ini cukup untuk menyimpulkan bahwa batang eceng gondok dari semua perairan memiliki sifat yang sama.',
        correct: 'S',
      },
      {
        index: 2,
        text: 'Kalimat “bahan kerajinan terbaik untuk semua jenis produk” pada pendahuluan merupakan opini yang tidak didukung data laporan.',
        correct: 'B',
      },
      {
        index: 3,
        text: 'Hasil uji tarik pilinan dapat langsung dipakai untuk menetapkan batas beban aman sebuah tas jadi tanpa pengujian lanjutan.',
        correct: 'S',
      },
    ],
    maxScore: 2,
    explanation:
      '(1) Salah: bagian Keterbatasan menyatakan kajian hanya memakai satu lokasi perairan dan satu periode panen. (2) Benar: klaim “terbaik untuk semua jenis produk” bersifat opini tanpa bukti pembanding seluruh bahan/produk. (3) Salah: kekuatan seutas tali pilinan tidak otomatis sama dengan kekuatan tas jadi yang melibatkan sambungan, jahitan, dan pola anyaman.',
  },
  {
    number: 19,
    stimulusId: 8,
    type: 'uraian',
    level: 'L1',
    domain: 'numerasi',
    topic: 'Ekstraksi Data Kuantitatif dari Tabel Uji Bahan',
    prompt:
      'Berdasarkan Tabel 2, berapa kebutuhan bahan per meter untuk pilinan setebal 5 mm? Tuliskan jawabanmu beserta satuannya!',
    idealAnswer: [
      'Kebutuhan bahan per meter untuk pilinan setebal 5 mm adalah 30 gram (30 g atau 30 g/m).',
    ],
    alternativeAnswers: [
      'Menuliskan secara tepat angka 30 disertai satuan gram / g / g per meter memperoleh skor maksimal.',
    ],
    rubric: [
      {
        id: 'nilai_numerik',
        aspectName: 'Ketepatan nilai angka kebutuhan bahan untuk pilinan 5 mm',
        maxScore: 4,
        score2Desc: 'Menuliskan nilai tepat yaitu 30 berdasarkan baris ketebalan 5 mm pada Tabel 2',
        score1Desc: 'Menyebut baris 5 mm tetapi angka keliru',
        score0Desc: 'Nilai salah atau kosong',
      },
      {
        id: 'satuan',
        aspectName: 'Ketepatan penulisan satuan (gram / g per meter)',
        maxScore: 4,
        score2Desc: 'Menyertakan satuan yang benar yaitu gram (g) atau gram per meter (g/m)',
        score1Desc: 'Menulis satuan kurang lengkap/ambigu',
        score0Desc: 'Tidak menuliskan satuan atau satuan salah',
      },
    ],
    maxScore: 8,
    explanation:
      'Pada Tabel 2 baris ketebalan pilinan 5 mm, kolom “Kebutuhan bahan per meter (g)” menunjukkan nilai 30 gram (30 g).',
  },

  // ================= STIMULUS 9 (No. 20 - 21) =================
  {
    number: 20,
    stimulusId: 9,
    type: 'pg',
    level: 'L1',
    domain: 'literasi',
    topic: 'Ergonomi Alat Kerja Perajin Karawo',
    prompt:
      'Mengapa Bu Hasna memakai bingkai penyangga kain yang tingginya dapat disetel dan lampu meja?',
    options: [
      {
        letter: 'A',
        text: 'Agar posisi duduk lebih tegak dan sulaman lebih rapi sekaligus mengurangi kelelahan punggung dan mata.',
      },
      { letter: 'B', text: 'Agar harga taplak dapat diturunkan hingga setara dengan taplak bordir mesin.' },
      { letter: 'C', text: 'Agar tahap mengiris benang tidak perlu dikerjakan lagi.' },
      { letter: 'D', text: 'Agar motif warisan dapat diganti dengan motif yang lebih modern.' },
      { letter: 'E', text: 'Agar pesanan wisatawan menjelang pameran daerah dapat digandakan.' },
    ],
    correctAnswer: 'A',
    maxScore: 2,
    explanation:
      'Dalam wawancara, Bu Hasna menyatakan bingkai penyangga dan lampu meja membuat posisi duduk lebih tegak, sulaman lebih rapi, dan mengurangi kelelahan punggung serta mata.',
  },
  {
    number: 21,
    stimulusId: 9,
    type: 'benar_salah',
    level: 'L3',
    domain: 'literasi',
    topic: 'Evaluasi Kredibilitas Sumber & Generalisasi Wawancara',
    prompt:
      'Nilailah isi wawancara dengan Bu Hasna. Tentukan apakah setiap pernyataan berikut Benar atau Salah!',
    statements: [
      {
        index: 1,
        text: 'Pernyataan Bu Hasna bahwa “semua orang pasti menyukai karawo” adalah generalisasi yang tidak didukung bukti memadai.',
        correct: 'B',
      },
      {
        index: 2,
        text: 'Karena narasumbernya perajin, isi wawancara dapat dipastikan bebas dari kepentingan pribadi.',
        correct: 'S',
      },
      {
        index: 3,
        text: 'Wawancara bernilai sebagai sumber pengalaman langsung tentang proses kerja, tetapi perlu dilengkapi data penjualan untuk menilai ukuran pasar.',
        correct: 'B',
      },
    ],
    maxScore: 2,
    explanation:
      '(1) Benar: hanya berdasar pelanggan setia tidak membuktikan seluruh masyarakat menyukai karawo. (2) Salah: narasumber pelaku usaha tetap berpotensi bias terhadap produknya sendiri. (3) Benar: pengalaman kerja akurat dari perajin, namun ukuran pasar butuh data penjualan/survei pasar.',
  },

  // ================= STIMULUS 10 (No. 22 - 23) =================
  {
    number: 22,
    stimulusId: 10,
    type: 'pg_kompleks',
    level: 'L2',
    domain: 'literasi',
    topic: 'Identifikasi Faktor Nilai Ekonomis Produk Kerajinan Lokal',
    instruction: 'Pilih tepat tiga jawaban yang benar!',
    prompt:
      'Pilih informasi dari wawancara yang mendukung nilai ekonomis produk karawo! Pilih tepat tiga jawaban yang benar!',
    options: [
      { letter: 'A', text: 'Pengerjaan manual satu taplak memerlukan sekitar 40 jam.' },
      { letter: 'B', text: 'Bu Hasna menggambar pola di kain sebagai tahap pertama pembuatan karawo.' },
      { letter: 'C', text: 'Motif warisan keluarga menjadi ciri khas yang menarik minat wisatawan.' },
      { letter: 'D', text: 'Variasi produk berupa tas kecil dan sarung bantal memperluas kelompok pembeli.' },
      { letter: 'E', text: 'Tahap mengiris benang dikerjakan sebelum tahap menyulam.' },
    ],
    correctAnswers: ['A', 'C', 'D'],
    maxScore: 3,
    explanation:
      'Nilai ekonomis (harga/daya tarik pasar/perluasan pembeli) didukung oleh waktu pengerjaan manual 40 jam yang membuat harga jual lebih tinggi (A), motif warisan yang menarik wisatawan (C), serta diversifikasi produk menjadi tas kecil & sarung bantal (D). Opsi B dan E hanya urutan teknis pembuatan.',
  },
  {
    number: 23,
    stimulusId: 10,
    type: 'benar_salah',
    level: 'L2',
    domain: 'literasi',
    topic: 'Regenerasi Perajin, Diversifikasi, dan Nilai Tambah Karya',
    prompt:
      'Berdasarkan wawancara dengan Bu Hasna, tentukan benar atau salah pernyataan berikut!',
    statements: [
      {
        index: 1,
        text: 'Pelatihan bagi anak muda di bengkel bertujuan utama meningkatkan penjualan kepada wisatawan.',
        correct: 'S',
      },
      {
        index: 2,
        text: 'Pembuatan tas kecil dan sarung bantal memperluas kelompok pembeli karawo.',
        correct: 'B',
      },
      {
        index: 3,
        text: 'Waktu pengerjaan manual yang panjang menjadi salah satu alasan harga taplak karawo lebih tinggi daripada taplak bordir mesin.',
        correct: 'B',
      },
    ],
    maxScore: 2,
    explanation:
      '(1) Salah: pelatihan anak muda bertujuan agar keterampilan menyulam karawo tidak berhenti pada generasi Bu Hasna (regenerasi/pelestarian). (2) Benar: pembelinya tidak hanya orang yang butuh taplak. (3) Benar: ~40 jam pengerjaan tangan membuat harganya lebih tinggi dari bordir mesin.',
  },

  // ================= STIMULUS 11 (No. 24 - 26) =================
  {
    number: 24,
    stimulusId: 11,
    type: 'pg',
    level: 'L2',
    domain: 'literasi',
    topic: 'Evaluasi Efektivitas Media Promosi Poster',
    prompt:
      'Perhatikan poster “Pekan Kriya Nusantara 2026”. Bagian poster yang paling kurang efektif untuk menyampaikan pesan kepada calon pengunjung adalah ....',
    options: [
      { letter: 'A', text: 'judul kegiatan yang ditulis dengan huruf paling besar.' },
      { letter: 'B', text: 'ilustrasi produk kerajinan yang diletakkan di bagian tengah poster.' },
      { letter: 'C', text: 'daftar zona pameran yang disusun berurutan ke bawah.' },
      { letter: 'D', text: 'warna cokelat tua pada judul yang kontras dengan latar.' },
      { letter: 'E', text: 'informasi tanggal dan tempat yang ditulis kecil dengan warna terang pada latar krem.' },
    ],
    correctAnswer: 'E',
    maxScore: 2,
    explanation:
      'Baris paling bawah pada poster yang memuat tanggal, lokasi, dan jam pelaksanaan ditulis dengan ukuran sangat kecil dan warna terang yang kontrasnya lemah terhadap latar krem sehingga sulit terbaca.',
  },
  {
    number: 25,
    stimulusId: 11,
    type: 'benar_salah',
    level: 'L1',
    domain: 'literasi',
    topic: 'Membaca Informasi Acara pada Poster Pameran',
    prompt:
      'Perhatikan poster “Pekan Kriya Nusantara 2026”. Tentukan apakah setiap pernyataan berikut Benar atau Salah!',
    statements: [
      {
        index: 1,
        text: 'Pelajar yang berseragam tidak dikenai biaya tiket masuk.',
        correct: 'B',
      },
      {
        index: 2,
        text: 'Workshop anyam dan sulam diselenggarakan pada hari pertama.',
        correct: 'S',
      },
      {
        index: 3,
        text: 'Kuota peserta workshop sebanyak 60 orang.',
        correct: 'S',
      },
    ],
    maxScore: 2,
    explanation:
      '(1) Benar: tertulis “Tiket: gratis bagi pelajar berseragam | Umum Rp10.000”. (2) Salah: workshop diselenggarakan pada Hari 2 (Minggu). (3) Salah: kuota peserta workshop tertulis 40 peserta, bukan 60.',
  },
  {
    number: 26,
    stimulusId: 11,
    type: 'uraian',
    level: 'L1',
    domain: 'literasi',
    topic: 'Ekstraksi Informasi Zona Pameran pada Poster',
    prompt: 'Berdasarkan poster, tuliskan nama zona pameran yang disediakan!',
    idealAnswer: [
      'Pada bagian ZONA PAMERAN di poster Pekan Kriya Nusantara 2026 disediakan empat zona:',
      '1. Zona Karawo',
      '2. Zona Anyaman Eceng Gondok',
      '3. Zona Tempurung Kelapa dan Klobot Jagung',
      '4. Zona Kerajinan Daerah Lain',
    ],
    alternativeAnswers: [
      'Menuliskan keempat nama zona pameran sesuai isi poster (urutan bebas) memperoleh skor penuh 8.',
    ],
    rubric: [
      {
        id: 'zona_1',
        aspectName: 'Menyebutkan Zona Karawo',
        maxScore: 2,
        score2Desc: 'Menyebutkan Zona Karawo dengan tepat',
        score1Desc: 'Menulis karawo tetapi kurang lengkap',
        score0Desc: 'Tidak disebutkan',
      },
      {
        id: 'zona_2',
        aspectName: 'Menyebutkan Zona Anyaman Eceng Gondok',
        maxScore: 2,
        score2Desc: 'Menyebutkan Zona Anyaman Eceng Gondok dengan tepat',
        score1Desc: 'Menyebutkan eceng gondok kurang lengkap',
        score0Desc: 'Tidak disebutkan',
      },
      {
        id: 'zona_3',
        aspectName: 'Menyebutkan Zona Tempurung Kelapa dan Klobot Jagung',
        maxScore: 2,
        score2Desc: 'Menyebutkan Zona Tempurung Kelapa dan Klobot Jagung secara lengkap',
        score1Desc: 'Hanya menyebut salah satu (tempurung kelapa atau klobot jagung saja)',
        score0Desc: 'Tidak disebutkan',
      },
      {
        id: 'zona_4',
        aspectName: 'Menyebutkan Zona Kerajinan Daerah Lain',
        maxScore: 2,
        score2Desc: 'Menyebutkan Zona Kerajinan Daerah Lain dengan tepat',
        score1Desc: 'Menyebutkan kerajinan daerah namun kurang tepat',
        score0Desc: 'Tidak disebutkan',
      },
    ],
    maxScore: 8,
    explanation:
      'Keempat zona pameran yang tercantum pada poster adalah: Zona Karawo, Zona Anyaman Eceng Gondok, Zona Tempurung Kelapa dan Klobot Jagung, serta Zona Kerajinan Daerah Lain.',
  },

  // ================= STIMULUS 12 (No. 27 - 28) =================
  {
    number: 27,
    stimulusId: 12,
    type: 'pg_kompleks',
    level: 'L1',
    domain: 'numerasi',
    topic: 'Perbandingan Skor Penilaian Produk Kerajinan Nusantara',
    instruction: 'Pilih tepat tiga jawaban yang benar!',
    prompt:
      'Pilih simpulan yang didukung oleh tabel hasil penilaian pengunjung! Pilih tepat tiga jawaban yang benar!',
    options: [
      {
        letter: 'A',
        text: 'Tas eceng gondok memperoleh skor kekuatan dan tampilan visual tertinggi di antara ketiga tas.',
      },
      {
        letter: 'B',
        text: 'Tas purun memperoleh skor kenyamanan tali tertinggi.',
      },
      {
        letter: 'C',
        text: 'Tas purun memperoleh skor tertinggi pada semua aspek penilaian.',
      },
      {
        letter: 'D',
        text: 'Di antara ketiga tas, skor kenyamanan tali terendah dimiliki tas eceng gondok.',
      },
      {
        letter: 'E',
        text: 'Tas lontar memperoleh skor kemudahan perawatan tertinggi.',
      },
    ],
    correctAnswers: ['A', 'B', 'D'],
    maxScore: 3,
    explanation:
      'A benar (kekuatan 4,1 dan visual 4,4 tertinggi). B benar (kenyamanan tali 4,2 tertinggi). C salah (pada kekuatan dan tampilan visual tas purun kalah dari tas eceng gondok). D benar (3,6 terendah dibanding 4,2 dan 3,9). E salah (tas lontar 3,4 justru terendah dalam kemudahan perawatan).',
  },
  {
    number: 28,
    stimulusId: 12,
    type: 'benar_salah',
    level: 'L3',
    domain: 'literasi',
    topic: 'Interpretasi Survei Persepsi Pengunjung vs Uji Teknis',
    prompt:
      'Gunakan tabel hasil penilaian pengunjung. Tentukan apakah setiap pernyataan berikut Benar atau Salah!',
    statements: [
      {
        index: 1,
        text: 'Penilaian antardaerah dapat dibandingkan karena ketiga tas dinilai dengan aspek dan skala yang sama.',
        correct: 'B',
      },
      {
        index: 2,
        text: 'Skor kekuatan 4,1 membuktikan bahwa tas eceng gondok menahan beban lebih berat daripada kedua tas lain pada uji laboratorium.',
        correct: 'S',
      },
      {
        index: 3,
        text: 'Hasil penilaian dapat dipakai perajin eceng gondok untuk memprioritaskan perbaikan kenyamanan tali.',
        correct: 'B',
      },
    ],
    maxScore: 2,
    explanation:
      '(1) Benar: keempat aspek dan skala 1–5 seragam untuk ketiga tas. (2) Salah: skor 4,1 berasal dari penilaian subjektif/persepsi 40 pengunjung pameran, bukan uji beban laboratorium. (3) Benar: kenyamanan tali (3,6) dan kemudahan perawatan (3,5) menjadi skor terendah tas eceng gondok sehingga layak diprioritaskan perbaikannya.',
  },

  // ================= STIMULUS 13 (No. 29 - 30) =================
  {
    number: 29,
    stimulusId: 13,
    type: 'pg',
    level: 'L2',
    domain: 'numerasi',
    topic: 'Perbandingan Rata-Rata dan Sebaran Data Uji Kekuatan Tali',
    prompt:
      'Perhatikan Tabel 1 (Bagian A). Pernyataan yang paling tepat tentang Tali Q dibandingkan Tali P adalah ....',
    options: [
      {
        letter: 'A',
        text: 'Rata-rata beban maksimum Tali Q 5 kg lebih besar daripada Tali P, dan hasil ujinya lebih seragam.',
      },
      {
        letter: 'B',
        text: 'Rata-rata beban maksimum Tali Q 5 kg lebih besar daripada Tali P, tetapi hasil ujinya lebih bervariasi.',
      },
      {
        letter: 'C',
        text: 'Rata-rata beban maksimum kedua tali sama, tetapi hasil uji Tali Q lebih seragam.',
      },
      {
        letter: 'D',
        text: 'Rata-rata beban maksimum Tali Q 12,5 kg dan jangkauan datanya sama dengan Tali P.',
      },
      {
        letter: 'E',
        text: 'Rata-rata beban maksimum Tali Q 10 kg lebih besar daripada Tali P, dan jangkauannya 16 kg.',
      },
    ],
    correctAnswer: 'A',
    maxScore: 2,
    explanation:
      'Tali P: (9+11+10+12+8)/5 = 50/5 = 10 kg dengan jangkauan 12 − 8 = 4 kg. Tali Q: (15+14+16+15+15)/5 = 75/5 = 15 kg (5 kg lebih besar) dengan jangkauan 16 − 14 = 2 kg (lebih sempit/seragam).',
  },
  {
    number: 30,
    stimulusId: 13,
    type: 'benar_salah',
    level: 'L2',
    domain: 'numerasi',
    topic: 'Perhitungan Harga Pokok Produksi, Laba, dan Struktur Biaya',
    prompt:
      'Gunakan Tabel 2 (Bagian B) dan aturan harga koperasi. Tentukan apakah setiap pernyataan berikut Benar atau Salah!',
    statements: [
      {
        index: 1,
        text: 'Biaya produksi satu tas adalah Rp100.000.',
        correct: 'B',
      },
      {
        index: 2,
        text: 'Harga jual satu tas yang ditetapkan koperasi adalah Rp135.000.',
        correct: 'B',
      },
      {
        index: 3,
        text: 'Biaya tenaga kerja membentuk 40% dari biaya produksi satu tas.',
        correct: 'S',
      },
    ],
    maxScore: 2,
    explanation:
      '(1) Benar: 9.000 + 4.000 + 11.000 + 6.000 + 60.000 + 10.000 = Rp100.000. (2) Benar: Rp100.000 + 35% × Rp100.000 = Rp135.000. (3) Salah: biaya tenaga kerja Rp60.000/Rp100.000 = 60%, bukan 40%.',
  },

  // ================= STIMULUS 14 (No. 31 - 32) =================
  {
    number: 31,
    stimulusId: 14,
    type: 'pg_kompleks',
    level: 'L2',
    domain: 'numerasi',
    topic: 'Analisis Grafik Penjualan Bulanan Usaha Kerajinan',
    instruction: 'Pilih tepat tiga jawaban yang benar!',
    prompt:
      'Perhatikan Grafik 1 (Bagian A). Pilih pernyataan yang benar! Pilih tepat tiga jawaban yang benar!',
    options: [
      { letter: 'A', text: 'Penjualan pada bulan Oktober lebih dari dua kali lipat penjualan bulan Juli.' },
      { letter: 'B', text: 'Rata-rata penjualan per bulan selama enam bulan adalah 38 tas.' },
      { letter: 'C', text: 'Penjualan bulan November lebih rendah daripada penjualan bulan Agustus.' },
      {
        letter: 'D',
        text: 'Penjualan tertinggi terjadi pada bulan Oktober, yaitu saat kelompok mengikuti bazar festival daerah.',
      },
      { letter: 'E', text: 'Penjualan naik 28 tas dari bulan September ke bulan Oktober.' },
    ],
    correctAnswers: ['B', 'D', 'E'],
    maxScore: 3,
    explanation:
      'Data penjualan: Jul 30, Agu 34, Sep 30, Okt 58, Nov 36, Des 40. A salah (58 < 2 × 30 = 60). B benar ((30+34+30+58+36+40)/6 = 228/6 = 38). C salah (Nov 36 > Agu 34). D benar (Okt 58 tertinggi saat bazar festival daerah). E benar (58 − 30 = 28 tas).',
  },
  {
    number: 32,
    stimulusId: 14,
    type: 'pg_kompleks',
    level: 'L3',
    domain: 'numerasi',
    topic: 'Geometri Desain Kemasan/Tas dan Estimasi Kebutuhan Bahan',
    instruction: 'Pilih tepat tiga jawaban yang benar!',
    prompt:
      'Rina ingin membuat tas serupa dengan tas standar (Bagian B), tetapi berukuran panjang 36 cm, lebar 12 cm, dan tinggi 30 cm. Pilih pernyataan yang benar! Pilih tepat tiga jawaban yang benar!',
    options: [
      { letter: 'A', text: 'Luas anyaman yang diperlukan tas Rina adalah 3.312 cm².' },
      { letter: 'B', text: 'Kapasitas tas Rina sekitar 10,8 liter.' },
      { letter: 'C', text: 'Luas anyaman tas Rina 44% lebih besar daripada luas anyaman tas standar.' },
      { letter: 'D', text: 'Tas Rina memerlukan sekitar 1,2 kg batang eceng gondok kering.' },
      { letter: 'E', text: 'Tas Rina memerlukan sekitar 0,86 kg batang eceng gondok kering.' },
    ],
    correctAnswers: ['A', 'C', 'E'],
    maxScore: 3,
    explanation:
      'Luas tas standar tanpa tutup = (30×10) + 2(30×25 + 10×25) = 300 + 2.000 = 2.300 cm². Luas tas Rina = (36×12) + 2(36×30 + 12×30) = 432 + 2.880 = 3.312 cm² (A benar). Volume = 36×12×30 = 12.960 cm³ = 12,96 liter (B salah). Perbandingan luas = 3.312 / 2.300 = 1,44 → 44% lebih besar (C benar). Kebutuhan bahan = 0,6 × 1,44 = 0,864 kg ≈ 0,86 kg (D salah, E benar).',
  },

  // ================= STIMULUS 15 (No. 33 - 35) =================
  {
    number: 33,
    stimulusId: 15,
    type: 'pg',
    level: 'L2',
    domain: 'numerasi',
    topic: 'Efisiensi Waktu Produksi dengan Alat Bantu (Jig)',
    prompt:
      'Berdasarkan Tabel 1 (Bagian A), berapa persen penurunan waktu pengerjaan satu mangkuk setelah Dani memakai jig?',
    options: [
      { letter: 'A', text: '15%' },
      { letter: 'B', text: '20%' },
      { letter: 'C', text: '43%' },
      { letter: 'D', text: '30%' },
      { letter: 'E', text: '70%' },
    ],
    correctAnswer: 'D',
    maxScore: 2,
    explanation:
      'Waktu berkurang dari 50 menit menjadi 35 menit (selisih 15 menit). Persentase penurunan = (15 / 50) × 100% = 30%.',
  },
  {
    number: 34,
    stimulusId: 15,
    type: 'benar_salah',
    level: 'L3',
    domain: 'numerasi',
    topic: 'Analisis Biaya Produksi dan Titik Impas (BEP)',
    prompt:
      'Dani menimbang apakah membeli jig masih menguntungkan. Gunakan data Bagian B. Tentukan apakah setiap pernyataan berikut Benar atau Salah!',
    statements: [
      {
        index: 1,
        text: 'Total biaya untuk membuat x mangkuk dapat dinyatakan dengan model C = 600.000 + 8.000x (dalam rupiah).',
        correct: 'B',
      },
      {
        index: 2,
        text: 'Pendapatan Dani sama dengan total biaya (impas) ketika ia menjual 50 mangkuk.',
        correct: 'B',
      },
      {
        index: 3,
        text: 'Jika Dani hanya menjual 40 mangkuk, ia sudah memperoleh laba karena harga jual per mangkuk lebih besar daripada biaya bahan per mangkuk.',
        correct: 'S',
      },
    ],
    maxScore: 2,
    explanation:
      '(1) Benar: biaya tetap Rp600.000 + biaya variabel Rp8.000 per mangkuk → C = 600.000 + 8.000x. (2) Benar: BEP saat 20.000x = 600.000 + 8.000x → 12.000x = 600.000 → x = 50 mangkuk. (3) Salah: pada 40 mangkuk, pendapatan Rp800.000 masih lebih kecil daripada total biaya Rp920.000 (rugi Rp120.000).',
  },
  {
    number: 35,
    stimulusId: 15,
    type: 'benar_salah',
    level: 'L3',
    domain: 'numerasi',
    topic: 'Interpretasi Survei Pasar dan Segmentasi Konsumen',
    prompt:
      'Dani berencana hanya memproduksi desain yang paling banyak dipilih. Gunakan Tabel 2 (Bagian C). Tentukan apakah setiap pernyataan berikut Benar atau Salah!',
    statements: [
      {
        index: 1,
        text: 'Desain B dipilih oleh kurang dari separuh responden.',
        correct: 'B',
      },
      {
        index: 2,
        text: 'Di antara wisatawan, Desain B paling banyak dipilih, tetapi karena hanya 10 wisatawan, kesimpulan untuk seluruh wisatawan masih lemah.',
        correct: 'B',
      },
      {
        index: 3,
        text: 'Dani tepat jika hanya memproduksi Desain B karena Desain B paling banyak dipilih pada setiap kelompok responden.',
        correct: 'S',
      },
    ],
    maxScore: 2,
    explanation:
      '(1) Benar: Desain B dipilih 14 dari 40 responden (35% < 50%). (2) Benar: 6 dari 10 wisatawan memilih Desain B, namun ukuran sampel 10 wisatawan kecil untuk menyimpulkan seluruh populasi wisatawan. (3) Salah: pada kelompok siswa (30 orang), Desain A paling banyak dipilih (12 orang vs B hanya 8 orang), sehingga Desain B bukan pilihan terbanyak di setiap kelompok.',
  },
];
