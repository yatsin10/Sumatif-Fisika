import { ExamQuestion, Stimulus } from '../types/exam';

export const ESSAY_NUMBERS_PKWU_XI = [3, 6, 11] as const;

export const STIMULI_PKWU_XI: Stimulus[] = [
  {
    id: 1,
    title: 'Stimulus L1 — Catatan Malam Salsa',
    questionRange: 'Nomor 1–3',
    paragraphs: [
      'Sepulang sekolah, Salsa duduk di teras rumah neneknya di tepi Danau Limboto. Di halaman, Nenek menjemur tumpukan batang eceng gondok yang dikumpulkan warga dari tepi danau. Minggu ini guru PKWU meminta setiap murid memilih satu ide usaha kerajinan untuk dijadikan proposal.',
      '“Nek, kalau eceng gondok ini kuanyam menjadi tas besar, apakah akan laku?” tanya Salsa.',
      '“Menganyam sudah Nenek ajarkan sejak kamu kecil, jadi tanganmu terbiasa,” jawab Nenek sambil membolak-balik batang kering. “Tetapi waktumu hanya sepulang sekolah dan akhir pekan. Satu tas besar baru selesai dalam tiga hari.”',
      'Salsa menghitung tabungannya. Uang Rp600.000 hasil menabung setahun cukup untuk membeli bahan dan perlengkapan awal, tetapi ia tidak ingin menghabiskannya sekaligus. Ia juga teringat unggahan sepupunya, Rian, tentang dompet anyaman mini yang habis terjual dalam satu pameran sekolah.',
      'Malam itu Salsa menulis di buku catatannya: “Bahan baku ada di sekitar rumah dan hampir tidak perlu dibeli. Aku bisa menganyam, dan Nenek mau membantu. Peralatanku hanya gunting, pisau kecil, dan lem. Teman-temanku sering membawa dompet kecil, tetapi hampir tidak ada yang membawa tas anyaman besar.” Ia mencoret tulisan “tas besar”, menggantinya dengan “dompet anyaman mini”, lalu menambahkan catatan kecil: “Tas besar menyusul setelah ada pelanggan tetap.”',
    ],
    note: 'Cerita fiktif untuk keperluan asesmen.',
  },
  {
    id: 2,
    title: 'Stimulus L2 — Uji Coba Tim Anyam Tomini',
    questionRange: 'Nomor 4–6',
    paragraphs: [
      'Tim Anyam Tomini mendapat pesanan 40 tempat pensil eceng gondok untuk sebuah pameran sekolah yang tinggal enam hari lagi. Bu Rahma, pembina tim, meminta mereka memilih cara pengeringan batang eceng gondok berdasarkan percobaan, bukan perkiraan.',
      'Dewi, Fikri, dan Arman menyiapkan tiga perlakuan, masing-masing dengan 20 batang berukuran sama. Perlakuan A dijemur langsung di bawah matahari. Perlakuan B diangin-anginkan di tempat teduh. Perlakuan C dijemur satu hari, lalu karena hujan turun, batangnya dimasukkan ke kantong plastik tertutup dan disimpan di sudut ruangan. Setelah dianyam sederhana, Arman mencatat hasilnya (Tabel 1).',
      '“Pakai A saja,” kata Fikri. “Dua hari, pesanan pasti terkejar.” Dewi menggeleng. “Retaknya tiga kali lebih banyak daripada B, padahal pelanggan ingin tempat pensil yang rapi.” Arman menimbang sambil menunjuk catatannya. “Kita baru menguji satu kali dengan 20 batang per perlakuan. Aku belum yakin hasilnya sama kalau cuacanya berbeda.” Bu Rahma tersenyum. “Bagus. Kesimpulan ilmiah harus sebanding dengan datanya.”',
    ],
    table: {
      caption: 'Tabel 1. Catatan hasil percobaan Tim Anyam Tomini (data simulasi)',
      headers: [
        'Perlakuan',
        'Waktu hingga batang siap dianyam',
        'Batang retak saat dianyam (dari 20)',
        'Batang berjamur (dari 20)',
        'Keterangan warna dan kondisi',
      ],
      rows: [
        ['A. Jemur langsung', '2 hari', 6, 0, 'Warna lebih gelap, sebagian belang'],
        ['B. Angin-angin di tempat teduh', '5 hari', 2, 0, 'Warna merata'],
        [
          'C. Jemur 1 hari, lalu disimpan dalam plastik tertutup',
          'Tidak tercatat (disimpan sebelum kering)',
          3,
          9,
          'Bercak putih kehijauan pada sebagian batang',
        ],
      ],
    },
    note: 'Cerita fiktif; data simulasi untuk keperluan asesmen.',
  },
  {
    id: 3,
    title: 'Stimulus L3 — Lembar Rencana Usaha Dompet Anyam Rahmat',
    questionRange: 'Nomor 7–8',
    paragraphs: [
      'Rahmat, siswa kelas XI, berencana menjual dompet anyaman eceng gondok sebagai usaha sampingan. Berikut ringkasan catatan perencanaannya.',
      'Catatan 1. Kondisi diri dan lingkungan:',
    ],
    extraLines: [
      'Rahmat mampu menganyam dan merapikan hasil anyaman, serta memiliki tabungan Rp750.000 untuk modal awal.',
      'Ia dapat membuat sekitar 6 dompet per minggu di luar jam sekolah.',
      'Eceng gondok kering dapat dibeli dari pengepul di desa tetangga.',
      'Sebuah toko oleh-oleh di kota bersedia menerima produk titipan dengan sistem bagi hasil.',
      'Di pasar daring terdapat tiga penjual dompet serupa dengan harga Rp30.000 sampai Rp45.000.',
      'Catatan 2. Harga jual. Rahmat berencana menjual dompetnya Rp35.000 per buah. Ia menulis: “Harga ini lebih rendah daripada harga pesaing termahal dan jauh di atas biaya bahan, jadi pasti untung.”',
    ],
    table: {
      caption: 'Tabel 1. Bahan untuk satu dompet',
      headers: ['Bahan', 'Fungsi', 'Biaya per dompet'],
      rows: [
        ['Eceng gondok kering', 'Bahan utama anyaman', 'Rp3.000'],
        ['Kain pelapis', 'Melapisi bagian dalam dompet', 'Rp5.000'],
        ['Resleting', 'Penutup dompet', 'Rp3.000'],
        ['Lem', 'Merekatkan anyaman dan kain', 'Rp1.500'],
        ['Pernis berbasis air', 'Melapisi permukaan anyaman agar tahan lembap dan jamur', 'Rp2.000'],
        ['Jumlah biaya bahan', '—', 'Rp14.500'],
      ],
    },
    note: 'Data simulasi untuk keperluan asesmen.',
  },
  {
    id: 4,
    title: 'Stimulus L4 — Laporan Uji Kemasan Ramah Lingkungan',
    questionRange: 'Nomor 9–11',
    paragraphs: [
      'Latar belakang. Produk kerajinan yang dikirim ke luar daerah sering rusak di perjalanan. Plastik gelembung melindungi dengan baik, tetapi menambah sampah plastik. Sekelompok murid ingin mengetahui apakah limbah pertanian di sekitar sekolah dapat menjadi pengganti.',
      'Metode. Tiga bahan pengisi masing-masing dipakai untuk membungkus 10 tempat lilin tempurung kelapa yang identik. Setiap kotak dijatuhkan satu kali dari ketinggian 1 meter ke lantai semen, lalu produk di dalamnya diperiksa.',
    ],
    table: {
      caption: 'Tabel 1. Hasil uji jatuh dan keterangan bahan (data simulasi)',
      headers: ['Bahan pengisi', 'Produk rusak (dari 10)', 'Biaya per kemasan', 'Asal bahan'],
      rows: [
        ['Klobot jagung kering', 3, 'Rp500', 'Limbah pertanian jagung dari petani sekitar sekolah'],
        ['Sabut kelapa', 1, 'Rp300', 'Limbah pengolahan kelapa dari pengolah sekitar sekolah'],
        ['Plastik gelembung', 1, 'Rp1.200', 'Dibeli dari toko; berbahan plastik sintetis'],
      ],
    },
    extraLines: [
      'Kesimpulan kelompok. “Sabut kelapa adalah kemasan terbaik karena produk yang rusak paling sedikit dan harganya murah.”',
    ],
    note: 'Laporan fiktif; data simulasi untuk keperluan asesmen.',
  },
  {
    id: 5,
    title: 'Stimulus L5 — Menjaga Benang Karawo Tetap Menyala',
    questionRange: 'Nomor 12–14',
    paragraphs: [
      'Kutipan wawancara berikut dengan Ibu Mariam, perajin sekaligus pemilik sanggar sulaman karawo di Gorontalo.',
      'Wartawan: Apa tantangan terbesar usaha karawo Ibu saat ini?',
      'Ibu Mariam: Regenerasi. Menyulam karawo itu menuntut ketelitian; selembar saputangan bisa selesai berhari-hari. Anak muda sering mundur karena penghasilan harian tampak kecil dibandingkan pekerjaan lain.',
      'Wartawan: Bagaimana sanggar bertahan?',
      'Ibu Mariam: Kami mengubah produknya. Dulu kami hanya membuat taplak dan baju adat. Sekarang kami juga membuat tas kain, sarung bantal, dan hiasan dinding bermotif karawo dalam ukuran lebih kecil. Barang kecil lebih cepat selesai dan harganya terjangkau, jadi pembelinya bertambah, terutama wisatawan.',
      'Wartawan: Bagaimana dengan pemasarannya?',
      'Ibu Mariam: Dulu kami menunggu pembeli datang ke sanggar. Dua tahun terakhir kami memotret produk dan menjualnya lewat media sosial. Pesanan dari luar daerah bertambah, tetapi mereka sering menawar karena membandingkannya dengan sulaman mesin yang jauh lebih murah.',
      'Wartawan: Apa pesan Ibu?',
      'Ibu Mariam: Motif karawo itu identitas kami. Bentuk produknya boleh dimodernkan, tetapi jangan sampai keasliannya hilang.',
    ],
    note: 'Wawancara fiktif untuk keperluan asesmen.',
  },
  {
    id: 6,
    title: 'Stimulus L6 — Survei Minat Cendera Mata Pengunjung Festival',
    questionRange: 'Nomor 15–17',
    paragraphs: [
      'Panitia sebuah festival budaya di Gorontalo menanyai 120 pengunjung pada hari terakhir acara tentang minat mereka terhadap cendera mata kerajinan lokal. Kuesioner dibagikan kepada pengunjung yang melewati stan utama pada pukul 16.00 sampai 18.00. Seluruh angka berikut adalah data simulasi.',
    ],
    table: {
      caption: 'Tabel 1. Jenis kerajinan yang paling diminati (setiap responden memilih satu)',
      headers: ['Jenis kerajinan', 'Jumlah responden', 'Keterangan'],
      rows: [
        ['Sulaman karawo (aksesori kecil)', 42, 'Gantungan kunci, dompet, pembatas buku'],
        ['Anyaman eceng gondok atau pandan', 30, 'Tempat pensil, dompet, keranjang kecil'],
        ['Kerajinan tempurung kelapa', 18, 'Tempat lilin, mangkuk kecil'],
        ['Kupiah keranjang mini', 12, 'Cendera mata gantung'],
        ['Lainnya', 18, '—'],
      ],
    },
    extraTable: {
      caption: 'Tabel 2. Harga tertinggi yang bersedia dibayar untuk satu cendera mata',
      headers: ['Rentang harga', 'Jumlah responden'],
      rows: [
        ['Rp25.000 atau kurang', 54],
        ['Rp25.001 sampai Rp50.000', 48],
        ['Lebih dari Rp50.000', 18],
      ],
    },
    extraLines: [
      'Keterangan tambahan. Dari 120 responden, 66 orang membeli sedikitnya satu produk. Sebanyak 54 orang lainnya tidak membeli dengan alasan utama: tidak menemukan produk yang sesuai kebutuhan (24 orang), harga dianggap mahal (18 orang), dan tidak tahu lokasi penjual (12 orang).',
    ],
    note: 'Data simulasi untuk keperluan asesmen.',
  },
  {
    id: 7,
    title: 'Stimulus L7 — Tawaran dari Toko Oleh-oleh',
    questionRange: 'Nomor 18–19',
    paragraphs: [
      'Dimas, siswa kelas XI, menyulam gantungan kunci karawo di sela waktu belajarnya. Suatu sore di bazar sekolah, Bu Hesti, pemilik toko oleh-oleh di pusat kota, menghampiri stan kecilnya. “Gantungan kuncimu rapi,” kata Bu Hesti. “Saya mau pesan 50 buah untuk dijual menjelang libur sekolah, dua minggu lagi. Harganya Rp8.000 per buah, ya.”',
      'Dimas senang, tetapi segera menghitung dalam hati. Satu gantungan kunci memerlukan sekitar satu jam menyulam, sedangkan ia hanya bisa menyulam dua jam setiap malam. Benang, kain dasar, dan cincin kuncinya pun harus ia beli sendiri dengan uang sakunya.',
      '“Boleh saya pikirkan dulu, Bu?” jawab Dimas. Malam itu ia bercerita kepada ibunya. “Jangan langsung menolak, jangan pula langsung menerima semuanya,” kata Ibu. “Kamu bisa menawarkan jumlah yang sanggup kamu kerjakan dengan mutu yang sama baiknya.”',
      'Keesokan harinya Dimas menghubungi Bu Hesti. “Saya sanggup 24 buah untuk tahap pertama, Bu. Sisanya menyusul setelah ujian selesai. Apakah Ibu setuju?”',
    ],
    note: 'Cerita fiktif untuk keperluan asesmen.',
  },
  {
    id: 8,
    title: 'Stimulus L8 — Pengumuman Bazar Wirausaha Pelajar “Pasar Karya Remaja”',
    questionRange: 'Nomor 20–22',
    paragraphs: [
      'Panitia “Pasar Karya Remaja” mengundang kelompok wirausaha pelajar SMA dan SMK untuk membuka stan pada bazar akhir pekan di lapangan kecamatan. Pendaftaran ditutup pada hari Jumat sebelum acara.',
      'Tiga stan dengan nilai tertinggi memperoleh dana pembinaan usaha. Peserta yang menjual produk di luar ketentuan tidak dinilai.',
    ],
    table: {
      caption: 'Tabel 1. Ketentuan peserta',
      headers: ['Hal', 'Ketentuan'],
      rows: [
        ['Biaya stan', 'Rp25.000 per kelompok untuk dua hari'],
        ['Jumlah stan', '20 stan, diberikan menurut urutan pendaftaran'],
        ['Produk', 'Kerajinan buatan sendiri yang memanfaatkan bahan lokal'],
        ['Kemasan', 'Dilarang memakai plastik sekali pakai'],
        ['Label', 'Setiap produk memuat nama usaha dan bahan yang dipakai'],
      ],
    },
    extraTable: {
      caption: 'Tabel 2. Kriteria penilaian juri',
      headers: ['Kriteria', 'Bobot nilai (dari 100)'],
      rows: [
        ['Kreativitas desain', 30],
        ['Kualitas pengerjaan', 25],
        ['Kemasan ramah lingkungan', 20],
        ['Kisah budaya atau asal bahan produk', 15],
        ['Pelayanan kepada pembeli', 10],
      ],
    },
    note: 'Pengumuman fiktif; data simulasi untuk keperluan asesmen.',
  },
  {
    id: 9,
    title: 'Stimulus L9 — Eceng Gondok: Masalah sekaligus Bahan Baku',
    questionRange: 'Nomor 23–25',
    paragraphs: [
      'Eceng gondok adalah tumbuhan air yang berkembang biak sangat cepat. Di banyak danau, tumbuhan ini menutupi permukaan air sehingga cahaya matahari yang masuk ke dalam air berkurang dan lalu lintas perahu nelayan terhambat.',
      'Batang eceng gondok berongga dan berserat. Setelah dikeringkan, batang itu dapat dianyam menjadi tempat pensil, keranjang, dan tas. Karena bahan bakunya tumbuh di lingkungan sekitar, pengrajin tidak perlu membeli bahan dari tempat yang jauh.',
      'Sebuah kelompok pengrajin di desa danau (fiktif) mencatat bahwa mereka memanfaatkan sekitar 2 ton eceng gondok basah per bulan. Petugas desa memperkirakan eceng gondok di perairan desa itu bertambah sekitar 20 ton per bulan. Kelompok itu juga menemukan bahwa batang yang dipanen dari air yang tercemar limbah rumah tangga lebih sering berbau dan berjamur setelah dikeringkan.',
      'Seorang peneliti (fiktif) berpendapat bahwa pemanfaatan untuk kerajinan perlu dipadukan dengan pemanenan rutin dan pengendalian limbah, agar masalah di danau tidak hanya dipindahkan, tetapi benar-benar berkurang.',
    ],
    note: 'Artikel fiktif; data simulasi untuk keperluan asesmen.',
  },
  {
    id: 10,
    title: 'Stimulus N1 — Usaha Tas Anyam “Sinar Limboto”',
    questionRange: 'Nomor 26–28',
    paragraphs: [
      'Rina dan kelompoknya menjalankan usaha tas anyam eceng gondok selama tiga bulan. Mereka mencatat data biaya dan penjualan berikut.',
      'Selain biaya per tas (Tabel 1), kelompok menanggung biaya tetap Rp500.000 setiap bulan (penyusutan alat, listrik, dan promosi). Biaya ini sama besar berapa pun jumlah tas yang dibuat. Harga jual satu tas adalah Rp40.000. Semua tas yang dibuat pada bulan itu terjual (Tabel 2).',
    ],
    table: {
      caption: 'Tabel 1. Biaya yang dikeluarkan untuk membuat satu tas',
      headers: ['Komponen biaya per tas', 'Biaya'],
      rows: [
        ['Eceng gondok kering', 'Rp5.000'],
        ['Kain pelapis dan resleting', 'Rp6.000'],
        ['Tali dan lem', 'Rp3.000'],
        ['Pernis', 'Rp2.000'],
        ['Upah perajin pembantu', 'Rp4.000'],
      ],
    },
    extraTable: {
      caption: 'Tabel 2. Banyak tas yang terjual',
      headers: ['Bulan', 'Banyak tas terjual'],
      rows: [
        ['Agustus', 24],
        ['September', 30],
        ['Oktober', 36],
      ],
    },
    note: 'Data simulasi untuk keperluan asesmen.',
  },
  {
    id: 11,
    title: 'Stimulus N2 — Uji Kekuatan Anyaman dan Rancangan Keranjang',
    questionRange: 'Nomor 29–30',
    paragraphs: [
      'Bagian A. Bengkel kerja sekolah menguji dua pola anyaman eceng gondok. Dari setiap pola dibuat enam sampel berukuran sama. Setiap sampel diberi beban bertahap hingga anyaman putus. Beban maksimum yang masih ditahan dicatat sebagai kekuatan sampel (Tabel 1 dan Grafik 1).',
      'Bagian B. Bengkel merancang keranjang penyimpanan berbentuk tabung tanpa tutup (Gambar 1). Diameter keranjang 30 cm dan tingginya 40 cm. Dinding dan alas keranjang dibuat dari lembar anyaman berukuran 100 cm × 50 cm. Gunakan π = 3,14 dan 1 liter = 1.000 cm³.',
    ],
    table: {
      caption: 'Tabel 1. Kekuatan sampel anyaman (kg)',
      headers: ['Pola anyaman', 'Sampel 1', 'Sampel 2', 'Sampel 3', 'Sampel 4', 'Sampel 5', 'Sampel 6'],
      rows: [
        ['Pola Silang', 19, 20, 21, 20, 19, 21],
        ['Pola Kepang', 12, 28, 16, 24, 14, 26],
      ],
    },
    visualType: 'pkwu_xi_stimulus_11_weave_and_cylinder',
    note: 'Data simulasi untuk keperluan asesmen.',
  },
];

