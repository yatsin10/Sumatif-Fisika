import { ExamQuestion, Stimulus } from '../types/exam';

export const ESSAY_NUMBERS_PAI_X = [7, 14, 21, 28] as const;

export const STIMULI_PAI_X: Stimulus[] = [
  {
    id: 1,
    title: 'STIMULUS 1 — Aksi Pesisir dan Semangat Fastābiqul Khairāt',
    questionRange: 'Nomor 1–7',
    paragraphs: [
      'Setiap akhir pekan, garis pantai di kawasan Batudaa Pantai dipenuhi sampah plastik yang terbawa arus laut maupun sisa aktivitas pengunjung. Kondisi ini sempat memicu perdebatan panjang di forum warga mengenai pihak yang paling bertanggung jawab: sebagian menyalahkan wisatawan, sementara lainnya menyalahkan kurangnya fasilitas tempat sampah. Di tengah perdebatan tersebut, sekelompok siswa SMA Kelas X yang sedang mengkaji Q.S. al-Mā\'idah/5:48 memilih mengambil langkah nyata. Dalam ayat tersebut ditegaskan bahwa perbedaan syariat dan kondisi di antara manusia merupakan ujian dari Allah Swt., sehingga umat Islam diperintahkan untuk berlomba-lomba dalam kebaikan (fastābiqul khairāt) alih-alih larut dalam perdebatan mencari siapa yang paling benar.',
      'Sebelum turun ke lapangan, para siswa membiasakan tadarus berpasangan dengan menyimak bacaan Q.S. al-Mā\'idah/5:48 sesuai kaidah tajwid—khususnya hukum mad dan idgam—agar ketelitian dalam membaca Al-Qur\'an berlanjut menjadi ketelitian dalam beramal. Mereka kemudian mewawancarai tokoh pesisir mengenai dampak sampah terhadap tangkapan ikan, lalu menggagas Gerakan Pesisir Bersih selama empat pekan berturut-turut. Seluruh hasil pengumpulan sampah dicatat secara terbuka dalam tabel berikut agar masyarakat dapat melihat perkembangan nyata dari aksi kolaboratif tersebut.',
    ],
    table: {
      caption: 'Tabel 1. Rekapitulasi Aksi Gerakan Pesisir Bersih Batudaa Pantai (4 Pekan)',
      headers: [
        'Pekan',
        'Jumlah Peserta (Orang)',
        'Sampah Plastik (kg)',
        'Sampah Nonplastik (kg)',
        'Total Sampah (kg)',
      ],
      rows: [
        ['Pekan 1', 24, 48, 12, 60],
        ['Pekan 2', 30, 66, 18, 84],
        ['Pekan 3', 32, 64, 16, 80],
        ['Pekan 4', 40, 82, 24, 106],
        ['Total', '126 (akumulasi)', 260, 70, 330],
      ],
    },
    note: 'Teks dan data simulasi Gerakan Pesisir Bersih untuk keperluan asesmen PAI Kelas X (TP 1).',
  },
  {
    id: 2,
    title: 'STIMULUS 2 — Jurnal Tujuh Hari Ranting Iman di Lingkungan Sekolah',
    questionRange: 'Nomor 8–14',
    paragraphs: [
      'Dalam sebuah hadis riwayat Imam Muslim, Rasulullah saw. menjelaskan bahwa iman memiliki lebih dari tujuh puluh cabang; yang paling tinggi adalah ucapan Lā ilāha illallāh, yang paling rendah adalah menyingkirkan gangguan (seperti duri atau pecahan kaca) dari jalan, dan rasa malu merupakan bagian dari iman. Para ulama mengibaratkan syu\'ab al-īmān seperti sebatang pohon yang memiliki satu akar kuat berupa keyakinan dalam hati, lalu tumbuh menjadi puluhan ranting berupa ucapan lisan dan tindakan anggota badan. Karena iman bersifat dinamis—dapat bertambah melalui ketaatan dan berkurang akibat kelalaian—pembinaan iman tidak cukup berhenti pada hafalan teori.',
      'Untuk mempraktikkan konsep tersebut, wali kelas X bersama guru PAI merancang program \'Jurnal 7 Hari Ranting Iman\' yang diikuti oleh 40 siswa. Setiap hari, siswa mencatat secara jujur bukti perilaku konkret pada tiga cabang iman yang dekat dengan kehidupan remaja: menyingkirkan benda berbahaya di area publik sekolah/jalan, menepati janji serta hadir tepat waktu, dan menjaga rasa malu untuk tidak berkata kasar atau berbuat curang. Pada akhir pekan, guru merekapitulasi perbandingan jumlah siswa yang konsisten menjalankan masing-masing cabang iman pada Hari ke-1 dan Hari ke-7.',
    ],
    table: {
      caption: 'Tabel 2. Rekapitulasi Konsistensi Praktik Cabang Iman (Total 40 Siswa Kelas X)',
      headers: [
        'Cabang Iman yang Dipraktikkan',
        'Ranah Utama',
        'Hari ke-1 (Siswa)',
        'Hari ke-7 (Siswa)',
      ],
      rows: [
        ['Menyingkirkan benda berbahaya (kaca/duri/paku) di jalan', 'Anggota Badan', 16, 32],
        ['Menepati janji dan hadir tepat waktu', 'Lisan & Perbuatan', 20, 30],
        ['Menjaga rasa malu (menahan ucapan kasar/curang)', 'Hati & Lisan', 12, 28],
        ['Total Praktik Tercatat', 'Seluruh Ranah', 48, 90],
      ],
    },
    note: 'Data simulasi pembiasaan Syu\'ab al-Īmān di kelas X (TP 2).',
  },
  {
    id: 3,
    title: 'STIMULUS 3 — Etalase Digital dan Ujian Keikhlasan Hati Remaja',
    questionRange: 'Nomor 15–21',
    paragraphs: [
      'Perkembangan media sosial menghadirkan ruang baru bagi remaja untuk mengekspresikan diri, termasuk membagikan aktivitas ibadah, sedekah, maupun pencapaian akademik. Namun, ruang digital juga membuka celah halus bagi tumbuhnya penyakit hati yang dilarang dalam Islam. Riya\' muncul ketika seseorang beramal agar dilihat dan dipuji orang lain, sedangkan sum\'ah terjadi saat amal diperdengarkan atau diceritakan ulang demi meraih sanjungan. Sementara itu, hubb ad-dunyā yang berlebihan kerap mendorong gaya hidup pamer dan berfoya-foya demi pengakuan sosial.',
      'Dalam kajian akhlak, para ulama menjelaskan bahwa sifat hasad (iri dengki yang menginginkan nikmat orang lain hilang) sering berakar dari sikap takabur atau merasa diri paling layak menerima keutamaan. Ketika melihat teman sebaya meraih rezeki atau prestasi di linimasa, hati yang terjangkit takabur merasa tersaingi lalu melampiaskannya melalui komentar sindiran. Sebuah survei anonim yang dilakukan oleh tim Rohis terhadap 120 pelajar SMA tentang motivasi utama saat mengunggah konten kebaikan dan prestasi di media sosial menghasilkan pemetaan data sebagai berikut.',
    ],
    table: {
      caption: 'Tabel 3. Motivasi Utama Pelajar SMA Saat Mengunggah Konten di Media Sosial (n = 120)',
      headers: ['Motivasi Utama / Indikasi Sikap Hati', 'Jumlah Siswa', 'Persentase (%)'],
      rows: [
        ['Ingin mendapat pujian dan jumlah suka (like) tinggi (Riya\')', 36, '30%'],
        ['Ingin amal kebaikannya didengar dan dibicarakan orang (Sum\'ah)', 24, '20%'],
        ['Merasa lebih unggul dibandingkan teman sebaya (Takabur)', 18, '15%'],
        ['Iri atas pencapaian/rezeki teman lalu menyindir (Hasad)', 12, '10%'],
        ['Murni berbagi inspirasi/dakwah tanpa memantau pujian', 30, '25%'],
        ['Total Responden', 120, '100%'],
      ],
    },
    note: 'Data simulasi survei etika media sosial remaja untuk asesmen PAI Kelas X (TP 3).',
  },
  {
    id: 4,
    title: 'STIMULUS 4 — Memilih Skema Pembiayaan Adil bagi Nelayan Batudaa Pantai',
    questionRange: 'Nomor 22–28',
    paragraphs: [
      'Dalam prinsip ekonomi syariah, uang diposisikan sebagai alat tukar dan bukan komoditas yang dapat beranak-pinak sendiri tanpa bersandarkan pada aset riil atau usaha produktif. Oleh sebab itu, Islam mengharamkan riba (tambahan pasti atas pokok pinjaman tanpa membagi risiko usaha) dan mendorong akad kerja sama yang adil seperti muḍārabah (bagi hasil antara pemilik modal dan pengelola usaha) serta murābaḥah (jual beli dengan margin keuntungan yang disepakati secara transparan sejak awal). Prinsip ini kini diterapkan melalui Bank Syariah, Asuransi Syariah, dan Koperasi Syariah.',
      'Di pesisir Batudaa Pantai, para nelayan menghadapi dua pilihan pembiayaan modal melaut sebesar Rp4.000.000 per bulan untuk bahan bakar dan perbekalan. Pada Skema A (pinjaman tengkulak), nelayan wajib mengembalikan pokok beserta bunga tetap 20% per bulan (Rp800.000) tanpa mempedulikan hasil tangkapan. Pada Skema B (akad muḍārabah bersama pemilik perahu/modal), modal dikembalikan terlebih dahulu dari hasil tangkapan, lalu keuntungan bersih dibagi dengan nisbah 40% pemilik modal dan 60% nelayan penggarap; jika terjadi kerugian akibat cuaca buruk bukan karena kelalaian, kerugian modal ditanggung pemilik modal dan nelayan tidak dibebani utang finansial. Selain itu, Koperasi Syariah pesisir juga menyediakan fasilitas akad murābaḥah untuk pembelian jaring seharga Rp2.000.000 dengan margin disepakati 15% yang dicicil merata selama 10 bulan tanpa denda berbunga.',
    ],
    table: {
      caption: 'Tabel 4. Simulasi Keuangan 1 Bulan Melaut Nelayan (Modal Operasional Rp4.000.000)',
      headers: [
        'Kondisi Melaut',
        'Pendapatan Kotor',
        'Kewajiban Skema A (Tengkulak: Pokok + Bunga 20%)',
        'Skema B (Muḍārabah 40:60 atas Laba Bersih)',
      ],
      rows: [
        [
          'Kondisi 1: Panen Bagus',
          'Rp7.000.000',
          'Wajib bayar Rp4.800.000 (Sisa nelayan: Rp2.200.000)',
          'Modal kembali Rp4.000.000; Laba Rp3.000.000 dibagi 40% : 60%',
        ],
        [
          'Kondisi 2: Cuaca Buruk',
          'Rp3.500.000',
          'Wajib bayar Rp4.800.000 (Nelayan berutang: Rp1.300.000)',
          'Kerugian modal Rp500.000 ditanggung pemilik modal; Utang nelayan Rp0',
        ],
      ],
    },
    note: 'Data simulasi perbandingan pembiayaan syariah dan non-syariah untuk asesmen PAI Kelas X (TP 4).',
  },
  {
    id: 5,
    title: 'STIMULUS 5 — Menetapkan Hukum Pemanfaatan AI Melalui Sumber Hukum Islam',
    questionRange: 'Nomor 29–35',
    paragraphs: [
      'Kehadiran kecerdasan buatan (Artificial Intelligence/AI) generatif memudahkan pelajar mencari referensi, menyusun kerangka tulisan, hingga memeriksa tata bahasa. Namun, sebagian siswa justru menyalin penuh jawaban AI dan mengumpulkannya sebagai karya pribadi tanpa memahami isinya. Karena teknologi AI tidak pernah ada pada masa Nabi Muhammad saw., para pendidik dan pelajar Muslim perlu menggunakan hierarki empat sumber hukum Islam secara runtut: Al-Qur\'an sebagai sumber utama, Sunnah sebagai penjelas, Ijmak (kesepakatan para ulama mujtahid), dan Kias (menganalogikan kasus baru pada hukum yang sudah ada nash-nya karena kesamaan sebab hukum atau \'illat).',
      'Dalam kajian ushul fikih, Ijmak dan Kias bukanlah sarana bagi ulama untuk menciptakan hukum secara bebas menurut selera pribadi, melainkan metode disiplin yang tetap tunduk pada Al-Qur\'an dan Sunnah. Pada kasus penyalinan penuh tugas dari AI, tidak ada ayat yang menyebut kata \'AI\', tetapi Al-Qur\'an memerintahkan kejujuran dan amanah, sementara Sunnah secara tegas melarang kecurangan (ghisy) dalam sabda Nabi saw., \'Barang siapa menipu/curang, maka ia bukan golongan kami.\' Dengan mengidentifikasi \'illat yang sama—yaitu adanya unsur penipuan, perampasan hakikat belajar, dan ketidakjujuran ilmiah—praktik plagiasi penuh menggunakan AI dapat dianalogikan (dikias) hukumnya sebagai perbuatan curang yang dilarang. Berikut data survei pemanfaatan AI pada 200 siswa SMA.',
    ],
    table: {
      caption: 'Tabel 5. Pola Pemanfaatan Teknologi AI oleh 200 Siswa SMA dalam Mengerjakan Tugas',
      headers: ['Pola Pemanfaatan AI', 'Jumlah Siswa', 'Persentase (%)'],
      rows: [
        ['Menyalin penuh jawaban AI tanpa membaca/memahami (plagiasi)', 50, '25%'],
        ['Meminta AI membuat kerangka, lalu menulis & memverifikasi sendiri', 80, '40%'],
        ['Menggunakan AI hanya untuk mengecek tata bahasa (EYD) & latihan soal', 46, '23%'],
        ['Tidak menggunakan AI sama sekali dalam pengerjaan tugas', 24, '12%'],
        ['Total Responden', 200, '100%'],
      ],
    },
    note: 'Data simulasi etika pemanfaatan AI ditinjau dari Sumber Hukum Islam untuk asesmen PAI Kelas X (TP 5).',
  },
];

