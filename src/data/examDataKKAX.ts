import { ExamQuestion, Stimulus } from '../types/exam';

export const ESSAY_NUMBERS_KKA_X = [23, 27, 31, 35] as const;

export const STIMULI_KKA_X: Stimulus[] = [
  {
    id: 1,
    title: 'Konten Multimedia Promosi Sulaman Karawo',
    questionRange: 'Nomor 1–3',
    paragraphs: [
      'Sebuah tim siswa SMA di Gorontalo membuat konten digital untuk mempromosikan sulaman karawo, kerajinan khas Gorontalo. Konten tersebut berupa video pendek yang berisi foto produk, rekaman wawancara pengrajin, musik latar, teks keterangan, dan animasi logo.',
      'Dahulu, promosi serupa dilakukan melalui brosur cetak dan siaran radio. Kini tim memanfaatkan perangkat digital dan internet. (Skenario simulasi.)',
    ],
    table: {
      caption: 'Unsur pada konten multimedia karya tim siswa',
      headers: ['Unsur pada konten', 'Contoh pada konten tim'],
      rows: [
        ['Teks', 'Judul dan keterangan produk'],
        ['Gambar', 'Foto produk sulaman karawo'],
        ['Audio', 'Musik latar dan suara pengrajin'],
        ['Video', 'Rekaman proses menyulam'],
        ['Animasi', 'Animasi logo yang bergerak'],
      ],
    },
    visualType: 'kka_x_stimulus_1_multimedia',
    note: 'TP 1.1 · Materi 1: Konten digital dalam multimedia · Data simulasi.',
  },
  {
    id: 2,
    title: 'Proses Produksi Video Profil Karawo',
    questionRange: 'Nomor 4–6',
    paragraphs: [
      'Tim siswa memproduksi video profil karawo melalui tiga tahap seperti pada gambar. Pada pascaproduksi, aset berupa klip video, foto, narasi, dan musik diintegrasikan pada satu linimasa (timeline) aplikasi penyunting, lalu dirender menjadi satu berkas. Spesifikasi video yang direncanakan ditunjukkan pada tabel berikut (data simulasi).',
    ],
    visualType: 'kka_x_stimulus_2_produksi',
    table: {
      caption: 'Spesifikasi video profil karawo (data simulasi)',
      headers: ['Parameter', 'Nilai'],
      rows: [
        ['Durasi video', '180 detik (3 menit)'],
        ['Resolusi', '1.920 × 1.080 piksel'],
        ['Frame rate', '30 frame per detik'],
        ['Bitrate trek video', '4 Mbps (megabit per detik)'],
      ],
    },
    extraLines: [
      'Perkiraan ukuran data trek video (MB) = bitrate (Mbps) × durasi (detik) ÷ 8, dengan 1 byte = 8 bit.',
    ],
    note: 'TP 1.2 · Materi 1: Konten digital dalam multimedia · Data simulasi.',
  },
  {
    id: 3,
    title: 'Mengoptimalkan Aplikasi Penyunting pada Laptop Sekolah',
    questionRange: 'Nomor 7–9',
    paragraphs: [
      'Tim siswa menyunting video dan foto produk karawo menggunakan aplikasi penyunting pada laptop sekolah yang berspesifikasi sederhana. Selama bekerja, mereka mencatat beberapa masalah dan kemungkinan penyebabnya pada tabel berikut (skenario simulasi).',
    ],
    table: {
      caption: 'Catatan masalah penyuntingan dan kemungkinan penyebabnya',
      headers: ['Masalah', 'Kemungkinan penyebab'],
      rows: [
        [
          'Pratinjau video patah-patah saat diputar',
          'Resolusi pratinjau tinggi, sedangkan memori dan prosesor terbatas',
        ],
        [
          'Berkas proyek sangat besar dan lambat dibuka',
          'Foto beresolusi sangat tinggi diimpor tanpa diperkecil',
        ],
        [
          'Hasil ekspor terlalu besar untuk dikirim melalui pesan instan',
          'Bitrate ekspor terlalu tinggi untuk platform tujuan',
        ],
        [
          'Pekerjaan hilang saat listrik padam',
          'Proyek tidak disimpan secara berkala',
        ],
      ],
    },
    note: 'TP 1.3 · Materi 1: Konten digital dalam multimedia · Skenario simulasi.',
  },
  {
    id: 4,
    title: 'Asisten Belajar Berbasis KA di Sekolah',
    questionRange: 'Nomor 10–12',
    paragraphs: [
      'Sebuah sekolah menguji asisten belajar berbasis kecerdasan artifisial (KA) berupa chatbot yang menjawab pertanyaan siswa. Chatbot tersebut dilatih menggunakan sangat banyak data teks. Selama uji coba (skenario simulasi), guru mencatat beberapa temuan pada tabel berikut.',
    ],
    table: {
      caption: 'Catatan temuan uji coba chatbot di sekolah',
      headers: ['No.', 'Temuan'],
      rows: [
        [1, 'Chatbot menjawab dengan yakin, tetapi sebagian isinya keliru dan tanpa sumber.'],
        [2, 'Contoh yang diberikan chatbot hampir selalu memakai nama dan budaya dari satu kelompok saja.'],
        [3, 'Beberapa siswa mengetik nama lengkap dan alamat rumah ke dalam chatbot.'],
        [4, 'Beberapa siswa menyalin jawaban chatbot tanpa memeriksa dan tanpa menyebut sumbernya.'],
      ],
    },
    note: 'TP 2.1 · Materi 2: Dasar-dasar Kecerdasan Artifisial, Pola Citra, dan Suara · Skenario simulasi.',
  },
  {
    id: 5,
    title: 'Sistem KA Pemantau Ladang Jagung',
    questionRange: 'Nomor 13–15',
    paragraphs: [
      'Kelompok siswa mengembangkan sistem KA sederhana untuk membantu petani jagung di Gorontalo. Sistem memiliki dua modul: modul citra untuk mengklasifikasikan foto daun jagung ("sehat" atau "bercak") dan modul suara untuk mengenali perintah sederhana ("siram" atau "berhenti"). Spesifikasi data pada sistem ini ditunjukkan pada tabel berikut (data simulasi).',
    ],
    table: {
      caption: 'Spesifikasi data modul citra dan suara (data simulasi)',
      headers: ['Modul', 'Spesifikasi'],
      rows: [
        [
          'Citra',
          'Foto daun 640 × 480 piksel, berwarna (RGB) dengan 3 byte per piksel; 800 foto digunakan sebagai data latih',
        ],
        [
          'Suara',
          'Perintah direkam selama 2 detik dengan laju pencuplikan (sampling rate) 16.000 sampel per detik',
        ],
      ],
    },
    visualType: 'kka_x_stimulus_5_piksel',
    extraLines: [
      'Gunakan 1 KB = 1.024 byte. Pada citra digital, setiap piksel menyimpan nilai intensitas atau warna.',
    ],
    note: 'TP 2.2 · Materi 2: Dasar-dasar Kecerdasan Artifisial, Pola Citra, dan Suara · Data simulasi.',
  },
  {
    id: 6,
    title: 'Tim Pengembang KA Pemantau Mangrove',
    questionRange: 'Nomor 16–18',
    paragraphs: [
      'Sebuah lembaga konservasi di pesisir Gorontalo (skenario simulasi) mengembangkan sistem KA untuk memantau kondisi kawasan mangrove dari foto drone. Pekerjaan dibagi kepada beberapa anggota tim sesuai peran pada tabel berikut.',
    ],
    table: {
      caption: 'Pembagian peran dan tugas utama tim pengembang KA mangrove',
      headers: ['Peran', 'Tugas utama'],
      rows: [
        [
          'Anotator data',
          'Memberi label pada foto drone (misalnya "mangrove sehat" dan "rusak") untuk data latih',
        ],
        [
          'Insinyur data (data engineer)',
          'Membangun dan memelihara alur pengumpulan, pembersihan, dan penyimpanan data foto',
        ],
        [
          'Insinyur pembelajaran mesin (machine learning engineer)',
          'Merancang, melatih, dan menguji model pengenal citra',
        ],
        [
          'Insinyur penerapan (MLOps)',
          'Menjalankan model agar stabil, terpantau, dan mudah diperbarui di server',
        ],
        [
          'Ahli etika dan tata kelola KA',
          'Menilai risiko, privasi, dan kewajaran penggunaan data serta keputusan sistem',
        ],
      ],
    },
    note: 'TP 2.3 · Materi 2: Dasar-dasar Kecerdasan Artifisial, Pola Citra, dan Suara · Skenario simulasi.',
  },
  {
    id: 7,
    title: 'Menyebarkan Video Profil Karawo ke Berbagai Platform',
    questionRange: 'Nomor 19–23',
    paragraphs: [
      'Video profil karawo diunggah pada tiga platform selama dua minggu. Data berikut merupakan data simulasi. Tingkat keterlibatan = interaksi ÷ jangkauan × 100%, dengan interaksi adalah jumlah suka, komentar, dan bagikan.',
    ],
    table: {
      caption: 'Data distribusi video selama dua minggu pada tiga platform',
      headers: ['Platform', 'Audiens utama', 'Kebiasaan audiens', 'Jangkauan (orang)', 'Interaksi'],
      rows: [
        ['A', 'Usia 13–24 tahun', 'Menonton video pendek vertikal', '8.000', '640'],
        [
          'B',
          'Usia 18–40 tahun',
          'Menonton video lebih panjang untuk mencari informasi',
          '5.000',
          '150',
        ],
        [
          'C',
          'Usia 25–55 tahun',
          'Berbagi tautan dan berdiskusi di grup komunitas',
          '1.200',
          '180',
        ],
      ],
    },
    visualType: 'kka_x_stimulus_7_jangkauan',
    extraLines: [
      'Tim mempertimbangkan iklan berbayar dengan anggaran Rp600.000 pada satu platform saja.',
      'Perkiraan tambahan interaksi = tambahan jangkauan × tingkat keterlibatan platform tersebut.',
    ],
    extraTable: {
      caption: 'Biaya iklan dan batas tambahan jangkauan (data simulasi)',
      headers: ['Platform', 'Biaya per 1.000 tambahan jangkauan', 'Batas tambahan jangkauan'],
      rows: [
        ['A', 'Rp40.000', '20.000 orang'],
        ['B', 'Rp30.000', '20.000 orang'],
        ['C', 'Rp20.000', '5.000 orang'],
      ],
    },
    note: 'TP 1.4 · Materi 1: Konten digital dalam multimedia · Data simulasi.',
  },
  {
    id: 8,
    title: 'Evaluasi dan Revisi Video Profil',
    questionRange: 'Nomor 24–27',
    paragraphs: [
      'Setelah video profil karawo selesai, tim mengujicobakannya kepada 40 siswa dan meminta mereka menilai empat aspek dengan skala 1–5. Hasil penilaian dan komentar utama ditunjukkan pada tabel berikut (data simulasi).',
      'Tim kemudian memperbaiki audio (menaikkan volume narasi dan menurunkan volume musik) lalu menguji ulang kepada 40 siswa.',
    ],
    table: {
      caption: 'Hasil penilaian uji coba awal (40 siswa, skala 1–5)',
      headers: ['Aspek', 'Rata-rata skor', 'Komentar utama responden'],
      rows: [
        ['Isi dan informasi', '4,5', 'Informasi mudah dipahami'],
        ['Desain visual', '4,0', 'Warna dan tata letak menarik'],
        ['Kualitas audio', '2,5', 'Suara narasi sulit didengar karena tertutup musik'],
        ['Alur dan durasi', '3,0', 'Bagian akhir terasa terlalu panjang'],
      ],
    },
    visualType: 'kka_x_stimulus_8_evaluasi',
    extraTable: {
      caption: 'Perbandingan hasil sebelum dan sesudah revisi audio (data simulasi)',
      headers: ['Pengamatan', 'Sebelum revisi audio', 'Sesudah revisi audio'],
      rows: [
        ['Responden yang mengeluhkan narasi sulit didengar', '26 dari 40', '9 dari 40'],
        ['Rata-rata skor kualitas audio', '2,5', '4,0'],
      ],
    },
    note: 'TP 1.5 · Materi 1: Konten digital dalam multimedia · Data simulasi.',
  },
  {
    id: 9,
    title: 'Sistem KA Penilai Bantuan Nelayan (Skenario Fiksi)',
    questionRange: 'Nomor 28–31',
    paragraphs: [
      'Pemerintah sebuah desa pesisir fiktif di Gorontalo memakai sistem KA untuk menilai kelayakan pengajuan bantuan peralatan nelayan. Sistem dilatih dari data keputusan bantuan pada tahun-tahun sebelumnya. Dengan sistem ini, waktu proses turun dari 10 hari menjadi 1 hari.',
      'Tim verifikasi manual kemudian memeriksa sampel pengajuan dan menemukan bahwa pada kedua kelompok nelayan sebenarnya sekitar 70% pengajuan layak. Data berikut adalah data simulasi.',
    ],
    table: {
      caption: 'Perbandingan persetujuan sistem KA dan kelayakan sebenarnya',
      headers: [
        'Kelompok nelayan',
        'Jumlah pengajuan',
        'Disetujui sistem KA',
        'Persentase disetujui',
        'Kelayakan sebenarnya',
      ],
      rows: [
        ['Perahu bermotor', '200', '150', '75%', '70%'],
        ['Perahu tanpa motor', '100', '30', '30%', '70%'],
      ],
    },
    visualType: 'kka_x_stimulus_9_bantuan',
    note: 'TP 2.4 · Materi 2: Dasar-dasar Kecerdasan Artifisial, Pola Citra, dan Suara · Skenario fiksi & data simulasi.',
  },
  {
    id: 10,
    title: 'Penjelasan Keputusan KA pada Deteksi Bercak Daun Jagung',
    questionRange: 'Nomor 32–35',
    paragraphs: [
      'Dua model KA (Model A dan Model B) menguji 200 foto daun jagung untuk mendeteksi penyakit bercak. Dari 200 foto, 80 foto sebenarnya bercak dan 120 foto sebenarnya sehat. Hasil pengujian (data simulasi) ditunjukkan pada tabel dan gambar berikut.',
    ],
    table: {
      caption: 'Hasil uji Model A (200 foto)',
      headers: ['Model A', 'Diprediksi bercak', 'Diprediksi sehat'],
      rows: [
        ['Sebenarnya bercak', '70', '10'],
        ['Sebenarnya sehat', '20', '100'],
      ],
    },
    visualType: 'kka_x_stimulus_10_confusion',
    extraTable: {
      caption: 'Hasil uji Model B (200 foto)',
      headers: ['Model B', 'Diprediksi bercak', 'Diprediksi sehat'],
      rows: [
        ['Sebenarnya bercak', '76', '4'],
        ['Sebenarnya sehat', '40', '80'],
      ],
    },
    extraLines: [
      'Akurasi = (prediksi benar) ÷ (seluruh foto) × 100%.',
      'Recall = (bercak yang terdeteksi) ÷ (seluruh bercak sebenarnya) × 100%.',
      'Dengan teknik penjelasan (explainable AI/XAI), peneliti menyorot bagian foto yang paling memengaruhi keputusan Model A. Pada sebagian foto "bercak", area sorotan justru berada pada tanah gelap di sekitar daun, bukan pada bercak di permukaan daun.',
    ],
    note: 'TP 2.5 · Materi 2: Dasar-dasar Kecerdasan Artifisial, Pola Citra, dan Suara · Data simulasi.',
  },
];

