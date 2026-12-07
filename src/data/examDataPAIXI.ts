import { ExamQuestion, Stimulus } from '../types/exam';

export const ESSAY_NUMBERS_PAI_XI = [32, 33, 34, 35] as const;

export const STIMULI_PAI_XI: Stimulus[] = [
  {
    id: 1,
    title: 'Wacana 1 (Minggu 1–2): Tafakkur Penciptaan Alam dan Berpikir Kritis Ulul Albab di Era Kecerdasan Buatan',
    questionRange: 'Nomor 1, 11, 17, 18, dan 32',
    paragraphs: [
      'Dalam pandangan Islam, alam semesta bukanlah sekadar fenomena fisik yang hadir tanpa tujuan, melainkan hamparan tanda-tanda kebesaran Allah Swt. (ayat kauniyah) yang menuntut perenungan mendalam (tafakkur). Allah Swt. berfirman dalam Q.S. Ali \'Imran (3): 190: "Sesungguhnya dalam penciptaan langit dan bumi, dan silih bergantinya malam dan siang terdapat tanda-tanda (kebesaran Allah) bagi orang-orang yang berakal (ulul albab)." Pada ayat berikutnya, Q.S. Ali \'Imran (3): 191, Allah Swt. menjelaskan ciri utama ulul albab, yaitu pribadi yang senantiasa berzikir mengingat Allah dalam keadaan berdiri, duduk, maupun berbaring, serta memikirkan penciptaan langit dan bumi seraya menyimpulkan bahwa tidak ada satu pun ciptaan-Nya yang sia-sia.',
      'Untuk mempraktikkan ayat tersebut, kelas XI SMA Cendekia melaksanakan dua aktivitas berkesinambungan: pertama, Jurnal Tafakkur dengan mengamati ekosistem taman sekolah, siklus cahaya matahari, dan keteraturan hujan; kedua, Sesi Debat Ringkas bertema "Pemanfaatan Kecerdasan Buatan (AI) dalam Belajar dari Perspektif Maslahat Syariat". Sebanyak 120 siswa mengikuti asesmen refleksi dan debat dengan pembagian empat kelompok kajian etika AI sebagai berikut.',
      'Melalui kegiatan tersebut, peserta didik memahami bahwa berpikir kritis ala ulul albab memadukan ketajaman nalar ilmiah dengan zikir dan tanggung jawab moral agar teknologi membawa maslahat.',
    ],
    table: {
      caption: 'Tabel 1. Rekapitulasi Kajian Etika Penggunaan AI oleh 120 Siswa Kelas XI',
      headers: [
        'Fokus Kajian Debat AI & Tafakkur',
        'Jumlah Siswa',
        'Persentase (%)',
        'Skor Argumentasi Dalil',
      ],
      rows: [
        ['AI sebagai alat bantu riset sains untuk kemaslahatan umat', 48, '40%', 88],
        ['Pencegahan plagiarisme akademik demi menjaga amanah ilmu', 36, '30%', 90],
        ['Verifikasi fakta (tabayyun) terhadap hoaks digital berbasis AI', 24, '20%', 85],
        ['Batasan etika privasi data dan keadilan sosial dalam teknologi', 12, '10%', 84],
      ],
    },
    note: 'Minggu Ke-1 & Ke-2 — Tafakkur & Berpikir Kritis Ulul Albab — Q.S. Ali \'Imran (3): 190–191.',
  },
  {
    id: 2,
    title: 'Wacana 2 (Minggu 3–4): Dorongan IPTEK dalam Al-Qur\'an dan Warisan Ilmuwan Muslim Klasik',
    questionRange: 'Nomor 2, 12, 19, dan 20',
    paragraphs: [
      'Al-Qur\'an memberikan dorongan kuat bagi umat manusia untuk menguasai ilmu pengetahuan dan teknologi (IPTEK) guna menyingkap rahasia alam semesta. Allah Swt. berfirman dalam Q.S. Ar-Rahman (55): 33: "Wahai golongan jin dan manusia! Jika kamu sanggup menembus (melintasi) penjuru langit dan bumi, maka tembuslah. Kamu tidak akan mampu menembusnya kecuali dengan kekuatan (sulthan)." Para mufasir menjelaskan bahwa kata sulthan merujuk pada kekuatan ilmu pengetahuan, penguasaan teknologi, serta izin Allah Swt. Ayat ini selaras dengan pencapaian sains modern seperti peluncuran satelit komunikasi, teleskop luar angkasa, hingga eksplorasi lapisan dalam bumi.',
      'Semangat menembus batas ilmu tersebut pernah diwujudkan secara gemilang oleh para ilmuwan Muslim pada masa keemasan peradaban Islam. Al-Khawarizmi (w. 850 M) meletakkan dasar aljabar (Al-Jabr wa al-Muqabalah) dan algoritma yang kini menjadi fondasi komputasi modern, sedangkan Ibnu Sina (w. 1037 M) menyusun ensiklopedia kedokteran Al-Qanun fi al-Tibb yang menjadi rujukan universitas dunia selama berabad-abad. Dalam proyek Infografik Ilmuwan Muslim, sebanyak 150 siswa kelas XI memilih tokoh saintis Muslim untuk diteliti kontribusinya.',
      'Karya para ilmuwan Muslim membuktikan bahwa penguasaan sains dan teknologi berjalan harmonis dengan keimanan kepada Allah Swt.',
    ],
    table: {
      caption: 'Tabel 2. Pilihan Tokoh dalam Proyek Infografik Ilmuwan Muslim (150 Siswa)',
      headers: [
        'Tokoh Ilmuwan Muslim & Bidang',
        'Jumlah Pemilih',
        'Persentase (%)',
        'Rata-Rata Nilai Infografik',
      ],
      rows: [
        ['Al-Khawarizmi (Matematika, Aljabar & Algoritma)', 60, '40%', 89],
        ['Ibnu Sina (Kedokteran & Farmakologi)', 45, '30%', 91],
        ['Ibnu al-Haitham (Optika & Metode Ilmiah Eksperimental)', 30, '20%', 87],
        ['Al-Biruni (Astronomi & Geodesi)', 15, '10%', 86],
      ],
    },
    note: 'Minggu Ke-3 & Ke-4 — IPTEK & Ilmuwan Muslim — Q.S. Ar-Rahman (55): 33.',
  },
  {
    id: 3,
    title: 'Wacana 3 (Minggu 5–6): 77 Cabang Iman (Syu\'ab al-Iman) dan Kemurnian Niat di Dalam Hati',
    questionRange: 'Nomor 3, 4, 13, 21, dan 22',
    paragraphs: [
      'Keimanan seorang Muslim bukanlah sekadar pengakuan lisan tanpa wujud nyata, melainkan memiliki puluhan cabang yang saling terhubung. Dalam hadis riwayat Imam Muslim dari Abu Hurairah r.a., Rasulullah saw. bersabda: "Iman itu memiliki tujuh puluh tujuh (atau enam puluh lebih) cabang; yang paling utama adalah ucapan La ilaha illallah, dan yang paling rendah adalah menyingkirkan gangguan dari jalan, serta rasa malu adalah bagian dari iman." Para ulama seperti Imam al-Baihaqi mengelompokkan 77 cabang iman (Syu\'ab al-Iman) ke dalam tiga dimensi utama: iman yang berkaitan dengan hati (tasdiq bil qalb), lisan (iqrar bil lisan), dan perbuatan anggota badan (\'amal bil arkan).',
      'Pada dimensi hati, fondasi utamanya adalah ikhlas memurnikan niat hanya karena Allah Swt., sebagaimana firman-Nya dalam Q.S. Al-Bayyinah (98): 5: "Padahal mereka hanya diperintah menyembah Allah dengan ikhlas menaati-Nya semata-mata karena (menjalankan) agama..." Selain ikhlas, cabang iman di dalam hati mencakup tawakal, sabar menghadapi ujian, dan syukur atas nikmat-Nya. Melalui kegiatan Kotak Kesyukuran selama 4 pekan di kelas XI, terkumpul 400 kartu refleksi syukur siswa dengan rincian tema berikut.',
      'Pembiasaan syukur dan penataan niat ikhlas memperkuat cabang iman bagian hati sehingga melahirkan ketenangan jiwa dalam keseharian pelajar.',
    ],
    table: {
      caption: 'Tabel 3. Klasifikasi 400 Kartu Refleksi pada Aktivitas Kotak Kesyukuran Kelas XI',
      headers: [
        'Kategori Tema Kesyukuran Siswa',
        'Jumlah Kartu',
        'Persentase (%)',
        'Minggu Puncak',
      ],
      rows: [
        ['Kesehatan keluarga dan kesempatan menuntut ilmu', 180, '45%', 'Pekan ke-1'],
        ['Kemudahan memahami pelajaran dan lulus ujian', 100, '25%', 'Pekan ke-3'],
        ['Kehadiran sahabat yang saling mengingatkan dalam kebaikan', 80, '20%', 'Pekan ke-2'],
        ['Rezeki harian dan perlindungan dari musibah', 40, '10%', 'Pekan ke-4'],
      ],
    },
    note: 'Minggu Ke-5 & Ke-6 — Syu\'ab al-Iman & Kemurnian Niat Hati — H.R. Muslim & Q.S. Al-Bayyinah (98): 5.',
  },
  {
    id: 4,
    title: 'Wacana 4 (Minggu 7–8): Cabang Iman Lisan dan Perbuatan dalam Kehidupan Sehari-Hari',
    questionRange: 'Nomor 5, 6, 23, 24, dan 33',
    paragraphs: [
      'Cabang iman berikutnya terwujud melalui penjagaan lisan dan pembuktian perbuatan nyata. Dalam Q.S. Qaf (50): 18, Allah Swt. mengingatkan bahwa setiap ucapan manusia dicatat dengan teliti: "Tidak ada suatu kata yang diucapkannya melainkan ada di dekatnya malaikat pengawas yang selalu siap (mencatat)." Oleh karena itu, mukmin sejati membiasakan lisannya untuk membaca Al-Qur\'an, berzikir, berkata jujur dan santun, serta menjauhi ghibah (menggunjing keburukan orang lain), fitnah, dan ujaran kebencian baik secara langsung maupun di media sosial.',
      'Sejalan dengan penjagaan lisan, cabang iman bagian perbuatan menuntut kepedulian sosial yang konkret. Rasulullah saw. mencontohkan cabang iman perbuatan yang tampak sederhana namun bernilai sedekah besar, yakni menyingkirkan duri atau penghalang dari jalan agar tidak membahayakan pengguna jalan (H.R. Bukhari dan Muslim). Sebagai bentuk aplikasi, siswa kelas XI menyelenggarakan Kampanye Lisanul Hal (Pidato 3 Menit Bahaya Lisan) serta Gotong-Royong Membersihkan Lingkungan Sekolah yang diikuti 160 siswa dalam empat zona kerja.',
      'Sinergi antara lisan yang terjaga dan tindakan gotong-royong membuktikan bahwa iman menghadirkan rasa aman dan manfaat bagi lingkungan sekitar.',
    ],
    table: {
      caption: 'Tabel 4. Pembagian Zona Gotong-Royong & Partisipasi Pidato 160 Siswa',
      headers: [
        'Zona Aksi Gotong-Royong Sekolah',
        'Jumlah Siswa',
        'Persentase (%)',
        'Target Waktu (Menit)',
      ],
      rows: [
        ['Pembersihan saluran air dan halaman depan kelas', 64, '40%', 45],
        ['Penataan musala sekolah dan tempat wudu', 48, '30%', 40],
        ['Pembersihan jalur pedestrian & penyingkiran benda tajam', 32, '20%', 30],
        ['Pemilahan sampah organik dan anorganik taman', 16, '10%', 35],
      ],
    },
    note: 'Minggu Ke-7 & Ke-8 — Syu\'ab al-Iman Lisan & Perbuatan — Q.S. Qaf (50): 18 & H.R. Bukhari Muslim.',
  },
  {
    id: 5,
    title: 'Wacana 5 (Minggu 9–10): Benteng Diri Remaja dari Bahaya Perzinaan serta Khamr dan Narkoba',
    questionRange: 'Nomor 7, 14, 25, dan 26',
    paragraphs: [
      'Islam menetapkan aturan tegas untuk melindungi kehormatan keturunan (hifzh an-nasl) dan kejernihan akal (hifzh al-\'aql) generasi muda dari penyakit sosial. Terkait larangan pergaulan bebas dan perzinaan, Allah Swt. berfirman dalam Q.S. Al-Isra\' (17): 32: "Dan janganlah kamu mendekati zina; (zina) itu sungguh suatu perbuatan keji, dan suatu jalan yang buruk." Penggunaan frasa "janganlah kamu mendekati" (la taqrabu) menegaskan bahwa Islam melarang segala pintu yang menjerumuskan pada zina, seperti pacaran yang melampaui batas syariat, khalwat (berduaan di tempat sepi), dan konsumsi konten pornografi.',
      'Selain menjaga kehormatan diri, Islam mengharamkan secara mutlak minuman keras (khamr), narkotika, dan obat-obatan terlarang yang merusak akal serta memicu permusuhan. Dalam Q.S. Al-Ma\'idah (5): 90–91, Allah Swt. menegaskan bahwa khamr, berjudi, berkurban untuk berhala, dan mengundi nasib adalah perbuatan keji termasuk perbuatan setan yang wajib dijauhi agar manusia beruntung. Melalui kegiatan Kajian Kes Bimbingan dan Kampanye Poster Anti-Dadah, OSIS SMA Nusantara mendata fokus tema 100 karya poster edukasi siswa.',
      'Kesadaran menjauhi pintu-pintu zina dan zat memabukkan menjadi perisai utama remaja dalam menjaga martabat diri dan masa depan bangsa.',
    ],
    table: {
      caption: 'Tabel 5. Distribusi Tema 100 Karya Poster Edukasi Anti-Penyakit Sosial',
      headers: [
        'Fokus Tema Poster Edukasi Siswa',
        'Jumlah Poster',
        'Persentase (%)',
        'Skor Kreativitas Rata-Rata',
      ],
      rows: [
        ['Bahaya narkoba terhadap saraf otak dan masa depan pelajar', 40, '40%', 89],
        ['Menjaga batas pergaulan sehat sesuai Q.S. Al-Isra\' (17): 32', 30, '30%', 87],
        ['Dampak buruk khamr dan zat adiktif bagi kesehatan & sosial', 20, '20%', 85],
        ['Strategi memilih lingkungan pertemanan positif di sekolah', 10, '10%', 88],
      ],
    },
    note: 'Minggu Ke-9 & Ke-10 — Larangan Zina & Khamr/Narkoba — Q.S. Al-Isra\' (17): 32 & Q.S. Al-Ma\'idah (5): 90–91.',
  },
  {
    id: 6,
    title: 'Wacana 6 (Minggu 11–12): Ketentuan Khotbah Jumat dan Amanah Tablig Berhikmah',
    questionRange: 'Nomor 8, 9, 15, 27, 28, dan 34',
    paragraphs: [
      'Khotbah Jumat memiliki kedudukan istimewa sebagai pengganti dua rakaat salat Zuhur sehingga menjadi syarat sah pelaksanaan salat Jumat. Berdasarkan hadis-hadis sahih mengenai tata cara khotbah Nabi Muhammad saw. (riwayat Jabir bin Samurah dan Jabir bin Abdullah r.a.), Rasulullah saw. menyampaikan dua khotbah yang dipisah dengan duduk sejenak di antara keduanya, berdiri tegak menghadap jemaah, serta menyampaikan nasihat dengan suara lantang dan kalimat padat makna (jawami\' al-kalim). Dalam fikih, khatib wajib memenuhi syarat sah (suci dari hadas dan najis, menutup aurat, masuk waktu Zuhur, sebelum salat, berdiri bagi yang mampu, dan duduk di antara dua khotbah) serta lima rukun khotbah (hamdalah, selawat Nabi saw., wasiat ketakwaan, membaca ayat Al-Qur\'an pada salah satu khotbah, dan berdoa bagi kaum mukminin pada khotbah kedua), sedangkan berkhotbah di atas mimbar berhukum sunnah.',
      'Adapun tablig secara bahasa berarti menyampaikan, yakni menyampaikan ajaran Islam dari Al-Qur\'an dan Sunnah kepada umat manusia sebagaimana perintah Q.S. Al-Ma\'idah (5): 67: "Wahai Rasul! Sampaikanlah apa yang diturunkan Tuhanmu kepadamu..." dan sabda Nabi saw.: "Sampaikanlah dariku walau hanya satu ayat" (H.R. Bukhari). Berbeda dengan khotbah Jumat yang terikat rukun ketat, tablig bersifat luwes dan dapat dilakukan laki-laki maupun perempuan. Pada kegiatan Analisis Teks Khotbah, siswa mengaudit 120 naskah khotbah Jumat sebagaimana data berikut.',
      'Penguasaan syarat dan rukun khotbah serta semangat menunaikan tablig melatih pelajar menyampaikan pesan kebenaran secara bertanggung jawab.',
    ],
    table: {
      caption: 'Tabel 6. Hasil Audit Kelengkapan Rukun 120 Naskah Khotbah Jumat',
      headers: [
        'Hasil Audit Kelengkapan Rukun Khotbah',
        'Jumlah Naskah',
        'Persentase (%)',
        'Status Fikih',
      ],
      rows: [
        ['Lengkap 5 rukun secara tertib pada dua khotbah', 96, '80%', 'Sah'],
        ['Tidak mencantumkan ayat Al-Qur\'an pada salah satu khotbah', 12, '10%', 'Tidak sah (kurang rukun)'],
        ['Tidak mencantumkan doa kaum mukminin pada khotbah kedua', 6, '5%', 'Tidak sah (kurang rukun)'],
        ['Tidak mencantumkan selawat Nabi saw.', 6, '5%', 'Tidak sah (kurang rukun)'],
      ],
    },
    note: 'Minggu Ke-11 & Ke-12 — Ketentuan Khotbah Jumat & Tablig — Q.S. Al-Ma\'idah (5): 67 & H.R. Bukhari.',
  },
  {
    id: 7,
    title: 'Wacana 7 (Minggu 13–14): Strategi Dakwah Q.S. An-Nahl (16): 125 dan Ujian Praktik Mimbar',
    questionRange: 'Nomor 10, 16, 29, 30, 31, dan 35',
    paragraphs: [
      'Dalam fikih dakwah, dakwah memiliki cakupan paling luas dibandingkan khotbah dan tablig karena mencakup ajakan menuju jalan Allah Swt. melalui keteladanan perbuatan (dakwah bil hal), lisan (dakwah bil lisan), dan karya tulis (dakwah bil qalam). Strategi dakwah ditegaskan dalam Q.S. An-Nahl (16): 125: "Serulah (manusia) kepada jalan Tuhanmu dengan hikmah dan pengajaran yang baik (mau\'idhah hasanah), dan berdebatlah dengan mereka dengan cara yang baik (mujadalah billati hiya ahsan)." Dalam aktivitas Role Play Dakwah, siswa berlatih menasihati teman sebaya secara empatik tanpa mempermalukan.',
      'Sebagai puncak penyatuan teori Minggu Ke-11 hingga Ke-13, 80 siswa kelas XI (terdiri atas 36 siswa laki-laki dan 44 siswa perempuan) mengikuti Ujian Praktik Mimbar: siswa laki-laki mempraktikkan khotbah Jumat (lengkap dengan duduk di antara dua khotbah dan 5 rukunnya), sedangkan siswa perempuan mempraktikkan tablig/tausiah tematik di majelis taklim sekolah dengan empat komponen penilaian terstandar.',
      'Ujian praktik mimbar membuktikan keterpaduan antara pemahaman dalil fikih dan kecakapan komunikasi Islami yang santun.',
    ],
    table: {
      caption: 'Tabel 7. Bobot Penilaian dan Rata-Rata Skor 80 Siswa pada Ujian Praktik Mimbar',
      headers: [
        'Komponen Penilaian Praktik Mimbar',
        'Bobot (%)',
        'Rata-Rata Laki-Laki (Khotbah)',
        'Rata-Rata Perempuan (Tablig)',
      ],
      rows: [
        ['Ketepatan rukun/struktur pembuka, isi, dan penutup', '35%', 86, 88],
        ['Kefasihan pelafalan dalil Al-Qur\'an dan Hadis', '25%', 82, 84],
        ['Kesesuaian retorika santun (hikmah & mau\'idhah hasanah)', '25%', 84, 86],
        ['Adab mimbar, ketenangan sikap, dan ketepatan durasi', '15%', 80, 82],
      ],
    },
    note: 'Minggu Ke-13 & Ke-14 — Strategi Dakwah & Praktik Mimbar — Q.S. An-Nahl (16): 125.',
  },
];