export const STIMULUS_MAP_PAI_X: Record<number, Stimulus> = STIMULI_PAI_X.reduce(
  (acc, stim) => {
    acc[stim.id] = stim;
    return acc;
  },
  {} as Record<number, Stimulus>
);

export const QUESTIONS_PAI_X: ExamQuestion[] = [
  // ==========================================
  // STIMULUS 1 (Nomor 1 - 7)
  // ==========================================
  {
    number: 1,
    stimulusId: 1,
    type: 'pg',
    level: 'L2',
    domain: 'literasi',
    topic: 'Fastābiqul Khairāt (Q.S. al-Mā\'idah/5:48)',
    prompt:
      'Berdasarkan Stimulus 1, perbedaan pandangan warga mengenai penyebab menumpuknya sampah di Batudaa Pantai sempat menghambat penyelesaian masalah. Sikap para siswa SMA yang paling mencerminkan pengamalan pesan Q.S. al-Mā\'idah/5:48 adalah ....',
    options: [
      {
        letter: 'A',
        text: 'membentuk forum debat terbuka untuk membuktikan bahwa wisatawan merupakan pihak yang paling bersalah',
      },
      {
        letter: 'B',
        text: 'menunggu pemerintah daerah menyediakan fasilitas tempat sampah terlebih dahulu sebelum mengajak warga bergerak',
      },
      {
        letter: 'C',
        text: 'mengalihkan energi perdebatan menjadi aksi nyata membersihkan pantai bersama masyarakat secara berkelanjutan',
      },
      {
        letter: 'D',
        text: 'membatasi kegiatan kebersihan hanya di lingkungan sekolah agar terhindar dari perbedaan pendapat warga pesisir',
      },
      {
        letter: 'E',
        text: 'menyusun laporan pengaduan resmi agar pelaku pembuang sampah plastik segera dijatuhi sanksi hukum',
      },
    ],
    correctAnswer: 'C',
    maxScore: 2,
    explanation:
      'Q.S. al-Mā\'idah/5:48 menegaskan bahwa perbedaan merupakan ujian dari Allah Swt. agar manusia berlomba-lomba dalam kebaikan (fastābiqul khairāt), bukan berdebat mencari siapa paling benar. Opsi C secara tepat mengalihkan perdebatan menjadi aksi nyata yang berdampak bagi lingkungan pesisir.',
  },
  {
    number: 2,
    stimulusId: 1,
    type: 'pg',
    level: 'L2',
    domain: 'numerasi',
    topic: 'Rata-rata Sampah Plastik per Peserta',
    prompt:
      'Berdasarkan data pada Tabel 1, efektivitas pengumpulan sampah plastik per orang diukur dari rata-rata kilogram sampah plastik yang berhasil dikumpulkan setiap peserta. Pekan dengan rata-rata pengumpulan sampah plastik per peserta tertinggi terjadi pada ....',
    options: [
      { letter: 'A', text: 'Pekan 1 dengan rata-rata 2,50 kg per peserta' },
      { letter: 'B', text: 'Pekan 2 dengan rata-rata 2,20 kg per peserta' },
      { letter: 'C', text: 'Pekan 3 dengan rata-rata 2,15 kg per peserta' },
      { letter: 'D', text: 'Pekan 4 dengan rata-rata 2,05 kg per peserta' },
      { letter: 'E', text: 'Pekan 1 dan Pekan 3 dengan rata-rata 2,25 kg per peserta' },
    ],
    correctAnswer: 'B',
    maxScore: 2,
    explanation:
      'Rata-rata sampah plastik per peserta: Pekan 1 = 48/24 = 2,00 kg; Pekan 2 = 66/30 = 2,20 kg; Pekan 3 = 64/32 = 2,00 kg; Pekan 4 = 82/40 = 2,05 kg. Nilai tertinggi terjadi pada Pekan 2 (2,20 kg/peserta).',
  },
  {
    number: 3,
    stimulusId: 1,
    type: 'pg_kompleks',
    level: 'L3',
    domain: 'literasi',
    topic: 'Keterkaitan Pemahaman Q.S. al-Mā\'idah/5:48 dan Aksi Nyata',
    instruction: 'Pilih tepat tiga pernyataan yang benar!',
    prompt:
      'Perhatikan rangkaian kegiatan siswa dalam Stimulus 1, mulai dari tadarus berpasangan hingga aksi bersih pantai. Manakah tiga pernyataan yang menunjukkan keterkaitan logis antara pemahaman Q.S. al-Mā\'idah/5:48 dan implementasi di lapangan?',
    options: [
      {
        letter: 'A',
        text: 'Ketelitian menyimak hukum tajwid mad dan idgam saat tadarus melatih disiplin yang tercermin dalam pencatatan data aksi secara rapi.',
      },
      {
        letter: 'B',
        text: 'Wawancara dengan tokoh pesisir membuktikan bahwa aksi kebaikan harus berbasis pemahaman sebab-akibat masalah nyata di masyarakat.',
      },
      {
        letter: 'C',
        text: 'Perbedaan pendapat di forum warga seharusnya diakhiri dengan memaksa seluruh pihak mengikuti satu tradisi lokal yang seragam.',
      },
      {
        letter: 'D',
        text: 'Keterbukaan rekapitulasi hasil aksi bertujuan menumbuhkan partisipasi sosial demi kebaikan bersama, bukan mencari pujian kelompok.',
      },
      {
        letter: 'E',
        text: 'Penerapan fastābiqul khairāt baru dianggap sah secara syariat apabila jumlah sampah yang terkumpul terus meningkat setiap pekannya.',
      },
    ],
    correctAnswers: ['A', 'B', 'D'],
    maxScore: 3,
    explanation:
      'Pernyataan A, B, dan D tepat karena menghubungkan kedisiplinan tadarus dengan ketelitian amal (A), berbasis analisis masalah nyata bersama warga (B), dan transparansi untuk menggerakkan kebaikan bersama (D). Opsi C dan E keliru.',
  },
  {
    number: 4,
    stimulusId: 1,
    type: 'benar_salah',
    level: 'L1',
    domain: 'literasi',
    topic: 'Kandungan Q.S. al-Mā\'idah/5:48 dan Aktivitas Siswa',
    prompt:
      'Berdasarkan Stimulus 1, tentukan apakah setiap pernyataan berikut Benar atau Salah terkait kandungan Q.S. al-Mā\'idah/5:48 dan aktivitas siswa!',
    statements: [
      {
        index: 1,
        text: 'Q.S. al-Mā\'idah/5:48 menjelaskan bahwa perbedaan syariat di antara umat manusia ditetapkan Allah Swt. sebagai ujian untuk berlomba dalam kebaikan.',
        correct: 'B',
      },
      {
        index: 2,
        text: 'Sebelum melakukan aksi lapangan, para siswa melaksanakan tadarus berpasangan dengan fokus menyimak hukum bacaan mad dan idgam.',
        correct: 'B',
      },
      {
        index: 3,
        text: 'Seluruh warga Batudaa Pantai dalam teks langsung sepakat tanpa perdebatan sejak awal mengenai pihak penyebab sampah pantai.',
        correct: 'S',
      },
    ],
    maxScore: 3,
    explanation:
      '(1) Benar, sesuai pesan pokok Q.S. al-Mā\'idah/5:48. (2) Benar, dijelaskan pada paragraf kedua stimulus. (3) Salah, teks menyatakan kondisi sampah sempat memicu perdebatan panjang di forum warga.',
  },
  {
    number: 5,
    stimulusId: 1,
    type: 'benar_salah',
    level: 'L2',
    domain: 'literasi',
    topic: 'Evaluasi Sikap Fastābiqul Khairāt',
    prompt:
      'Evaluasilah kesesuaian sikap berikut dengan semangat fastābiqul khairāt dalam konteks menjaga lingkungan pesisir!',
    statements: [
      {
        index: 1,
        text: 'Meniatkan kegiatan membersihkan pantai semata-mata mengharap rida Allah Swt. akan menjaga konsistensi amal meski tidak diliput media.',
        correct: 'B',
      },
      {
        index: 2,
        text: 'Membandingkan kontribusi antar-kelompok untuk membuktikan siapa yang paling berjasa merupakan inti dari perlombaan dalam kebaikan.',
        correct: 'S',
      },
      {
        index: 3,
        text: 'Mengajak wisatawan dan warga pesisir memilah sampah merupakan bentuk perluasan manfaat dari satu aksi kebaikan.',
        correct: 'B',
      },
    ],
    maxScore: 3,
    explanation:
      '(1) Benar, ikhlas karena Allah Swt. adalah fondasi fastābiqul khairāt. (2) Salah, berlomba dalam kebaikan tidak bertujuan merasa paling berjasa atau merendahkan pihak lain. (3) Benar, melibatkan masyarakat memperluas dampak kebaikan.',
  },
  {
    number: 6,
    stimulusId: 1,
    type: 'benar_salah',
    level: 'L3',
    domain: 'numerasi',
    topic: 'Analisis Kuantitatif Tabel Gerakan Pesisir Bersih',
    prompt:
      'Berdasarkan analisis data pada Tabel 1, tentukan kebenaran ketiga pernyataan kuantitatif berikut!',
    statements: [
      {
        index: 1,
        text: 'Total keseluruhan sampah yang berhasil dikumpulkan selama empat pekan aksi mencapai 330 kg.',
        correct: 'B',
      },
      {
        index: 2,
        text: 'Proporsi sampah plastik terhadap total seluruh sampah yang terkumpul selama empat pekan kurang dari 75%.',
        correct: 'S',
      },
      {
        index: 3,
        text: 'Persentase kenaikan total sampah yang terkumpul dari Pekan 1 ke Pekan 4 melampaui 70%.',
        correct: 'B',
      },
    ],
    maxScore: 3,
    explanation:
      '(1) Benar, 60 + 84 + 80 + 106 = 330 kg. (2) Salah, proporsi sampah plastik = 260/330 × 100% = 78,79% (lebih dari 75%). (3) Benar, kenaikan dari 60 kg ke 106 kg = (46/60) × 100% = 76,67% (melampaui 70%).',
  },
  {
    number: 7,
    stimulusId: 1,
    type: 'uraian',
    level: 'L3',
    domain: 'literasi',
    topic: 'Rancangan Program Kolaboratif Pengurangan Sampah Plastik Berbasis Fastābiqul Khairāt',
    prompt:
      'Aksi bersih pantai selama empat pekan pada Stimulus 1 menunjukkan tren partisipasi yang terus meningkat, tetapi volume sampah plastik masih sangat dominan (260 kg dari 330 kg). Rancanglah sebuah gagasan program lanjutan berbasis kolaborasi siswa dan warga Batudaa Pantai agar masalah sampah plastik berkurang dari sumbernya, serta jelaskan bagaimana gagasan Anda mencerminkan nilai fastābiqul khairāt tanpa memicu perdebatan sia-sia!',
    maxScore: 4,
    idealAnswer: [
      '1. Analisis akar masalah: Sampah plastik masih mendominasi sekitar 78,79% (260 kg dari 330 kg total sampah), sehingga pemungutan di hilir saja belum cukup tanpa pencegahan di sumbernya (pengunjung dan warga pesisir).',
      '2. Rancangan program kolaboratif hulu: Membentuk gerakan "Pesisir Minim Plastik" melalui kolaborasi siswa, karang taruna, pedagang pantai, dan warga—misalnya mendirikan Bank Sampah Pesisir & pojok tukar sampah plastik menjadi poin/produk daur ulang, menyediakan wadah pilah terpisah yang jelas di titik wisata, serta mengkampanyekan penggunaan botol minum isi ulang (tumbler) dan tas kain kepada pengunjung.',
      '3. Keterkaitan dengan Q.S. al-Mā\'idah/5:48 (fastābiqul khairāt): Program memfokuskan energi seluruh pihak (siswa, pedagang, nelayan, wisatawan) pada kompetisi solusi kreatif dan kebermanfaatan nyata karena Allah Swt., bukan mencari pihak yang paling bersalah atau larut dalam perdebatan.',
    ],
    alternativeAnswers: [
      'Gagasan program pencegahan hulu lain yang realistis di Batudaa Pantai (seperti pembatasan kantong plastik sekali pakai bersama pemilik warung wisata, ekobrik, atau edukasi terpadu) beserta analisis data 78,8% dan kaitan fastābiqul khairāt diterima penuh.',
    ],
    rubric: [
      {
        id: 'tp1_akar',
        aspectName: 'Analisis data akar masalah dominasi sampah plastik (260/330 kg = 78,8%)',
        maxScore: 1,
        score2Desc: 'Mengaitkan urgensi pencegahan dari sumber dengan data dominasi plastik (260 dari 330 kg atau ~78,8%)',
        score1Desc: 'Menyinggung tingginya sampah plastik secara umum tanpa angka',
        score0Desc: 'Tidak ada analisis masalah sampah plastik',
      },
      {
        id: 'tp1_program',
        aspectName: 'Rancangan program pencegahan hulu yang konkret & kolaboratif (siswa + warga)',
        maxScore: 2,
        score2Desc: 'Merancang program pencegahan hulu yang konkret, realistis, dan melibatkan kolaborasi aktif siswa serta warga/pedagang/wisatawan Batudaa Pantai',
        score1Desc: 'Program masih bersifat kebersihan umum atau kolaborasi belum operasional',
        score0Desc: 'Tidak ada rancangan program atau tidak relevan',
      },
      {
        id: 'tp1_nilai',
        aspectName: 'Keterkaitan logis dengan nilai fastābiqul khairāt (Q.S. al-Mā\'idah/5:48)',
        maxScore: 1,
        score2Desc: 'Menjelaskan keterkaitan gagasan dengan nilai fastābiqul khairāt berupa fokus pada aksi solusi & manfaat bersama tanpa perdebatan sia-sia',
        score1Desc: 'Menyebut fastābiqul khairāt secara singkat tanpa menjelaskan cara menghindari perdebatan',
        score0Desc: 'Tidak mengaitkan dengan nilai fastābiqul khairāt',
      },
    ],
    explanation:
      'Jawaban ideal mengintegrasikan analisis dominasi sampah plastik (260/330 = 78,8%), rancangan solusi preventif kolaboratif di sumber masalah bersama warga Batudaa Pantai, dan keterkaitan nyata dengan semangat fastābiqul khairāt.',
  },

  // ==========================================
  // STIMULUS 2 (Nomor 8 - 14)
  // ==========================================
  {
    number: 8,
    stimulusId: 2,
    type: 'pg',
    level: 'L1',
    domain: 'literasi',
    topic: 'Analogi Pohon dalam Syu\'ab al-Īmān',
    prompt:
      'Dalam Stimulus 2, para ulama mengibaratkan syu\'ab al-īmān (cabang-cabang iman) seperti sebatang pohon. Bagian yang berperan sebagai akar pohon dalam analogi tersebut adalah ....',
    options: [
      { letter: 'A', text: 'keyakinan yang tertanam kuat di dalam hati terhadap keesaan Allah Swt.' },
      { letter: 'B', text: 'kebiasaan menyingkirkan duri atau pecahan kaca dari jalan umum' },
      { letter: 'C', text: 'kemampuan menulis jurnal refleksi harian selama satu pekan penuh' },
      { letter: 'D', text: 'kepatuhan siswa terhadap tata tertib kehadiran di lingkungan sekolah' },
      { letter: 'E', text: 'rasa malu ketika melakukan kesalahan di hadapan teman sebaya' },
    ],
    correctAnswer: 'A',
    maxScore: 2,
    explanation:
      'Sesuai paragraf pertama Stimulus 2, akar pohon melambangkan keyakinan/kepercayaan dalam hati, sedangkan ucapan lisan dan tindakan anggota badan adalah ranting-rantingnya.',
  },
  {
    number: 9,
    stimulusId: 2,
    type: 'pg',
    level: 'L2',
    domain: 'numerasi',
    topic: 'Persentase Peningkatan Praktik Cabang Iman',
    prompt:
      'Berdasarkan data pada Tabel 2, persentase peningkatan jumlah siswa yang konsisten mempraktikkan cabang iman \'menyingkirkan benda berbahaya di jalan\' dari Hari ke-1 hingga Hari ke-7 adalah sebesar ....',
    options: [
      { letter: 'A', text: '50%' },
      { letter: 'B', text: '75%' },
      { letter: 'C', text: '80%' },
      { letter: 'D', text: '100%' },
      { letter: 'E', text: '133%' },
    ],
    correctAnswer: 'D',
    maxScore: 2,
    explanation:
      'Hari ke-1 = 16 siswa, Hari ke-7 = 32 siswa. Persentase peningkatan = ((32 - 16) / 16) × 100% = (16 / 16) × 100% = 100%.',
  },
  {
    number: 10,
    stimulusId: 2,
    type: 'pg_kompleks',
    level: 'L3',
    domain: 'literasi',
    topic: 'Dinamika Iman dan Pembiasaan Jurnal 7 Hari',
    instruction: 'Pilih tepat tiga pernyataan yang benar!',
    prompt:
      'Stimulus 2 menegaskan bahwa iman bersifat dinamis—dapat bertambah dan berkurang. Manakah tiga simpulan yang tepat berdasarkan hadis riwayat Muslim dan pelaksanaan program Jurnal 7 Hari Ranting Iman?',
    options: [
      {
        letter: 'A',
        text: 'Tindakan fisik sederhana seperti memindahkan pecahan kaca di jalan memiliki nilai keimanan apabila dilandasi kepedulian karena Allah Swt.',
      },
      {
        letter: 'B',
        text: 'Pembiasaan mencatat perilaku harian membantu siswa menyadari bahwa kualitas iman terukur dari konsistensi amal, bukan sekadar hafalan.',
      },
      {
        letter: 'C',
        text: 'Cabang iman yang paling rendah nilainya boleh diabaikan selama seseorang sudah mengucapkan kalimat syahadat secara rutin.',
      },
      {
        letter: 'D',
        text: 'Rasa malu yang diajarkan dalam hadis berfungsi sebagai rem moral dari dalam diri agar remaja menjauhi ucapan kasar dan kecurangan.',
      },
      {
        letter: 'E',
        text: 'Menurunnya konsistensi menepati janji dalam keseharian tidak memengaruhi kualitas iman seseorang karena urusan janji bersifat duniawi.',
      },
    ],
    correctAnswers: ['A', 'B', 'D'],
    maxScore: 3,
    explanation:
      'Opsi A, B, dan D tepat mencerminkan integrasi hati, lisan, dan perbuatan dalam syu\'ab al-īmān. Opsi C salah karena semua cabang iman saling menguatkan; opsi E salah karena menepati janji memengaruhi naik-turunnya keimanan.',
  },
  {
    number: 11,
    stimulusId: 2,
    type: 'benar_salah',
    level: 'L1',
    domain: 'literasi',
    topic: 'Klasifikasi Cabang-cabang Iman',
    prompt:
      'Berdasarkan Stimulus 2, tentukan kebenaran pernyataan berikut mengenai klasifikasi cabang-cabang iman!',
    statements: [
      {
        index: 1,
        text: 'Menurut hadis riwayat Imam Muslim, cabang iman yang paling tinggi adalah ucapan Lā ilāha illallāh.',
        correct: 'B',
      },
      {
        index: 2,
        text: 'Cabang-cabang iman hanya mencakup ibadah ritual di dalam masjid dan tidak berkaitan dengan keselamatan pengguna jalan.',
        correct: 'S',
      },
      {
        index: 3,
        text: 'Program Jurnal 7 Hari Ranting Iman dirancang untuk melatih tiga ranah cabang iman sekaligus: hati, lisan, dan anggota badan.',
        correct: 'B',
      },
    ],
    maxScore: 3,
    explanation:
      '(1) Benar, disebutkan eksplisit di paragraf pertama. (2) Salah, hadis mencontohkan menyingkirkan gangguan dari jalan sebagai bagian dari iman. (3) Benar, ketiga ranah tercakup pada Tabel 2.',
  },
  {
    number: 12,
    stimulusId: 2,
    type: 'benar_salah',
    level: 'L3',
    domain: 'numerasi',
    topic: 'Evaluasi Kuantitatif Tabel Konsistensi Cabang Iman',
    prompt:
      'Perhatikan data 40 siswa pada Tabel 2, lalu tentukan apakah ketiga pernyataan kuantitatif berikut Benar atau Salah!',
    statements: [
      {
        index: 1,
        text: 'Total seluruh praktik cabang iman yang tercatat pada Hari ke-7 mencapai 90 praktik, meningkat 42 praktik dibandingkan Hari ke-1.',
        correct: 'B',
      },
      {
        index: 2,
        text: 'Pada Hari ke-7, lebih dari 80% dari seluruh siswa kelas X telah konsisten mempraktikkan cabang iman \'menepati janji dan hadir tepat waktu\'.',
        correct: 'S',
      },
      {
        index: 3,
        text: 'Ditinjau dari persentase kenaikan terhadap angka Hari ke-1, kategori \'menjaga rasa malu\' mencatat persentase lonjakan tertinggi dibandingkan dua kategori lainnya.',
        correct: 'B',
      },
    ],
    maxScore: 3,
    explanation:
      '(1) Benar, Hari ke-7 = 32+30+28 = 90; Hari ke-1 = 16+20+12 = 48; selisih = 90 - 48 = 42. (2) Salah, siswa menepati janji pada Hari ke-7 = 30/40 × 100% = 75% (tidak lebih dari 80%). (3) Benar, lonjakan \'menjaga rasa malu\' = (28-12)/12 × 100% = 133,3%, lebih tinggi daripada benda berbahaya (+100%) dan menepati janji (+50%).',
  },
  {
    number: 13,
    stimulusId: 2,
    type: 'benar_salah',
    level: 'L3',
    domain: 'literasi',
    topic: 'Penerapan Konsep Al-Ḥayā\' (Rasa Malu) di Sekolah',
    prompt:
      'Analisislah penerapan konsep rasa malu (al-ḥayā\') sebagai bagian dari cabang iman dalam pergaulan pelajar SMA!',
    statements: [
      {
        index: 1,
        text: 'Seorang siswa yang enggan menyontek saat ujian meskipun tidak diawasi guru menunjukkan berfungsinya rasa malu yang berakar pada iman.',
        correct: 'B',
      },
      {
        index: 2,
        text: 'Rasa malu yang diajarkan Islam mendorong pelajar bersikap pasif dan enggan bertanya di kelas saat belum memahami pelajaran.',
        correct: 'S',
      },
      {
        index: 3,
        text: 'Meningkatnya jumlah siswa yang menahan diri dari ucapan kasar pada Hari ke-7 menunjukkan bahwa keimanan dapat dilatih melalui pembiasaan sadar.',
        correct: 'B',
      },
    ],
    maxScore: 3,
    explanation:
      '(1) Benar, malu berbuat curang di hadapan Allah Swt. adalah wujud al-ḥayā\'. (2) Salah, malu dalam Islam adalah malu berbuat maksiat/keburukan, bukan malu menuntut ilmu atau berbuat baik. (3) Benar, pembiasaan sadar menumbuhkan iman.',
  },
  {
    number: 14,
    stimulusId: 2,
    type: 'uraian',
    level: 'L3',
    domain: 'literasi',
    topic: 'Kaitan Akar Iman dengan Kepedulian Sosial & Rencana Jurnal Refleksi 3 Ranah',
    prompt:
      'Mengapa tindakan sederhana seperti menyingkirkan pecahan kaca dari jalan dipandang Rasulullah saw. sebagai bukti nyata keimanan? Selanjutnya, susunlah rencana jurnal refleksi pribadi Anda dengan mencantumkan tiga contoh perilaku konkret yang mewakili cabang iman hati, lisan, dan anggota badan di lingkungan sekolah!',
    maxScore: 4,
    idealAnswer: [
      '1. Makna keimanan di balik menyingkirkan pecahan kaca: Tindakan kecil tersebut lahir dari akar keyakinan dalam hati—yaitu kesadaran bahwa Allah Swt. mengawasi setiap amal dan kasih sayang terhadap sesama makhluk. Meskipun tampak sepele dan sering tidak dilihat orang, menyingkirkan bahaya di ruang publik membuktikan iman itu hidup, peduli keselamatan orang lain, dan diamalkan tanpa pamrih.',
      '2. Rencana Jurnal Refleksi Pribadi (3 Ranah di Sekolah):',
      '- Ranah Hati (Qalb): Meluruskan niat belajar ikhlas karena Allah Swt., menjaga rasa malu (al-ḥayā\') agar tidak tergoda menyontek, dan menahan diri dari rasa iri terhadap prestasi teman.',
      '- Ranah Lisan: Membiasakan berkata jujur dan santun kepada guru maupun teman, tidak mengumpat/mengejek, serta menepati janji saat kerja kelompok.',
      '- Ranah Anggota Badan: Datang ke sekolah tepat waktu, merapikan fasilitas kelas/laboratorium, dan sigap menyingkirkan duri, sampah tajam, atau genangan licin di koridor sekolah.',
    ],
    alternativeAnswers: [
      'Penjelasan alasan teologis-sosial (iman melahirkan kepedulian sosial & keikhlasan) ditambah masing-masing satu contoh konkret yang tepat untuk hati, lisan, dan anggota badan di sekolah memperoleh skor penuh 4.',
    ],
    rubric: [
      {
        id: 'tp2_alasan',
        aspectName: 'Penjelasan hubungan akar iman dengan tindakan menyingkirkan bahaya dari jalan',
        maxScore: 1,
        score2Desc: 'Menjelaskan keterkaitan akar iman (kesadaran diawasi Allah Swt. & kasih sayang/kepedulian keselamatan sesama) dengan tindakan sederhana yang bernilai ibadah',
        score1Desc: 'Menjelaskan secara umum tanpa mengaitkan akar iman dengan kepedulian sosial',
        score0Desc: 'Tidak menjelaskan alasan keimanan',
      },
      {
        id: 'tp2_hati',
        aspectName: 'Contoh perilaku konkret cabang iman ranah Hati di sekolah',
        maxScore: 1,
        score2Desc: 'Menuliskan contoh perilaku konkret ranah hati yang spesifik di sekolah (misal meluruskan niat, jujur/malu menyontek dalam hati, atau menahan dengki)',
        score1Desc: 'Contoh masih sangat umum/normatif',
        score0Desc: 'Tidak mencantumkan contoh ranah hati',
      },
      {
        id: 'tp2_lisan',
        aspectName: 'Contoh perilaku konkret cabang iman ranah Lisan di sekolah',
        maxScore: 1,
        score2Desc: 'Menuliskan contoh perilaku konkret ranah lisan yang spesifik di sekolah (misal berkata santun/jujur, menjauhi ghibah & kata kasar)',
        score1Desc: 'Contoh kurang spesifik',
        score0Desc: 'Tidak mencantumkan contoh ranah lisan',
      },
      {
        id: 'tp2_badan',
        aspectName: 'Contoh perilaku konkret cabang iman ranah Anggota Badan di sekolah',
        maxScore: 1,
        score2Desc: 'Menuliskan contoh perilaku konkret ranah anggota badan di sekolah (misal hadir tepat waktu, menjaga fasilitas, atau menyingkirkan benda berbahaya)',
        score1Desc: 'Contoh kurang spesifik',
        score0Desc: 'Tidak mencantumkan contoh ranah anggota badan',
      },
    ],
    explanation:
      'Menyingkirkan bahaya mencerminkan kepekaan sosial dan ketaatan tanpa pamrih yang lahir dari iman di hati, serta harus diwujudkan seimbang pada ranah hati, lisan, dan anggota badan.',
  },

  // ==========================================
  // STIMULUS 3 (Nomor 15 - 21)
  // ==========================================
  {
    number: 15,
    stimulusId: 3,
    type: 'pg',
    level: 'L2',
    domain: 'literasi',
    topic: 'Identifikasi Penyakit Hati Sum\'ah',
    prompt:
      'Seorang siswa rutin berinfak setiap Jumat, lalu sengaja menceritakan nominal sumbangannya di grup percakapan kelas agar teman-temannya membicarakan kedermawanannya. Berdasarkan Stimulus 3, penyakit hati yang paling tepat menggambarkan perilaku tersebut adalah ....',
    options: [
      { letter: 'A', text: 'hasad, karena merasa tersaingi oleh kemampuan ekonomi teman-teman sekelasnya' },
      { letter: 'B', text: 'sum\'ah, karena sengaja memperdengarkan atau menceritakan amal demi memperoleh sanjungan' },
      { letter: 'C', text: 'hubb ad-dunyā, karena mengumpulkan harta secara berlebihan untuk membeli barang mewah' },
      { letter: 'D', text: 'takabur, karena menolak nasihat guru ketika diingatkan untuk bersedekah secara rutin' },
      { letter: 'E', text: 'riya\', karena seluruh kegiatan infak tersebut dilakukan secara diam-diam tanpa diketahui orang' },
    ],
    correctAnswer: 'B',
    maxScore: 2,
    explanation:
      'Stimulus 3 membedakan riya\' (beramal agar dilihat) dan sum\'ah (memperdengarkan/menceritakan ulang amal agar didengar dan disanjung). Menceritakan nominal infak di grup agar dibicarakan adalah contoh tepat sum\'ah.',
  },
  {
    number: 16,
    stimulusId: 3,
    type: 'pg',
    level: 'L2',
    domain: 'numerasi',
    topic: 'Persentase Gabungan Indikasi Penyakit Hati',
    prompt:
      'Berdasarkan data survei Rohis terhadap 120 pelajar SMA pada Tabel 3, persentase gabungan responden yang motivasinya masih terindikasi penyakit hati (riya\', sum\'ah, takabur, dan hasad) adalah ....',
    options: [
      { letter: 'A', text: '50%' },
      { letter: 'B', text: '60%' },
      { letter: 'C', text: '65%' },
      { letter: 'D', text: '75%' },
      { letter: 'E', text: '85%' },
    ],
    correctAnswer: 'D',
    maxScore: 2,
    explanation:
      'Jumlah responden terindikasi penyakit hati = 36 + 24 + 18 + 12 = 90 siswa (atau 30% + 20% + 15% + 10% = 75%). Jadi 90/120 × 100% = 75%.',
  },
  {
    number: 17,
    stimulusId: 3,
    type: 'pg_kompleks',
    level: 'L3',
    domain: 'literasi',
    topic: 'Dinamika Takabur, Hasad, dan Media Sosial',
    instruction: 'Pilih tepat tiga pernyataan yang benar!',
    prompt:
      'Analisislah hubungan antara sikap takabur, hasad, dan perilaku bermedia sosial pada Stimulus 3. Manakah tiga pernyataan yang tepat menggambarkan dinamika penyakit hati tersebut?',
    options: [
      {
        letter: 'A',
        text: 'Sifat hasad kerap berawal dari takabur karena hati merasa diri paling berhak mendapatkan nikmat dibandingkan orang lain.',
      },
      {
        letter: 'B',
        text: 'Komentar sindiran terhadap prestasi teman di linimasa dapat menjadi wujud fisik dari rasa sakit hati akibat hasad.',
      },
      {
        letter: 'C',
        text: 'Mengunggah kegiatan sosial di media sosial secara otomatis tergolong riya\' tanpa perlu melihat niat pemilik akun.',
      },
      {
        letter: 'D',
        text: 'Pemantauan jumlah like secara obsesif pada unggahan ibadah berpotensi menggeser niat ibadah dari ikhlas menjadi riya\'.',
      },
      {
        letter: 'E',
        text: 'Sifat hubb ad-dunyā tidak berkaitan dengan gaya hidup pamer di media sosial karena hanya berhubungan dengan ibadah ritual.',
      },
    ],
    correctAnswers: ['A', 'B', 'D'],
    maxScore: 3,
    explanation:
      'Opsi A, B, dan D selaras dengan analisis sebab-akibat penyakit hati di Stimulus 3. Opsi C keliru karena ada 25% responden yang murni berbagi inspirasi/dakwah (niat menentukan); opsi E keliru karena hubb ad-dunyā justru mendorong gaya hidup pamer.',
  },
  {
    number: 18,
    stimulusId: 3,
    type: 'benar_salah',
    level: 'L1',
    domain: 'literasi',
    topic: 'Definisi Riya\', Hasad, dan Hubb ad-Dunyā',
    prompt:
      'Berdasarkan definisi dalam Stimulus 3, tentukan kebenaran ketiga pernyataan berikut!',
    statements: [
      {
        index: 1,
        text: 'Riya\' merupakan penyakit hati yang muncul saat seseorang melakukan amal kebaikan agar dilihat dan dipuji manusia.',
        correct: 'B',
      },
      {
        index: 2,
        text: 'Hasad adalah perasaan kagum yang mendorong seseorang meneladani kerja keras temannya tanpa mengharapkan nikmat temannya hilang.',
        correct: 'S',
      },
      {
        index: 3,
        text: 'Kecintaan berlebihan terhadap dunia (hubb ad-dunyā) dapat mendorong seseorang hidup berfoya-foya demi pengakuan sosial.',
        correct: 'B',
      },
    ],
    maxScore: 3,
    explanation:
      '(1) Benar, sesuai definisi riya\' pada paragraf 1. (2) Salah, perasaan ingin meneladani tanpa berharap nikmat orang lain hilang disebut ghibṭah, sedangkan hasad menginginkan nikmat orang lain hilang. (3) Benar, sesuai paragraf 1.',
  },
  {
    number: 19,
    stimulusId: 3,
    type: 'benar_salah',
    level: 'L2',
    domain: 'literasi',
    topic: 'Keterkaitan Niat Hati dan Perilaku Bermedia Sosial',
    prompt:
      'Nilailah keterkaitan antara niat tersembunyi di dalam hati dan perilaku fisik di media sosial berikut ini!',
    statements: [
      {
        index: 1,
        text: 'Menghapus unggahan sedekah karena jumlah penontonnya sedikit merupakan tanda kuat bahwa niat awalnya tercampur riya\'.',
        correct: 'B',
      },
      {
        index: 2,
        text: 'Berbagi informasi penggalangan dana bencana di media sosial sambil menyembunyikan nominal sedekah pribadi dapat menjaga keikhlasan.',
        correct: 'B',
      },
      {
        index: 3,
        text: 'Seseorang yang merasa amal ibadahnya jauh lebih sempurna daripada teman-temannya telah terbebas dari bahaya takabur.',
        correct: 'S',
      },
    ],
    maxScore: 3,
    explanation:
      '(1) Benar, kecewa karena kurang pujian menandakan orientasi pada pandangan manusia. (2) Benar, mengajak kebaikan sambil merahasiakan amal pribadi melindungi dari riya\'. (3) Salah, merasa diri lebih sempurna justru merupakan inti takabur.',
  },
  {
    number: 20,
    stimulusId: 3,
    type: 'benar_salah',
    level: 'L3',
    domain: 'numerasi',
    topic: 'Analisis Numerik Survei Motivasi Unggahan Media Sosial',
    prompt:
      'Berdasarkan data survei 120 pelajar pada Tabel 3, tentukan apakah ketiga pernyataan numerik berikut Benar atau Salah!',
    statements: [
      {
        index: 1,
        text: 'Perbandingan jumlah responden yang terindikasi riya\' terhadap responden yang terindikasi hasad adalah 3 : 1.',
        correct: 'B',
      },
      {
        index: 2,
        text: 'Jumlah responden yang murni berbagi inspirasi/dakwah lebih banyak daripada gabungan responden yang terindikasi takabur dan hasad.',
        correct: 'S',
      },
      {
        index: 3,
        text: 'Tepat separuh (50%) dari seluruh responden survei didominasi oleh motivasi riya\' dan sum\'ah.',
        correct: 'B',
      },
    ],
    maxScore: 3,
    explanation:
      '(1) Benar, riya\' = 36, hasad = 12, rasio 36 : 12 = 3 : 1. (2) Salah, murni berbagi inspirasi = 30 siswa; gabungan takabur (18) + hasad (12) = 30 siswa (sama banyak, bukan lebih banyak). (3) Benar, riya\' (36) + sum\'ah (24) = 60 siswa dari 120 = 50%.',
  },
  {
    number: 21,
    stimulusId: 3,
    type: 'uraian',
    level: 'L3',
    domain: 'literasi',
    topic: 'Strategi Membentengi Diri dari Riya\' dan Sum\'ah di Media Sosial',
    prompt:
      'Melihat tingginya indikasi riya\' dan sum\'ah (50% responden) pada Tabel 3, rumuskan empat langkah konkret yang dapat dilakukan pelajar SMA untuk membentengi diri dari riya\' dan sum\'ah saat bermedia sosial, lengkap dengan dasar nilai Islam atau dalil pendukungnya!',
    maxScore: 4,
    idealAnswer: [
      'Empat langkah operasional membentengi diri dari riya\' dan sum\'ah di media sosial:',
      '1. Tajdīdun Niyyah (memperbarui niat sebelum mengunggah): bertanya kepada diri sendiri apakah unggahan bermanfaat sebagai dakwah/inspirasi atau hanya mengejar validasi pujian.',
      '2. Membiasakan amal sirr (ibadah dan sedekah rahasia): misalnya berinfak secara anonim tanpa mengunggah struk atau nominal ke story/grup percakapan.',
      '3. Menonaktifkan notifikasi/tidak memantau jumlah like, viewers, atau komentar secara obsesif agar hati tidak bergantung pada penilaian manusia.',
      '4. Membatasi konten ibadah pribadi (fasting story/ibadah rutin) dan menggantinya dengan konten edukatif yang tidak menonjolkan citra kesalehan diri.',
      'Dasar nilai/dalil Islam: Q.S. al-Bayyinah/98:5 tentang perintah beribadah dengan mengikhlaskan ketaatan semata-mata karena Allah Swt., serta hadis tentang keutamaan bersedekah secara tersembunyi sehingga tangan kiri tidak mengetahui apa yang diinfakkan tangan kanan (dan hadis "Innamal a\'mālu bin-niyyāt").',
    ],
    alternativeAnswers: [
      'Empat langkah praktis berbeda yang operasional untuk pelajar di media sosial (misal puasa pamer/detoks validasi, anonimitas sedekah, kurasi konten, evaluasi niat sebelum-sesudah posting) disertai nilai/dalil keikhlasan yang tepat memperoleh skor penuh 4.',
    ],
    rubric: [
      {
        id: 'tp3_langkah',
        aspectName: 'Empat langkah praktis dan operasional membentengi diri dari riya\' & sum\'ah di media sosial',
        maxScore: 3,
        score2Desc: 'Merumuskan 4 langkah konkret, berbeda, dan operasional dalam konteks penggunaan media sosial remaja (bukan sekadar kalimat normatif)',
        score1Desc: 'Hanya merumuskan 2–3 langkah operasional atau penjelasan masih umum',
        score0Desc: 'Kurang dari 2 langkah atau tidak relevan',
      },
      {
        id: 'tp3_dalil',
        aspectName: 'Dasar nilai Islam atau dalil pendukung tentang keikhlasan',
        maxScore: 1,
        score2Desc: 'Menyertakan dasar nilai keikhlasan dan dalil Al-Qur\'an/Hadis yang relevan (misal Q.S. al-Bayyinah/98:5, hadis niat, atau hadis sedekah tangan kanan-kiri)',
        score1Desc: 'Menyebut konsep ikhlas secara umum tanpa rujukan nilai/dalil yang jelas',
        score0Desc: 'Tidak menyertakan nilai Islam atau dalil pendukung',
      },
    ],
    explanation:
      'Jawaban harus operasional (bukan sekadar "jangan riya\'"), kontekstual dengan media sosial remaja, memuat 4 langkah berbeda, dan mengaitkannya dengan prinsip keikhlasan dalam Al-Qur\'an/Hadis.',
  },

  // ==========================================
  // STIMULUS 4 (Nomor 22 - 28)
  // ==========================================
  {
    number: 22,
    stimulusId: 4,
    type: 'pg',
    level: 'L2',
    domain: 'literasi',
    topic: 'Prinsip Uang sebagai Alat Tukar vs Praktik Riba',
    prompt:
      'Prinsip utama ekonomi syariah dalam Stimulus 4 menegaskan bahwa uang tidak boleh berkembang sendiri tanpa usaha produktif atau aset riil. Praktik yang paling bertentangan dengan prinsip tersebut adalah ....',
    options: [
      {
        letter: 'A',
        text: 'pembagian keuntungan hasil tangkapan ikan berdasarkan nisbah yang disepakati bersama',
      },
      {
        letter: 'B',
        text: 'jual beli jaring nelayan secara cicilan dengan margin keuntungan yang ditetapkan sejak awal',
      },
      {
        letter: 'C',
        text: 'penetapan tambahan bunga tetap 20% atas pinjaman modal melaut meskipun nelayan sedang merugi',
      },
      {
        letter: 'D',
        text: 'pembentukan koperasi syariah pesisir untuk memfasilitasi kebutuhan alat tangkap anggota',
      },
      {
        letter: 'E',
        text: 'penanggungan kerugian modal oleh pemilik dana ketika usaha melaut terdampak badai laut',
      },
    ],
    correctAnswer: 'C',
    maxScore: 2,
    explanation:
      'Penetapan tambahan bunga tetap atas pinjaman uang tanpa membagi risiko usaha (Skema A tengkulak) merupakan praktik riba yang menjadikan uang beranak-pinak sendiri, sehingga bertentangan dengan prinsip ekonomi syariah.',
  },
  {
    number: 23,
    stimulusId: 4,
    type: 'pg',
    level: 'L2',
    domain: 'numerasi',
    topic: 'Perhitungan Cicilan Akad Murābaḥah',
    prompt:
      'Seorang nelayan membeli jaring melalui fasilitas akad murābaḥah di Koperasi Syariah pesisir sebagaimana dijelaskan pada Stimulus 4 (harga beli Rp2.000.000, margin disepakati 15%, dicicil merata selama 10 bulan). Besar cicilan yang wajib dibayarkan nelayan setiap bulannya adalah ....',
    options: [
      { letter: 'A', text: 'Rp200.000' },
      { letter: 'B', text: 'Rp215.000' },
      { letter: 'C', text: 'Rp230.000' },
      { letter: 'D', text: 'Rp250.000' },
      { letter: 'E', text: 'Rp300.000' },
    ],
    correctAnswer: 'C',
    maxScore: 2,
    explanation:
      'Margin = 15% × Rp2.000.000 = Rp300.000. Total harga jual murābaḥah = Rp2.000.000 + Rp300.000 = Rp2.300.000. Cicilan per bulan (10 bulan) = Rp2.300.000 / 10 = Rp230.000.',
  },
  {
    number: 24,
    stimulusId: 4,
    type: 'pg_kompleks',
    level: 'L3',
    domain: 'literasi',
    topic: 'Perbedaan Substantif Ekonomi Syariah vs Praktik Ribawi',
    instruction: 'Pilih tepat tiga argumen yang benar!',
    prompt:
      'Sebagian masyarakat berpendapat bahwa lembaga keuangan syariah hanya mengganti istilah bunga menjadi margin. Berdasarkan prinsip fikih muamalah pada Stimulus 4, manakah tiga argumen yang tepat untuk membedakan praktik syariah yang sah dengan praktik ribawi?',
    options: [
      {
        letter: 'A',
        text: 'Akad murābaḥah berbasis pada objek barang nyata (seperti jaring), bukan sekadar meminjamkan uang tunai berbunga.',
      },
      {
        letter: 'B',
        text: 'Harga jual pada akad murābaḥah bersifat tetap sejak akad disepakati dan tidak bertambah berlipat melalui denda berbunga.',
      },
      {
        letter: 'C',
        text: 'Pada akad muḍārabah, pemilik modal ikut menanggung risiko kerugian finansial jika usaha rugi akibat faktor alam di luar kelalaian.',
      },
      {
        letter: 'D',
        text: 'Bank atau Koperasi Syariah menjamin keuntungan tetap dalam persentase tertentu setiap bulan bagi pemilik modal meski usaha merugi.',
      },
      {
        letter: 'E',
        text: 'Margin keuntungan pada transaksi syariah boleh dinaikkan sewaktu-waktu secara sepihak mengikuti fluktuasi suku bunga pasar.',
      },
    ],
    correctAnswers: ['A', 'B', 'C'],
    maxScore: 3,
    explanation:
      'Opsi A, B, dan C menunjukkan perbedaan substantif (bukan sekadar ganti istilah): adanya aset riil pada murābaḥah (A), harga tetap tanpa bunga berbunga (B), serta pembagian risiko pada muḍārabah (C). Opsi D dan E ciri praktik ribawi.',
  },
  {
    number: 25,
    stimulusId: 4,
    type: 'benar_salah',
    level: 'L1',
    domain: 'literasi',
    topic: 'Instrumen dan Prinsip Dasar Ekonomi Syariah',
    prompt:
      'Berdasarkan Stimulus 4, tentukan kebenaran ketiga pernyataan berikut tentang instrumen ekonomi syariah!',
    statements: [
      {
        index: 1,
        text: 'Bank Syariah, Asuransi Syariah, dan Koperasi Syariah merupakan instrumen keuangan modern yang beroperasi berlandaskan fikih muamalah.',
        correct: 'B',
      },
      {
        index: 2,
        text: 'Murābaḥah adalah akad jual beli dengan menyebutkan harga perolehan dan margin keuntungan yang disepakati bersama sejak awal.',
        correct: 'B',
      },
      {
        index: 3,
        text: 'Dalam prinsip ekonomi syariah, uang diposisikan sebagai barang dagangan yang dapat menghasilkan bunga tanpa aktivitas usaha.',
        correct: 'S',
      },
    ],
    maxScore: 3,
    explanation:
      '(1) Benar, sesuai paragraf 1 Stimulus 4. (2) Benar, sesuai definisi murābaḥah pada Stimulus 4. (3) Salah, uang diposisikan sebagai alat tukar, bukan komoditas yang boleh beranak-pinak sendiri.',
  },
  {
    number: 26,
    stimulusId: 4,
    type: 'benar_salah',
    level: 'L2',
    domain: 'literasi',
    topic: 'Aturan Pembagian Risiko Akad Muḍārabah',
    prompt:
      'Evaluasilah aturan pembagian risiko pada akad muḍārabah antara pemilik modal dan nelayan penggarap!',
    statements: [
      {
        index: 1,
        text: 'Jika hasil tangkapan menurun karena badai laut sehingga modal berkurang, kerugian modal ditanggung pemilik modal sedangkan nelayan kehilangan tenaga dan waktunya.',
        correct: 'B',
      },
      {
        index: 2,
        text: 'Apabila kerugian terjadi karena nelayan penggarap sengaja melalaikan perawatan perahu dan melanggar kesepakatan, nelayan tetap bebas dari tanggung jawab.',
        correct: 'S',
      },
      {
        index: 3,
        text: 'Pembagian nisbah 40% : 60% pada akad muḍārabah dihitung dari keuntungan bersih setelah modal operasional dikembalikan, bukan dari pendapatan kotor.',
        correct: 'B',
      },
    ],
    maxScore: 3,
    explanation:
      '(1) Benar, prinsip dasar muḍārabah membagi risiko secara adil saat terjadi force majeure/cuaca buruk. (2) Salah, jika kerugian akibat kelalaian/pelanggaran penggarap, penggarap wajib bertanggung jawab. (3) Benar, sesuai Tabel 4 (laba bersih Rp3.000.000 yang dibagi 40:60).',
  },
  {
    number: 27,
    stimulusId: 4,
    type: 'benar_salah',
    level: 'L3',
    domain: 'literasi',
    topic: 'Penilaian Kritis Dampak Sosial-Ekonomi Skema A vs Skema B',
    prompt:
      'Berikan penilaian kritis terhadap dampak sosial-ekonomi praktik pembiayaan tengkulak (Skema A) dibandingkan Skema B bagi nelayan Batudaa Pantai!',
    statements: [
      {
        index: 1,
        text: 'Skema A berpotensi menjebak nelayan dalam lingkaran utang berkepanjangan apabila musim cuaca buruk terjadi beberapa bulan berturut-turut.',
        correct: 'B',
      },
      {
        index: 2,
        text: 'Skema B menciptakan hubungan kemitraan yang saling mendukung karena pemilik modal dan nelayan sama-sama berkepentingan menjaga keberhasilan usaha.',
        correct: 'B',
      },
      {
        index: 3,
        text: 'Skema A lebih adil secara syariah dibandingkan Skema B karena pada Kondisi 1 (Panen Bagus) sisa uang yang diterima nelayan lebih besar.',
        correct: 'S',
      },
    ],
    maxScore: 3,
    explanation:
      '(1) Benar, beban bunga tetap saat rugi langsung melahirkan utang baru Rp1.300.000/bulan. (2) Benar, bagi hasil menyelaraskan kepentingan kedua pihak. (3) Salah, keadilan syariah tidak dilihat saat untung saja, melainkan pada larangan riba dan pembagian risiko yang tidak menzalimi pihak lemah saat rugi.',
  },
  {
    number: 28,
    stimulusId: 4,
    type: 'uraian',
    level: 'L3',
    domain: 'numerasi',
    topic: 'Perhitungan Komparatif dan Rekomendasi Pembiayaan Nelayan (Skema A vs B)',
    prompt:
      'Berdasarkan Tabel 4, hitunglah secara terperinci besar pendapatan bersih atau beban utang yang dialami nelayan penggarap pada Skema A (Tengkulak) dan Skema B (Muḍārabah 40:60) untuk Kondisi 1 (Panen Bagus) dan Kondisi 2 (Cuaca Buruk)! Selanjutnya, berikan rekomendasi Anda: skema mana yang lebih melindungi keberlanjutan ekonomi nelayan Batudaa Pantai dan mengapa?',
    maxScore: 5,
    idealAnswer: [
      '1. Kondisi 1 (Panen Bagus — Pendapatan Kotor Rp7.000.000, Modal Rp4.000.000):',
      '- Skema A (Tengkulak): Kewajiban bayar = Rp4.000.000 + (20% × Rp4.000.000) = Rp4.800.000. Pendapatan bersih nelayan = Rp7.000.000 - Rp4.800.000 = Rp2.200.000.',
      '- Skema B (Muḍārabah 40:60): Modal dikembalikan Rp4.000.000 sehingga laba bersih = Rp7.000.000 - Rp4.000.000 = Rp3.000.000. Bagian nelayan (60%) = 60% × Rp3.000.000 = Rp1.800.000 (pemilik modal 40% = Rp1.200.000). Selisih pada panen bagus: Skema A lebih tinggi Rp400.000.',
      '2. Kondisi 2 (Cuaca Buruk — Pendapatan Kotor Rp3.500.000, Modal Rp4.000.000):',
      '- Skema A (Tengkulak): Tetap wajib bayar Rp4.800.000, sehingga nelayan defisit/berutang = Rp3.500.000 - Rp4.800.000 = -Rp1.300.000 (beban utang Rp1.300.000).',
      '- Skema B (Muḍārabah 40:60): Terjadi kerugian modal Rp500.000 akibat cuaca buruk (bukan kelalaian) yang ditanggung pemilik modal, sehingga beban utang nelayan = Rp0 (perlindungan Rp1.300.000 dibanding Skema A).',
      '3. Rekomendasi: Skema B (Muḍārabah 40:60) lebih melindungi keberlanjutan ekonomi nelayan Batudaa Pantai karena bebas riba (halal secara syariah), menerapkan pembagian risiko yang adil, serta melindungi nelayan dari jerat utang menumpuk ketika musim paceklik/cuaca buruk.',
    ],
    alternativeAnswers: [
      'Perhitungan numerik lengkap dan akurat untuk Skema A vs Skema B pada kedua kondisi beserta rekomendasi memilih Skema B dengan alasan perlindungan dari utang saat cuaca buruk dan bebas riba/bagi risiko syariah memperoleh skor penuh 5.',
    ],
    rubric: [
      {
        id: 'tp4_kondisi1',
        aspectName: 'Perhitungan rinci Kondisi 1 (Panen Bagus): Skema A Rp2.200.000 vs Skema B Rp1.800.000 (selisih Rp400.000)',
        maxScore: 2,
        score2Desc: 'Menghitung tepat Skema A (Rp2.200.000) dan Skema B (60% × Rp3.000.000 = Rp1.800.000; pemilik modal Rp1.200.000) beserta langkah hitung',
        score1Desc: 'Hanya menghitung benar salah satu skema atau tanpa langkah hitung',
        score0Desc: 'Hitungan Kondisi 1 salah atau kosong',
      },
      {
        id: 'tp4_kondisi2',
        aspectName: 'Perhitungan rinci Kondisi 2 (Cuaca Buruk): Skema A utang Rp1.300.000 vs Skema B utang Rp0',
        maxScore: 2,
        score2Desc: 'Menghitung tepat Skema A berutang Rp1.300.000 (3.500.000 - 4.800.000) dan Skema B utang Rp0 (kerugian modal Rp500.000 ditanggung pemilik modal)',
        score1Desc: 'Hanya tepat pada salah satu skema di Kondisi 2',
        score0Desc: 'Hitungan Kondisi 2 salah atau kosong',
      },
      {
        id: 'tp4_rekomendasi',
        aspectName: 'Rekomendasi tajam memilih Skema B dengan argumen keberlanjutan ekonomi & prinsip syariah',
        maxScore: 1,
        score2Desc: 'Merekomendasikan Skema B disertai argumen tajam dua sisi: perlindungan ekonomi nelayan dari jerat utang saat paceklik dan kesesuaian syariah (bebas riba, bagi risiko adil)',
        score1Desc: 'Memilih Skema B tetapi argumen ekonomi atau syariah kurang mendalam',
        score0Desc: 'Tidak ada rekomendasi atau rekomendasi keliru',
      },
    ],
    explanation:
      'Pada Kondisi 1 Skema A memberi Rp2.200.000 dan Skema B Rp1.800.000, namun pada Kondisi 2 Skema A membebani utang Rp1.300.000 sedangkan Skema B memberi utang Rp0; sehingga Skema B jauh lebih adil, halal, dan berkelanjutan.',
  },

  // ==========================================
  // STIMULUS 5 (Nomor 29 - 35)
  // ==========================================
  {
    number: 29,
    stimulusId: 5,
    type: 'pg',
    level: 'L1',
    domain: 'literasi',
    topic: 'Hierarki Sumber Hukum Islam',
    prompt:
      'Ketika umat Islam menghadapi persoalan modern yang belum disebut secara rinci dalam nash, urutan hierarki pencarian sumber hukum Islam yang tepat sesuai Stimulus 5 adalah ....',
    options: [
      { letter: 'A', text: 'Al-Qur\'an — Ijmak — Sunnah — Kias' },
      { letter: 'B', text: 'Al-Qur\'an — Sunnah — Kias — Ijmak' },
      { letter: 'C', text: 'Al-Qur\'an — Sunnah — Ijmak — Kias' },
      { letter: 'D', text: 'Sunnah — Al-Qur\'an — Ijmak — Kias' },
      { letter: 'E', text: 'Ijmak — Al-Qur\'an — Sunnah — Kias' },
    ],
    correctAnswer: 'C',
    maxScore: 2,
    explanation:
      'Sesuai kaidah Ushul Fikih pada Stimulus 5, urutan sumber hukum Islam secara runtut adalah: (1) Al-Qur\'an, (2) Sunnah, (3) Ijmak, dan (4) Kias.',
  },
  {
    number: 30,
    stimulusId: 5,
    type: 'pg',
    level: 'L2',
    domain: 'numerasi',
    topic: 'Persentase Pengguna AI Secara Etis dan Produktif',
    prompt:
      'Berdasarkan data survei 200 siswa pada Tabel 5, persentase siswa yang memanfaatkan teknologi AI secara etis dan produktif (membuat kerangka lalu menulis sendiri serta mengecek tata bahasa/latihan soal) adalah sebesar ....',
    options: [
      { letter: 'A', text: '40%' },
      { letter: 'B', text: '52%' },
      { letter: 'C', text: '63%' },
      { letter: 'D', text: '75%' },
      { letter: 'E', text: '88%' },
    ],
    correctAnswer: 'C',
    maxScore: 2,
    explanation:
      'Siswa pengguna AI secara etis/produktif = 80 (kerangka & verifikasi) + 46 (cek EYD & latihan) = 126 siswa. Persentase = (126 / 200) × 100% = 63% (atau 40% + 23% = 63%).',
  },
  {
    number: 31,
    stimulusId: 5,
    type: 'pg_kompleks',
    level: 'L3',
    domain: 'literasi',
    topic: 'Unsur dan Alur Logika Kias pada Kasus Plagiasi AI',
    instruction: 'Pilih tepat tiga pernyataan yang benar!',
    prompt:
      'Analisislah penerapan metode Kias terhadap kasus penyalinan penuh tugas sekolah menggunakan AI pada Stimulus 5. Manakah tiga pernyataan yang tepat mengenai unsur dan alur logika Kias dalam kasus tersebut?',
    options: [
      {
        letter: 'A',
        text: 'Kasus baru (far\') yang dicari hukumnya adalah tindakan menyalin penuh jawaban AI dan mengklaimnya sebagai karya pribadi.',
      },
      {
        letter: 'B',
        text: 'Sebab hukum (\'illat) yang menghubungkan kasus baru dengan hadis larangan ghisy adalah adanya unsur penipuan dan ketidakjujuran ilmiah.',
      },
      {
        letter: 'C',
        text: 'Karena menyalin penuh tugas dari AI memiliki \'illat yang sama dengan kecurangan, hukumnya dikiaskan menjadi terlarang.',
      },
      {
        letter: 'D',
        text: 'Hukum penggunaan teknologi AI secara menyeluruh menjadi haram mutlak, termasuk untuk memeriksa ejaan dan berlatih soal.',
      },
      {
        letter: 'E',
        text: 'Kias dapat langsung digunakan untuk melarang penggunaan AI meskipun tidak ditemukan kesamaan \'illat dengan Al-Qur\'an atau Sunnah.',
      },
    ],
    correctAnswers: ['A', 'B', 'C'],
    maxScore: 3,
    explanation:
      'Opsi A, B, dan C secara tepat menguraikan unsur Kias (far\', \'illat, dan penetapan hukum). Opsi D keliru karena AI yang dipakai jujur tidak mengandung \'illat penipuan; opsi E keliru karena Kias mutlak mensyaratkan kesamaan \'illat.',
  },
  {
    number: 32,
    stimulusId: 5,
    type: 'pg_kompleks',
    level: 'L3',
    domain: 'literasi',
    topic: 'Batasan Metodologis Ijmak dan Kias dalam Ushul Fikih',
    instruction: 'Pilih tepat tiga pernyataan yang benar!',
    prompt:
      'Sebagian orang keliru menganggap bahwa keberadaan Ijmak dan Kias memberi kebebasan kepada ulama untuk menciptakan hukum baru sesuai selera pribadi. Manakah tiga pernyataan yang tepat untuk menyanggah kesalahpahaman tersebut?',
    options: [
      {
        letter: 'A',
        text: 'Ijmak dan Kias tetap terikat kuat serta tidak boleh bertentangan dengan prinsip Al-Qur\'an dan Sunnah.',
      },
      {
        letter: 'B',
        text: 'Kias harus dibangun di atas identifikasi \'illat yang objektif dan dapat dipertanggungjawabkan secara metodologis.',
      },
      {
        letter: 'C',
        text: 'Ijmak merupakan kesepakatan para ulama mujtahid yang ahli, bukan pendapat pribadi satu orang yang mengikuti hawa nafsu.',
      },
      {
        letter: 'D',
        text: 'Ulama diperbolehkan mengubah hukum yang sudah jelas dalam Al-Qur\'an melalui Kias apabila perkembangan teknologi menuntutnya.',
      },
      {
        letter: 'E',
        text: 'Ijmak dan Kias memiliki kedudukan lebih tinggi daripada Sunnah karena lahir lebih belakangan mengikuti zaman modern.',
      },
    ],
    correctAnswers: ['A', 'B', 'C'],
    maxScore: 3,
    explanation:
      'Opsi A, B, dan C menjelaskan batasan ketat Ushul Fikih terhadap Ijmak dan Kias. Opsi D dan E salah karena Ijmak dan Kias bersifat subordinat di bawah Al-Qur\'an dan Sunnah serta tidak dapat membatalkan nash yang qath\'i.',
  },
  {
    number: 33,
    stimulusId: 5,
    type: 'benar_salah',
    level: 'L1',
    domain: 'literasi',
    topic: 'Konsep Dasar Empat Sumber Hukum Islam',
    prompt:
      'Berdasarkan Stimulus 5, tentukan apakah ketiga pernyataan dasar tentang Sumber Hukum Islam berikut Benar atau Salah!',
    statements: [
      {
        index: 1,
        text: 'Al-Qur\'an menempati kedudukan tertinggi sebagai sumber hukum utama, sedangkan Sunnah berperan menjelaskan dan merinci ajaran Al-Qur\'an.',
        correct: 'B',
      },
      {
        index: 2,
        text: 'Dalam metode Kias, \'illat bermakna sebab atau alasan hukum yang menjadi penghubung antara kasus lama yang ada nash-nya dengan kasus baru.',
        correct: 'B',
      },
      {
        index: 3,
        text: 'Hadis Nabi saw. tentang larangan curang (ghisy) tidak dapat dijadikan dasar Kias karena pada zaman Nabi belum ada komputer.',
        correct: 'S',
      },
    ],
    maxScore: 3,
    explanation:
      '(1) Benar, sesuai paragraf 1. (2) Benar, sesuai definisi \'illat di paragraf 1–2. (3) Salah, justru esensi Kias adalah menarik prinsip/\'illat dari nash zaman Nabi untuk menjawab kasus modern.',
  },
  {
    number: 34,
    stimulusId: 5,
    type: 'benar_salah',
    level: 'L3',
    domain: 'numerasi',
    topic: 'Evaluasi Data Survei Pemanfaatan AI (200 Siswa)',
    prompt:
      'Evaluasilah ketiga pernyataan berbasis data survei 200 siswa pada Tabel 5 berikut ini!',
    statements: [
      {
        index: 1,
        text: 'Tepat seperempat (1/4) dari seluruh responden masih melakukan praktik menyalin penuh jawaban AI tanpa memahaminya.',
        correct: 'B',
      },
      {
        index: 2,
        text: 'Jumlah siswa yang tidak menggunakan AI sama sekali lebih banyak daripada separuh jumlah siswa yang menyalin penuh jawaban AI.',
        correct: 'S',
      },
      {
        index: 3,
        text: 'Perbandingan jumlah siswa pengguna AI secara etis (gabungan kategori kerangka dan cek EYD) terhadap pelaku plagiasi penuh AI melampaui rasio 2 : 1.',
        correct: 'B',
      },
    ],
    maxScore: 3,
    explanation:
      '(1) Benar, 50/200 = 1/4 = 25%. (2) Salah, siswa tidak pakai AI = 24 orang, sedangkan separuh dari pelaku plagiasi penuh (50) = 25 orang (24 < 25). (3) Benar, pengguna AI etis = 80 + 46 = 126; rasio 126 : 50 = 2,52 : 1 (melampaui 2 : 1).',
  },
  {
    number: 35,
    stimulusId: 5,
    type: 'benar_salah',
    level: 'L3',
    domain: 'literasi',
    topic: 'Penerapan Sumber Hukum Islam pada Etika Teknologi Digital',
    prompt:
      'Terapkan alur penalaran empat sumber hukum Islam pada Stimulus 5 untuk mengevaluasi tiga kasus etika teknologi digital berikut!',
    statements: [
      {
        index: 1,
        text: 'Membuat akun palsu untuk menyebarkan fitnah di media sosial dapat dikiaskan keharamannya dengan larangan ghibah dan berita bohong dalam Al-Qur\'an dan Sunnah.',
        correct: 'B',
      },
      {
        index: 2,
        text: 'Menggunakan aplikasi AI untuk menerjemahkan teks dan membantu memahami konsep pelajaran termasuk perbuatan terlarang karena memakai teknologi baru.',
        correct: 'S',
      },
      {
        index: 3,
        text: 'Apabila para ulama ahli sepakat menetapkan fatwa keharaman pencurian data pribadi (phishing) berlandaskan larangan mengambil hak orang lain secara batil, kesepakatan tersebut sejalan dengan mekanisme Ijmak.',
        correct: 'B',
      },
    ],
    maxScore: 3,
    explanation:
      '(1) Benar, terdapat kesamaan \'illat (menyakiti kehormatan dan menipu) dengan larangan ghibah/fitnah. (2) Salah, hukum asal teknologi/muamalah adalah mubah selama digunakan untuk kebaikan dan tidak mengandung \'illat keharaman. (3) Benar, kesepakatan ulama mujtahid berdasarkan prinsip Al-Qur\'an/Sunnah sejalan dengan Ijmak.',
  },
];