export const STIMULUS_MAP_KKA_X: Record<number, Stimulus> = STIMULI_KKA_X.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<number, Stimulus>
);

export const QUESTIONS_KKA_X: ExamQuestion[] = [
  // ===== STIMULUS 1 (No. 1–3, TP 1.1) =====
  {
    number: 1,
    stimulusId: 1,
    type: 'pg',
    level: 'L1',
    domain: 'literasi',
    topic: 'Literasi multimedia / Konsep multimedia',
    prompt: 'Konten karya tim siswa tersebut dapat disebut multimedia karena ...',
    options: [
      {
        letter: 'A',
        text: 'hanya memakai satu jenis media, yaitu rekaman video yang diputar melalui perangkat digital',
      },
      {
        letter: 'B',
        text: 'menggabungkan beberapa jenis media, yaitu teks, gambar, audio, video, dan animasi, dalam satu penyajian digital',
      },
      {
        letter: 'C',
        text: 'hanya berisi teks dan gambar yang dicetak pada kertas lalu dibagikan kepada masyarakat',
      },
      {
        letter: 'D',
        text: 'hanya berisi suara yang disiarkan melalui radio sehingga tidak memerlukan unsur visual',
      },
      {
        letter: 'E',
        text: 'dibuat tanpa perangkat digital sehingga tidak dapat disimpan dalam bentuk berkas',
      },
    ],
    correctAnswer: 'B',
    maxScore: 2,
    explanation:
      'Multimedia adalah penggabungan dua jenis media atau lebih (teks, gambar, audio, video, animasi) dalam satu penyajian, umumnya dengan bantuan perangkat digital. Konten tim memuat kelima unsur tersebut sehingga jawaban yang benar adalah B.',
  },
  {
    number: 2,
    stimulusId: 1,
    type: 'pg_kompleks',
    level: 'L1',
    domain: 'literasi',
    topic: 'Literasi multimedia / Perkembangan multimedia',
    instruction: 'Pilih tepat tiga jawaban yang benar.',
    prompt: 'Pernyataan yang benar tentang perkembangan dan jenis multimedia berdasarkan stimulus adalah ...',
    options: [
      {
        letter: 'A',
        text: 'Brosur cetak dan siaran radio merupakan media konvensional yang masing-masing hanya menyajikan satu atau dua jenis media.',
      },
      {
        letter: 'B',
        text: 'Video yang diunggah ke platform daring termasuk media analog.',
      },
      {
        letter: 'C',
        text: 'Perkembangan teknologi digital dan internet memungkinkan teks, gambar, audio, dan video digabung dalam satu tayangan.',
      },
      {
        letter: 'D',
        text: 'Multimedia interaktif memungkinkan pengguna memilih konten, misalnya melalui tombol atau menu.',
      },
      {
        letter: 'E',
        text: 'Multimedia linear memungkinkan pengguna mengatur sendiri alur tayangan sesuka hati.',
      },
    ],
    correctAnswers: ['A', 'C', 'D'],
    partialRule: 'per_correct',
    maxScore: 3,
    explanation:
      'A benar (brosur = teks & gambar; radio = audio). B salah (video daring berbentuk digital, bukan analog). C benar (digitalisasi & internet menggabungkan berbagai media). D benar (multimedia interaktif memberi kendali menu/tombol). E salah (multimedia linear berjalan berurutan tanpa kendali pengguna atas alurnya).',
  },
  {
    number: 3,
    stimulusId: 1,
    type: 'benar_salah',
    level: 'L1',
    domain: 'literasi',
    topic: 'Literasi multimedia / Unsur multimedia',
    prompt: 'Tentukan Benar atau Salah untuk setiap pernyataan berikut berdasarkan Stimulus 1.',
    statements: [
      {
        index: 1,
        text: 'Animasi logo yang bergerak merupakan salah satu unsur multimedia.',
        correct: 'B',
      },
      {
        index: 2,
        text: 'Musik latar dan suara pengrajin termasuk unsur audio.',
        correct: 'B',
      },
      {
        index: 3,
        text: 'Foto produk sulaman karawo termasuk unsur video.',
        correct: 'S',
      },
    ],
    maxScore: 2,
    explanation:
      '1 Benar: animasi adalah gambar yang disusun bergerak dan merupakan unsur multimedia. 2 Benar: musik dan suara narasumber berupa bunyi (audio). 3 Salah: foto produk adalah gambar diam (citra), bukan video.',
  },

  // ===== STIMULUS 2 (No. 4–6, TP 1.2) =====
  {
    number: 4,
    stimulusId: 2,
    type: 'pg',
    level: 'L1',
    domain: 'numerasi',
    topic: 'Geometri dan pengukuran / Satuan ukuran berkas video',
    prompt: 'Perkiraan ukuran data trek video setelah dirender adalah ... MB.',
    options: [
      { letter: 'A', text: '11,25' },
      { letter: 'B', text: '22,5' },
      { letter: 'C', text: '45' },
      { letter: 'D', text: '90' },
      { letter: 'E', text: '720' },
    ],
    correctAnswer: 'D',
    maxScore: 2,
    explanation:
      'Ukuran (MB) = bitrate (Mbps) × durasi (detik) ÷ 8 = 4 × 180 ÷ 8 = 720 ÷ 8 = 90 MB. Jadi jawaban yang benar adalah D (opsi E lupa dibagi 8).',
  },
  {
    number: 5,
    stimulusId: 2,
    type: 'pg_kompleks',
    level: 'L1',
    domain: 'literasi',
    topic: 'Literasi multimedia / Tahap produksi dan integrasi',
    instruction: 'Pilih tepat tiga jawaban yang benar.',
    prompt: 'Pernyataan yang benar tentang proses produksi video tim siswa adalah ...',
    options: [
      {
        letter: 'A',
        text: 'Penyuntingan klip dan penyelarasan audio dilakukan pada tahap praproduksi.',
      },
      {
        letter: 'B',
        text: 'Storyboard disusun pada tahap praproduksi untuk merencanakan urutan visual.',
      },
      {
        letter: 'C',
        text: 'Integrasi dilakukan dengan menyusun klip video, narasi, musik, dan teks pada satu linimasa.',
      },
      {
        letter: 'D',
        text: 'Rendering adalah proses pengambilan gambar di lapangan.',
      },
      {
        letter: 'E',
        text: 'Pascaproduksi mencakup penyuntingan, penyelarasan audio, dan rendering menjadi satu berkas akhir.',
      },
    ],
    correctAnswers: ['B', 'C', 'E'],
    partialRule: 'per_correct',
    maxScore: 3,
    explanation:
      'A salah (penyuntingan termasuk pascaproduksi). B benar (storyboard dibuat saat praproduksi). C benar (integrasi aset pada linimasa). D salah (rendering adalah proses menggabungkan/mengekspor proyek menjadi berkas akhir). E benar (pascaproduksi mencakup penyuntingan, audio, dan rendering).',
  },
  {
    number: 6,
    stimulusId: 2,
    type: 'benar_salah',
    level: 'L1',
    domain: 'literasi',
    topic: 'Literasi multimedia / Teknik produksi',
    prompt: 'Tentukan Benar atau Salah untuk setiap pernyataan berikut berdasarkan Stimulus 2.',
    statements: [
      {
        index: 1,
        text: 'Naskah dan storyboard disusun setelah proses rendering selesai.',
        correct: 'S',
      },
      {
        index: 2,
        text: 'Resolusi 1.920 × 1.080 piksel berarti video memiliki 1.920 kolom dan 1.080 baris piksel.',
        correct: 'B',
      },
      {
        index: 3,
        text: 'Memberi nama berkas aset secara konsisten memudahkan proses integrasi dan penyuntingan.',
        correct: 'B',
      },
    ],
    maxScore: 2,
    explanation:
      '1 Salah: naskah dan storyboard dibuat pada tahap praproduksi sebelum rendering. 2 Benar: 1.920 × 1.080 menyatakan lebar (kolom) dan tinggi (baris) piksel. 3 Benar: penamaan konsisten memudahkan pencarian dan pengelolaan aset.',
  },

  // ===== STIMULUS 3 (No. 7–9, TP 1.3) =====
  {
    number: 7,
    stimulusId: 3,
    type: 'pg',
    level: 'L1',
    domain: 'literasi',
    topic: 'Literasi multimedia / Optimasi perangkat lunak multimedia',
    prompt:
      'Tindakan yang paling tepat untuk mengatasi pratinjau video yang patah-patah pada laptop berspesifikasi sederhana adalah ...',
    options: [
      {
        letter: 'A',
        text: 'menurunkan kualitas pratinjau atau memakai berkas proksi yang lebih ringan',
      },
      {
        letter: 'B',
        text: 'menambahkan lebih banyak efek transisi pada setiap klip',
      },
      {
        letter: 'C',
        text: 'menaikkan resolusi pratinjau ke tingkat tertinggi',
      },
      {
        letter: 'D',
        text: 'mengimpor seluruh foto tanpa diperkecil ukurannya',
      },
      {
        letter: 'E',
        text: 'menonaktifkan penyimpanan otomatis proyek',
      },
    ],
    correctAnswer: 'A',
    maxScore: 2,
    explanation:
      'Menurunkan kualitas pratinjau atau memakai berkas proksi (salinan beresolusi rendah) meringankan beban pemrosesan laptop tanpa mengubah kualitas hasil ekspor akhir. Opsi B, C, D menambah beban kerja, sedangkan E meningkatkan risiko kehilangan pekerjaan.',
  },
  {
    number: 8,
    stimulusId: 3,
    type: 'pg_kompleks',
    level: 'L1',
    domain: 'literasi',
    topic: 'Literasi multimedia / Optimasi perangkat lunak multimedia',
    instruction: 'Pilih tepat tiga jawaban yang benar.',
    prompt: 'Pernyataan yang benar tentang optimasi penggunaan aplikasi penyunting adalah ...',
    options: [
      {
        letter: 'A',
        text: 'Mengubah ukuran dan mengompres foto sebelum diimpor dapat memperkecil berkas proyek.',
      },
      {
        letter: 'B',
        text: 'Menaikkan bitrate ekspor selalu diperlukan agar video mudah dikirim melalui pesan instan.',
      },
      {
        letter: 'C',
        text: 'Menyesuaikan preset ekspor dengan platform tujuan membantu menjaga keseimbangan kualitas dan ukuran berkas.',
      },
      {
        letter: 'D',
        text: 'Menonaktifkan penyimpanan otomatis mempercepat kerja tanpa risiko kehilangan data.',
      },
      {
        letter: 'E',
        text: 'Menutup aplikasi lain yang tidak digunakan dapat membebaskan memori untuk proses penyuntingan.',
      },
    ],
    correctAnswers: ['A', 'C', 'E'],
    partialRule: 'per_correct',
    maxScore: 3,
    explanation:
      'A benar (kompresi foto meringankan proyek). B salah (bitrate lebih tinggi justru memperbesar berkas). C benar (preset ekspor menjaga keseimbangan kualitas dan ukuran). D salah (menonaktifkan simpan otomatis berisiko kehilangan data saat listrik/aplikasi mati). E benar (menutup aplikasi lain membebaskan RAM).',
  },
  {
    number: 9,
    stimulusId: 3,
    type: 'benar_salah',
    level: 'L1',
    domain: 'literasi',
    topic: 'Literasi multimedia / Pengelolaan proyek multimedia',
    prompt: 'Tentukan Benar atau Salah untuk setiap pernyataan berikut berdasarkan Stimulus 3.',
    statements: [
      {
        index: 1,
        text: 'Memberi nama lapisan (layer) dan folder aset secara jelas memudahkan pengelolaan proyek.',
        correct: 'B',
      },
      {
        index: 2,
        text: 'Semakin tinggi resolusi pratinjau, semakin ringan beban kerja komputer.',
        correct: 'S',
      },
      {
        index: 3,
        text: 'Template dan pintasan keyboard dapat mempercepat pekerjaan penyuntingan.',
        correct: 'B',
      },
    ],
    maxScore: 2,
    explanation:
      '1 Benar: penamaan layer/folder memudahkan pengelolaan proyek. 2 Salah: resolusi pratinjau lebih tinggi membutuhkan lebih banyak sumber daya sehingga beban komputer makin berat. 3 Benar: template dan pintasan keyboard mengurangi pekerjaan berulang.',
  },

  // ===== STIMULUS 4 (No. 10–12, TP 2.1) =====
  {
    number: 10,
    stimulusId: 4,
    type: 'pg',
    level: 'L1',
    domain: 'literasi',
    topic: 'Literasi kecerdasan artifisial / Prinsip dan risiko KA',
    prompt: 'Temuan nomor 2 pada tabel paling mungkin disebabkan oleh ...',
    options: [
      { letter: 'A', text: 'kecepatan jaringan internet sekolah yang rendah' },
      { letter: 'B', text: 'ukuran layar perangkat siswa yang terlalu kecil' },
      { letter: 'C', text: 'jumlah siswa yang mencoba chatbot pada waktu bersamaan' },
      { letter: 'D', text: 'kapasitas baterai perangkat yang cepat habis' },
      { letter: 'E', text: 'data pelatihan yang kurang beragam dan tidak seimbang' },
    ],
    correctAnswer: 'E',
    maxScore: 2,
    explanation:
      'Model KA belajar dari data pelatihan. Jika data didominasi satu kelompok, keluaran model cenderung mencerminkan kelompok tersebut (bias data). Opsi A–D berkaitan dengan perangkat/jaringan sehingga tidak memengaruhi bias isi contoh.',
  },
  {
    number: 11,
    stimulusId: 4,
    type: 'pg_kompleks',
    level: 'L1',
    domain: 'literasi',
    topic: 'Literasi kecerdasan artifisial / Etika dan risiko KA',
    instruction: 'Pilih tepat tiga jawaban yang benar.',
    prompt: 'Pernyataan yang benar berdasarkan temuan pada stimulus adalah ...',
    options: [
      {
        letter: 'A',
        text: 'KA yang menjawab dengan nada meyakinkan pasti memberikan jawaban yang benar.',
      },
      {
        letter: 'B',
        text: 'Jawaban KA perlu diperiksa kembali pada sumber yang tepercaya.',
      },
      {
        letter: 'C',
        text: 'Data pribadi aman dimasukkan ke aplikasi KA tanpa batas karena tidak pernah disimpan.',
      },
      {
        letter: 'D',
        text: 'Menjaga privasi data pribadi termasuk prinsip etika penggunaan KA.',
      },
      {
        letter: 'E',
        text: 'Keadilan berarti KA tidak boleh memperlakukan suatu kelompok secara merugikan.',
      },
    ],
    correctAnswers: ['B', 'D', 'E'],
    partialRule: 'per_correct',
    maxScore: 3,
    explanation:
      'A salah (KA dapat mengalami halusinasi dengan nada meyakinkan). B benar (perlu verifikasi sumber tepercaya). C salah (input dapat disimpan/diproses pihak lain sehingga data pribadi tidak boleh dibagikan sembarangan). D benar (privasi adalah prinsip etika KA). E benar (keadilan/fairness menuntut tidak merugikan kelompok tertentu).',
  },
  {
    number: 12,
    stimulusId: 4,
    type: 'benar_salah',
    level: 'L1',
    domain: 'literasi',
    topic: 'Literasi kecerdasan artifisial / Prinsip dan tanggung jawab KA',
    prompt: 'Tentukan Benar atau Salah untuk setiap pernyataan berikut berdasarkan Stimulus 4.',
    statements: [
      {
        index: 1,
        text: 'Sistem KA dapat belajar mengenali pola tanpa memerlukan data apa pun.',
        correct: 'S',
      },
      {
        index: 2,
        text: 'Risiko halusinasi berarti KA tidak pernah menghasilkan informasi yang keliru.',
        correct: 'S',
      },
      {
        index: 3,
        text: 'Akuntabilitas berarti ada pihak yang bertanggung jawab atas keputusan dan dampak penggunaan KA.',
        correct: 'B',
      },
    ],
    maxScore: 2,
    explanation:
      '1 Salah: pembelajaran mesin membutuhkan data untuk dilatih. 2 Salah: halusinasi justru berarti KA menghasilkan informasi keliru yang tampak meyakinkan. 3 Benar: akuntabilitas adalah kejelasan pihak yang bertanggung jawab atas keputusan dan dampak sistem KA.',
  },

  // ===== STIMULUS 5 (No. 13–15, TP 2.2) =====
  {
    number: 13,
    stimulusId: 5,
    type: 'pg',
    level: 'L1',
    domain: 'numerasi',
    topic: 'Geometri dan pengukuran / Ukuran citra digital',
    prompt: 'Ukuran satu foto daun jagung sebelum dikompresi adalah ... KB.',
    options: [
      { letter: 'A', text: '300' },
      { letter: 'B', text: '600' },
      { letter: 'C', text: '900' },
      { letter: 'D', text: '2.700' },
      { letter: 'E', text: '7.200' },
    ],
    correctAnswer: 'C',
    maxScore: 2,
    explanation:
      'Jumlah piksel = 640 × 480 = 307.200 piksel. Ukuran = 307.200 × 3 byte = 921.600 byte. Dalam KB: 921.600 ÷ 1.024 = 900 KB. Jawaban yang benar adalah C.',
  },
  {
    number: 14,
    stimulusId: 5,
    type: 'pg_kompleks',
    level: 'L2',
    domain: 'literasi',
    topic: 'Literasi kecerdasan artifisial / Pengenalan pola citra dan suara',
    instruction: 'Pilih tepat tiga jawaban yang benar.',
    prompt:
      'Pernyataan yang benar tentang pengenalan pola citra dan suara oleh sistem KA tersebut adalah ...',
    options: [
      {
        letter: 'A',
        text: 'Citra digital tersusun atas piksel yang masing-masing memiliki nilai intensitas atau warna.',
      },
      {
        letter: 'B',
        text: 'Model KA mengenali pola citra dengan mempelajari ciri seperti warna, tepi, dan tekstur dari data latih.',
      },
      {
        letter: 'C',
        text: 'Semakin sedikit dan seragam data latih, semakin baik kemampuan model mengenali kondisi baru.',
      },
      {
        letter: 'D',
        text: 'Model yang sangat akurat pada data latih pasti sama akuratnya pada semua data baru.',
      },
      {
        letter: 'E',
        text: 'Pada pengenalan suara, sinyal suara dicuplik menjadi sampel dan diolah menjadi ciri sebelum dikenali model.',
      },
    ],
    correctAnswers: ['A', 'B', 'E'],
    partialRule: 'per_correct',
    maxScore: 3,
    explanation:
      'A benar (citra adalah matriks piksel). B benar (model belajar ciri warna, tepi, dan tekstur). C salah (data latih sedikit & seragam menyulitkan generalisasi). D salah (model dapat mengalami overfitting pada data latih). E benar (suara dicuplik pada laju tertentu lalu diekstrak cirinya).',
  },
  {
    number: 15,
    stimulusId: 5,
    type: 'benar_salah',
    level: 'L2',
    domain: 'literasi',
    topic: 'Literasi kecerdasan artifisial / Pengenalan pola citra dan suara',
    prompt: 'Tentukan Benar atau Salah untuk setiap pernyataan berikut berdasarkan Stimulus 5.',
    statements: [
      {
        index: 1,
        text: 'Foto berwarna RGB menyimpan tiga nilai warna (merah, hijau, dan biru) untuk setiap piksel.',
        correct: 'B',
      },
      {
        index: 2,
        text: 'Menaikkan laju pencuplikan rekaman suara akan memperkecil ukuran berkas tanpa mengubah detail suara.',
        correct: 'S',
      },
      {
        index: 3,
        text: 'Bunyi bising di sekitar mikrofon tidak memengaruhi kemampuan model mengenali perintah suara.',
        correct: 'S',
      },
    ],
    maxScore: 2,
    explanation:
      '1 Benar: RGB menyimpan 3 kanal warna (3 byte/piksel). 2 Salah: laju pencuplikan lebih tinggi menghasilkan lebih banyak sampel/detik sehingga ukuran berkas membesar dan detail suara meningkat. 3 Salah: derau/bising mengganggu sinyal dan dapat menurunkan ketepatan pengenalan suara.',
  },

  // ===== STIMULUS 6 (No. 16–18, TP 2.3) =====
  {
    number: 16,
    stimulusId: 6,
    type: 'pg',
    level: 'L1',
    domain: 'literasi',
    topic: 'Literasi kecerdasan artifisial / Profesi di bidang KA',
    prompt:
      'Anggota tim yang tugas utamanya merancang dan melatih model agar dapat membedakan mangrove sehat dan rusak berperan sebagai ...',
    options: [
      { letter: 'A', text: 'anotator data' },
      { letter: 'B', text: 'insinyur pembelajaran mesin (machine learning engineer)' },
      { letter: 'C', text: 'ahli etika dan tata kelola KA' },
      { letter: 'D', text: 'insinyur penerapan (MLOps)' },
      { letter: 'E', text: 'operator drone' },
    ],
    correctAnswer: 'B',
    maxScore: 2,
    explanation:
      'Sesuai tabel, merancang, melatih, dan menguji model pengenal citra adalah tugas insinyur pembelajaran mesin (machine learning engineer).',
  },
  {
    number: 17,
    stimulusId: 6,
    type: 'pg_kompleks',
    level: 'L3',
    domain: 'literasi',
    topic: 'Literasi kecerdasan artifisial / Peran profesi dalam kasus',
    instruction: 'Pilih tepat tiga jawaban yang benar.',
    prompt:
      'Pernyataan yang benar tentang peran profesi dalam menangani masalah proyek KA mangrove adalah ...',
    options: [
      {
        letter: 'A',
        text: 'Jika model sering salah karena label foto tidak konsisten, perbaikan utama menjadi tugas ahli etika dan tata kelola KA.',
      },
      {
        letter: 'B',
        text: 'Insinyur data sebaiknya menilai risiko etis penggunaan foto warga pesisir tanpa izin.',
      },
      {
        letter: 'C',
        text: 'Jika alur data foto drone sering terputus dan tidak teratur, insinyur data adalah peran yang paling relevan.',
      },
      {
        letter: 'D',
        text: 'Jika model baik saat diuji tetapi sering gagal saat dijalankan di server, insinyur penerapan (MLOps) perlu dilibatkan.',
      },
      {
        letter: 'E',
        text: 'Keputusan tentang boleh tidaknya foto warga dipakai memerlukan pertimbangan ahli etika dan tata kelola KA.',
      },
    ],
    correctAnswers: ['C', 'D', 'E'],
    partialRule: 'per_correct',
    maxScore: 3,
    explanation:
      'A salah (konsistensi label adalah tugas anotator/pengelola data). B salah (risiko etis & privasi adalah tugas ahli etika dan tata kelola KA). C benar (alur pengumpulan & penyimpanan data = insinyur data). D benar (stabilitas model di server = MLOps). E benar (izin & privasi warga = ahli etika KA).',
  },
  {
    number: 18,
    stimulusId: 6,
    type: 'benar_salah',
    level: 'L2',
    domain: 'literasi',
    topic: 'Literasi kecerdasan artifisial / Profesi dan keterampilan di bidang KA',
    prompt: 'Tentukan Benar atau Salah untuk setiap pernyataan berikut berdasarkan Stimulus 6.',
    statements: [
      {
        index: 1,
        text: 'Profesi di bidang KA hanya membutuhkan kemampuan pemrograman.',
        correct: 'S',
      },
      {
        index: 2,
        text: 'Kemampuan berkomunikasi diperlukan agar hasil kerja KA dapat dijelaskan kepada pihak nonteknis.',
        correct: 'B',
      },
      {
        index: 3,
        text: 'Pekerjaan anotator data tidak memengaruhi kualitas model karena hanya memberi label.',
        correct: 'S',
      },
    ],
    maxScore: 2,
    explanation:
      '1 Salah: profesi KA juga membutuhkan pemahaman data, matematika/statistika, etika, dan komunikasi. 2 Benar: hasil KA perlu dikomunikasikan ke pemangku kepentingan nonteknis. 3 Salah: akurasi dan konsistensi label sangat menentukan kualitas data latih dan model.',
  },

  // ===== STIMULUS 7 (No. 19–23, TP 1.4) =====
  {
    number: 19,
    stimulusId: 7,
    type: 'pg',
    level: 'L1',
    domain: 'numerasi',
    topic: 'Bilangan / Persentase tingkat keterlibatan',
    prompt: 'Tingkat keterlibatan konten pada platform C adalah ...',
    options: [
      { letter: 'A', text: '0,15%' },
      { letter: 'B', text: '1,5%' },
      { letter: 'C', text: '3%' },
      { letter: 'D', text: '8%' },
      { letter: 'E', text: '15%' },
    ],
    correctAnswer: 'E',
    maxScore: 2,
    explanation:
      'Tingkat keterlibatan = interaksi ÷ jangkauan × 100% = 180 ÷ 1.200 × 100% = 0,15 × 100% = 15%. Jawaban yang benar adalah E.',
  },
  {
    number: 20,
    stimulusId: 7,
    type: 'benar_salah',
    level: 'L1',
    domain: 'numerasi',
    topic: 'Data dan ketidakpastian / Membandingkan data distribusi konten',
    prompt: 'Tentukan Benar atau Salah untuk setiap pernyataan berikut berdasarkan Stimulus 7.',
    statements: [
      {
        index: 1,
        text: 'Platform A memiliki jangkauan terbesar di antara ketiga platform.',
        correct: 'B',
      },
      {
        index: 2,
        text: 'Platform C memiliki tingkat keterlibatan tertinggi walaupun jangkauannya paling kecil.',
        correct: 'B',
      },
      {
        index: 3,
        text: 'Jumlah interaksi pada platform B lebih besar daripada pada platform C.',
        correct: 'S',
      },
    ],
    maxScore: 2,
    explanation:
      'Tingkat keterlibatan: A = 640÷8.000 = 8%, B = 150÷5.000 = 3%, C = 180÷1.200 = 15%. 1 Benar (8.000 terbesar). 2 Benar (C jangkauan 1.200 terkecil tetapi keterlibatan 15% tertinggi). 3 Salah (interaksi B = 150 < C = 180).',
  },
  {
    number: 21,
    stimulusId: 7,
    type: 'benar_salah',
    level: 'L1',
    domain: 'literasi',
    topic: 'Literasi multimedia / Strategi diseminasi berdasarkan audiens',
    prompt: 'Tentukan Benar atau Salah untuk setiap pernyataan berikut berdasarkan Stimulus 7.',
    statements: [
      {
        index: 1,
        text: 'Satu platform dan satu format konten dapat dipakai untuk semua audiens tanpa penyesuaian.',
        correct: 'S',
      },
      {
        index: 2,
        text: 'Memilih platform berdasarkan kebiasaan audiens sasaran dapat meningkatkan peluang konten dilihat.',
        correct: 'B',
      },
      {
        index: 3,
        text: 'Keterangan (caption), tagar, dan waktu unggah merupakan bagian dari strategi diseminasi.',
        correct: 'B',
      },
    ],
    maxScore: 2,
    explanation:
      '1 Salah: setiap kelompok audiens memiliki kebiasaan berbeda sehingga platform dan format perlu disesuaikan. 2 Benar: penyesuaian dengan kebiasaan audiens meningkatkan efektivitas. 3 Benar: caption, tagar, dan waktu unggah memengaruhi peluang konten ditemukan.',
  },
  {
    number: 22,
    stimulusId: 7,
    type: 'benar_salah',
    level: 'L2',
    domain: 'literasi',
    topic: 'Literasi multimedia / Penyesuaian konten dengan audiens',
    prompt: 'Tentukan Benar atau Salah untuk setiap pernyataan berikut berdasarkan Stimulus 7.',
    statements: [
      {
        index: 1,
        text: 'Versi video pendek vertikal berdurasi sekitar 30 detik lebih sesuai untuk platform A.',
        correct: 'B',
      },
      {
        index: 2,
        text: 'Untuk platform B, sebaiknya hanya dipasang cuplikan 5 detik tanpa penjelasan apa pun.',
        correct: 'S',
      },
      {
        index: 3,
        text: 'Untuk platform C, tautan ke video lengkap disertai ajakan berdiskusi sesuai dengan kebiasaan audiensnya.',
        correct: 'B',
      },
    ],
    maxScore: 2,
    explanation:
      '1 Benar: audiens platform A menyukai video pendek vertikal. 2 Salah: audiens platform B menonton video lebih panjang untuk mencari informasi. 3 Benar: audiens platform C biasa berbagi tautan dan berdiskusi di grup komunitas.',
  },
  {
    number: 23,
    stimulusId: 7,
    type: 'uraian',
    level: 'L3',
    domain: 'numerasi',
    topic: 'Data dan ketidakpastian / Evaluasi pilihan distribusi berdasarkan data',
    prompt:
      'Tentukan platform yang sebaiknya dipilih tim agar tambahan interaksi terbanyak (dengan anggaran iklan Rp600.000 pada satu platform saja), beserta perkiraan jumlah tambahan interaksinya. Tuliskan langkah perhitungan dan simpulkan hasilnya.',
    maxScore: 8,
    explanation:
      'Tingkat keterlibatan: A = 8%, B = 3%, C = 15%. Tambahan jangkauan dari Rp600.000: A = 15.000 orang (≤ 20.000), B = 20.000 orang (≤ 20.000), C = 30.000 orang namun dibatasi 5.000 orang. Tambahan interaksi: A = 15.000 × 8% = 1.200; B = 20.000 × 3% = 600; C = 5.000 × 15% = 750. Jadi Platform A paling optimal dengan 1.200 tambahan interaksi.',
    idealAnswer: [
      'Tingkat keterlibatan: Platform A = 640 ÷ 8.000 × 100% = 8%; Platform B = 150 ÷ 5.000 × 100% = 3%; Platform C = 180 ÷ 1.200 × 100% = 15%.',
      'Tambahan jangkauan dari anggaran Rp600.000: A = (600.000 ÷ 40.000) × 1.000 = 15.000 orang; B = (600.000 ÷ 30.000) × 1.000 = 20.000 orang; C = (600.000 ÷ 20.000) × 1.000 = 30.000 orang.',
      'Penerapan batas tambahan jangkauan: A = 15.000 orang (di bawah batas 20.000), B = 20.000 orang (tepat batas 20.000), C dibatasi menjadi 5.000 orang (biaya terpakai Rp100.000).',
      'Perkiraan tambahan interaksi: A = 15.000 × 8% = 1.200 interaksi; B = 20.000 × 3% = 600 interaksi; C = 5.000 × 15% = 750 interaksi.',
      'Kesimpulan: Karena 1.200 > 750 > 600, tim sebaiknya memilih Platform A dengan perkiraan tambahan 1.200 interaksi, meskipun Platform C memiliki tingkat keterlibatan tertinggi karena tambahan jangkauan C dibatasi 5.000 orang.',
    ],
    alternativeAnswers: [
      'Menghitung biaya per interaksi atau interaksi per Rp1.000 dan tetap menerapkan batas 5.000 jangkauan pada Platform C sehingga memperoleh A = 1.200, B = 600, C = 750 interaksi.',
    ],
    rubric: [
      {
        id: '23a',
        aspectName: 'Menghitung tambahan jangkauan dari anggaran untuk setiap platform',
        maxScore: 2,
        score2Desc: 'Menghitung tepat tambahan jangkauan ketiga platform (A = 15.000; B = 20.000; C = 30.000 sebelum batas) dengan langkah jelas',
        score1Desc: 'Sebagian perhitungan jangkauan benar atau benar tanpa langkah perhitungan',
        score0Desc: 'Tidak menghitung atau seluruh perhitungan jangkauan salah',
      },
      {
        id: '23b',
        aspectName: 'Menerapkan batas tambahan jangkauan',
        maxScore: 2,
        score2Desc: 'Menerapkan batas tambahan jangkauan dengan tepat, khususnya membatasi Platform C menjadi 5.000 orang (A tetap 15.000, B tepat 20.000)',
        score1Desc: 'Menyadari adanya batas jangkauan tetapi penerapannya kurang tepat/lengkap',
        score0Desc: 'Tidak menerapkan batas jangkauan (misalnya memakai 30.000 untuk Platform C)',
      },
      {
        id: '23c',
        aspectName: 'Menghitung tambahan interaksi setiap platform',
        maxScore: 2,
        score2Desc: 'Menghitung tepat tambahan interaksi ketiga platform: A = 1.200, B = 600, dan C = 750 interaksi',
        score1Desc: 'Hanya 1–2 platform benar atau metode benar namun terbawa kesalahan jangkauan sebelumnya',
        score0Desc: 'Seluruh perhitungan tambahan interaksi salah atau kosong',
      },
      {
        id: '23d',
        aspectName: 'Membandingkan dan menyimpulkan platform A dengan 1.200 interaksi',
        maxScore: 2,
        score2Desc: 'Membandingkan hasil (1.200 > 750 > 600) dan menyimpulkan Platform A dengan perkiraan tambahan 1.200 interaksi secara logis',
        score1Desc: 'Menyebut Platform A benar tanpa perbandingan atau tanpa jumlah 1.200 interaksi',
        score0Desc: 'Kesimpulan salah atau kosong',
      },
    ],
  },

  // ===== STIMULUS 8 (No. 24–27, TP 1.5) =====
  {
    number: 24,
    stimulusId: 8,
    type: 'pg',
    level: 'L1',
    domain: 'numerasi',
    topic: 'Data dan ketidakpastian / Rata-rata skor evaluasi',
    prompt: 'Rata-rata skor keempat aspek penilaian sebelum revisi adalah ...',
    options: [
      { letter: 'A', text: '3,5' },
      { letter: 'B', text: '2,5' },
      { letter: 'C', text: '3,0' },
      { letter: 'D', text: '4,0' },
      { letter: 'E', text: '14,0' },
    ],
    correctAnswer: 'A',
    maxScore: 2,
    explanation:
      'Rata-rata = (4,5 + 4,0 + 2,5 + 3,0) ÷ 4 = 14,0 ÷ 4 = 3,5. Jawaban yang benar adalah A.',
  },
  {
    number: 25,
    stimulusId: 8,
    type: 'benar_salah',
    level: 'L2',
    domain: 'literasi',
    topic: 'Literasi multimedia / Evaluasi dan revisi karya',
    prompt: 'Tentukan Benar atau Salah untuk setiap pernyataan berikut berdasarkan Stimulus 8.',
    statements: [
      {
        index: 1,
        text: 'Aspek dengan skor tertinggi, yaitu isi dan informasi, harus direvisi lebih dulu karena paling banyak mendapat penilaian.',
        correct: 'S',
      },
      {
        index: 2,
        text: 'Revisi sebaiknya langsung dilakukan pada semua aspek tanpa mempertimbangkan hasil evaluasi.',
        correct: 'S',
      },
      {
        index: 3,
        text: 'Skor audio yang rendah dan komentar bahwa narasi sulit didengar menunjukkan bahwa perbaikan audio perlu diprioritaskan.',
        correct: 'B',
      },
    ],
    maxScore: 2,
    explanation:
      '1 Salah: prioritas revisi diberikan pada aspek terlemah (skor terendah), bukan tertinggi. 2 Salah: revisi harus berdasar hasil evaluasi agar tepat sasaran dan efisien. 3 Benar: skor audio terendah (2,5) dan komentar responden menegaskan audio prioritas utama.',
  },
  {
    number: 26,
    stimulusId: 8,
    type: 'benar_salah',
    level: 'L3',
    domain: 'literasi',
    topic: 'Literasi multimedia / Evaluasi dan keterbatasan data uji coba',
    prompt: 'Tentukan Benar atau Salah untuk setiap pernyataan berikut berdasarkan Stimulus 8.',
    statements: [
      {
        index: 1,
        text: 'Skor rata-rata audio 2,5 dari 40 responden dapat menjadi dasar revisi, tetapi perlu didukung komentar agar penyebab masalahnya jelas.',
        correct: 'B',
      },
      {
        index: 2,
        text: 'Karena seluruh responden adalah siswa dari sekolah yang sama, hasil evaluasi pasti mewakili seluruh audiens publik.',
        correct: 'S',
      },
      {
        index: 3,
        text: 'Setelah revisi, karya tidak perlu diuji ulang karena skor sebelum revisi sudah menjamin kualitas.',
        correct: 'S',
      },
    ],
    maxScore: 2,
    explanation:
      '1 Benar: skor menunjukkan adanya masalah, sedangkan komentar menjelaskan penyebab spesifiknya. 2 Salah: responden dari satu sekolah belum tentu mewakili seluruh audiens publik. 3 Salah: uji ulang diperlukan untuk memverifikasi keberhasilan revisi.',
  },
  {
    number: 27,
    stimulusId: 8,
    type: 'uraian',
    level: 'L2',
    domain: 'numerasi',
    topic: 'Bilangan / Persentase dan perubahan hasil evaluasi',
    prompt:
      'Hitunglah penurunan persentase responden yang mengeluhkan narasi sulit didengar setelah revisi audio, lalu simpulkan efektivitas revisi tersebut. Tuliskan langkah penyelesaianmu.',
    maxScore: 8,
    explanation:
      'Sebelum revisi: 26 ÷ 40 × 100% = 65%. Sesudah revisi: 9 ÷ 40 × 100% = 22,5%. Penurunan = 65% − 22,5% = 42,5 poin persentase. Revisi efektif (didukung kenaikan skor audio 2,5 → 4,0), tetapi masih ada 22,5% responden mengeluh sehingga perbaikan lanjutan perlu dipertimbangkan.',
    idealAnswer: [
      'Persentase responden mengeluh sebelum revisi = 26 ÷ 40 × 100% = 65%.',
      'Persentase responden mengeluh sesudah revisi = 9 ÷ 40 × 100% = 22,5%.',
      'Penurunan persentase = 65% − 22,5% = 42,5 poin persentase (atau turun 17 dari 40 responden).',
      'Kesimpulan: Revisi audio efektif karena keluhan turun besar (42,5 poin persentase) dan rata-rata skor kualitas audio naik dari 2,5 menjadi 4,0. Namun, masih ada 22,5% responden (9 siswa) yang mengeluh sehingga perbaikan lanjutan tetap perlu dipertimbangkan.',
    ],
    alternativeAnswers: [
      'Dapat juga menghitung selisih jumlah terlebih dahulu: (26 − 9) ÷ 40 × 100% = 17 ÷ 40 × 100% = 42,5 poin persentase (selain mencantumkan 65% dan 22,5%).',
      'Jika siswa juga menambahkan penurunan relatif (17 ÷ 26 × 100% ≈ 65,4%) sebagai pelengkap dari penurunan 42,5 poin persentase, tetap diterima selama jelas perbedaannya.',
    ],
    rubric: [
      {
        id: '27a',
        aspectName: 'Menghitung persentase sebelum revisi (65%)',
        maxScore: 2,
        score2Desc: 'Menuliskan langkah dan hasil tepat: 26 ÷ 40 × 100% = 65%',
        score1Desc: 'Hasil 65% benar tanpa langkah, atau langkah benar namun keliru hitung',
        score0Desc: 'Salah atau kosong',
      },
      {
        id: '27b',
        aspectName: 'Menghitung persentase sesudah revisi (22,5%)',
        maxScore: 2,
        score2Desc: 'Menuliskan langkah dan hasil tepat: 9 ÷ 40 × 100% = 22,5%',
        score1Desc: 'Hasil 22,5% benar tanpa langkah, atau langkah benar namun keliru hitung',
        score0Desc: 'Salah atau kosong',
      },
      {
        id: '27c',
        aspectName: 'Menghitung penurunan persentase (42,5 poin persentase)',
        maxScore: 2,
        score2Desc: 'Menghitung selisih dengan tepat: 65% − 22,5% = 42,5 poin persentase (atau 17/40 × 100% = 42,5%)',
        score1Desc: 'Metode pengurangan benar namun terbawa angka salah dari langkah sebelumnya, atau tanpa langkah',
        score0Desc: 'Salah atau kosong',
      },
      {
        id: '27d',
        aspectName: 'Menginterpretasi efektivitas revisi secara seimbang',
        maxScore: 2,
        score2Desc: 'Menyimpulkan revisi efektif (turun besar / skor naik 2,5→4,0), tetapi masih ada 22,5% keluhan sehingga perlu perbaikan lanjutan',
        score1Desc: 'Menyimpulkan revisi efektif tanpa menyinggung sisa 22,5% keluhan / perlunya perbaikan lanjutan',
        score0Desc: 'Interpretasi salah atau kosong',
      },
    ],
  },

  // ===== STIMULUS 9 (No. 28–31, TP 2.4) =====
  {
    number: 28,
    stimulusId: 9,
    type: 'pg',
    level: 'L2',
    domain: 'literasi',
    topic: 'Literasi kecerdasan artifisial / Konsekuensi pemanfaatan KA',
    prompt: 'Kesimpulan yang paling tepat tentang konsekuensi penggunaan sistem KA tersebut adalah ...',
    options: [
      {
        letter: 'A',
        text: 'Sistem sudah adil bagi semua kelompok karena waktu prosesnya turun dari 10 hari menjadi 1 hari.',
      },
      {
        letter: 'B',
        text: 'Sistem sebaiknya dihentikan selamanya karena KA tidak mungkin dipakai untuk keperluan administrasi.',
      },
      {
        letter: 'C',
        text: 'Sistem berpotensi merugikan nelayan perahu tanpa motor karena persetujuannya jauh di bawah kelayakan sebenarnya, sehingga perlu diaudit dan diawasi manusia.',
      },
      {
        letter: 'D',
        text: 'Sistem hanya perlu dipercepat lagi karena kecepatan proses merupakan satu-satunya masalah yang ditemukan.',
      },
      {
        letter: 'E',
        text: 'Sistem tidak memerlukan evaluasi lanjutan karena persetujuan kelompok perahu bermotor sudah tinggi.',
      },
    ],
    correctAnswer: 'C',
    maxScore: 2,
    explanation:
      'Kedua kelompok memiliki kelayakan sebenarnya sekitar 70%, tetapi sistem menyetujui 75% perahu bermotor dan hanya 30% perahu tanpa motor. Selisih besar ini menunjukkan potensi bias yang merugikan kelompok perahu tanpa motor sehingga perlu audit dan pengawasan manusia.',
  },
  {
    number: 29,
    stimulusId: 9,
    type: 'benar_salah',
    level: 'L2',
    domain: 'literasi',
    topic: 'Literasi kecerdasan artifisial / Konsekuensi pemanfaatan KA',
    prompt: 'Tentukan Benar atau Salah untuk setiap pernyataan berikut berdasarkan Stimulus 9.',
    statements: [
      {
        index: 1,
        text: 'Persentase pengajuan nelayan perahu bermotor yang disetujui sistem KA adalah 50%.',
        correct: 'S',
      },
      {
        index: 2,
        text: 'Persentase persetujuan sistem KA untuk perahu tanpa motor lebih rendah daripada untuk perahu bermotor.',
        correct: 'B',
      },
      {
        index: 3,
        text: 'Karena kelayakan sebenarnya kedua kelompok sama-sama 70%, hasil sistem KA untuk perahu tanpa motor sudah sesuai dengan kelayakan sebenarnya.',
        correct: 'S',
      },
    ],
    maxScore: 2,
    explanation:
      '1 Salah: perahu bermotor disetujui 150÷200 = 75%, bukan 50%. 2 Benar: 30% lebih rendah daripada 75%. 3 Salah: kelayakan sebenarnya 70%, sedangkan sistem hanya menyetujui 30% untuk perahu tanpa motor.',
  },
  {
    number: 30,
    stimulusId: 9,
    type: 'benar_salah',
    level: 'L3',
    domain: 'literasi',
    topic: 'Literasi kecerdasan artifisial / Bias data dan dampak keputusan',
    prompt: 'Tentukan Benar atau Salah untuk setiap pernyataan berikut berdasarkan Stimulus 9.',
    statements: [
      {
        index: 1,
        text: 'Jika data latih berasal dari keputusan masa lalu yang jarang menyetujui nelayan perahu tanpa motor, model dapat meniru pola tersebut.',
        correct: 'B',
      },
      {
        index: 2,
        text: 'Percepatan proses dari 10 hari menjadi 1 hari merupakan manfaat, tetapi tidak menghapus kewajiban memeriksa dampak ketidakadilan.',
        correct: 'B',
      },
      {
        index: 3,
        text: 'Konsekuensi negatif KA dapat dihilangkan sepenuhnya hanya dengan menambah jumlah data tanpa memeriksa keberagaman dan kualitasnya.',
        correct: 'S',
      },
    ],
    maxScore: 2,
    explanation:
      '1 Benar: model meniru pola bias pada data historis. 2 Benar: efisiensi waktu tidak menghapus kewajiban memastikan keadilan. 3 Salah: menambah data yang sama-sama bias tidak menghilangkan bias; kualitas dan keberagaman data harus diperiksa.',
  },
  {
    number: 31,
    stimulusId: 9,
    type: 'uraian',
    level: 'L3',
    domain: 'literasi',
    topic: 'Literasi kecerdasan artifisial / Evaluasi konsekuensi dan tindak lanjut',
    prompt:
      'Berdasarkan data pada stimulus, tentukan satu langkah perbaikan yang paling tepat sebelum sistem digunakan kembali, lalu jelaskan alasannya berdasarkan data dan konsekuensi penggunaan KA.',
    maxScore: 8,
    explanation:
      'Langkah paling tepat adalah melakukan audit kewajaran (bias) terhadap data latih dan hasil keputusan sistem, disertai peninjauan manusia terhadap pengajuan yang ditolak (khususnya perahu tanpa motor). Alasannya: sistem menyetujui 75% perahu bermotor vs 30% perahu tanpa motor padahal kelayakan sebenarnya ~70% keduanya, yang berisiko menimbulkan ketidakadilan/bantuan tidak tepat sasaran, sementara manfaat kecepatan (10 hari → 1 hari) tetap dapat dipertahankan bila sistem diperbaiki dan diawasi.',
    idealAnswer: [
      'Langkah paling tepat: melakukan audit kewajaran (bias) terhadap data latih dan hasil keputusan sistem, disertai peninjauan oleh manusia terhadap pengajuan yang ditolak, terutama pada kelompok perahu tanpa motor.',
      'Alasan berbasis data: sistem menyetujui 75% (150/200) pengajuan perahu bermotor tetapi hanya 30% (30/100) pengajuan perahu tanpa motor, padahal kelayakan sebenarnya sekitar 70% pada kedua kelompok.',
      'Konsekuensi: tanpa perbaikan, sistem dapat membuat bantuan tidak tepat sasaran, merugikan nelayan yang sebenarnya layak, menimbulkan ketidakadilan, dan menurunkan kepercayaan masyarakat.',
      'Pertimbangan manfaat & kesimpulan seimbang: karena sistem mempercepat proses dari 10 hari menjadi 1 hari, sistem tidak perlu dibuang seluruhnya, melainkan diperbaiki, diaudit, dan diawasi manusia.',
    ],
    alternativeAnswers: [
      'Menyeimbangkan atau memperbaiki data latih, menetapkan batas kewajaran (fairness threshold) antarkelompok, atau menyediakan mekanisme keberatan/banding yang ditinjau manusia, selama didukung alasan berbasis data.',
    ],
    rubric: [
      {
        id: '31a',
        aspectName: 'Menyebutkan satu langkah perbaikan yang relevan',
        maxScore: 2,
        score2Desc: 'Menyebutkan langkah perbaikan yang konkret dan relevan (audit bias data latih/keluaran sistem dan/atau peninjauan manusia)',
        score1Desc: 'Menyebutkan perbaikan yang masih umum/kurang spesifik',
        score0Desc: 'Tidak menyebutkan langkah perbaikan atau tidak relevan',
      },
      {
        id: '31b',
        aspectName: 'Memberi alasan berbasis data (75% dan 30% vs 70%)',
        maxScore: 2,
        score2Desc: 'Membandingkan data persetujuan 75% (perahu bermotor) dan 30% (tanpa motor) dengan kelayakan sebenarnya 70% pada kedua kelompok',
        score1Desc: 'Menyebut sebagian angka data tanpa perbandingan lengkap terhadap 70%',
        score0Desc: 'Tidak menggunakan data stimulus atau angka keliru',
      },
      {
        id: '31c',
        aspectName: 'Menjelaskan konsekuensi penggunaan KA',
        maxScore: 2,
        score2Desc: 'Menjelaskan konsekuensi nyata (ketidakadilan, merugikan nelayan layak, bantuan tidak tepat sasaran, atau menurunnya kepercayaan masyarakat)',
        score1Desc: 'Menyebut konsekuensi negatif secara singkat tanpa penjelasan jelas',
        score0Desc: 'Tidak menjelaskan konsekuensi atau kosong',
      },
      {
        id: '31d',
        aspectName: 'Mempertimbangkan manfaat sistem dan kesimpulan seimbang',
        maxScore: 2,
        score2Desc: 'Mempertimbangkan manfaat kecepatan proses (10 hari menjadi 1 hari) dan menyimpulkan secara seimbang bahwa sistem diperbaiki/diawasi, bukan sekadar dibuang',
        score1Desc: 'Menyimpulkan tanpa mempertimbangkan manfaat kecepatan secara eksplisit',
        score0Desc: 'Kesimpulan tidak seimbang/ekstrem atau kosong',
      },
    ],
  },

  // ===== STIMULUS 10 (No. 32–35, TP 2.5) =====
  {
    number: 32,
    stimulusId: 10,
    type: 'pg',
    level: 'L1',
    domain: 'numerasi',
    topic: 'Bilangan / Persentase akurasi model',
    prompt: 'Akurasi Model A adalah ...',
    options: [
      { letter: 'A', text: '35%' },
      { letter: 'B', text: '50%' },
      { letter: 'C', text: '77,8%' },
      { letter: 'D', text: '85%' },
      { letter: 'E', text: '87,5%' },
    ],
    correctAnswer: 'D',
    maxScore: 2,
    explanation:
      'Prediksi benar Model A = 70 (bercak benar) + 100 (sehat benar) = 170 dari 200 foto. Akurasi = 170 ÷ 200 × 100% = 85%. Jawaban yang benar adalah D (opsi C presisi 70÷90, opsi E recall 70÷80).',
  },
  {
    number: 33,
    stimulusId: 10,
    type: 'benar_salah',
    level: 'L1',
    domain: 'numerasi',
    topic: 'Data dan ketidakpastian / Membaca hasil pengujian model',
    prompt: 'Tentukan Benar atau Salah untuk setiap pernyataan berikut berdasarkan Stimulus 10.',
    statements: [
      {
        index: 1,
        text: 'Model A salah memprediksi 20 foto sehat sebagai bercak.',
        correct: 'B',
      },
      {
        index: 2,
        text: 'Model A melewatkan 20 foto bercak sehingga tidak terdeteksi.',
        correct: 'S',
      },
      {
        index: 3,
        text: 'Dari 80 foto yang sebenarnya bercak, Model A mendeteksi 70 foto dengan benar.',
        correct: 'B',
      },
    ],
    maxScore: 2,
    explanation:
      '1 Benar: foto sehat yang diprediksi bercak = 20. 2 Salah: foto bercak yang diprediksi sehat (terlewat) = 10, bukan 20. 3 Benar: dari 80 foto bercak, 70 terdeteksi benar.',
  },
  {
    number: 34,
    stimulusId: 10,
    type: 'benar_salah',
    level: 'L3',
    domain: 'literasi',
    topic: 'Literasi kecerdasan artifisial / Explainable AI (XAI)',
    prompt: 'Tentukan Benar atau Salah untuk setiap pernyataan berikut berdasarkan Stimulus 10.',
    statements: [
      {
        index: 1,
        text: 'XAI hanya diperlukan pada model yang akurasinya rendah.',
        correct: 'S',
      },
      {
        index: 2,
        text: 'Penjelasan bahwa Model A sering memperhatikan tanah gelap alih-alih bercak menunjukkan bahwa akurasi tinggi pada data uji belum tentu berarti model memahami penyakit dengan benar.',
        correct: 'B',
      },
      {
        index: 3,
        text: 'Penjelasan keputusan membantu petani dan penyuluh memutuskan apakah hasil model perlu diperiksa ulang oleh manusia.',
        correct: 'B',
      },
    ],
    maxScore: 2,
    explanation:
      '1 Salah: XAI juga diperlukan pada model berakurasi tinggi karena akurasi tinggi tidak menjamin alasan keputusan benar. 2 Benar: bergantung pada petunjuk keliru (tanah gelap) dapat gagal di kondisi baru. 3 Benar: XAI membantu pengguna menilai keandalan hasil dan perlunya pemeriksaan manusia.',
  },
  {
    number: 35,
    stimulusId: 10,
    type: 'uraian',
    level: 'L3',
    domain: 'numerasi',
    topic: 'Data dan ketidakpastian / Membandingkan model untuk keputusan',
    prompt:
      'Penyuluh pertanian ingin agar daun yang bercak sebisa mungkin tidak terlewatkan. Tentukan model yang lebih sesuai dengan tujuan tersebut. Tuliskan perhitungan akurasi dan recall kedua model serta simpulkan keputusanmu.',
    maxScore: 8,
    explanation:
      'Model A: akurasi = (70+100)÷200 = 85%, recall = 70÷80 = 87,5%. Model B: akurasi = (76+80)÷200 = 78%, recall = 76÷80 = 95%. Karena tujuan penyuluh meminimalkan daun bercak terlewat, Model B lebih sesuai (recall 95% vs 87,5%; hanya 4 bercak terlewat vs 10), dengan konsekuensi akurasi lebih rendah (78% vs 85%) dan peringatan keliru lebih banyak (40 vs 20 foto sehat).',
    idealAnswer: [
      'Model A: Akurasi = (70 + 100) ÷ 200 × 100% = 170 ÷ 200 × 100% = 85%; Recall = 70 ÷ 80 × 100% = 87,5%.',
      'Model B: Akurasi = (76 + 80) ÷ 200 × 100% = 156 ÷ 200 × 100% = 78%; Recall = 76 ÷ 80 × 100% = 95%.',
      'Hubungan dengan tujuan: agar daun bercak sebisa mungkin tidak terlewatkan, metrik utama adalah recall setinggi mungkin. Recall Model B (95%, melewatkan 4 foto) lebih tinggi daripada Model A (87,5%, melewatkan 10 foto).',
      'Konsekuensi (trade-off): Model B memiliki akurasi lebih rendah (78% vs 85%) dan menghasilkan lebih banyak peringatan keliru pada daun sehat (40 foto vs 20 foto).',
      'Kesimpulan: Model B lebih sesuai untuk tujuan penyuluh, dan sebaiknya penggunaannya tetap disertai penjelasan (XAI) serta pemeriksaan ulang oleh manusia pada daun yang ditandai bercak.',
    ],
    alternativeAnswers: [
      'Dapat menambahkan perbandingan jumlah bercak terlewat (Model B 4 foto vs Model A 10 foto) selama perhitungan akurasi dan recall kedua model tetap dicantumkan.',
    ],
    rubric: [
      {
        id: '35a',
        aspectName: 'Menghitung akurasi Model A (85%) dan Model B (78%)',
        maxScore: 2,
        score2Desc: 'Menghitung tepat akurasi Model A = 85% dan Model B = 78% disertai langkah',
        score1Desc: 'Salah satu model benar, atau hasil benar tanpa langkah perhitungan',
        score0Desc: 'Keduanya salah atau kosong',
      },
      {
        id: '35b',
        aspectName: 'Menghitung recall Model A (87,5%) dan Model B (95%)',
        maxScore: 2,
        score2Desc: 'Menghitung tepat recall Model A = 87,5% dan Model B = 95% disertai langkah',
        score1Desc: 'Salah satu model benar, atau hasil benar tanpa langkah perhitungan',
        score0Desc: 'Keduanya salah atau kosong',
      },
      {
        id: '35c',
        aspectName: 'Menghubungkan tujuan dengan recall dan memilih Model B',
        maxScore: 2,
        score2Desc: 'Menghubungkan tujuan (tidak melewatkan daun bercak) dengan metrik recall dan memilih Model B',
        score1Desc: 'Memilih Model B tetapi alasan keterkaitan dengan recall kurang jelas',
        score0Desc: 'Memilih model yang salah atau tanpa pilihan',
      },
      {
        id: '35d',
        aspectName: 'Menjelaskan konsekuensi pilihan dan kesimpulan seimbang',
        maxScore: 2,
        score2Desc: 'Menjelaskan trade-off (akurasi lebih rendah 78% vs 85% dan peringatan keliru lebih banyak 40 vs 20 foto sehat) serta kesimpulan seimbang (misalnya perlu pemeriksaan manusia/XAI)',
        score1Desc: 'Menyebut sebagian konsekuensi tanpa kesimpulan seimbang',
        score0Desc: 'Tidak menjelaskan konsekuensi atau kosong',
      },
    ],
  },
];