export const STIMULUS_MAP_PAI_XI: Record<number, Stimulus> = STIMULI_PAI_XI.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<number, Stimulus>
);

export const QUESTIONS_PAI_XI: ExamQuestion[] = [
  // ==========================================
  // A. SOAL PILIHAN GANDA (No. 1 s.d. 10)
  // ==========================================
  {
    number: 1,
    stimulusId: 1,
    type: 'pg',
    level: 'L1',
    domain: 'literasi',
    topic: 'Ciri Utama Ulul Albab (Q.S. Ali \'Imran: 190–191)',
    prompt: 'Berdasarkan Wacana 1, ciri utama ulul albab sebagaimana dijelaskan dalam Q.S. Ali \'Imran (3): 191 adalah ....',
    options: [
      { letter: 'A', text: 'Hanya memfokuskan diri pada hafalan istilah sains tanpa mengaitkannya dengan kebesaran Pencipta' },
      { letter: 'B', text: 'Senantiasa berzikir mengingat Allah dalam segala keadaan serta memikirkan penciptaan langit dan bumi hingga menyimpulkan tiada ciptaan-Nya yang sia-sia' },
      { letter: 'C', text: 'Mengandalkan kecerdasan buatan sepenuhnya untuk menggantikan seluruh aktivitas ibadah dan perenungan' },
      { letter: 'D', text: 'Membatasi kegiatan berpikir kritis hanya pada fenomena astronomi di luar angkasa tanpa memperhatikan lingkungan sekitar' },
      { letter: 'E', text: 'Melakukan perdebatan panjang tanpa berlandaskan dalil Al-Qur\'an maupun kemaslahatan umat' },
    ],
    correctAnswer: 'B',
    maxScore: 2,
    explanation:
      'Paragraf pertama Wacana 1 menjelaskan bahwa berdasarkan Q.S. Ali \'Imran (3): 191, ciri utama ulul albab adalah senantiasa berzikir dalam keadaan berdiri, duduk, maupun berbaring, serta memikirkan penciptaan langit dan bumi seraya menyimpulkan tiada satu pun ciptaan-Nya yang sia-sia.',
  },
  {
    number: 2,
    stimulusId: 2,
    type: 'pg',
    level: 'L2',
    domain: 'literasi',
    topic: 'Makna Sulthan dalam Q.S. Ar-Rahman (55): 33',
    prompt: 'Berdasarkan Wacana 2, makna kata sulthan dalam Q.S. Ar-Rahman (55): 33 yang menjadi syarat bagi manusia untuk dapat menembus penjuru langit dan bumi adalah ....',
    options: [
      { letter: 'A', text: 'Kekayaan harta benda yang melimpah tanpa perlu mempelajari hukum-hukum alam' },
      { letter: 'B', text: 'Kekuatan ilmu pengetahuan, penguasaan teknologi, serta izin dari Allah Swt.' },
      { letter: 'C', text: 'Kekuasaan politik semata tanpa dukungan penelitian ilmiah dan eksperimen' },
      { letter: 'D', text: 'Keberanian melakukan perjalanan jauh tanpa bekal perhitungan astronomi' },
      { letter: 'E', text: 'Kemampuan menghafal nama-nama tokoh ilmuwan Muslim masa lampau' },
    ],
    correctAnswer: 'B',
    maxScore: 2,
    explanation:
      'Paragraf pertama Wacana 2 menyebutkan bahwa para mufasir menjelaskan kata sulthan merujuk pada kekuatan ilmu pengetahuan, penguasaan teknologi, serta izin Allah Swt.',
  },
  {
    number: 3,
    stimulusId: 3,
    type: 'pg',
    level: 'L1',
    domain: 'literasi',
    topic: 'Cabang Iman Paling Utama dan Paling Rendah (H.R. Muslim)',
    prompt: 'Berdasarkan hadis riwayat Imam Muslim dari Abu Hurairah r.a. pada Wacana 3, cabang iman yang paling utama dan cabang iman yang paling rendah secara berturut-turut adalah ....',
    options: [
      { letter: 'A', text: 'Melaksanakan ibadah haji dan bersedekah kepada kerabat dekat' },
      { letter: 'B', text: 'Mengucapkan kalimat La ilaha illallah dan menyingkirkan gangguan dari jalan' },
      { letter: 'C', text: 'Membaca seluruh Al-Qur\'an dan menjaga kebersihan ruang kelas' },
      { letter: 'D', text: 'Mempelajari ilmu falak dan membantu teman menyelesaikan tugas' },
      { letter: 'E', text: 'Menunaikan salat berjemaah dan menulis kartu refleksi syukur' },
    ],
    correctAnswer: 'B',
    maxScore: 2,
    explanation:
      'Paragraf pertama Wacana 3 mengutip hadis riwayat Muslim bahwa dari 77 cabang iman, yang paling utama adalah ucapan La ilaha illallah dan yang paling rendah adalah menyingkirkan gangguan dari jalan.',
  },
  {
    number: 4,
    stimulusId: 3,
    type: 'pg',
    level: 'L2',
    domain: 'numerasi',
    topic: 'Rasio Kategori Kartu Refleksi Kotak Kesyukuran',
    prompt:
      'Berdasarkan Tabel 3 (400 kartu refleksi pada aktivitas Kotak Kesyukuran), rasio paling sederhana antara jumlah kartu bertema kesehatan keluarga dan kesempatan menuntut ilmu dibandingkan jumlah kartu bertema rezeki harian dan perlindungan dari musibah adalah ....',
    options: [
      { letter: 'A', text: '5 : 2' },
      { letter: 'B', text: '9 : 2' },
      { letter: 'C', text: '9 : 4' },
      { letter: 'D', text: '4 : 1' },
      { letter: 'E', text: '2 : 9' },
    ],
    correctAnswer: 'B',
    maxScore: 2,
    explanation:
      'Jumlah kartu tema pertama = 180 kartu; jumlah kartu tema keempat = 40 kartu. Rasio = 180 : 40, disederhanakan (dibagi FPB 20) menjadi 9 : 2.',
  },
  {
    number: 5,
    stimulusId: 4,
    type: 'pg',
    level: 'L2',
    domain: 'literasi',
    topic: 'Pesan Utama Q.S. Qaf (50): 18 tentang Penjagaan Lisan',
    prompt: 'Pesan utama Q.S. Qaf (50): 18 yang dikutip pada Wacana 4 sebagai landasan cabang iman bagian lisan adalah ....',
    options: [
      { letter: 'A', text: 'Setiap kata yang diucapkan manusia selalu dicatat oleh malaikat pengawas sehingga mukmin wajib menjaga lisannya dari ghibah dan ujaran kebencian' },
      { letter: 'B', text: 'Manusia bebas berkomentar apa saja di media sosial karena tulisan digital tidak termasuk ucapan lisan' },
      { letter: 'C', text: 'Berbicara terus-menerus dalam diskusi lebih utama daripada mendengarkan pendapat orang lain' },
      { letter: 'D', text: 'Pencatatan amal manusia hanya dilakukan ketika berada di dalam masjid saat salat berjemaah' },
      { letter: 'E', text: 'Menggunjing keburukan teman diperbolehkan apabila disampaikan dengan nada bercanda' },
    ],
    correctAnswer: 'A',
    maxScore: 2,
    explanation:
      'Paragraf pertama Wacana 4 menjelaskan bahwa Q.S. Qaf (50): 18 menegaskan adanya malaikat pengawas yang mencatat setiap ucapan manusia, sehingga mukmin membiasakan perkataan baik dan menjauhi ghibah, fitnah, dan ujaran kebencian.',
  },
  {
    number: 6,
    stimulusId: 4,
    type: 'pg',
    level: 'L2',
    domain: 'numerasi',
    topic: 'Selisih Peserta Zona Gotong-Royong Sekolah',
    prompt:
      'Berdasarkan Tabel 4 (160 siswa peserta gotong-royong sekolah), selisih jumlah siswa yang bertugas pada zona pembersihan saluran air dan halaman depan kelas dibandingkan zona pembersihan jalur pedestrian & penyingkiran benda tajam adalah ....',
    options: [
      { letter: 'A', text: '16 siswa' },
      { letter: 'B', text: '24 siswa' },
      { letter: 'C', text: '32 siswa' },
      { letter: 'D', text: '48 siswa' },
      { letter: 'E', text: '96 siswa' },
    ],
    correctAnswer: 'C',
    maxScore: 2,
    explanation:
      'Siswa pada zona saluran air & halaman depan = 64 siswa; siswa pada zona jalur pedestrian = 32 siswa. Selisih = 64 - 32 = 32 siswa.',
  },
  {
    number: 7,
    stimulusId: 5,
    type: 'pg',
    level: 'L3',
    domain: 'literasi',
    topic: 'Hikmah Diksi La Taqrabu az-Zina (Q.S. Al-Isra\': 32)',
    prompt:
      'Pada Wacana 5, Allah Swt. menggunakan redaksi "janganlah kamu mendekati zina" (la taqrabu az-zina) dalam Q.S. Al-Isra\' (17): 32. Hikmah hukum yang terkandung dalam pemilihan frasa tersebut adalah ....',
    options: [
      { letter: 'A', text: 'Larangan hanya berlaku apabila perbuatan zina dilakukan di tempat umum yang ramai' },
      { letter: 'B', text: 'Islam menutup seluruh jalan, celah, dan perilaku awal yang mengantarkan seseorang terjerumus ke dalam perzinaan' },
      { letter: 'C', text: 'Perbuatan yang mendekati zina masih tergolong mubah selama belum terjadi pelanggaran pidana' },
      { letter: 'D', text: 'Larangan tersebut hanya ditujukan kepada orang dewasa yang sudah berkeluarga' },
      { letter: 'E', text: 'Media sosial tidak termasuk ruang yang perlu dijaga batas pergaulannya oleh remaja' },
    ],
    correctAnswer: 'B',
    maxScore: 2,
    explanation:
      'Paragraf pertama Wacana 5 menjelaskan bahwa frasa la taqrabu menegaskan larangan terhadap segala pintu yang menjerumuskan pada zina, seperti pacaran melampaui batas, khalwat, dan konten pornografi.',
  },
  {
    number: 8,
    stimulusId: 6,
    type: 'pg',
    level: 'L3',
    domain: 'literasi',
    topic: 'Keabsahan Khotbah Jumat Tanpa Naik Mimbar',
    prompt:
      'Seorang khatib menyampaikan khotbah Jumat dalam keadaan suci dan menutup aurat, berdiri tegak, duduk di antara dua khotbah, serta membaca lengkap kelima rukun khotbah secara tertib, tetapi ia berkhotbah sejajar saf depan tanpa naik ke atas mimbar karena mimbar masjid sedang diperbaiki. Status hukum khotbah Jumat tersebut menurut Wacana 6 adalah ....',
    options: [
      { letter: 'A', text: 'Tidak sah karena naik ke atas mimbar termasuk salah satu dari lima rukun khotbah Jumat' },
      { letter: 'B', text: 'Tetap sah karena seluruh syarat dan rukun khotbah terpenuhi, sedangkan berkhotbah di atas mimbar berhukum sunnah' },
      { letter: 'C', text: 'Tidak sah sehingga jemaah wajib mengganti salat Jumat dengan salat Zuhur empat rakaat' },
      { letter: 'D', text: 'Sah hanya apabila durasi khotbah diperpanjang minimal tiga puluh menit' },
      { letter: 'E', text: 'Batal karena duduk di antara dua khotbah hanya sah dilakukan di atas kursi mimbar' },
    ],
    correctAnswer: 'B',
    maxScore: 2,
    explanation:
      'Paragraf pertama Wacana 6 membedakan dengan jelas antara syarat sah, lima rukun khotbah, dan sunnah khotbah (salah satunya berkhotbah di atas mimbar). Karena syarat dan rukun lengkap, khotbahnya tetap sah.',
  },
  {
    number: 9,
    stimulusId: 6,
    type: 'pg',
    level: 'L2',
    domain: 'numerasi',
    topic: 'Rasio Naskah Khotbah Sah Terhadap Tidak Sah',
    prompt:
      'Berdasarkan Tabel 6 (hasil audit 120 naskah khotbah Jumat), rasio paling sederhana antara jumlah naskah berstatus sah dibandingkan jumlah keseluruhan naskah berstatus tidak sah adalah ....',
    options: [
      { letter: 'A', text: '3 : 1' },
      { letter: 'B', text: '4 : 1' },
      { letter: 'C', text: '5 : 1' },
      { letter: 'D', text: '8 : 1' },
      { letter: 'E', text: '1 : 4' },
    ],
    correctAnswer: 'B',
    maxScore: 2,
    explanation:
      'Naskah sah = 96; total naskah tidak sah = 12 + 6 + 6 = 24. Rasio = 96 : 24 = 4 : 1.',
  },
  {
    number: 10,
    stimulusId: 7,
    type: 'pg',
    level: 'L2',
    domain: 'numerasi',
    topic: 'Nilai Akhir Terbobot Ujian Praktik Mimbar Laki-Laki',
    prompt:
      'Berdasarkan bobot komponen dan rata-rata skor pada Tabel 7, nilai akhir terbobot rata-rata peserta didik laki-laki (praktik khotbah Jumat) adalah ....',
    options: [
      { letter: 'A', text: '83,0' },
      { letter: 'B', text: '83,6' },
      { letter: 'C', text: '84,7' },
      { letter: 'D', text: '85,2' },
      { letter: 'E', text: '85,6' },
    ],
    correctAnswer: 'B',
    maxScore: 2,
    explanation:
      'Nilai akhir terbobot laki-laki = (35% × 86) + (25% × 82) + (25% × 84) + (15% × 80) = 30,1 + 20,5 + 21,0 + 12,0 = 83,6.',
  },

  // ==========================================
  // B. SOAL PILIHAN GANDA KOMPLEKS (No. 11 s.d. 16)
  // ==========================================
  {
    number: 11,
    stimulusId: 1,
    type: 'pg_kompleks',
    level: 'L3',
    domain: 'numerasi',
    topic: 'Analisis Distribusi Data Kajian Etika AI (Tabel 1)',
    prompt: 'Berdasarkan data pada Tabel 1 (120 siswa kelas XI peserta kajian etika AI dan tafakkur), manakah pernyataan berikut yang TEPAT? (Pilih 3 jawaban yang benar!)',
    instruction: 'Pilih tepat 3 jawaban yang benar!',
    options: [
      { letter: 'A', text: 'Gabungan siswa yang mengkaji AI sebagai alat bantu riset sains dan pencegahan plagiarisme berjumlah 84 siswa (70% dari total peserta)' },
      { letter: 'B', text: 'Rasio paling sederhana antara jumlah siswa kelompok pertama (48 siswa) dan kelompok keempat (12 siswa) adalah 4 : 1' },
      { letter: 'C', text: 'Kelompok dengan skor argumentasi dalil tertinggi (90) adalah kelompok yang mengkaji pencegahan plagiarisme akademik' },
      { letter: 'D', text: 'Jumlah siswa yang mengkaji verifikasi fakta (tabayyun) lebih banyak daripada gabungan dua kelompok terakhir' },
      { letter: 'E', text: 'Seluruh kelompok kajian memperoleh rata-rata skor argumentasi dalil di bawah 85' },
    ],
    correctAnswers: ['A', 'B', 'C'],
    maxScore: 3,
    explanation:
      'Opsi A benar (48 + 36 = 84 siswa = 70%). Opsi B benar (48 : 12 = 4 : 1). Opsi C benar (skor 90 pada baris kedua). Opsi D salah (24 tidak lebih banyak dari 24 + 12 = 36). Opsi E salah (tiga kelompok memperoleh skor ≥ 85).',
  },
  {
    number: 12,
    stimulusId: 2,
    type: 'pg_kompleks',
    level: 'L3',
    domain: 'numerasi',
    topic: 'Analisis Pemilihan Tokoh & Nilai Infografik (Tabel 2)',
    prompt: 'Berdasarkan analisis data kuantitatif pada Tabel 2 (150 siswa peserta proyek Infografik Ilmuwan Muslim), manakah pernyataan berikut yang BENAR? (Pilih 3 jawaban yang benar!)',
    instruction: 'Pilih tepat 3 jawaban yang benar!',
    options: [
      { letter: 'A', text: 'Total pemilih tokoh Al-Khawarizmi dan Ibnu Sina mencakup 70% (105 siswa) dari keseluruhan peserta proyek' },
      { letter: 'B', text: 'Rata-rata nilai infografik terbobot dari seluruh 150 siswa adalah 88,9' },
      { letter: 'C', text: 'Selisih pemilih antara tokoh Ibnu Sina (45 siswa) dan Al-Biruni (15 siswa) adalah 30 siswa' },
      { letter: 'D', text: 'Tokoh Ibnu al-Haitham dipilih oleh separuh dari jumlah siswa yang memilih Al-Khawarizmi, namun memperoleh nilai rata-rata paling rendah' },
      { letter: 'E', text: 'Rasio pemilih Ibnu Sina dibandingkan pemilih Ibnu al-Haitham adalah 2 : 1' },
    ],
    correctAnswers: ['A', 'B', 'C'],
    maxScore: 3,
    explanation:
      'Opsi A benar (60 + 45 = 105 siswa = 70%). Opsi B benar: [(60×89)+(45×91)+(30×87)+(15×86)]/150 = (5340+4095+2610+1290)/150 = 13335/150 = 88,9. Opsi C benar (45 - 15 = 30). Opsi D salah (nilai terendah 86 milik Al-Biruni). Opsi E salah (45 : 30 = 3 : 2).',
  },
  {
    number: 13,
    stimulusId: 3,
    type: 'pg_kompleks',
    level: 'L2',
    domain: 'literasi',
    topic: 'Tiga Dimensi Syu\'ab al-Iman & Makna Ikhlas',
    prompt: 'Berdasarkan Wacana 3 mengenai Syu\'ab al-Iman dan Q.S. Al-Bayyinah (98): 5, manakah pernyataan berikut yang TEPAT? (Pilih 3 jawaban yang benar!)',
    instruction: 'Pilih tepat 3 jawaban yang benar!',
    options: [
      { letter: 'A', text: 'Imam al-Baihaqi mengelompokkan 77 cabang iman ke dalam dimensi hati (tasdiq bil qalb), lisan (iqrar bil lisan), dan perbuatan (\'amal bil arkan)' },
      { letter: 'B', text: 'Ikhlas menurut Q.S. Al-Bayyinah (98): 5 berarti memurnikan niat ibadah dan ketaatan semata-mata karena Allah Swt.' },
      { letter: 'C', text: 'Tawakal, sabar menghadapi ujian, dan bersyukur atas nikmat termasuk cabang iman yang bersemayam di dalam hati' },
      { letter: 'D', text: 'Keimanan seseorang sudah sempurna cukup dengan pengakuan lisan meskipun tidak pernah dibuktikan dalam perbuatan' },
      { letter: 'E', text: 'Rasa malu untuk berbuat keburukan tidak termasuk bagian dari cabang keimanan dalam hadis Nabi saw.' },
    ],
    correctAnswers: ['A', 'B', 'C'],
    maxScore: 3,
    explanation:
      'Opsi A, B, dan C sesuai uraian paragraf pertama dan kedua Wacana 3. Opsi D salah karena iman mencakup hati, lisan, dan perbuatan. Opsi E salah karena hadis Muslim menegaskan rasa malu adalah bagian dari iman.',
  },
  {
    number: 14,
    stimulusId: 5,
    type: 'pg_kompleks',
    level: 'L3',
    domain: 'numerasi',
    topic: 'Analisis Proporsi & Skor Poster Edukasi (Tabel 5)',
    prompt: 'Berdasarkan Tabel 5 (100 karya poster edukasi anti-penyakit sosial), manakah pernyataan berikut yang BENAR? (Pilih 3 jawaban yang benar!)',
    instruction: 'Pilih tepat 3 jawaban yang benar!',
    options: [
      { letter: 'A', text: 'Sebanyak 60% karya poster berfokus pada bahaya narkoba serta dampak buruk khamr dan zat adiktif' },
      { letter: 'B', text: 'Rata-rata skor kreativitas terbobot dari keseluruhan 100 karya poster tersebut adalah 87,5' },
      { letter: 'C', text: 'Jumlah poster bertema menjaga batas pergaulan sehat sesuai Q.S. Al-Isra\' (17): 32 (30 poster) sama dengan gabungan dua kategori terakhir' },
      { letter: 'D', text: 'Tema strategi memilih lingkungan pertemanan positif memiliki jumlah poster terbanyak sekaligus skor terendah' },
      { letter: 'E', text: 'Selisih poster bertema bahaya narkoba dan poster bertema khamr adalah 25 poster' },
    ],
    correctAnswers: ['A', 'B', 'C'],
    maxScore: 3,
    explanation:
      'Opsi A benar (40% + 20% = 60%). Opsi B benar: (40×89 + 30×87 + 20×85 + 10×88)/100 = (3560+2610+1700+880)/100 = 8750/100 = 87,5. Opsi C benar (20 + 10 = 30 poster). Opsi D salah (jumlah poster paling sedikit 10, tetapi skornya 88). Opsi E salah (40 - 20 = 20 poster).',
  },
  {
    number: 15,
    stimulusId: 6,
    type: 'pg_kompleks',
    level: 'L3',
    domain: 'literasi',
    topic: 'Ketentuan Fikih Khotbah Jumat dan Tablig',
    prompt: 'Berdasarkan Wacana 6, manakah pernyataan berikut yang TEPAT mengenai ketentuan khotbah Jumat dan tablig? (Pilih 3 jawaban yang benar!)',
    instruction: 'Pilih tepat 3 jawaban yang benar!',
    options: [
      { letter: 'A', text: 'Lima rukun khotbah Jumat meliputi hamdalah, selawat Nabi saw., wasiat ketakwaan, membaca ayat Al-Qur\'an pada salah satu khotbah, dan doa bagi kaum mukminin pada khotbah kedua' },
      { letter: 'B', text: 'Nabi Muhammad saw. mencontohkan penyampaian dua khotbah yang dipisah dengan duduk sejenak dan kalimat padat makna (jawami\' al-kalim)' },
      { letter: 'C', text: 'Tablig bersifat lebih luwes dibandingkan khotbah Jumat karena tidak terikat rukun duduk di antara dua khotbah dan dapat dilakukan oleh laki-laki maupun perempuan' },
      { letter: 'D', text: 'Ayat Al-Qur\'an wajib dibaca secara lengkap satu juz pada khotbah pertama dan satu juz lagi pada khotbah kedua agar sah' },
      { letter: 'E', text: 'Tablig hanya boleh dilakukan setelah seseorang lulus dari perguruan tinggi keagamaan' },
    ],
    correctAnswers: ['A', 'B', 'C'],
    maxScore: 3,
    explanation:
      'Opsi A, B, dan C sesuai uraian paragraf pertama dan kedua Wacana 6. Opsi D salah (cukup membaca ayat Al-Qur\'an pada salah satu khotbah). Opsi E bertentangan dengan hadis \'Sampaikanlah dariku walau hanya satu ayat\'.',
  },
  {
    number: 16,
    stimulusId: 7,
    type: 'pg_kompleks',
    level: 'L2',
    domain: 'literasi',
    topic: 'Konsep & Strategi Dakwah (Q.S. An-Nahl: 125)',
    prompt: 'Berdasarkan Wacana 7, manakah pernyataan berikut yang TEPAT mengenai konsep dakwah dalam Q.S. An-Nahl (16): 125 dan pelaksanaan Ujian Praktik Mimbar? (Pilih 3 jawaban yang benar!)',
    instruction: 'Pilih tepat 3 jawaban yang benar!',
    options: [
      { letter: 'A', text: 'Dakwah mencakup ajakan kebaikan melalui keteladanan perbuatan (bil hal), lisan (bil lisan), dan tulisan (bil qalam)' },
      { letter: 'B', text: 'Metode dakwah dalam Q.S. An-Nahl (16): 125 meliputi hikmah, mau\'idhah hasanah, dan mujadalah billati hiya ahsan' },
      { letter: 'C', text: 'Dalam Ujian Praktik Mimbar, siswa laki-laki mempraktikkan khotbah Jumat sedangkan siswa perempuan mempraktikkan tablig/tausiah tematik' },
      { letter: 'D', text: 'Dakwah memiliki ruang lingkup lebih sempit daripada khotbah Jumat karena tidak mencakup teladan perilaku sehari-hari' },
      { letter: 'E', text: 'Role Play Dakwah melatih siswa menegur teman sebaya dengan nada keras di depan umum agar jera' },
    ],
    correctAnswers: ['A', 'B', 'C'],
    maxScore: 3,
    explanation:
      'Opsi A, B, dan C selaras dengan paragraf pertama dan kedua Wacana 7. Opsi D salah (dakwah paling luas cakupannya). Opsi E salah (role play dakwah melatih nasihat empatik tanpa mempermalukan).',
  },

  // ==========================================
  // C. SOAL BENAR/SALAH — 3 PERNYATAAN PER NOMOR (No. 17 s.d. 31)
  // ==========================================
  {
    number: 17,
    stimulusId: 1,
    type: 'benar_salah',
    level: 'L1',
    domain: 'literasi',
    topic: 'Ayat Kauniyah & Tafakkur (Wacana 1)',
    prompt: 'Berdasarkan Wacana 1, tentukan apakah pernyataan-pernyataan berikut Benar (B) atau Salah (S)!',
    statements: [
      {
        index: 1,
        text: 'Alam semesta merupakan hamparan tanda-tanda kebesaran Allah Swt. (ayat kauniyah) yang menuntut perenungan mendalam (tafakkur).',
        correct: 'B',
      },
      {
        index: 2,
        text: 'Pergantian malam dan siang merupakan peristiwa rutin yang tidak memiliki kaitan dengan tanda kebesaran Allah dalam Q.S. Ali \'Imran (3): 190.',
        correct: 'S',
      },
      {
        index: 3,
        text: 'Aktivitas Jurnal Tafakkur melatih siswa mengamati keteraturan alam di sekitar sekolah sebagai wujud refleksi kebesaran Allah.',
        correct: 'B',
      },
    ],
    maxScore: 3,
    explanation:
      'Pernyataan 1 dan 3 sesuai paragraf pertama dan kedua Wacana 1. Pernyataan 2 salah karena Q.S. Ali \'Imran (3): 190 secara eksplisit menyebut silih bergantinya malam dan siang sebagai tanda kebesaran Allah.',
  },
  {
    number: 18,
    stimulusId: 1,
    type: 'benar_salah',
    level: 'L3',
    domain: 'literasi',
    topic: 'Sikap Ulul Albab Terhadap Teknologi AI (Wacana 1)',
    prompt: 'Berdasarkan Wacana 1, tentukan apakah pernyataan-pernyataan berikut Benar (B) atau Salah (S)!',
    statements: [
      {
        index: 1,
        text: 'Berpikir kritis menurut pandangan Islam memadukan ketajaman nalar ilmiah dengan zikir dan kesadaran tanggung jawab moral.',
        correct: 'B',
      },
      {
        index: 2,
        text: 'Menggunakan AI untuk menyalin tugas sepenuhnya tanpa proses belajar merupakan sikap amanah ilmu yang dianjurkan.',
        correct: 'S',
      },
      {
        index: 3,
        text: 'Melakukan tabayyun (verifikasi fakta) terhadap informasi digital berbasis AI merupakan bagian dari etika ulul albab.',
        correct: 'B',
      },
    ],
    maxScore: 3,
    explanation:
      'Pernyataan 1 dan 3 sesuai Wacana 1 dan Tabel 1. Pernyataan 2 salah karena plagiarisme bertentangan dengan amanah ilmu.',
  },
  {
    number: 19,
    stimulusId: 2,
    type: 'benar_salah',
    level: 'L1',
    domain: 'literasi',
    topic: 'Fakta Sains & Ilmuwan Muslim Klasik (Wacana 2)',
    prompt: 'Berdasarkan Wacana 2, tentukan apakah pernyataan-pernyataan berikut Benar (B) atau Salah (S)!',
    statements: [
      {
        index: 1,
        text: 'Al-Khawarizmi meletakkan dasar ilmu aljabar dan algoritma yang menjadi fondasi komputasi modern.',
        correct: 'B',
      },
      {
        index: 2,
        text: 'Kitab Al-Qanun fi al-Tibb merupakan karya ensiklopedia kedokteran yang ditulis oleh Ibnu Sina.',
        correct: 'B',
      },
      {
        index: 3,
        text: 'Al-Qur\'an melarang umat manusia mempelajari ilmu astronomi dan teknologi luar angkasa.',
        correct: 'S',
      },
    ],
    maxScore: 3,
    explanation:
      'Pernyataan 1 dan 2 sesuai paragraf kedua Wacana 2. Pernyataan 3 salah karena Q.S. Ar-Rahman (55): 33 justru mendorong penguasaan IPTEK untuk menembus penjuru langit dan bumi.',
  },
  {
    number: 20,
    stimulusId: 2,
    type: 'benar_salah',
    level: 'L2',
    domain: 'numerasi',
    topic: 'Verifikasi Data Pemilihan Tokoh Ilmuwan Muslim (Tabel 2)',
    prompt: 'Berdasarkan Tabel 2 (150 siswa peserta proyek Infografik Ilmuwan Muslim), tentukan apakah pernyataan-pernyataan berikut Benar (B) atau Salah (S)!',
    statements: [
      {
        index: 1,
        text: 'Rasio paling sederhana antara pemilih tokoh Al-Khawarizmi (60 siswa) dan pemilih Ibnu al-Haitham (30 siswa) adalah 2 : 1.',
        correct: 'B',
      },
      {
        index: 2,
        text: 'Gabungan pemilih Ibnu al-Haitham dan Al-Biruni berjumlah 45 siswa (setara 30% dari seluruh peserta).',
        correct: 'B',
      },
      {
        index: 3,
        text: 'Rata-rata nilai infografik kelompok pemilih Al-Biruni (86) lebih tinggi daripada kelompok pemilih Ibnu Sina (91).',
        correct: 'S',
      },
    ],
    maxScore: 3,
    explanation:
      'Pernyataan 1 benar (60 : 30 = 2 : 1). Pernyataan 2 benar (30 + 15 = 45 siswa = 30%). Pernyataan 3 salah karena 86 < 91.',
  },
  {
    number: 21,
    stimulusId: 3,
    type: 'benar_salah',
    level: 'L1',
    domain: 'literasi',
    topic: 'Konsep & Dimensi Syu\'ab al-Iman (Wacana 3)',
    prompt: 'Berdasarkan Wacana 3, tentukan apakah pernyataan-pernyataan berikut Benar (B) atau Salah (S)!',
    statements: [
      {
        index: 1,
        text: 'Jumlah cabang iman dalam hadis riwayat Imam Muslim dari Abu Hurairah r.a. adalah tujuh puluh tujuh (atau enam puluh lebih) cabang.',
        correct: 'B',
      },
      {
        index: 2,
        text: 'Dimensi iman yang berkaitan dengan hati disebut tasdiq bil qalb, sedangkan perbuatan anggota badan disebut \'amal bil arkan.',
        correct: 'B',
      },
      {
        index: 3,
        text: 'Seluruh 77 cabang iman hanya berkaitan dengan ritual di dalam masjid dan tidak menyentuh perilaku sosial.',
        correct: 'S',
      },
    ],
    maxScore: 3,
    explanation:
      'Pernyataan 1 dan 2 sesuai paragraf pertama Wacana 3. Pernyataan 3 salah karena cabang iman mencakup dimensi perbuatan sosial seperti menyingkirkan gangguan di jalan.',
  },
  {
    number: 22,
    stimulusId: 3,
    type: 'benar_salah',
    level: 'L2',
    domain: 'numerasi',
    topic: 'Verifikasi Data Kotak Kesyukuran (Tabel 3)',
    prompt: 'Berdasarkan Tabel 3 (400 kartu refleksi pada Kotak Kesyukuran), tentukan apakah pernyataan-pernyataan berikut Benar (B) atau Salah (S)!',
    statements: [
      {
        index: 1,
        text: 'Selisih jumlah kartu bertema kesehatan keluarga (180) dan kemudahan memahami pelajaran (100) adalah 80 kartu.',
        correct: 'B',
      },
      {
        index: 2,
        text: 'Persentase kartu bertema kehadiran sahabat yang saling mengingatkan dalam kebaikan adalah 20% dari total kartu.',
        correct: 'B',
      },
      {
        index: 3,
        text: 'Rata-rata kartu yang terkumpul per pekan selama 4 pekan kegiatan adalah 120 kartu.',
        correct: 'S',
      },
    ],
    maxScore: 3,
    explanation:
      'Pernyataan 1 benar (180 - 100 = 80). Pernyataan 2 benar (80/400 = 20%). Pernyataan 3 salah karena rata-rata per pekan = 400 ÷ 4 = 100 kartu.',
  },
  {
    number: 23,
    stimulusId: 4,
    type: 'benar_salah',
    level: 'L2',
    domain: 'literasi',
    topic: 'Penerapan Cabang Iman Bagian Lisan (Wacana 4)',
    prompt: 'Berdasarkan Wacana 4, tentukan apakah pernyataan-pernyataan berikut Benar (B) atau Salah (S)!',
    statements: [
      {
        index: 1,
        text: 'Membaca Al-Qur\'an, berzikir, serta berkata jujur dan santun termasuk cabang iman bagian lisan.',
        correct: 'B',
      },
      {
        index: 2,
        text: 'Menyebarkan ghibah atau ujaran kebencian di kolom komentar media sosial tidak melanggar cabang iman lisan karena tidak diucapkan dengan suara.',
        correct: 'S',
      },
      {
        index: 3,
        text: 'Kesadaran bahwa malaikat mengawasi setiap ucapan mendorong mukmin berpikir sebelum berbicara.',
        correct: 'B',
      },
    ],
    maxScore: 3,
    explanation:
      'Pernyataan 1 dan 3 sesuai paragraf pertama Wacana 4. Pernyataan 2 salah karena teks menegaskan menjauhi ghibah, fitnah, dan ujaran kebencian berlaku baik secara langsung maupun di media sosial.',
  },
  {
    number: 24,
    stimulusId: 4,
    type: 'benar_salah',
    level: 'L2',
    domain: 'numerasi',
    topic: 'Verifikasi Data Gotong-Royong Sekolah (Tabel 4)',
    prompt: 'Berdasarkan Tabel 4 (160 siswa peserta gotong-royong sekolah), tentukan apakah pernyataan-pernyataan berikut Benar (B) atau Salah (S)!',
    statements: [
      {
        index: 1,
        text: 'Rasio paling sederhana antara siswa yang bertugas menata musala (48 siswa) dan memilah sampah taman (16 siswa) adalah 3 : 1.',
        correct: 'B',
      },
      {
        index: 2,
        text: 'Zona pembersihan jalur pedestrian memiliki target waktu paling singkat dibandingkan tiga zona lainnya, yakni 30 menit.',
        correct: 'B',
      },
      {
        index: 3,
        text: 'Gabungan siswa pada zona penataan musala dan pemilahan sampah mencapai 50% dari seluruh siswa.',
        correct: 'S',
      },
    ],
    maxScore: 3,
    explanation:
      'Pernyataan 1 benar (48 : 16 = 3 : 1). Pernyataan 2 benar (30 menit adalah yang tersingkat). Pernyataan 3 salah karena 48 + 16 = 64 siswa (40%, bukan 50%).',
  },
  {
    number: 25,
    stimulusId: 5,
    type: 'benar_salah',
    level: 'L1',
    domain: 'literasi',
    topic: 'Larangan Mendekati Zina Q.S. Al-Isra\' (17): 32',
    prompt: 'Berdasarkan Wacana 5, tentukan apakah pernyataan-pernyataan berikut Benar (B) atau Salah (S)!',
    statements: [
      {
        index: 1,
        text: 'Salah satu tujuan syariat melarang perzinaan adalah untuk melindungi kehormatan keturunan (hifzh an-nasl).',
        correct: 'B',
      },
      {
        index: 2,
        text: 'Khalwat (berduaan laki-laki dan perempuan bukan mahram di tempat sepi) dan konten pornografi termasuk pintu yang menjerumuskan pada zina.',
        correct: 'B',
      },
      {
        index: 3,
        text: 'Dalam Q.S. Al-Isra\' (17): 32, zina disebut sebagai kebiasaan biasa yang tidak berdampak pada kerusakan sosial.',
        correct: 'S',
      },
    ],
    maxScore: 3,
    explanation:
      'Pernyataan 1 dan 2 sesuai paragraf pertama Wacana 5. Pernyataan 3 salah karena Q.S. Al-Isra\' (17): 32 menyebut zina sebagai perbuatan keji (fahisyah) dan jalan yang buruk.',
  },
  {
    number: 26,
    stimulusId: 5,
    type: 'benar_salah',
    level: 'L3',
    domain: 'literasi',
    topic: 'Pengharaman Khamr & Narkoba Q.S. Al-Ma\'idah: 90–91',
    prompt: 'Berdasarkan Wacana 5, tentukan apakah pernyataan-pernyataan berikut Benar (B) atau Salah (S)!',
    statements: [
      {
        index: 1,
        text: 'Pengharaman khamr dan narkoba bertujuan melindungi kejernihan akal manusia (hifzh al-\'aql) serta mencegah permusuhan di masyarakat.',
        correct: 'B',
      },
      {
        index: 2,
        text: 'Q.S. Al-Ma\'idah (5): 90–91 mengelompokkan khamr dan berjudi sebagai perbuatan keji termasuk perbuatan setan yang wajib dijauhi.',
        correct: 'B',
      },
      {
        index: 3,
        text: 'Zat adiktif dan narkotika hanya diharamkan apabila dikonsumsi dalam jumlah besar, sedangkan dalam jumlah sedikit diperbolehkan.',
        correct: 'S',
      },
    ],
    maxScore: 3,
    explanation:
      'Pernyataan 1 dan 2 sesuai paragraf pertama dan kedua Wacana 5. Pernyataan 3 salah karena Islam mengharamkan secara mutlak segala bentuk khamr dan narkotika yang merusak akal.',
  },
  {
    number: 27,
    stimulusId: 6,
    type: 'benar_salah',
    level: 'L2',
    domain: 'literasi',
    topic: 'Rukun dan Syarat Khotbah Jumat (Wacana 6)',
    prompt: 'Berdasarkan Wacana 6, tentukan apakah pernyataan-pernyataan berikut Benar (B) atau Salah (S)!',
    statements: [
      {
        index: 1,
        text: 'Khotbah Jumat berkedudukan sebagai pengganti dua rakaat salat Zuhur sehingga menjadi syarat sah salat Jumat.',
        correct: 'B',
      },
      {
        index: 2,
        text: 'Membaca ayat Al-Qur\'an wajib dilakukan pada salah satu dari dua khotbah, sedangkan berdoa bagi kaum mukminin wajib pada khotbah kedua.',
        correct: 'B',
      },
      {
        index: 3,
        text: 'Duduk di antara dua khotbah merupakan hal yang dilarang karena memutus kesinambungan nasihat khatib.',
        correct: 'S',
      },
    ],
    maxScore: 3,
    explanation:
      'Pernyataan 1 dan 2 sesuai paragraf pertama Wacana 6. Pernyataan 3 salah karena duduk sejenak di antara dua khotbah merupakan syarat sah khotbah Jumat sesuai sunnah Nabi saw.',
  },
  {
    number: 28,
    stimulusId: 6,
    type: 'benar_salah',
    level: 'L2',
    domain: 'numerasi',
    topic: 'Verifikasi Data Audit Naskah Khotbah (Tabel 6)',
    prompt: 'Berdasarkan Tabel 6 (hasil audit 120 naskah khotbah Jumat), tentukan apakah pernyataan-pernyataan berikut Benar (B) atau Salah (S)!',
    statements: [
      {
        index: 1,
        text: 'Sebanyak 20% dari keseluruhan naskah yang diaudit (24 naskah) dinyatakan tidak sah karena kehilangan salah satu rukun khotbah.',
        correct: 'B',
      },
      {
        index: 2,
        text: 'Dari 24 naskah yang tidak sah, tepat separuhnya (12 naskah) disebabkan karena tidak mencantumkan ayat Al-Qur\'an.',
        correct: 'B',
      },
      {
        index: 3,
        text: 'Jumlah naskah yang tidak mencantumkan doa kaum mukminin lebih banyak daripada naskah yang tidak mencantumkan selawat Nabi saw.',
        correct: 'S',
      },
    ],
    maxScore: 3,
    explanation:
      'Pernyataan 1 benar (12 + 6 + 6 = 24 naskah = 20%). Pernyataan 2 benar (12 dari 24 = 50%). Pernyataan 3 salah karena keduanya berjumlah sama, yakni masing-masing 6 naskah (5%).',
  },
  {
    number: 29,
    stimulusId: 7,
    type: 'benar_salah',
    level: 'L3',
    domain: 'literasi',
    topic: 'Penerapan Hikmah, Mau\'idhah Hasanah & Mujadalah (Wacana 7)',
    prompt: 'Berdasarkan Wacana 7, tentukan apakah pernyataan-pernyataan berikut Benar (B) atau Salah (S)!',
    statements: [
      {
        index: 1,
        text: 'Mengajak teman sebaya berbicara empat mata di tempat yang tenang tanpa mempermalukannya mencerminkan pendekatan hikmah dan mau\'idhah hasanah.',
        correct: 'B',
      },
      {
        index: 2,
        text: 'Menegur kesalahan teman dengan suara keras di hadapan banyak orang efektif menumbuhkan kesadaran tanpa rasa tersinggung.',
        correct: 'S',
      },
      {
        index: 3,
        text: 'Berdiskusi secara rasional, santun, dan bermartabat saat terjadi perbedaan pendapat merupakan wujud mujadalah billati hiya ahsan.',
        correct: 'B',
      },
    ],
    maxScore: 3,
    explanation:
      'Pernyataan 1 dan 3 sesuai konsep Q.S. An-Nahl (16): 125 dalam Wacana 7. Pernyataan 2 salah karena teguran keras di depan umum justru melukai kehormatan dan memicu sikap defensif.',
  },
  {
    number: 30,
    stimulusId: 7,
    type: 'benar_salah',
    level: 'L2',
    domain: 'literasi',
    topic: 'Ketentuan Penilaian Ujian Praktik Mimbar (Wacana 7 & Tabel 7)',
    prompt: 'Berdasarkan Wacana 7 dan Tabel 7, tentukan apakah pernyataan-pernyataan berikut Benar (B) atau Salah (S)!',
    statements: [
      {
        index: 1,
        text: 'Komponen ketepatan rukun/struktur pembuka, isi, dan penutup memperoleh bobot penilaian tertinggi sebesar 35%.',
        correct: 'B',
      },
      {
        index: 2,
        text: 'Seluruh rata-rata skor pada keempat komponen penilaian praktik mimbar bagi laki-laki maupun perempuan berada di atas angka 75.',
        correct: 'B',
      },
      {
        index: 3,
        text: 'Peserta didik perempuan diwajibkan mempraktikkan khotbah Jumat di hadapan jemaah laki-laki dalam Ujian Praktik Mimbar.',
        correct: 'S',
      },
    ],
    maxScore: 3,
    explanation:
      'Pernyataan 1 dan 2 sesuai Tabel 7. Pernyataan 3 salah karena siswa laki-laki mempraktikkan khotbah Jumat, sedangkan siswa perempuan mempraktikkan tablig/tausiah tematik di majelis taklim.',
  },
  {
    number: 31,
    stimulusId: 7,
    type: 'benar_salah',
    level: 'L3',
    domain: 'numerasi',
    topic: 'Verifikasi Nilai Terbobot & Perbandingan Tabel 7',
    prompt: 'Berdasarkan Tabel 7 (80 siswa: 36 laki-laki dan 44 perempuan), tentukan apakah pernyataan-pernyataan berikut Benar (B) atau Salah (S)!',
    statements: [
      {
        index: 1,
        text: 'Nilai akhir terbobot rata-rata peserta didik perempuan (praktik tablig) adalah 85,6.',
        correct: 'B',
      },
      {
        index: 2,
        text: 'Pada setiap komponen penilaian di Tabel 7, rata-rata skor peserta didik perempuan selalu lebih tinggi 2 poin dibandingkan peserta didik laki-laki.',
        correct: 'B',
      },
      {
        index: 3,
        text: 'Komponen kefasihan pelafalan dalil Al-Qur\'an dan Hadis memiliki bobot penilaian paling kecil dibandingkan komponen lainnya.',
        correct: 'S',
      },
    ],
    maxScore: 3,
    explanation:
      'Pernyataan 1 benar: (35%×88)+(25%×84)+(25%×86)+(15%×82) = 30,8+21,0+21,5+12,3 = 85,6. Pernyataan 2 benar (88 vs 86; 84 vs 82; 86 vs 84; 82 vs 80). Pernyataan 3 salah karena bobot terkecil (15%) adalah adab mimbar, ketenangan sikap, dan ketepatan durasi.',
  },

  // ==========================================
  // D. SOAL URAIAN (No. 32 s.d. 35)
  // ==========================================
  {
    number: 32,
    stimulusId: 1,
    type: 'uraian',
    level: 'L3',
    domain: 'literasi',
    topic: 'Integrasi Zikir-Fikir Ulul Albab & Prinsip Etis AI',
    prompt:
      'Berdasarkan Wacana 1, jelaskan bagaimana seorang pelajar Muslim menerapkan sikap ulul albab (perpaduan zikir dan pikir dalam Q.S. Ali \'Imran [3]: 190–191) ketika memanfaatkan kecerdasan buatan (AI) untuk menyelesaikan tugas ilmiah di sekolah! Sertakan minimal 3 (tiga) prinsip etis yang harus dipegang!',
    maxScore: 4,
    idealAnswer: [
      'Penerapan sikap ulul albab dalam penggunaan AI memadukan ketajaman nalar kritis (pikir) dengan kesadaran diawasi Allah Swt. (zikir), melalui 3 prinsip etis:',
      '(1) Kejujuran & anti-plagiarisme (AI hanya sebagai alat bantu riset, bukan menyalin mentah);',
      '(2) Tabayyun & verifikasi dalil/fakta ilmiah;',
      '(3) Orientasi kemaslahatan (memanfaatkan teknologi untuk kebaikan dan menjaga privasi data).',
    ],
    alternativeAnswers: [
      'Menjelaskan integrasi zikir-pikir Q.S. Ali \'Imran (3): 190–191 secara utuh serta menguraikan minimal 3 prinsip etis penggunaan AI (kejujuran/anti-plagiarisme, tabayyun fakta/dalil, dan orientasi maslahat/privasi data) memperoleh skor penuh 4.',
    ],
    rubric: [
      {
        id: 'pai11_u32_zikir_pikir',
        aspectName: 'Penjelasan integrasi zikir dan pikir ulul albab (Q.S. Ali \'Imran [3]: 190–191)',
        maxScore: 2,
        score2Desc: 'Menjelaskan integrasi ketajaman nalar ilmiah (pikir) dan kesadaran pengawasan Allah/etika tauhid (zikir) dalam konteks penggunaan AI secara utuh',
        score1Desc: 'Menyebut konsep ulul albab secara singkat atau hanya menyinggung salah satu aspek (zikir atau pikir saja)',
        score0Desc: 'Tidak mengaitkan dengan kandungan Q.S. Ali \'Imran (3): 190–191 atau tidak relevan',
      },
      {
        id: 'pai11_u32_prinsip_ai',
        aspectName: 'Uraian minimal 3 prinsip etis pemanfaatan AI oleh pelajar Muslim',
        maxScore: 2,
        score2Desc: 'Menguraikan minimal 3 prinsip etis penggunaan AI (kejujuran/anti-plagiarisme, tabayyun fakta/dalil, dan orientasi maslahat/privasi data) secara jelas',
        score1Desc: 'Hanya mencantumkan 1–2 prinsip etis yang relevan tanpa uraian memadai',
        score0Desc: 'Tidak mencantumkan prinsip etis penggunaan AI atau salah seluruhnya',
      },
    ],
    explanation:
      'Integrasi zikir dan pikir menuntun pelajar agar tidak hanya cakap mengoperasikan teknologi (pikir), tetapi juga menjaga integritas moral, kejujuran akademik, dan ketakwaan kepada Allah Swt. (zikir).',
  },
  {
    number: 33,
    stimulusId: 4,
    type: 'uraian',
    level: 'L3',
    domain: 'literasi',
    topic: 'Keterkaitan Cabang Iman Lisan dan Perbuatan di Sekolah',
    prompt:
      'Berdasarkan Wacana 4 (Q.S. Qaf [50]: 18 dan hadis tentang menyingkirkan duri dari jalan), analisislah keterkaitan antara cabang iman bagian lisan dan cabang iman bagian perbuatan dalam menciptakan budaya sekolah yang aman dan nyaman! Berikan masing-masing 2 (dua) contoh praktik nyata yang dapat Anda lakukan!',
    maxScore: 4,
    idealAnswer: [
      'Cabang iman lisan dan perbuatan saling melengkapi: lisan yang terjaga mencegah luka batin/konflik sosial (Q.S. Qaf: 18), sedangkan perbuatan nyata menghilangkan bahaya fisik dan menghadirkan manfaat (hadis menyingkirkan duri).',
      'Contoh lisan: (1) Berkata santun dan tidak melakukan perundungan verbal/ghibah; (2) Menyebarkan informasi terverifikasi dan nasihat baik.',
      'Contoh perbuatan: (1) Menyingkirkan benda tajam/sampah yang menghalangi jalan di sekolah; (2) Bergotong-royong membersihkan musala dan fasilitas kelas.',
    ],
    alternativeAnswers: [
      'Menjelaskan keterkaitan konseptual cabang iman lisan dan perbuatan sesuai dalil Wacana 4 serta memberikan 2 contoh praktik nyata lisan dan 2 contoh perbuatan yang tepat memperoleh skor penuh 4.',
    ],
    rubric: [
      {
        id: 'pai11_u33_analisis',
        aspectName: 'Analisis keterkaitan konseptual cabang iman lisan (Q.S. Qaf: 18) dan perbuatan (hadis menyingkirkan duri)',
        maxScore: 2,
        score2Desc: 'Menjelaskan secara konseptual bahwa lisan terjaga mencegah konflik sosial/batin dan perbuatan nyata menghadirkan keselamatan fisik sesuai dalil Wacana 4',
        score1Desc: 'Menyebut keterkaitan secara umum tanpa merujuk dalil atau hanya membahas salah satu ranah',
        score0Desc: 'Tidak menganalisis keterkaitan kedua cabang iman atau tidak relevan',
      },
      {
        id: 'pai11_u33_contoh',
        aspectName: 'Pemberian masing-masing 2 contoh praktik nyata lisan dan 2 contoh perbuatan di sekolah',
        maxScore: 2,
        score2Desc: 'Memberikan tepat >= 2 contoh praktik nyata lisan dan >= 2 contoh perbuatan yang konkret dan relevan di lingkungan sekolah',
        score1Desc: 'Total contoh kurang dari 4 (misal 2–3 contoh) atau hanya mencakup salah satu ranah',
        score0Desc: 'Tidak memberikan contoh praktik nyata yang tepat',
      },
    ],
    explanation:
      'Keimanan yang utuh memancarkan keselamatan bagi orang lain baik dari gangguan ucapan maupun tindakan tangan/anggota badan.',
  },
  {
    number: 34,
    stimulusId: 6,
    type: 'uraian',
    level: 'L3',
    domain: 'literasi',
    topic: 'Audit Rukun & Teks Perbaikan Khotbah Kedua',
    prompt:
      'Berdasarkan Wacana 6, seorang siswa menemukan naskah khotbah Jumat yang pada khotbah pertama sudah memuat hamdalah, selawat Nabi saw., wasiat takwa, dan bacaan Q.S. Al-Isra\' (17): 32, tetapi pada khotbah kedua langsung ditutup dengan salam tanpa membaca hamdalah, selawat, wasiat takwa, maupun doa.\n(a) Jelaskan mengapa khotbah tersebut tidak sah menurut fikih!\n(b) Tuliskan teks perbaikan singkat untuk Khotbah Kedua sehingga seluruh rukun khotbah kedua terpenuhi secara tertib!',
    maxScore: 4,
    idealAnswer: [
      '(a) Tidak sah karena rukun hamdalah, selawat Nabi saw., dan wasiat takwa wajib ada pada kedua khotbah, serta doa memohon ampunan bagi kaum mukminin wajib dibaca pada khotbah kedua.',
      '(b) Teks Khotbah Kedua lengkap memuat: Hamdalah (\'Alhamdulillahi rabbil \'alamin\'), Selawat (\'Allahumma shalli wa sallim \'ala Sayyidina Muhammad\'), Wasiat Takwa (\'Ma\'asyiral muslimin rahimakumullah, bertakwalah kepada Allah Swt. dengan sebenar-benar takwa\'), dan Doa bagi Kaum Mukminin (\'Allahummaghfir lil mukminina wal mukminat, wal muslimina wal muslimat... Rabbana atina fid-dunya hasanah wa fil-akhirati hasanah wa qina \'adzaban-nar\').',
    ],
    alternativeAnswers: [
      'Penjelasan ketidakabsahan khotbah kedua sesuai fikih rukun khotbah (bagian a) ditambah teks perbaikan khotbah kedua yang runtut memuat hamdalah, selawat, wasiat takwa, dan doa kaum mukminin (bagian b) memperoleh skor penuh 4.',
    ],
    rubric: [
      {
        id: 'pai11_u34_alasan',
        aspectName: 'Penjelasan alasan ketidakabsahan khotbah kedua menurut fikih rukun khotbah (bagian a)',
        maxScore: 2,
        score2Desc: 'Menjelaskan dengan tepat bahwa hamdalah, selawat, dan wasiat takwa wajib diulang pada khotbah kedua serta doa kaum mukminin wajib pada khotbah kedua',
        score1Desc: 'Menyebut kurang rukun secara umum tanpa merinci rukun-rukun yang hilang pada khotbah kedua',
        score0Desc: 'Alasan tidak tepat atau kosong',
      },
      {
        id: 'pai11_u34_teks',
        aspectName: 'Penyusunan teks perbaikan singkat Khotbah Kedua secara tertib (bagian b)',
        maxScore: 2,
        score2Desc: 'Menyusun teks Khotbah Kedua secara runtut memuat lengkap 4 unsur wajib khotbah kedua: hamdalah, selawat, wasiat takwa, dan doa kaum mukminin',
        score1Desc: 'Menyusun teks Khotbah Kedua namun kurang 1–2 unsur rukun wajib',
        score0Desc: 'Tidak menyusun teks perbaikan atau tidak memenuhi unsur rukun khotbah kedua',
      },
    ],
    explanation:
      'Rukun hamdalah, selawat, dan wasiat takwa harus diulang pada khotbah kedua, ditambah doa khusus bagi kaum mukminin di akhir khotbah kedua.',
  },
  {
    number: 35,
    stimulusId: 7,
    type: 'uraian',
    level: 'L3',
    domain: 'numerasi',
    topic: 'Perhitungan Nilai Gabungan & Strategi Peningkatan Praktik Mimbar',
    prompt:
      'Berdasarkan data 80 siswa (36 siswa laki-laki dan 44 siswa perempuan) pada Wacana 7 dan Tabel 7:\n(a) Hitunglah nilai akhir terbobot rata-rata peserta didik perempuan (praktik tablig) dan nilai rata-rata gabungan keseluruhan kelas (dari 80 siswa)!\n(b) Komponen penilaian manakah yang memiliki skor rata-rata paling rendah baik pada kelompok laki-laki maupun perempuan, dan tuliskan 2 (dua) strategi latihan agar skor komponen tersebut meningkat!',
    maxScore: 4,
    idealAnswer: [
      '(a) Nilai akhir terbobot perempuan = (35%×88) + (25%×84) + (25%×86) + (15%×82) = 30,8 + 21,0 + 21,5 + 12,3 = 85,6. Nilai akhir terbobot laki-laki = 83,6. Rata-rata gabungan kelas (80 siswa) = [(36 × 83,6) + (44 × 85,6)] ÷ 80 = (3.009,6 + 3.766,4) ÷ 80 = 6.776 ÷ 80 = 84,7.',
      '(b) Komponen skor terendah adalah \'Adab mimbar, ketenangan sikap, dan ketepatan durasi\' (80 pada laki-laki dan 82 pada perempuan). Strategi latihan: (1) Latihan simulasi menggunakan pengatur waktu (timer) agar durasi penyampaian tepat; (2) Latihan berbicara di depan kelompok kecil dengan kartu poin inti (cue card) untuk melatih ketenangan dan kontak mata.',
    ],
    alternativeAnswers: [
      'Menghitung tepat nilai terbobot perempuan (85,6) dan rata-rata gabungan kelas (84,7), mengidentifikasi komponen adab mimbar/ketenangan sikap/ketepatan durasi, serta memberikan minimal 2 strategi latihan relevan memperoleh skor penuh 4.',
    ],
    rubric: [
      {
        id: 'pai11_u35_numerasi',
        aspectName: 'Perhitungan nilai terbobot perempuan (85,6) dan rata-rata gabungan 80 siswa (84,7)',
        maxScore: 2,
        score2Desc: 'Menghitung tepat nilai terbobot perempuan = 85,6 dan rata-rata gabungan 80 siswa = 84,7 beserta langkah perhitungannya',
        score1Desc: 'Hanya benar pada salah satu perhitungan (nilai terbobot perempuan atau rata-rata gabungan kelas)',
        score0Desc: 'Kedua perhitungan keliru atau kosong',
      },
      {
        id: 'pai11_u35_strategi',
        aspectName: 'Identifikasi komponen skor terendah dan 2 strategi latihan peningkatan skor',
        maxScore: 2,
        score2Desc: 'Mengidentifikasi tepat komponen \'Adab mimbar, ketenangan sikap, dan ketepatan durasi\' beserta >= 2 strategi latihan yang konkret dan relevan',
        score1Desc: 'Hanya mengidentifikasi komponen terendah atau hanya memberikan 1 strategi latihan',
        score0Desc: 'Tidak mengidentifikasi komponen terendah maupun strategi latihan yang sesuai',
      },
    ],
    explanation:
      'Perhitungan rata-rata gabungan kelas wajib mempertimbangkan pembobotan jumlah siswa tiap kelompok (36 L dan 44 P).',
  },
];