export const STIMULUS_MAP_PKWU_XI: Record<number, Stimulus> = STIMULI_PKWU_XI.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<number, Stimulus>
);

export const QUESTIONS_PKWU_XI: ExamQuestion[] = [
  // ================= STIMULUS L1 (No. 1 - 3) =================
  {
    number: 1,
    stimulusId: 1,
    type: 'pg',
    level: 'L1',
    domain: 'literasi',
    topic: 'Evaluasi Bukti Peluang Pasar pada Perencanaan Usaha',
    prompt:
      'Dalam catatannya, Salsa menulis, “Teman-temanku sering membawa dompet kecil, tetapi hampir tidak ada yang membawa tas anyaman besar.” Pernyataan tersebut paling tepat dinilai sebagai ....',
    options: [
      { letter: 'A', text: 'fakta yang sudah terbukti melalui survei terhadap seluruh siswa di sekolah Salsa.' },
      { letter: 'B', text: 'bukti yang paling kuat karena ditulis sendiri oleh Salsa dalam buku catatannya.' },
      {
        letter: 'C',
        text: 'pengamatan awal yang berguna, tetapi belum cukup sebagai bukti permintaan karena hanya berasal dari teman-temannya.',
      },
      {
        letter: 'D',
        text: 'pendapat pribadi yang tidak boleh dipertimbangkan sama sekali dalam menyusun rencana usaha.',
      },
      { letter: 'E', text: 'data penjualan yang menunjukkan bahwa dompet mini lebih laku daripada tas besar.' },
    ],
    correctAnswer: 'C',
    maxScore: 2,
    explanation:
      'Observasi terhadap lingkungan pertemanan berguna sebagai petunjuk awal (pengamatan awal), namun belum mewakili permintaan pasar yang lebih luas karena belum melalui survei atau data penjualan terukur.',
  },
  {
    number: 2,
    stimulusId: 1,
    type: 'benar_salah',
    level: 'L2',
    domain: 'literasi',
    topic: 'Identifikasi Faktor Internal dan Eksternal Usaha',
    prompt:
      'Tentukan benar atau salah setiap pernyataan tentang pertimbangan Salsa berikut!',
    statements: [
      {
        index: 1,
        text: 'Ketersediaan eceng gondok di sekitar rumah merupakan faktor eksternal yang mendukung usaha Salsa.',
        correct: 'B',
      },
      {
        index: 2,
        text: 'Keterampilan menganyam yang dimiliki Salsa merupakan kelemahan internal yang harus ia atasi terlebih dahulu.',
        correct: 'S',
      },
      {
        index: 3,
        text: 'Pilihan dompet mini mempertimbangkan keterbatasan waktu Salsa dan kebiasaan teman sebaya sebagai calon pembeli.',
        correct: 'B',
      },
    ],
    maxScore: 3,
    explanation:
      '(1) Benar: ketersediaan bahan baku di lingkungan sekitar adalah faktor eksternal pendukung (peluang/sumber daya luar). (2) Salah: Salsa sudah terbiasa menganyam sejak kecil sehingga menjadi kekuatan internal, bukan kelemahan. (3) Benar: Salsa hanya punya waktu sepulang sekolah/akhir pekan dan teman-temannya sering memakai dompet kecil.',
  },
  {
    number: 3,
    stimulusId: 1,
    type: 'uraian',
    level: 'L1',
    domain: 'literasi',
    topic: 'Pengambilan Keputusan Produk Berdasarkan Kondisi Diri & Pasar',
    prompt:
      'Tuliskan dua alasan Salsa mengganti ide “tas besar” dengan “dompet anyaman mini” yang dinyatakan dalam cerita.',
    idealAnswer: [
      '1. Keterbatasan waktu produksi: Salsa hanya punya waktu sepulang sekolah dan akhir pekan, sedangkan satu tas besar baru selesai dalam tiga hari sehingga dompet mini lebih realistis dikerjakan (dan tidak menghabiskan modal tabungan Rp600.000 sekaligus).',
      '2. Kebiasaan calon pembeli dan peluang laku: teman-temannya sering membawa dompet kecil tetapi hampir tidak ada yang membawa tas anyaman besar, ditambah informasi Rian bahwa dompet anyaman mini habis terjual dalam satu pameran sekolah.',
    ],
    alternativeAnswers: [
      'Alasan pertama terkait waktu pembuatan yang terbatas (tas besar 3 hari, sekolah/akhir pekan) dan/atau efisiensi modal; alasan kedua terkait kebiasaan teman memakai dompet kecil dan/atau bukti penjualan dompet mini sepupunya (Rian) di pameran.',
    ],
    rubric: [
      {
        id: 'alasan_1',
        aspectName: 'Alasan pertama berbasis cerita (keterbatasan waktu / skala produksi / modal)',
        maxScore: 4,
        score2Desc: 'Menjelaskan keterbatasan waktu Salsa (sepulang sekolah & akhir pekan; tas besar 3 hari) dan/atau kehati-hatian menjaga tabungan Rp600.000 secara tepat sesuai cerita',
        score1Desc: 'Menyebut waktu atau modal secara singkat tanpa rincian cerita',
        score0Desc: 'Tidak relevan atau kosong',
      },
      {
        id: 'alasan_2',
        aspectName: 'Alasan kedua berbasis cerita (kebiasaan calon pembeli / peluang laku dompet mini)',
        maxScore: 4,
        score2Desc: 'Menjelaskan teman-teman sering membawa dompet kecil (jarang membawa tas anyaman besar) dan/atau dompet mini Rian habis terjual di pameran sekolah',
        score1Desc: 'Menyebut dompet lebih diminati tanpa merujuk fakta cerita',
        score0Desc: 'Tidak relevan atau kosong',
      },
      {
        id: 'kejelasan',
        aspectName: 'Kejelasan dan kesesuaian dua alasan dengan isi cerita',
        maxScore: 1,
        score2Desc: 'Kedua alasan ditulis jelas, berbeda, dan akurat sesuai Stimulus L1',
        score1Desc: 'Hanya menuliskan satu alasan yang jelas',
        score0Desc: 'Tidak ada alasan yang sesuai',
      },
    ],
    maxScore: 9,
    explanation:
      'Salsa beralih ke dompet anyaman mini karena: (1) waktunya terbatas (sepulang sekolah dan akhir pekan, padahal tas besar butuh 3 hari), serta tidak ingin menghabiskan modal tabungan Rp600.000 sekaligus; (2) teman-temannya sering memakai dompet kecil (bukan tas anyaman besar) dan pengalaman Rian menunjukkan dompet mini habis terjual di pameran.',
  },

  // ================= STIMULUS L2 (No. 4 - 6) =================
  {
    number: 4,
    stimulusId: 2,
    type: 'pg',
    level: 'L1',
    domain: 'literasi',
    topic: 'Ekstraksi Data Percobaan Pengeringan Bahan Alam',
    prompt:
      'Berdasarkan Tabel 1, perlakuan manakah yang menyebabkan batang berjamur, dan berapa batang yang terdampak?',
    options: [
      { letter: 'A', text: 'Perlakuan A, 6 batang' },
      { letter: 'B', text: 'Perlakuan B, 2 batang' },
      { letter: 'C', text: 'Perlakuan C, 3 batang' },
      { letter: 'D', text: 'Perlakuan C, 9 batang' },
      { letter: 'E', text: 'Perlakuan A dan C, 15 batang' },
    ],
    correctAnswer: 'D',
    maxScore: 2,
    explanation:
      'Pada Tabel 1 kolom “Batang berjamur (dari 20)”, hanya Perlakuan C yang mengalami jamur sebanyak 9 batang (dengan bercak putih kehijauan), sedangkan A dan B bernilai 0.',
  },
  {
    number: 5,
    stimulusId: 2,
    type: 'benar_salah',
    level: 'L3',
    domain: 'literasi',
    topic: 'Evaluasi Pengambilan Keputusan Berbasis Data Uji Coba',
    prompt:
      'Nilailah dasar keputusan Tim Anyam Tomini. Tentukan benar atau salah setiap pernyataan berikut berdasarkan cerita dan Tabel 1!',
    statements: [
      {
        index: 1,
        text: 'Alasan Fikri memilih perlakuan A hanya mempertimbangkan kecepatan pengeringan dan belum mempertimbangkan jumlah batang yang retak.',
        correct: 'B',
      },
      {
        index: 2,
        text: 'Keraguan Arman terhadap hasil percobaan beralasan karena percobaan baru dilakukan satu kali dengan 20 batang pada setiap perlakuan.',
        correct: 'B',
      },
      {
        index: 3,
        text: 'Tabel 1 sudah cukup untuk menyimpulkan bahwa perlakuan C paling baik karena batang yang retak hanya 3.',
        correct: 'S',
      },
    ],
    maxScore: 3,
    explanation:
      '(1) Benar: Fikri hanya melihat waktu 2 hari agar pesanan terkejar tanpa memperhitungkan 6 batang retak dan warna belang. (2) Benar: uji coba baru satu kali ulangan dalam satu kondisi cuaca. (3) Salah: Perlakuan C justru paling buruk karena 9 dari 20 batang berjamur dan belum kering.',
  },
  {
    number: 6,
    stimulusId: 2,
    type: 'uraian',
    level: 'L2',
    domain: 'numerasi',
    topic: 'Analisis Hubungan Lama Pengeringan dan Kerusakan Bahan',
    prompt:
      'Berdasarkan Tabel 1, jelaskan hubungan antara lama pengeringan dan jumlah batang yang retak pada perlakuan A dan perlakuan B.',
    idealAnswer: [
      '1. Pada Perlakuan A (jemur langsung), batang kering dalam waktu lebih singkat (2 hari), tetapi menghasilkan jumlah batang retak lebih banyak, yaitu 6 batang dari 20.',
      '2. Pada Perlakuan B (angin-angin di tempat teduh), waktu pengeringan lebih lama (5 hari), dan menghasilkan jumlah batang retak jauh lebih sedikit, yaitu 2 batang dari 20 (sepertiga dari perlakuan A).',
      '3. Jadi, antara lama pengeringan pada Perlakuan A dan B terdapat hubungan berlawanan: semakin cepat/singkat waktu pengeringan langsung di bawah terik, semakin banyak batang yang retak; sebaliknya pengeringan lebih lama dan bertahap di tempat teduh menghasilkan batang yang jauh lebih sedikit retak.',
    ],
    alternativeAnswers: [
      'Menjelaskan perbandingan waktu (2 hari vs 5 hari) dan jumlah retak (6 batang vs 2 batang) serta menyimpulkan pengeringan lebih lama/bertahap menghasilkan kerusakan retak lebih sedikit diterima penuh.',
    ],
    rubric: [
      {
        id: 'data_perlakuan_a',
        aspectName: 'Ketepatan data Perlakuan A (lama pengeringan & jumlah retak)',
        maxScore: 3,
        score2Desc: 'Menyebutkan Perlakuan A memerlukan 2 hari dengan 6 batang retak (dari 20)',
        score1Desc: 'Hanya menyebut salah satu (waktu atau jumlah retak A saja)',
        score0Desc: 'Data Perlakuan A salah atau tidak ada',
      },
      {
        id: 'data_perlakuan_b',
        aspectName: 'Ketepatan data Perlakuan B (lama pengeringan & jumlah retak)',
        maxScore: 3,
        score2Desc: 'Menyebutkan Perlakuan B memerlukan 5 hari dengan 2 batang retak (dari 20)',
        score1Desc: 'Hanya menyebut salah satu (waktu atau jumlah retak B saja)',
        score0Desc: 'Data Perlakuan B salah atau tidak ada',
      },
      {
        id: 'hubungan_keduanya',
        aspectName: 'Penjelasan hubungan antara lama pengeringan dan jumlah batang retak',
        maxScore: 3,
        score2Desc: 'Menjelaskan hubungan berbanding terbalik: semakin lama/perlahan pengeringan (B dibanding A), semakin sedikit batang yang retak (2 vs 6)',
        score1Desc: 'Menyatakan B lebih baik tanpa merumuskan hubungan lama pengeringan vs jumlah retak',
        score0Desc: 'Penjelasan hubungan keliru atau kosong',
      },
    ],
    maxScore: 9,
    explanation:
      'Pada Tabel 1, Perlakuan A hanya butuh 2 hari namun menghasilkan 6 batang retak, sedangkan Perlakuan B butuh 5 hari dengan hanya 2 batang retak. Semakin lama dan bertahap pengeringannya (A ke B), semakin sedikit batang yang retak.',
  },

  // ================= STIMULUS L3 (No. 7 - 8) =================
  {
    number: 7,
    stimulusId: 3,
    type: 'pg_kompleks',
    level: 'L2',
    domain: 'literasi',
    topic: 'Klasifikasi Potensi Internal dan Eksternal Wirausaha',
    instruction: 'Pilih tepat tiga jawaban yang benar!',
    prompt:
      'Rahmat sedang menganalisis potensi usahanya. Pilih tepat tiga pernyataan yang menggolongkan informasi dari Catatan 1 dengan benar!',
    options: [
      { letter: 'A', text: 'Tabungan Rp750.000 termasuk potensi eksternal.' },
      { letter: 'B', text: 'Kemampuan menganyam dan merapikan hasil anyaman termasuk potensi internal.' },
      { letter: 'C', text: 'Adanya tiga penjual dompet serupa di pasar daring termasuk potensi internal.' },
      { letter: 'D', text: 'Toko oleh-oleh yang bersedia menerima titipan produk termasuk potensi eksternal.' },
      { letter: 'E', text: 'Ketersediaan pengepul eceng gondok di desa tetangga termasuk potensi eksternal.' },
    ],
    correctAnswers: ['B', 'D', 'E'],
    maxScore: 3,
    explanation:
      'Potensi internal berasal dari diri wirausahawan (keterampilan menganyam → B benar; tabungan pribadi juga internal sehingga A salah). Faktor di luar diri adalah eksternal (mitra toko oleh-oleh → D benar; pengepul bahan baku → E benar; pesaing pasar daring juga eksternal sehingga C salah).',
  },
  {
    number: 8,
    stimulusId: 3,
    type: 'benar_salah',
    level: 'L3',
    domain: 'literasi',
    topic: 'Evaluasi Asumsi Laba dan Penetapan Harga Jual',
    prompt:
      'Rahmat menulis, “… jauh di atas biaya bahan, jadi pasti untung.” Tentukan benar atau salah setiap pernyataan penilaian berikut!',
    statements: [
      {
        index: 1,
        text: 'Informasi tentang tiga pesaing sudah cukup menjamin bahwa dompet Rahmat akan laku pada harga Rp35.000.',
        correct: 'S',
      },
      {
        index: 2,
        text: 'Kesimpulan “pasti untung” belum memperhitungkan nilai waktu kerja Rahmat dan biaya lain di luar bahan.',
        correct: 'B',
      },
      {
        index: 3,
        text: 'Rahmat sebaiknya menguji minat dan kesediaan membayar calon pembeli sebelum memproduksi dalam jumlah banyak.',
        correct: 'B',
      },
    ],
    maxScore: 3,
    explanation:
      '(1) Salah: harga pesaing Rp30.000–Rp45.000 belum menjamin produk Rahmat langsung diminati tanpa melihat kualitas, desain, serta promosi. (2) Benar: biaya pada Tabel 1 baru menghitung bahan Rp14.500, belum memasukkan biaya tenaga kerja/waktu, kemasan, listrik, dan bagi hasil toko titipan. (3) Benar: uji pasar mencegah penumpukan stok yang tidak laku.',
  },

  // ================= STIMULUS L4 (No. 9 - 11) =================
  {
    number: 9,
    stimulusId: 4,
    type: 'pg',
    level: 'L1',
    domain: 'numerasi',
    topic: 'Identifikasi Data Uji Kemasan Ramah Lingkungan',
    prompt:
      'Menurut laporan, bahan pengisi apa yang biayanya paling rendah per kemasan, dan berapa produk yang rusak ketika bahan itu digunakan?',
    options: [
      { letter: 'A', text: 'Klobot jagung kering, 3 produk' },
      { letter: 'B', text: 'Sabut kelapa, 1 produk' },
      { letter: 'C', text: 'Sabut kelapa, 3 produk' },
      { letter: 'D', text: 'Plastik gelembung, 1 produk' },
      { letter: 'E', text: 'Klobot jagung kering, 1 produk' },
    ],
    correctAnswer: 'B',
    maxScore: 2,
    explanation:
      'Pada Tabel 1, sabut kelapa memiliki biaya terendah Rp300 per kemasan dengan jumlah produk rusak sebanyak 1 dari 10 produk.',
  },
  {
    number: 10,
    stimulusId: 4,
    type: 'pg_kompleks',
    level: 'L2',
    domain: 'literasi',
    topic: 'Penarikan Simpulan yang Didukung Data Uji Kemasan',
    instruction: 'Pilih tepat tiga jawaban yang benar!',
    prompt: 'Pilih tepat tiga simpulan yang didukung oleh isi laporan!',
    options: [
      { letter: 'A', text: 'Biaya kemasan sabut kelapa paling rendah di antara ketiga bahan.' },
      { letter: 'B', text: 'Klobot jagung kering melindungi produk lebih baik daripada plastik gelembung.' },
      {
        letter: 'C',
        text: 'Sabut kelapa dan plastik gelembung sama-sama menyebabkan satu produk rusak dari sepuluh uji.',
      },
      {
        letter: 'D',
        text: 'Pemakaian klobot jagung dapat menghilangkan seluruh kerusakan produk saat pengiriman.',
      },
      { letter: 'E', text: 'Hanya plastik gelembung yang tidak berasal dari limbah pertanian lokal.' },
    ],
    correctAnswers: ['A', 'C', 'E'],
    maxScore: 3,
    explanation:
      'A benar (Rp300 < Rp500 < Rp1.200). B salah (klobot jagung rusak 3 vs plastik gelembung rusak 1). C benar (keduanya rusak 1 dari 10). D salah (masih rusak 3 dari 10). E benar (klobot jagung & sabut kelapa dari limbah lokal, sedangkan plastik gelembung sintetis dibeli dari toko).',
  },
  {
    number: 11,
    stimulusId: 4,
    type: 'uraian',
    level: 'L3',
    domain: 'literasi',
    topic: 'Evaluasi Komparatif Bahan Kemasan Berdasarkan Uji Teknis & Ekonomi',
    prompt:
      'Kelompok menyimpulkan bahwa sabut kelapa adalah kemasan terbaik. Menurutmu, apakah kesimpulan itu didukung oleh data pada Tabel 1? Jelaskan dengan membandingkan sabut kelapa dengan dua bahan pengisi lainnya.',
    idealAnswer: [
      'Ya, kesimpulan kelompok tersebut didukung oleh data pada Tabel 1 berdasarkan tingkat perlindungan, biaya, dan asal bahan ramah lingkungan:',
      '1. Dibandingkan klobot jagung kering: sabut kelapa memberi perlindungan jauh lebih baik (hanya 1 produk rusak dari 10 dibanding 3 pada klobot jagung) sekaligus biayanya lebih murah (Rp300 per kemasan dibanding Rp500), meski sama-sama berasal dari limbah lokal.',
      '2. Dibandingkan plastik gelembung: tingkat perlindungan sabut kelapa sama baiknya (sama-sama hanya 1 produk rusak dari 10 uji), tetapi sabut kelapa empat kali lebih murah (Rp300 dibanding Rp1.200) serta ramah lingkungan karena memanfaatkan limbah pengolahan kelapa lokal alih-alih plastik sintetis.',
    ],
    alternativeAnswers: [
      'Menyatakan kesimpulan didukung (atau didukung pada kriteria efisiensi biaya, perlindungan uji jatuh, dan limbah lokal sambil mencatat cakupan uji masih 10 sampel/1 kali jatuh) disertai perbandingan konkret sabut kelapa vs klobot jagung vs plastik gelembung memperoleh skor penuh.',
    ],
    rubric: [
      {
        id: 'penilaian_dukung_data',
        aspectName: 'Penilaian kesesuaian kesimpulan terhadap data Tabel 1',
        maxScore: 2,
        score2Desc: 'Menyatakan dengan tegas bahwa kesimpulan didukung oleh data pada Tabel 1 beserta ringkasan alasannya (perlindungan terbaik/setara + biaya terendah + ramah lingkungan)',
        score1Desc: 'Menyatakan setuju/tidak tanpa mengaitkan langsung dengan kriteria pada Tabel 1',
        score0Desc: 'Tidak ada sikap penilaian atau bertentangan dengan data',
      },
      {
        id: 'banding_klobot',
        aspectName: 'Perbandingan sabut kelapa dengan klobot jagung kering',
        maxScore: 4,
        score2Desc: 'Membandingkan keduanya pada kerusakan (sabut kelapa 1/10 lebih sedikit daripada klobot jagung 3/10) dan biaya (Rp300 lebih murah dari Rp500), serta asal limbah lokal',
        score1Desc: 'Hanya membandingkan satu aspek (kerusakan saja atau biaya saja)',
        score0Desc: 'Tidak membandingkan sabut kelapa dengan klobot jagung',
      },
      {
        id: 'banding_plastik',
        aspectName: 'Perbandingan sabut kelapa dengan plastik gelembung',
        maxScore: 4,
        score2Desc: 'Membandingkan keduanya pada kerusakan (sama-sama 1/10), biaya (Rp300 jauh lebih murah daripada Rp1.200), dan asal bahan (limbah kelapa lokal ramah lingkungan vs plastik sintetis)',
        score1Desc: 'Hanya membandingkan sebagian aspek antara sabut kelapa dan plastik gelembung',
        score0Desc: 'Tidak membandingkan sabut kelapa dengan plastik gelembung',
      },
    ],
    maxScore: 10,
    explanation:
      'Kesimpulan didukung oleh data Tabel 1: sabut kelapa hanya menimbulkan 1 kerusakan dari 10 (lebih baik dari klobot jagung yang 3, dan setara dengan plastik gelembung), biayanya termurah (Rp300 vs Rp500 dan Rp1.200), serta berasal dari limbah lokal ramah lingkungan.',
  },

  // ================= STIMULUS L5 (No. 12 - 14) =================
  {
    number: 12,
    stimulusId: 5,
    type: 'pg',
    level: 'L1',
    domain: 'literasi',
    topic: 'Identifikasi Tantangan Regenerasi Usaha Kerajinan Lokal',
    prompt:
      'Menurut Ibu Mariam, mengapa banyak anak muda mundur dari kegiatan menyulam karawo?',
    options: [
      { letter: 'A', text: 'Motif karawo dianggap tidak sesuai selera wisatawan.' },
      { letter: 'B', text: 'Sanggar tidak menyediakan pelatihan menyulam.' },
      { letter: 'C', text: 'Pembeli dari luar daerah tidak menyukai produk karawo.' },
      { letter: 'D', text: 'Menyulam menuntut ketelitian dan penghasilan harian tampak kecil.' },
      { letter: 'E', text: 'Perajin muda lebih menyukai sulaman buatan mesin.' },
    ],
    correctAnswer: 'D',
    maxScore: 2,
    explanation:
      'Pada jawaban pertanyaan pertama, Ibu Mariam menyebutkan menyulam karawo menuntut ketelitian (saputangan selesai berhari-hari) sehingga anak muda sering mundur karena penghasilan harian tampak kecil dibanding pekerjaan lain.',
  },
  {
    number: 13,
    stimulusId: 5,
    type: 'pg_kompleks',
    level: 'L2',
    domain: 'literasi',
    topic: 'Strategi Adaptasi Produk & Pemasaran Kerajinan Karawo',
    instruction: 'Pilih tepat tiga jawaban yang benar!',
    prompt: 'Pilih tepat tiga simpulan yang sesuai dengan isi wawancara!',
    options: [
      { letter: 'A', text: 'Inovasi bentuk produk dipandang sebagai ancaman terhadap identitas karawo.' },
      { letter: 'B', text: 'Pemasaran melalui media sosial memperluas jangkauan pembeli sanggar.' },
      {
        letter: 'C',
        text: 'Sulaman buatan mesin menjadi pesaing yang memengaruhi harga yang diminta pembeli.',
      },
      { letter: 'D', text: 'Bentuk produk dapat dimodernkan tanpa meninggalkan motif karawo.' },
      { letter: 'E', text: 'Sanggar berhenti membuat taplak dan baju adat sejak pemasaran daring dimulai.' },
    ],
    correctAnswers: ['B', 'C', 'D'],
    maxScore: 3,
    explanation:
      'A salah (Ibu Mariam justru mengizinkan pemodernan bentuk produk asal motif asli tidak hilang → D benar). B benar (pesanan luar daerah bertambah lewat media sosial). C benar (pembeli luar daerah menawar karena membandingkan dengan sulaman mesin yang lebih murah). E salah (Ibu Mariam berkata sekarang mereka “juga membuat” produk kecil selain taplak dan baju adat).',
  },
  {
    number: 14,
    stimulusId: 5,
    type: 'benar_salah',
    level: 'L3',
    domain: 'literasi',
    topic: 'Evaluasi Kredibilitas & Keterbatasan Data Wawancara',
    prompt:
      'Tentukan benar atau salah setiap pernyataan berikut tentang kredibilitas informasi dalam wawancara!',
    statements: [
      {
        index: 1,
        text: 'Pernyataan bahwa pembeli bertambah setelah produk dikecilkan adalah pengalaman narasumber sehingga perlu dikuatkan dengan data penjualan sebelum dijadikan dasar keputusan usaha.',
        correct: 'B',
      },
      {
        index: 2,
        text: 'Wawancara dengan satu perajin sudah cukup untuk menyimpulkan keadaan seluruh usaha karawo di Gorontalo.',
        correct: 'S',
      },
      {
        index: 3,
        text: 'Karena narasumber memiliki pengalaman langsung, informasinya relevan sebagai bahan analisis peluang, tetapi sudut pandangnya tetap sebagai pelaku usaha.',
        correct: 'B',
      },
    ],
    maxScore: 3,
    explanation:
      '(1) Benar: klaim kenaikan pembeli dari pengalaman pribadi perlu dikonfirmasi dengan catatan penjualan nyata. (2) Salah: satu sanggar tidak dapat digeneralisasi untuk seluruh usaha karawo di Gorontalo. (3) Benar: pengalaman praktis sangat bernilai namun tetap memiliki bias perspektif pelaku usaha.',
  },

  // ================= STIMULUS L6 (No. 15 - 17) =================
  {
    number: 15,
    stimulusId: 6,
    type: 'pg',
    level: 'L1',
    domain: 'numerasi',
    topic: 'Pembacaan Frekuensi Tertinggi pada Tabel Survei Pasar',
    prompt:
      'Berdasarkan Tabel 1, jenis kerajinan yang paling banyak diminati responden dan jumlah peminatnya adalah ….',
    options: [
      { letter: 'A', text: 'sulaman karawo, 42 responden' },
      { letter: 'B', text: 'anyaman eceng gondok atau pandan, 30 responden' },
      { letter: 'C', text: 'kerajinan tempurung kelapa, 18 responden' },
      { letter: 'D', text: 'kupiah keranjang mini, 12 responden' },
      { letter: 'E', text: 'sulaman karawo, 72 responden' },
    ],
    correctAnswer: 'A',
    maxScore: 2,
    explanation:
      'Pada Tabel 1, kategori dengan jumlah responden terbanyak adalah Sulaman karawo (aksesori kecil) sebanyak 42 responden.',
  },
  {
    number: 16,
    stimulusId: 6,
    type: 'pg_kompleks',
    level: 'L2',
    domain: 'numerasi',
    topic: 'Interpretasi Proporsi & Daya Beli Hasil Survei Pengunjung',
    instruction: 'Pilih tepat tiga jawaban yang benar!',
    prompt: 'Pilih tepat tiga simpulan yang didukung oleh data survei!',
    options: [
      {
        letter: 'A',
        text: 'Sebagian besar responden bersedia membayar paling banyak Rp50.000 untuk satu cendera mata.',
      },
      { letter: 'B', text: 'Alasan tidak membeli yang paling banyak adalah harga dianggap mahal.' },
      { letter: 'C', text: 'Kerajinan tempurung kelapa lebih diminati daripada anyaman.' },
      { letter: 'D', text: 'Sulaman karawo dan anyaman bersama-sama diminati 60% responden.' },
      {
        letter: 'E',
        text: 'Responden yang tidak menemukan produk sesuai kebutuhan lebih banyak daripada yang tidak tahu lokasi penjual.',
      },
    ],
    correctAnswers: ['A', 'D', 'E'],
    maxScore: 3,
    explanation:
      'A benar: batas ≤ Rp50.000 mencakup 54 + 48 = 102 dari 120 responden (85%, mayoritas). B salah: alasan terbanyak adalah tidak menemukan produk sesuai kebutuhan (24 orang > 18 orang). C salah: tempurung kelapa 18 < anyaman 30. D benar: (42 + 30) / 120 = 72 / 120 = 60%. E benar: 24 orang > 12 orang.',
  },
  {
    number: 17,
    stimulusId: 6,
    type: 'benar_salah',
    level: 'L3',
    domain: 'literasi',
    topic: 'Evaluasi Metodologi & Representativitas Sampel Survei',
    prompt:
      'Tentukan benar atau salah setiap pernyataan penilaian berikut tentang survei tersebut!',
    statements: [
      {
        index: 1,
        text: 'Data survei belum tentu mewakili seluruh calon pembeli karena responden hanya diambil dari pengunjung yang melewati satu lokasi pada jam tertentu.',
        correct: 'B',
      },
      {
        index: 2,
        text: 'Karena respondennya 120 orang, hasil survei dapat dipastikan berlaku untuk seluruh wisatawan Gorontalo.',
        correct: 'S',
      },
      {
        index: 3,
        text: 'Survei lebih kredibel jika hanya menanyai pembeli karena pembeli paling memahami pasar.',
        correct: 'S',
      },
    ],
    maxScore: 3,
    explanation:
      '(1) Benar: pengambilan sampel hanya di stan utama pukul 16.00–18.00 hari terakhir menimbulkan bias waktu dan lokasi. (2) Salah: ukuran 120 pengunjung festival belum tentu mewakili seluruh wisatawan Gorontalo. (3) Salah: menanyai bukan-pembeli justru penting untuk mengetahui hambatan (produk tidak cocok, harga mahal, lokasi tak dikenal).',
  },

  // ================= STIMULUS L7 (No. 18 - 19) =================
  {
    number: 18,
    stimulusId: 7,
    type: 'pg',
    level: 'L1',
    domain: 'literasi',
    topic: 'Identifikasi Syarat Pesanan & Tenggat Waktu Usaha',
    prompt:
      'Menurut cerita, berapa jumlah gantungan kunci yang semula dipesan Bu Hesti, dan kapan pesanan itu dibutuhkan?',
    options: [
      { letter: 'A', text: '24 buah, dua minggu lagi' },
      { letter: 'B', text: '24 buah, setelah ujian selesai' },
      { letter: 'C', text: '50 buah, setelah ujian selesai' },
      { letter: 'D', text: '28 buah, dua minggu lagi' },
      { letter: 'E', text: '50 buah, dua minggu lagi' },
    ],
    correctAnswer: 'E',
    maxScore: 2,
    explanation:
      'Pada paragraf pertama, Bu Hesti mengatakan: “Saya mau pesan 50 buah untuk dijual menjelang libur sekolah, dua minggu lagi.”',
  },
  {
    number: 19,
    stimulusId: 7,
    type: 'benar_salah',
    level: 'L2',
    domain: 'literasi',
    topic: 'Kapasitas Produksi, Komitmen Mutu, dan Peluang Eksternal',
    prompt:
      'Tentukan benar atau salah setiap pernyataan tentang keputusan Dimas berikut!',
    statements: [
      {
        index: 1,
        text: 'Dimas menawarkan 24 buah karena mempertimbangkan waktu menyulam yang ia miliki dan keinginan menjaga mutu.',
        correct: 'B',
      },
      {
        index: 2,
        text: 'Dimas menawar pesanan karena menganggap harga Rp8.000 per buah terlalu rendah.',
        correct: 'S',
      },
      {
        index: 3,
        text: 'Pesanan dari Bu Hesti termasuk potensi internal Dimas.',
        correct: 'S',
      },
    ],
    maxScore: 3,
    explanation:
      '(1) Benar: 2 jam/malam selama 14 hari hanya sekitar 28 jam (24 buah menjaga kelonggaran waktu dan mutu sesuai saran ibunya). (2) Salah: alasan pengurangan jumlah tahap pertama adalah keterbatasan waktu belajar/menjelang ujian, bukan masalah harga. (3) Salah: pesanan dari pihak toko oleh-oleh luar adalah peluang/potensi eksternal.',
  },

  // ================= STIMULUS L8 (No. 20 - 22) =================
  {
    number: 20,
    stimulusId: 8,
    type: 'pg',
    level: 'L1',
    domain: 'literasi',
    topic: 'Pemahaman Ketentuan Operasional Bazar Produk Kerajinan',
    prompt:
      'Berdasarkan Tabel 1 pada pengumuman, ketentuan kemasan yang berlaku bagi peserta bazar adalah ….',
    options: [
      { letter: 'A', text: 'wajib memakai plastik gelembung agar produk aman' },
      { letter: 'B', text: 'boleh memakai plastik sekali pakai asalkan diberi label' },
      { letter: 'C', text: 'tidak dinilai oleh juri' },
      { letter: 'D', text: 'disediakan oleh panitia tanpa biaya' },
      { letter: 'E', text: 'tidak boleh memakai plastik sekali pakai' },
    ],
    correctAnswer: 'E',
    maxScore: 2,
    explanation:
      'Pada Tabel 1 baris “Kemasan”, ketentuan peserta secara tegas menyebutkan: “Dilarang memakai plastik sekali pakai.”',
  },
  {
    number: 21,
    stimulusId: 8,
    type: 'benar_salah',
    level: 'L2',
    domain: 'numerasi',
    topic: 'Analisis Bobot Kriteria Penilaian & Kuota Stan Bazar',
    prompt:
      'Tentukan benar atau salah setiap pernyataan berikut berdasarkan Tabel 1 dan Tabel 2!',
    statements: [
      {
        index: 1,
        text: 'Kreativitas desain dan kualitas pengerjaan bersama-sama menyumbang lebih dari separuh nilai.',
        correct: 'B',
      },
      {
        index: 2,
        text: 'Nilai kemasan ramah lingkungan sama besar dengan nilai pelayanan kepada pembeli.',
        correct: 'S',
      },
      {
        index: 3,
        text: 'Karena jumlah stan terbatas dan ditetapkan menurut urutan pendaftaran, kelompok yang mendaftar lebih awal lebih berpeluang mendapat stan.',
        correct: 'B',
      },
    ],
    maxScore: 3,
    explanation:
      '(1) Benar: 30 + 25 = 55 dari 100 (> 50%). (2) Salah: kemasan ramah lingkungan berbobot 20, sedangkan pelayanan hanya 10. (3) Benar: hanya tersedia 20 stan yang dialokasikan berdasar urutan pendaftaran.',
  },
  {
    number: 22,
    stimulusId: 8,
    type: 'benar_salah',
    level: 'L3',
    domain: 'literasi',
    topic: 'Evaluasi Strategi Mengikuti Bazar & Perbedaan Penilaian Juri vs Penjualan',
    prompt:
      'Tentukan benar atau salah setiap pernyataan penilaian berikut terhadap pengumuman bazar!',
    statements: [
      {
        index: 1,
        text: 'Larangan plastik sekali pakai dan nilai untuk kemasan ramah lingkungan sejalan dengan prinsip usaha kerajinan yang berwawasan lingkungan.',
        correct: 'B',
      },
      {
        index: 2,
        text: 'Karena kisah budaya produk hanya bernilai 15 dari 100, peserta sebaiknya mengabaikannya sama sekali.',
        correct: 'S',
      },
      {
        index: 3,
        text: 'Kriteria penilaian juri menjamin stan dengan nilai tertinggi pasti paling laris terjual.',
        correct: 'S',
      },
    ],
    maxScore: 3,
    explanation:
      '(1) Benar: aturan dan bobot nilai mendorong keberlanjutan lingkungan. (2) Salah: bobot 15 poin sangat berpengaruh memperebutkan 3 besar stan terbaik. (3) Salah: juri menilai desain, pengerjaan, kemasan, kisah budaya, dan layanan untuk dana pembinaan, bukan otomatis menjamin volume penjualan tertinggi.',
  },

  // ================= STIMULUS L9 (No. 23 - 25) =================
  {
    number: 23,
    stimulusId: 9,
    type: 'pg',
    level: 'L1',
    domain: 'literasi',
    topic: 'Identifikasi Data Laju Pertumbuhan Gulma Bahan Baku',
    prompt:
      'Menurut artikel, berapa perkiraan pertambahan eceng gondok di perairan desa itu setiap bulan?',
    options: [
      { letter: 'A', text: 'sekitar 2 ton' },
      { letter: 'B', text: 'sekitar 20 ton' },
      { letter: 'C', text: 'sekitar 18 ton' },
      { letter: 'D', text: 'sekitar 22 ton' },
      { letter: 'E', text: 'sekitar 200 ton' },
    ],
    correctAnswer: 'B',
    maxScore: 2,
    explanation:
      'Paragraf ketiga menyatakan petugas desa memperkirakan eceng gondok di perairan desa itu bertambah sekitar 20 ton per bulan.',
  },
  {
    number: 24,
    stimulusId: 9,
    type: 'benar_salah',
    level: 'L2',
    domain: 'numerasi',
    topic: 'Perbandingan Rasio Pemanfaatan Bahan & Kualitas Lokasi Panen',
    prompt: 'Tentukan benar atau salah setiap pernyataan berikut berdasarkan artikel!',
    statements: [
      {
        index: 1,
        text: 'Kelompok pengrajin memanfaatkan sekitar sepersepuluh dari pertambahan eceng gondok setiap bulan.',
        correct: 'B',
      },
      {
        index: 2,
        text: 'Bahan baku eceng gondok berasal dari lingkungan sekitar sehingga pengrajin tidak perlu membeli bahan dari jauh.',
        correct: 'B',
      },
      {
        index: 3,
        text: 'Batang dari air yang tercemar limbah rumah tangga cenderung bermasalah setelah dikeringkan, sehingga lokasi pemanenan perlu dipertimbangkan.',
        correct: 'B',
      },
    ],
    maxScore: 3,
    explanation:
      '(1) Benar: 2 ton dimanfaatkan per bulan dibanding pertambahan 20 ton/bulan → 2/20 = 1/10. (2) Benar: tertulis langsung pada paragraf kedua. (3) Benar: batang dari perairan tercemar lebih sering berbau dan berjamur setelah dikeringkan.',
  },
  {
    number: 25,
    stimulusId: 9,
    type: 'benar_salah',
    level: 'L3',
    domain: 'literasi',
    topic: 'Evaluasi Solusi Keberlanjutan Pengelolaan Bahan Baku Lokal',
    prompt:
      'Tentukan benar atau salah setiap pernyataan penilaian berikut berdasarkan artikel!',
    statements: [
      {
        index: 1,
        text: 'Pemanfaatan oleh satu kelompok pengrajin sudah cukup untuk menyelesaikan masalah eceng gondok di desa itu.',
        correct: 'S',
      },
      {
        index: 2,
        text: 'Pendapat peneliti tentang pemanenan rutin dan pengendalian limbah sejalan dengan data pertambahan dan masalah mutu batang.',
        correct: 'B',
      },
      {
        index: 3,
        text: 'Karena eceng gondok melimpah, pemanenan boleh dilakukan di mana saja tanpa memperhatikan kualitas air.',
        correct: 'S',
      },
    ],
    maxScore: 3,
    explanation:
      '(1) Salah: pemanfaatan 2 ton/bulan masih jauh di bawah laju pertambahan 20 ton/bulan. (2) Benar: peneliti menyarankan pemanenan rutin (mengimbangi laju 20 ton) dan pengendalian limbah (mencegah bau dan jamur). (3) Salah: air tercemar limbah merusak mutu batang kering.',
  },

  // ================= STIMULUS N1 (No. 26 - 28) =================
  {
    number: 26,
    stimulusId: 10,
    type: 'pg',
    level: 'L1',
    domain: 'numerasi',
    topic: 'Persentase Komponen Biaya Variabel Produk Kerajinan',
    prompt:
      'Rina menyisihkan uang sakunya sebagai modal awal kelompok dan ingin memahami komposisi biaya pembuatan satu tas. Berapa persen biaya eceng gondok kering dari seluruh biaya untuk membuat satu tas?',
    options: [
      { letter: 'A', text: '15%' },
      { letter: 'B', text: '20%' },
      { letter: 'C', text: '25%' },
      { letter: 'D', text: '30%' },
      { letter: 'E', text: '40%' },
    ],
    correctAnswer: 'C',
    maxScore: 2,
    explanation:
      'Total biaya membuat satu tas = 5.000 + 6.000 + 3.000 + 2.000 + 4.000 = Rp20.000. Persentase biaya eceng gondok kering = (5.000 / 20.000) × 100% = 25%.',
  },
  {
    number: 27,
    stimulusId: 10,
    type: 'pg_kompleks',
    level: 'L1',
    domain: 'numerasi',
    topic: 'Pemodelan Biaya Total, Pendapatan, Laba, dan Titik Impas',
    instruction: 'Pilih tepat tiga jawaban yang benar!',
    prompt:
      'Dalam rapat kelompok perajin desa, Rina diminta menjelaskan hitungan usaha kepada anggota. Misalkan x adalah banyak tas yang dibuat dan terjual dalam satu bulan. Pilih tepat tiga pernyataan yang benar menurut data usaha “Sinar Limboto”!',
    options: [
      { letter: 'A', text: 'Total biaya dalam satu bulan adalah 500.000 + 20.000x rupiah.' },
      { letter: 'B', text: 'Usaha mencapai impas ketika x = 12.' },
      { letter: 'C', text: 'Pendapatan dalam satu bulan adalah 40.000x rupiah.' },
      { letter: 'D', text: 'Laba dalam satu bulan adalah 20.000x − 500.000 rupiah.' },
      { letter: 'E', text: 'Total biaya dalam satu bulan adalah 20.000 + 500.000x rupiah.' },
    ],
    correctAnswers: ['A', 'C', 'D'],
    maxScore: 3,
    explanation:
      'Biaya tetap = Rp500.000, biaya variabel = Rp20.000/tas → Total biaya = 500.000 + 20.000x (A benar, E salah). Pendapatan = 40.000x (C benar). Laba = 40.000x − (500.000 + 20.000x) = 20.000x − 500.000 (D benar). Titik impas: 20.000x = 500.000 → x = 25 tas (B salah).',
  },
  {
    number: 28,
    stimulusId: 10,
    type: 'benar_salah',
    level: 'L2',
    domain: 'numerasi',
    topic: 'Evaluasi Kinerja Penjualan, Laba Bulanan, dan BEP Usaha',
    prompt:
      'Kelompok melaporkan perkembangan usaha kepada pembina dan warga desa. Tentukan benar atau salah setiap pernyataan laporan berikut berdasarkan data usaha “Sinar Limboto”!',
    statements: [
      {
        index: 1,
        text: 'Penjualan Oktober naik 40% dibandingkan penjualan Agustus.',
        correct: 'S',
      },
      {
        index: 2,
        text: 'Laba bersih bulan September sebesar Rp100.000.',
        correct: 'B',
      },
      {
        index: 3,
        text: 'Agar tidak rugi, kelompok harus menjual minimal 25 tas dalam satu bulan.',
        correct: 'B',
      },
    ],
    maxScore: 3,
    explanation:
      '(1) Salah: Agustus 24 tas dan Oktober 36 tas → kenaikan = (36 − 24)/24 = 12/24 = 50%, bukan 40%. (2) Benar: September 30 tas → Laba = 20.000(30) − 500.000 = 600.000 − 500.000 = Rp100.000. (3) Benar: titik impas berada pada 25 tas (laba = 0).',
  },

  // ================= STIMULUS N2 (No. 29 - 30) =================
  {
    number: 29,
    stimulusId: 11,
    type: 'benar_salah',
    level: 'L3',
    domain: 'numerasi',
    topic: 'Analisis Rata-Rata, Sebaran Data, dan Keandalan Uji Kekuatan',
    prompt:
      'Bengkel ingin membuat produk anyaman yang harus mampu menahan beban 18 kg. Tentukan benar atau salah setiap pernyataan berikut berdasarkan Tabel 1 dan Grafik 1!',
    statements: [
      {
        index: 1,
        text: 'Rata-rata kekuatan kedua pola anyaman sama besar, yaitu 20 kg.',
        correct: 'B',
      },
      {
        index: 2,
        text: 'Berdasarkan data, peluang empiris sampel Pola Kepang gagal menahan beban 18 kg adalah 1/2, sedangkan untuk Pola Silang adalah 0.',
        correct: 'B',
      },
      {
        index: 3,
        text: 'Pola Kepang lebih andal untuk beban 18 kg karena memiliki sampel dengan kekuatan tertinggi (28 kg).',
        correct: 'S',
      },
    ],
    maxScore: 3,
    explanation:
      '(1) Benar: jumlah Pola Silang = 19+20+21+20+19+21 = 120 → rata-rata 120/6 = 20 kg; jumlah Pola Kepang = 12+28+16+24+14+26 = 120 → rata-rata 120/6 = 20 kg. (2) Benar: pada Pola Kepang ada 3 sampel < 18 kg (12, 16, 14) dari 6 → 3/6 = 1/2; Pola Silang terendah 19 kg → 0/6 = 0. (3) Salah: Pola Silang jauh lebih konsisten/andal karena semua sampel > 18 kg, sedangkan separuh sampel Pola Kepang gagal menahan 18 kg.',
  },
  {
    number: 30,
    stimulusId: 11,
    type: 'benar_salah',
    level: 'L2',
    domain: 'numerasi',
    topic: 'Geometri Tabung Tanpa Tutup untuk Kebutuhan Bahan Anyaman',
    prompt:
      'Tentukan benar atau salah setiap pernyataan berikut berdasarkan Bagian B dan Gambar 1! (Abaikan sisa potongan bahan.)',
    statements: [
      {
        index: 1,
        text: 'Luas anyaman untuk dinding dan alas satu keranjang adalah 3.768 cm².',
        correct: 'S',
      },
      {
        index: 2,
        text: 'Satu keranjang dapat menampung lebih dari 30 liter.',
        correct: 'S',
      },
      {
        index: 3,
        text: 'Untuk membuat 10 keranjang diperlukan minimal 9 lembar anyaman berukuran 100 cm × 50 cm.',
        correct: 'B',
      },
    ],
    maxScore: 3,
    explanation:
      'Jari-jari r = 30/2 = 15 cm, t = 40 cm, π = 3,14. (1) Salah: luas selimut = 2πrt = 2(3,14)(15)(40) = 3.768 cm², tetapi harus ditambah luas alas πr² = 3,14(225) = 706,5 cm², sehingga total luas = 4.474,5 cm². (2) Salah: volume = πr²t = 3,14 × 225 × 40 = 28.260 cm³ = 28,26 liter (< 30 liter). (3) Benar: 10 keranjang membutuhkan 10 × 4.474,5 = 44.745 cm²; 1 lembar = 5.000 cm² → 44.745 / 5.000 = 8,949 → minimal 9 lembar.',
  },
];
