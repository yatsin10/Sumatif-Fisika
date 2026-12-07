import { ExamQuestion, Stimulus } from '../types/exam';

export const ESSAY_NUMBERS_PAI_XII = [32, 33, 34, 35] as const;

export const STIMULI_PAI_XII: Stimulus[] = [
  {
    id: 1,
    title: 'Wacana 1 — Merawat Wasathiyah dan Tasamuh di Lingkungan Sekolah Majemuk',
    questionRange: 'Nomor 1, 11, dan 17',
    paragraphs: [
      'Indonesia merupakan bangsa yang majemuk dengan keberagaman agama, suku, bahasa, dan tradisi budaya. Dalam menghadapi keragaman tersebut, Islam mengajarkan prinsip moderasi beragama (wasathiyah) sebagaimana ditegaskan dalam Q.S. Al-Baqarah (2): 143 yang menyebut umat Islam sebagai ummatan wasathan—umat yang adil, seimbang, berada di jalan tengah, serta menolak sikap ekstrem berlebihan (ghuluw) maupun meremehkan ajaran agama (tafrith). Salah satu wujud nyata wasathiyah dalam kehidupan bermasyarakat adalah sikap toleransi (tasamuh), yaitu saling menghormati perbedaan keyakinan dan tradisi sosial tanpa memaksakan kehendak. Dalam Q.S. Al-Kafirun (109): 1–6, Islam memberikan garis batas yang sangat jelas: umat Islam wajib bekerja sama dalam kebaikan sosial dan kemanusiaan dengan pemeluk agama lain, tetapi tetap menjaga kemurnian akidah dan tata cara ibadah masing-masing tanpa mencampuradukkannya.',
      'Untuk memperkuat budaya damai dan moderat di kalangan pelajar, OSIS dan Rohis SMA Negeri Nusantara Indah melaksanakan program \'Duta Moderasi dan Kerukunan Pelajar\' yang diikuti oleh 300 siswa kelas XII. Melalui dialog lintas iman dan diskusi fikih perbedaan pendapat (ikhtilaf), para siswa dilatih untuk tabayyun sebelum menyebarkan isu sensitif serta menghargai keragaman tradisi keagamaan. Hasil survei indeks sikap moderat ke-300 siswa tersebut sebelum dan sesudah program disajikan pada tabel berikut.',
    ],
    table: {
      caption: 'Tabel Indikator Sikap Moderasi Beragama & Tasamuh (Total 300 Siswa)',
      headers: [
        'Indikator Sikap Moderasi Beragama & Tasamuh (Total 300 Siswa)',
        'Sebelum Program',
        'Sesudah Program',
      ],
      rows: [
        [
          'Memahami makna ummatan wasathan sebagai umat yang adil & seimbang',
          '120 siswa (40%)',
          '276 siswa (92%)',
        ],
        [
          'Menerapkan tasamuh sosial tanpa mencampuradukkan akidah & ibadah',
          '135 siswa (45%)',
          '270 siswa (90%)',
        ],
        [
          'Menghormati perbedaan pendapat fikih (ikhtilaf) secara santun',
          '105 siswa (35%)',
          '255 siswa (85%)',
        ],
        [
          'Menolak narasi kebencian & provokasi SARA di lingkungan sekolah',
          '150 siswa (50%)',
          '285 siswa (95%)',
        ],
      ],
    },
    note: 'Minggu Ke-1 & Ke-2 — Moderasi Beragama (Wasathiyah) & Kerukunan Umat — Q.S. Al-Baqarah (2): 143 & Q.S. Al-Kafirun (109): 1–6.',
  },
  {
    id: 2,
    title: 'Wacana 2 — Sinergi Dzikir, Fikir, Inovasi IPTEK, dan Etos Kerja Pelajar Muslim',
    questionRange: 'Nomor 2, 18, dan 19',
    paragraphs: [
      'Al-Qur\'an mendorong umat Islam untuk menggunakan akal budi secara optimal dalam meneliti fenomena alam semesta. Dalam Q.S. Ali \'Imran (3): 190–191, Allah Swt. memuji golongan ulil albab, yakni orang-orang berakal sehat yang memadukan aktivitas dzikir (mengingat Allah dalam keadaan berdiri, duduk, maupun berbaring) dengan aktivitas fikir (merenungi dan meneliti penciptaan langit dan bumi hingga menyimpulkan bahwa tidak ada satu pun ciptaan Allah yang sia-sia). Pemahaman ilmiah tersebut melahirkan kesadaran spiritual sekaligus mendorong pengembangan ilmu pengetahuan dan teknologi (IPTEK) yang bermanfaat bagi kemaslahatan umat manusia. Sejalan dengan semangat keilmuan itu, Q.S. At-Taubah (9): 105 memerintahkan setiap Muslim untuk bekerja keras, berkarya nyata, dan menjaga etos kerja profesional karena seluruh amal perbuatan akan dilihat oleh Allah Swt., Rasul-Nya, dan orang-orang mukmin.',
      'Sebagai implementasi pembelajaran berbasis proyek, guru PAI SMA Negeri Cendekia Madani berkolaborasi dengan guru Fisika dan Kimia membimbing 250 siswa kelas XII dalam \'Program Riset Sains-Terapan dan Etos Kerja Islami\'. Para siswa merancang teknologi tepat guna ramah lingkungan seperti alat penjernih air sederhana dan panel pengering hasil panen hemat energi. Data capaian kinerja ke-250 siswa selama satu semester dirangkum pada tabel berikut.',
    ],
    table: {
      caption: 'Tabel Indikator Capaian Ulil Albab, IPTEK & Etos Kerja (Total 250 Siswa)',
      headers: [
        'Indikator Capaian Ulil Albab, IPTEK & Etos Kerja (Total 250 Siswa)',
        'Awal Semester',
        'Akhir Semester',
      ],
      rows: [
        [
          'Mengaitkan temuan sains dengan kekuasaan Allah Swt. (dzikir & fikir)',
          '100 siswa (40%)',
          '230 siswa (92%)',
        ],
        [
          'Menyelesaikan purwarupa (prototipe) inovasi teknologi ramah lingkungan',
          '50 siswa (20%)',
          '200 siswa (80%)',
        ],
        [
          'Menyelesaikan tugas proyek tepat waktu dengan disiplin & jujur',
          '125 siswa (50%)',
          '225 siswa (90%)',
        ],
        [
          'Menguji validitas data eksperimen sebelum menyimpulkan hasil riset',
          '75 siswa (30%)',
          '210 siswa (84%)',
        ],
      ],
    },
    note: 'Minggu Ke-3 & Ke-4 — Berpikir Kritis Ulil Albab, IPTEK & Etos Kerja — Q.S. Ali \'Imran (3): 190–191 & Q.S. At-Taubah (9): 105.',
  },
  {
    id: 3,
    title: 'Wacana 3 — Menjaga Adab kepada Orang Tua, Tetangga, dan Kesantunan di Ruang Digital',
    questionRange: 'Nomor 3, 12, 20, dan 21',
    paragraphs: [
      'Keluhuran akhlak seorang Muslim tercermin dari caranya memperlakukan keluarga terdekat, tetangga sekitar, serta sesama pengguna ruang digital. Dalam Q.S. Al-Isra\' (17): 23–24, Allah Swt. memerintahkan agar setiap anak berbuat baik kepada kedua orang tua (birrul walidain), bertutur kata yang mulia (qaulan kariman), merendahkan diri dengan penuh kasih sayang, serta mendoakan keduanya. Dalam relasi bertetangga, Rasulullah saw. menegaskan bahwa kesempurnaan iman seseorang ditandai dengan sikap memuliakan tetangga dan tidak menyakiti mereka baik melalui ucapan maupun perbuatan. Di era transformasi digital saat ini, adab sosial tersebut wajib diperluas ke media sosial. Q.S. Al-Hujurat (49): 12 melarang umat beriman berprasangka buruk (su\'uzhan), mencari-cari kesalahan atau aib orang lain (tajassus), serta menggunjing (ghibah), sedangkan Q.S. Al-Hujurat (49): 6 mewajibkan proses verifikasi kebenaran berita (tabayyun) sebelum menyebarkannya agar tidak menimbulkan fitnah dan penyesalan.',
      'Untuk membudayakan etika digital dan akhlak sosial, Tim Bimbingan Konseling dan Guru PAI SMA Negeri Pelita Bangsa melakukan audit perilaku digital terhadap 280 siswa kelas XII sebelum dan sesudah kampanye \'Saring Sebelum Sharing & Santun Bertetangga\'. Hasil evaluasi tercantum pada tabel berikut.',
    ],
    table: {
      caption: 'Tabel Indikator Adab Sosial & Etika Digital (Total 280 Siswa)',
      headers: [
        'Indikator Adab Sosial & Etika Digital (Total 280 Siswa)',
        'Sebelum Kampanye',
        'Sesudah Kampanye',
      ],
      rows: [
        [
          'Memverifikasi sumber berita (tabayyun) sebelum membagikan informasi',
          '84 siswa (30%)',
          '252 siswa (90%)',
        ],
        [
          'Menghindari komentar merendahkan, ghibah, & tajassus di media sosial',
          '112 siswa (40%)',
          '238 siswa (85%)',
        ],
        [
          'Membiasakan komunikasi santun kepada orang tua & guru di dunia nyata/maya',
          '168 siswa (60%)',
          '266 siswa (95%)',
        ],
        [
          'Aktif dalam kegiatan kerja bakti & kepedulian sosial di lingkungan tetangga',
          '140 siswa (50%)',
          '224 siswa (80%)',
        ],
      ],
    },
    note: 'Minggu Ke-5 & Ke-6 — Adab Bermasyarakat, Birrul Walidain & Etika Digital — Q.S. Al-Isra\' (17): 23–24 & Q.S. Al-Hujurat (49): 6, 12.',
  },
  {
    id: 4,
    title: 'Wacana 4 — Spirit Q.S. Al-Ma\'un dan Warisan Dakwah Filantropi Ulama Nusantara',
    questionRange: 'Nomor 4, 22, dan 32',
    paragraphs: [
      'Islam memadukan kesalehan ritual dengan kepedulian sosial secara tak terpisahkan. Dalam Q.S. Al-Ma\'un (107): 1–7, Allah Swt. mengecam keras orang-orang yang menghardik anak yatim, enggan memberi makan orang miskin, lalai dalam salatnya, berbuat riya, dan enggan memberikan bantuan barang berguna kepada sesama sebagai pendusta agama. Semangat membela kaum lemah (mustadh\'afin) inilah yang menjadi kunci keberhasilan dakwah para ulama dan Wali Songo di Nusantara. Mereka menyebarkan Islam melalui jalan damai, keteladanan akhlak, pemberdayaan ekonomi rakyat kecil, serta akulturasi budaya lokal yang selaras dengan nilai tauhid tanpa kekerasan.',
      'Meneladani spirit Q.S. Al-Ma\'un dan dakwah ulama Nusantara, Rohis SMA Negeri Bahari Utama mengelola program \'Gerakan Filantropi Pelajar Peduli Duafa\' selama Semester Ganjil. Total dana zakat, infak, dan sedekah (ZIS) yang berhasil dihimpun dari warga sekolah dan alumni mencapai Rp24.000.000,00. Dana tersebut disalurkan secara transparan ke dalam empat program pemberdayaan sebagaimana tercantum pada tabel berikut.',
    ],
    table: {
      caption: 'Tabel Program Penyaluran Dana ZIS Rohis (Total Rp24.000.000,00)',
      headers: [
        'Program Penyaluran Dana ZIS Rohis (Total Rp24.000.000,00)',
        'Persentase Alokasi',
        'Jumlah Penerima Manfaat',
      ],
      rows: [
        ['Beasiswa pendidikan & perlengkapan sekolah anak yatim/piatu', '40%', '32 pelajar'],
        ['Modal usaha mikro bergulir bagi keluarga prasejahtera sekitar sekolah', '30%', '12 keluarga'],
        ['Paket sembako bergizi bagi lansia duafa & pekerja harian', '20%', '48 orang'],
        ['Cadangan darurat kesehatan & tanggap bencana kemanusiaan', '10%', '10 keluarga'],
      ],
    },
    note: 'Minggu Ke-7 s.d. Ke-9 — Menyantuni Kaum Duafa, ZIS Produktif & Sejarah Dakwah Moderat Nusantara — Q.S. Al-Ma\'un (107): 1–7.',
  },
  {
    id: 5,
    title: 'Wacana 5 — Menyusun Peta Pemikiran Keluarga Sakinah Menuju Pernikahan yang Bermartabat',
    questionRange: 'Nomor 5, 13, dan 23',
    paragraphs: [
      'Pernikahan (munakahat) dalam Islam bukan sekadar ikatan lahiriah antara laki-laki dan perempuan, melainkan perjanjian agung (mitsaqan ghalizhan) untuk mewujudkan ketenteraman jiwa (sakinah), cinta kasih (mawaddah), dan kasih sayang yang tulus (rahmah) sebagaimana ditegaskan dalam Q.S. Ar-Rum (30): 21. Dalam fikih Islam, hukum asal menikah adalah sunah bagi orang yang telah memiliki kesiapan fisik, mental, dan kemampuan memberi nafkah; namun hukum tersebut dapat berubah menjadi wajib apabila seseorang khawatir terjerumus ke dalam perzinaan, makruh apabila belum mampu menafkahi, haram apabila bertujuan menyakiti pasangan, dan mubah apabila tidak ada faktor pendorong maupun penghalang. Oleh karena itu, Rasulullah saw. berpesan agar pemilihan pasangan memprioritaskan kualitas agama dan akhlaknya di atas pertimbangan harta, rupa, maupun keturunan semata.',
      'Untuk membekali remaja dengan pemahaman pernikahan yang matang, OSIS dan Rohis SMA Negeri Cendekia Utama menyelenggarakan lokakarya penyusunan \'Peta Pemikiran Keluarga Sakinah\' bagi 320 siswa kelas XII. Dalam kegiatan ini, para siswa merancang strategi membangun rumah tangga mawaddah warahmah dari dua pilar utama: kesiapan mental-emosional (manajemen konflik, empati, dan kedewasaan sikap) serta literasi keuangan keluarga (perencanaan dana darurat, pengendalian gaya hidup, dan kemandirian finansial). Hasil evaluasi sebelum dan sesudah lokakarya terangkum pada tabel berikut.',
    ],
    table: {
      caption: 'Tabel Indikator Pemahaman & Kesiapan Munakahat (Total 320 Siswa)',
      headers: [
        'Indikator Pemahaman & Kesiapan Munakahat (Total 320 Siswa)',
        'Sebelum Lokakarya',
        'Sesudah Lokakarya',
      ],
      rows: [
        ['Memahami lima hukum nikah (wajib, sunah, mubah, makruh, haram)', '96 siswa (30%)', '288 siswa (90%)'],
        ['Memprioritaskan kriteria agama & akhlak dalam memilih pasangan', '128 siswa (40%)', '272 siswa (85%)'],
        ['Menyusun rencana anggaran dana darurat & tabungan keluarga', '64 siswa (20%)', '256 siswa (80%)'],
        ['Menguasai strategi komunikasi sehat & kesiapan mental-emosional', '80 siswa (25%)', '240 siswa (75%)'],
        ['Menganggap pernikahan hanya sebatas pesta seremonial mewah', '160 siswa (50%)', '32 siswa (10%)'],
      ],
    },
    note: 'Minggu Ke-10 — Fikih: Pengenalan Munakahat — Hukum Nikah, Tujuan & Kriteria Pasangan — Q.S. Ar-Rum (30): 21.',
  },
  {
    id: 6,
    title: 'Wacana 6 — Proyek Carta Mahram dan Pemetaan Syarat Sah Akad Nikah',
    questionRange: 'Nomor 6, 14, 24, dan 25',
    paragraphs: [
      'Keabsahan pernikahan dalam syariat Islam sangat bergantung pada terpenuhinya rukun dan syarat nikah serta terbebasnya calon mempelai dari larangan pernikahan (mahram). Dalam Q.S. An-Nisa (4): 22–23, Allah Swt. merinci golongan perempuan yang haram dinikahi secara permanen (mahram muabbad) karena tiga sebab, yaitu hubungan keturunan (nasab) seperti ibu kandung, anak perempuan, saudara perempuan, bibi dari ayah maupun ibu, dan keponakan; hubungan persusuan (radha\'ah) seperti ibu susuan dan saudara sesusuan; serta hubungan pernikahan (mushaharah) seperti ibu mertua, menantu perempuan, ibu tiri, dan anak tiri yang ibunya telah digauli. Di samping itu, terdapat larangan menikah sementara waktu (mahram muaqqat), seperti menikahi saudara perempuan istri (ipar) selama ikatan pernikahan dengan istrinya masih berlangsung.',
      'Untuk menghindari kekeliruan memahami silsilah kekerabatan dan batas pergaulan (batal atau tidaknya wudu), guru PAI SMA Negeri Darussalam menugaskan 250 siswa kelas XII membuat proyek \'Carta Mahram dan Pohon Silsilah Keluarga\'. Pada saat bersamaan, siswa juga memetakan urutan wali nasab (ayah kandung, kakek dari pihak ayah, saudara laki-laki sekandung, saudara laki-laki seayah, dan seterusnya) serta syarat perpindahan kepada wali hakim apabila wali nasab tidak ada, enggan tanpa alasan syar\'i (adhal), atau berada di tempat yang sangat jauh tanpa perwakilan. Hasil pengujian ke-250 siswa disajikan pada tabel berikut.',
    ],
    table: {
      caption: 'Tabel Aspek Uji Carta Mahram & Syarat Sah Nikah (Total 250 Siswa)',
      headers: [
        'Aspek Uji Carta Mahram & Syarat Sah Nikah (Total 250 Siswa)',
        'Sebelum Praktik',
        'Sesudah Praktik',
      ],
      rows: [
        ['Tepat memetakan mahram jalur nasab (ibu, bibi, saudari, keponakan)', '150 siswa (60%)', '240 siswa (96%)'],
        ['Tepat memetakan mahram jalur mushaharah (mertua, menantu, anak tiri)', '75 siswa (30%)', '215 siswa (86%)'],
        ['Tepat membedakan mahram muabbad dengan mahram muaqqat (ipar)', '50 siswa (20%)', '200 siswa (80%)'],
        ['Tepat menentukan urutan wali nasab & syarat wali hakim', '100 siswa (40%)', '225 siswa (90%)'],
      ],
    },
    note: 'Minggu Ke-11 — Fikih: Rukun, Syarat & Mahram Nikah — Q.S. An-Nisa (4): 22–23 — Carta Mahram.',
  },
  {
    id: 7,
    title: 'Wacana 7 — Sesi Diskusi Tanggung Jawab Rumah Tangga dan Keadilan Peran Suami Istri',
    questionRange: 'Nomor 7, 15, 26, dan 33',
    paragraphs: [
      'Keharmonisan rumah tangga terbangun ketika suami dan istri memahami serta menunaikan hak dan kewajibannya secara seimbang dan berkeadilan. Dalam Q.S. An-Nisa (4): 34, Allah Swt. menetapkan suami sebagai pemimpin sekaligus pelindung keluarga (qawwam) karena tanggung jawabnya memberikan nafkah lahir dan batin sesuai kemampuan, menjaga kehormatan keluarga, serta membimbing anggota keluarga dalam kebaikan. Kepemimpinan ini bukanlah otoritas untuk bertindak sewenang-wenang, melainkan amanah pelayanan yang wajib dijalankan dengan prinsip mu\'asyarah bil ma\'ruf (memperlakukan pasangan secara patut dan penuh kasih sayang). Di sisi lain, istri berkewajiban menjaga kehormatan diri dan harta suami, menaati suami dalam perkara yang baik (ma\'ruf), serta bekerja sama secara aktif mendidik anak-anak.',
      'Untuk melatih kedewasaan berpikir remaja menjelang usia dewasa, SMA Negeri Harapan Bangsa mengadakan \'Sesi Diskusi Tanggung Jawab Rumah Tangga\' yang diikuti oleh 240 siswa kelas XII, terdiri atas 120 siswa laki-laki dan 120 siswa perempuan. Dalam forum diskusi lintas gender tersebut, peserta berdialog mengenai ekspektasi peran suami dan istri, tanggung jawab kolaboratif pengasuhan anak, serta simulasi pengelolaan anggaran nafkah bulanan secara transparan dan adil. Capaian pemahaman kedua kelompok peserta tercantum pada tabel berikut.',
    ],
    table: {
      caption: 'Tabel Indikator Pemahaman Hak & Kewajiban Suami Istri (240 Siswa)',
      headers: [
        'Indikator Pemahaman Hak & Kewajiban Suami Istri (240 Siswa)',
        'Siswa Laki-Laki (120)',
        'Siswa Perempuan (120)',
      ],
      rows: [
        ['Memahami qawwamah sebagai amanah nafkah & perlindungan, bukan dominasi', '108 siswa (90%)', '114 siswa (95%)'],
        ['Memahami ketaatan istri terbatas pada perkara ma\'ruf (sesuai syariat)', '102 siswa (85%)', '108 siswa (90%)'],
        ['Menyepakati pendidikan karakter anak sebagai tanggung jawab bersama', '114 siswa (95%)', '114 siswa (95%)'],
        ['Mampu menyusun simulasi alokasi nafkah bulanan yang adil & transparan', '96 siswa (80%)', '102 siswa (85%)'],
      ],
    },
    note: 'Minggu Ke-12 — Fikih: Hak & Kewajiban Suami Istri — Q.S. An-Nisa (4): 34 — Diskusi Tanggung Jawab.',
  },
  {
    id: 8,
    title: 'Wacana 8 — Klinik Konseling Keluarga dan Pencegahan Perceraian Melalui Mediasi',
    questionRange: 'Nomor 8, 27, dan 34',
    paragraphs: [
      'Meskipun Islam menghendaki ikatan pernikahan bertahan selamanya, syariat memberikan jalan keluar darurat berupa perceraian apabila rumah tangga dilanda konflik berat yang tidak lagi dapat didamaikan. Namun, perceraian merupakan perkara halal yang paling dibenci Allah Swt. sehingga harus ditempuh secara bertahap dan penuh kehati-hatian. Dalam Q.S. At-Talaq (65): 1–2, Allah Swt. memerintahkan agar apabila suami hendak menjatuhkan talak, hendaklah dilakukan pada waktu istri dalam keadaan suci dan tidak digauli, menghitung masa iddah dengan teliti, serta tidak mengeluarkan istri dari rumah selama masa iddah agar terbuka peluang rujuk dan ishlah (perdamaian). Fikih munakahat membedakan talak raj\'i (talak satu dan dua yang dapat dirujuk selama masa iddah tanpa akad baru), talak ba\'in (talak tiga atau perceraian yang mengharuskan akad baru/syarat khusus), khulu\' (gugatan cerai dari istri dengan mengembalikan tebusan/iwadh), dan fasakh (pembatalan nikah oleh hakim pengadilan karena cacat berat atau pelanggaran syarat).',
      'Untuk mempraktikkan penyelesaian sengketa keluarga secara bijak, 200 siswa kelas XII SMA Negeri Bhakti Nusantara mengikuti simulasi \'Klinik Konseling Rumah Tangga\' dengan menangani 100 studi kasus konflik rumah tangga kontemporer. Hasil simulasi penyelesaian ke-100 kasus tersebut dirangkum pada tabel berikut.',
    ],
    table: {
      caption: 'Tabel Hasil Penyelesaian 100 Studi Kasus di Klinik Konseling',
      headers: ['Hasil Penyelesaian 100 Studi Kasus di Klinik Konseling', 'Jumlah Kasus', 'Persentase'],
      rows: [
        ['Konflik komunikasi/ekonomi ringan selesai lewat mediasi damai (tanpa talak)', '55 kasus', '55%'],
        ['Konflik berujung talak raj\'i yang berhasil rujuk sebelum masa iddah habis', '25 kasus', '25%'],
        ['Konflik berat diselesaikan melalui khulu\' (tebusan istri) sesuai prosedur', '12 kasus', '12%'],
        ['Pembatalan pernikahan lewat fasakh hakim akibat penipuan/cacat berat', '8 kasus', '8%'],
      ],
    },
    note: 'Minggu Ke-13 — Fikih: Talak, Iddah & Isu Kontemporer — Q.S. At-Talaq (65): 1–2 — Klinik Konseling.',
  },
  {
    id: 9,
    title: 'Wacana 9 — Praktik Simulasi Akad Nikah, Ijab Kabul, dan Walimatul Urus Syar\'i',
    questionRange: 'Nomor 9, 16, 28, dan 29',
    paragraphs: [
      'Akad nikah merupakan momen sakral peralihan status hukum dan tanggung jawab antara dua keluarga besar. Agar akad nikah dinyatakan sah secara syariat maupun hukum negara, seluruh lima rukun nikah wajib hadir dan memenuhi syarat: calon suami yang beragama Islam dan tidak terhalang mahram, calon istri yang tidak sedang bersuami atau dalam masa iddah, wali nikah yang sah, dua orang saksi laki-laki yang adil dan memahami maksud akad, serta shighat ijab kabul. Dalam pelafalan ijab kabul, wali mempelai perempuan mengucapkan pernyataan penyerahan nikah (ijab) dengan menyebut identitas mempelai dan kadar mahar secara jelas, kemudian langsung disambut oleh mempelai laki-laki (kabul) dalam satu majelis tanpa jeda percakapan lain yang memutus kesinambungan akad (ittishal). Setelah akad sah, Islam menganjurkan penyelenggaraan resepsi pernikahan (walimatul urus) sebagai ungkapan syukur dan pengumuman kepada masyarakat, dengan tetap menjaga kesederhanaan, mengundang kaum fakir miskin, serta menjauhi pemborosan (israf) maupun pamer kemewahan.',
      'Pada Minggu Ke-14, guru PAI SMA Negeri Al-Falah menyelenggarakan ujian praktik \'Simulasi Akad Nikah dan Walimatul Urus\' yang diikuti oleh 40 kelompok siswa (masing-masing beranggotakan 8 siswa). Hasil penilaian kelulusan sempurna ke-40 kelompok pada empat aspek utama disajikan pada tabel berikut.',
    ],
    table: {
      caption: 'Tabel Aspek Penilaian Praktik Akad Nikah & Walimatul Urus (40 Kelompok)',
      headers: [
        'Aspek Penilaian Praktik Akad Nikah & Walimatul Urus (40 Kelompok)',
        'Lulus Sempurna',
        'Perlu Perbaikan',
      ],
      rows: [
        ['Kelengkapan 5 rukun nikah & verifikasi syarat sah wali serta 2 saksi adil', '36 kelompok (90%)', '4 kelompok (10%)'],
        ['Kelancaran & kesahihan shighat ijab kabul bersambung (ittishal)', '32 kelompok (80%)', '8 kelompok (20%)'],
        ['Kejelasan penyebutan jenis dan kadar mahar dalam lafaz akad nikah', '38 kelompok (95%)', '2 kelompok (5%)'],
        ['Konsep walimatul urus syar\'i, inklusif fakir miskin, & bebas israf', '34 kelompok (85%)', '6 kelompok (15%)'],
      ],
    },
    note: 'Minggu Ke-14 — Praktik & Simulasi Ijab Kabul serta Walimatul Urus Syar\'i — Rukun Nikah.',
  },
  {
    id: 10,
    title: 'Wacana 10 — Evaluasi Terpadu Semester Ganjil: Merajut Moderasi, Nalar Ilmiah, Etika Digital, dan Keluarga Sakinah',
    questionRange: 'Nomor 10, 30, 31, dan 35',
    paragraphs: [
      'Sepanjang Semester Ganjil (Minggu Ke-1 hingga Minggu Ke-14), pembelajaran Pendidikan Agama Islam dan Budi Pekerti kelas XII membentuk kepribadian Muslim yang utuh dan berdaya saing. Pada klaster awal (Minggu 1–4), peserta didik membangun fondasi moderasi beragama (wasathiyah) sesuai Q.S. Al-Baqarah (2): 143 serta menumbuhkan nalar kritis ulil albab, kecintaan pada IPTEK (Q.S. Ali \'Imran [3]: 190–191), dan etos kerja (Q.S. At-Taubah [9]: 105). Pada klaster kedua (Minggu 5–9), peserta didik dilatih memuliakan orang tua dan tetangga (Q.S. Al-Isra\' [17]: 23–24), menerapkan etika digital melalui tabayyun dan menjauhi tajassus (Q.S. Al-Hujurat [49]: 6, 12), menyantuni kaum duafa (Q.S. Al-Ma\'un [107]: 1–7), serta meneladani dakwah damai ulama Nusantara.',
      'Pada paruh akhir semester (Minggu 10–14), seluruh fondasi akhlak tersebut bermuara pada Fikih Munakahat yang mengatur hukum dan tujuan pernikahan sakinah (Q.S. Ar-Rum [30]: 21), rukun dan batas mahram (Q.S. An-Nisa [4]: 22–23), keadilan hak-kewajiban suami istri (Q.S. An-Nisa [4]: 34), tata cara talak dan masa iddah (Q.S. At-Talaq [65]: 1–2), hingga simulasi akad nikah dan walimatul urus. Menjelang Sumatif Akhir Semester Ganjil, SMA Negeri Persada Bangsa mengadakan \'Tryout Terpadu Semester Ganjil\' bagi 300 siswa kelas XII dengan hasil sebagai berikut.',
    ],
    table: {
      caption: 'Tabel Klaster Materi Ulang Kaji Semester Ganjil (Total 300 Siswa)',
      headers: [
        'Klaster Materi Ulang Kaji Semester Ganjil (Total 300 Siswa)',
        'Siswa Tuntas',
        'Perlu Penguatan',
      ],
      rows: [
        ['Klaster 1 (Minggu 1–4): Moderasi Beragama, IPTEK Ulil Albab & Etos Kerja', '255 siswa (85%)', '45 siswa (15%)'],
        ['Klaster 2 (Minggu 5–9): Adab Sosial, Etika Digital, Filantropi & Dakwah Nusantara', '240 siswa (80%)', '60 siswa (20%)'],
        ['Klaster 3 (Minggu 10–11): Fikih Munakahat — Hukum, Rukun & Carta Mahram', '210 siswa (70%)', '90 siswa (30%)'],
        ['Klaster 4 (Minggu 12–14): Fikih Munakahat — Hak Suami Istri, Talak, Iddah & Akad', '195 siswa (65%)', '105 siswa (35%)'],
      ],
    },
    note: 'Minggu Ke-15 — Ulang Kaji Terpadu Semester Ganjil — Sintesis Materi Minggu Ke-1 s.d. Ke-14.',
  },
];

export const STIMULUS_MAP_PAI_XII: Record<number, Stimulus> = STIMULI_PAI_XII.reduce(
  (acc, stim) => {
    acc[stim.id] = stim;
    return acc;
  },
  {} as Record<number, Stimulus>
);

export const QUESTIONS_PAI_XII: ExamQuestion[] = [
  // ==========================================
  // BAGIAN A — PILIHAN GANDA (No. 1 - 10)
  // ==========================================
  {
    number: 1,
    stimulusId: 1,
    type: 'pg',
    level: 'L1',
    domain: 'literasi',
    topic: 'Moderasi Beragama (Ummatan Wasathan) — Q.S. Al-Baqarah: 143',
    prompt:
      'Berdasarkan Wacana 1, konsep ummatan wasathan yang ditegaskan dalam Q.S. Al-Baqarah (2): 143 bermakna umat Islam yang ....',
    options: [
      {
        letter: 'A',
        text: 'bersikap adil, seimbang, berada di jalan tengah, serta menolak sikap ekstrem berlebihan maupun meremehkan ajaran agama',
      },
      {
        letter: 'B',
        text: 'mencampuradukkan seluruh ritual ibadah lintas agama demi menciptakan keseragaman keyakinan di masyarakat',
      },
      {
        letter: 'C',
        text: 'menutup diri dari interaksi sosial dengan pemeluk agama lain agar kemurnian tradisi lokal tetap terjaga',
      },
      {
        letter: 'D',
        text: 'memaksakan satu pendapat fikih tertentu kepada seluruh kelompok masyarakat tanpa membuka ruang dialog',
      },
      {
        letter: 'E',
        text: 'mengabaikan batasan akidah dalam pergaulan sehari-hari agar dianggap terbuka terhadap perkembangan zaman',
      },
    ],
    correctAnswer: 'A',
    maxScore: 2,
    explanation:
      'Paragraf pertama Wacana 1 menjelaskan bahwa ummatan wasathan dalam Q.S. Al-Baqarah (2): 143 adalah umat yang adil, seimbang, berada di jalan tengah, serta menolak sikap ekstrem berlebihan (ghuluw) maupun meremehkan ajaran agama (tafrith).',
  },
  {
    number: 2,
    stimulusId: 2,
    type: 'pg',
    level: 'L2',
    domain: 'numerasi',
    topic: 'Persentase Peningkatan Inovasi Teknologi Ramah Lingkungan',
    prompt:
      'Berdasarkan tabel pada Wacana 2, persentase peningkatan jumlah siswa yang berhasil menyelesaikan purwarupa (prototipe) inovasi teknologi ramah lingkungan dari awal semester ke akhir semester adalah ....',
    options: [
      { letter: 'A', text: '60%' },
      { letter: 'B', text: '75%' },
      { letter: 'C', text: '150%' },
      { letter: 'D', text: '300%' },
      { letter: 'E', text: '400%' },
    ],
    correctAnswer: 'D',
    maxScore: 2,
    explanation:
      'Jumlah siswa awal semester = 50 siswa, akhir semester = 200 siswa. Selisih peningkatan = 200 - 50 = 150 siswa. Persentase peningkatan = (150 ÷ 50) × 100% = 300%.',
  },
  {
    number: 3,
    stimulusId: 3,
    type: 'pg',
    level: 'L2',
    domain: 'literasi',
    topic: 'Prinsip Tabayyun & Larangan Tajassus (Q.S. Al-Hujurat: 6, 12)',
    prompt:
      'Berdasarkan Wacana 3, tindakan paling tepat yang mencerminkan pengamalan Q.S. Al-Hujurat (49): 6 dan 12 ketika seorang pelajar menerima pesan berantai berisi tudingan keburukan tentang tetangganya di grup media sosial adalah ....',
    options: [
      {
        letter: 'A',
        text: 'menahan diri tidak menyebarkan pesan tersebut dan memverifikasi kebenaran informasinya terlebih dahulu (tabayyun)',
      },
      {
        letter: 'B',
        text: 'segera meneruskan pesan tersebut ke grup lain agar warga sekitar langsung memberikan sanksi sosial',
      },
      {
        letter: 'C',
        text: 'mencari-cari riwayat kesalahan pribadi tetangga tersebut di akun media sosialnya sebagai bahan diskusi',
      },
      {
        letter: 'D',
        text: 'menambahkan komentar bernada prasangka buruk agar pengirim pesan merasa mendapat dukungan',
      },
      {
        letter: 'E',
        text: 'mengunggah tangkapan layar pesan tersebut ke status pribadi untuk memancing perdebatan publik',
      },
    ],
    correctAnswer: 'A',
    maxScore: 2,
    explanation:
      'Paragraf pertama Wacana 3 menjelaskan bahwa Q.S. Al-Hujurat (49): 12 melarang prasangka buruk (su\'uzhan), mencari-cari aib orang lain (tajassus), dan ghibah, sedangkan Q.S. Al-Hujurat (49): 6 mewajibkan verifikasi kebenaran berita (tabayyun) sebelum menyebarkannya.',
  },
  {
    number: 4,
    stimulusId: 4,
    type: 'pg',
    level: 'L2',
    domain: 'numerasi',
    topic: 'Rata-Rata Modal Usaha Mikro Dana ZIS',
    prompt:
      'Berdasarkan data penyaluran dana ZIS sebesar Rp24.000.000,00 pada Wacana 4, besar modal usaha mikro bergulir yang diterima rata-rata oleh setiap keluarga prasejahtera sekitar sekolah adalah ....',
    options: [
      { letter: 'A', text: 'Rp300.000,00' },
      { letter: 'B', text: 'Rp480.000,00' },
      { letter: 'C', text: 'Rp600.000,00' },
      { letter: 'D', text: 'Rp720.000,00' },
      { letter: 'E', text: 'Rp960.000,00' },
    ],
    correctAnswer: 'C',
    maxScore: 2,
    explanation:
      'Alokasi modal usaha mikro = 30% × Rp24.000.000,00 = Rp7.200.000,00 untuk 12 keluarga. Rata-rata dana per keluarga = Rp7.200.000,00 ÷ 12 = Rp600.000,00.',
  },
  {
    number: 5,
    stimulusId: 5,
    type: 'pg',
    level: 'L1',
    domain: 'literasi',
    topic: 'Lima Hukum Pernikahan dalam Fikih Munakahat',
    prompt:
      'Berdasarkan Wacana 5, hukum pernikahan bagi seseorang yang telah memiliki kesiapan fisik, mental, dan kemampuan menafkahi, serta sangat dikhawatirkan akan terjerumus ke dalam perzinaan apabila tidak segera menikah adalah ....',
    options: [
      { letter: 'A', text: 'wajib' },
      { letter: 'B', text: 'sunah' },
      { letter: 'C', text: 'mubah' },
      { letter: 'D', text: 'makruh' },
      { letter: 'E', text: 'haram' },
    ],
    correctAnswer: 'A',
    maxScore: 2,
    explanation:
      'Paragraf pertama Wacana 5 menyebutkan bahwa hukum nikah berubah menjadi wajib apabila seseorang telah mampu dan khawatir terjerumus ke dalam perzinaan.',
  },
  {
    number: 6,
    stimulusId: 6,
    type: 'pg',
    level: 'L3',
    domain: 'literasi',
    topic: 'Urutan Prioritas Wali Nasab',
    prompt:
      'Dalam kasus penyusunan Carta Mahram pada Wacana 6, seorang perempuan bernama Fatimah hendak melangsungkan pernikahan, sedangkan ayah kandungnya telah wafat. Apabila Fatimah memiliki kakek dari pihak ayah, saudara laki-laki sekandung, dan paman dari pihak ayah yang seluruhnya memenuhi syarat, pihak yang paling berhak menjadi wali nasab utama bagi Fatimah adalah ....',
    options: [
      { letter: 'A', text: 'kakek dari pihak ayah (ayah dari ayah)' },
      { letter: 'B', text: 'saudara laki-laki sekandung' },
      { letter: 'C', text: 'paman dari pihak ayah' },
      { letter: 'D', text: 'wali hakim dari Kantor Urusan Agama' },
      { letter: 'E', text: 'saudara laki-laki dari pihak ibu' },
    ],
    correctAnswer: 'A',
    maxScore: 2,
    explanation:
      'Sesuai urutan wali nasab pada paragraf kedua Wacana 6: (1) ayah kandung, (2) kakek dari pihak ayah, (3) saudara laki-laki sekandung, (4) saudara laki-laki seayah, dan seterusnya. Karena ayah kandung telah wafat, hak wali nasab utama berpindah kepada kakek dari pihak ayah.',
  },
  {
    number: 7,
    stimulusId: 7,
    type: 'pg',
    level: 'L2',
    domain: 'numerasi',
    topic: 'Penjumlahan Dua Kelompok Data Pemahaman Nafkah',
    prompt:
      'Berdasarkan data tabel pada Wacana 7, total jumlah gabungan siswa (laki-laki dan perempuan) yang mampu menyusun simulasi alokasi nafkah bulanan yang adil dan transparan sesudah forum diskusi adalah ....',
    options: [
      { letter: 'A', text: '186 siswa' },
      { letter: 'B', text: '192 siswa' },
      { letter: 'C', text: '198 siswa' },
      { letter: 'D', text: '210 siswa' },
      { letter: 'E', text: '222 siswa' },
    ],
    correctAnswer: 'C',
    maxScore: 2,
    explanation:
      'Berdasarkan baris keempat tabel Wacana 7: siswa laki-laki = 96 siswa dan siswa perempuan = 102 siswa. Total gabungan = 96 + 102 = 198 siswa.',
  },
  {
    number: 8,
    stimulusId: 8,
    type: 'pg',
    level: 'L1',
    domain: 'literasi',
    topic: 'Istilah Fikih Perceraian (Khulu\')',
    prompt:
      'Berdasarkan Wacana 8, bentuk perceraian yang diajukan oleh pihak istri dengan kesediaan mengembalikan mahar atau tebusan (iwadh) kepada suami karena alasan syar\'i disebut ....',
    options: [
      { letter: 'A', text: 'khulu\'' },
      { letter: 'B', text: 'talak raj\'i' },
      { letter: 'C', text: 'fasakh' },
      { letter: 'D', text: 'rujuk' },
      { letter: 'E', text: 'iddah' },
    ],
    correctAnswer: 'A',
    maxScore: 2,
    explanation:
      'Paragraf pertama Wacana 8 mendefinisikan khulu\' sebagai gugatan cerai dari istri dengan mengembalikan tebusan (iwadh) kepada suami.',
  },
  {
    number: 9,
    stimulusId: 9,
    type: 'pg',
    level: 'L2',
    domain: 'literasi',
    topic: 'Syarat Kesinambungan Ijab Kabul (Ittishal)',
    prompt:
      'Dalam praktik simulasi akad nikah pada Wacana 9, syarat kesinambungan pelafalan antara pernyataan penyerahan wali (ijab) dan penerimaan mempelai laki-laki (kabul) dalam satu majelis tanpa diselingi percakapan lain yang memutus akad disebut ....',
    options: [
      { letter: 'A', text: 'ittishal' },
      { letter: 'B', text: 'israf' },
      { letter: 'C', text: 'adhal' },
      { letter: 'D', text: 'iwadh' },
      { letter: 'E', text: 'tasamuh' },
    ],
    correctAnswer: 'A',
    maxScore: 2,
    explanation:
      'Paragraf pertama Wacana 9 menjelaskan bahwa mempelai laki-laki menyambut lafaz ijab dalam satu majelis tanpa jeda percakapan lain yang memutus kesinambungan akad (ittishal).',
  },
  {
    number: 10,
    stimulusId: 10,
    type: 'pg',
    level: 'L3',
    domain: 'literasi',
    topic: 'Sintesis Moderasi Beragama, Etika Digital & Fikih Munakahat',
    prompt:
      'Berdasarkan sintesis pembelajaran Semester Ganjil (Minggu Ke-1 hingga Ke-14) pada Wacana 10, hubungan paling tepat antara prinsip moderasi beragama (wasathiyah), etika digital (tabayyun), dan fikih munakahat dalam kehidupan remaja Muslim adalah ....',
    options: [
      {
        letter: 'A',
        text: 'ketiganya membentuk pribadi Muslim seimbang yang toleran dalam masyarakat majemuk, kritis serta santun di ruang digital, dan bertanggung jawab membangun keluarga sakinah',
      },
      {
        letter: 'B',
        text: 'moderasi beragama hanya diterapkan saat beribadah di masjid, sedangkan fikih munakahat hanya berlaku setelah seseorang mencapai usia lanjut',
      },
      {
        letter: 'C',
        text: 'prinsip tabayyun dalam Q.S. Al-Hujurat (49): 6 menggantikan kewajiban menghadirkan dua saksi adil dalam prosesi akad nikah',
      },
      {
        letter: 'D',
        text: 'sikap toleran (tasamuh) mengharuskan seorang Muslim mengabaikan batas-batas mahram muabbad demi menjaga kerukunan keluarga besar',
      },
      {
        letter: 'E',
        text: 'etika digital melarang seluruh aktivitas dakwah maupun edukasi pranikah di media sosial agar terhindar dari prasangka buruk',
      },
    ],
    correctAnswer: 'A',
    maxScore: 2,
    explanation:
      'Wacana 10 menyatukan seluruh klaster pembelajaran Minggu 1–14 sebagai pembentukan kepribadian Muslim yang moderat/toleran dalam bermasyarakat, kritis dan beradab di ruang digital, serta matang dan berkeadilan dalam kehidupan berkeluarga.',
  },

  // ==========================================
  // BAGIAN B — PILIHAN GANDA KOMPLEKS (No. 11 - 16)
  // ==========================================
  {
    number: 11,
    stimulusId: 1,
    type: 'pg_kompleks',
    level: 'L3',
    domain: 'literasi',
    topic: 'Penerapan Prinsip Wasathiyah & Tasamuh di Sekolah Majemuk',
    instruction: 'Pilih tepat 3 jawaban benar!',
    prompt:
      'Berdasarkan Wacana 1, pilihlah 3 (tiga) perilaku pelajar yang mencerminkan penerapan prinsip wasathiyah dan tasamuh secara tepat di lingkungan sekolah majemuk!',
    options: [
      {
        letter: 'A',
        text: 'Bekerja sama dalam kegiatan bakti sosial dan kebersihan lingkungan sekolah dengan teman yang berbeda agama.',
      },
      {
        letter: 'B',
        text: 'Menghormati perbedaan pendapat fikih dalam masalah cabang (furu\'iyah) tanpa saling merendahkan.',
      },
      {
        letter: 'C',
        text: 'Menjaga keteguhan akidah dan kekhusyukan ibadah masing-masing tanpa mengganggu ibadah pemeluk agama lain.',
      },
      {
        letter: 'D',
        text: 'Mengikuti ritual ibadah agama lain secara bergantian demi menunjukkan solidaritas sosial di sekolah.',
      },
      {
        letter: 'E',
        text: 'Menyebarkan pesan bernada kecurigaan terhadap kelompok berbeda sebelum memeriksa kebenarannya.',
      },
    ],
    correctAnswers: ['A', 'B', 'C'],
    maxScore: 3,
    explanation:
      'Opsi A (kerja sama sosial kemanusiaan), B (menghormati ikhtilaf fikih), dan C (menjaga kemurnian akidah sekaligus menghormati ibadah pemeluk agama lain) sesuai Q.S. Al-Baqarah: 143 dan Q.S. Al-Kafirun pada Wacana 1. Opsi D bertentangan dengan larangan mencampuradukkan akidah/ibadah, sedangkan opsi E bertentangan dengan prinsip tabayyun.',
  },
  {
    number: 12,
    stimulusId: 3,
    type: 'pg_kompleks',
    level: 'L3',
    domain: 'literasi',
    topic: 'Akhlak Birrul Walidain, Bertetangga & Etika Digital',
    instruction: 'Pilih tepat 3 jawaban benar!',
    prompt:
      'Berdasarkan nilai-nilai akhlak dalam Q.S. Al-Isra\' (17): 23–24 dan Q.S. Al-Hujurat (49): 6, 12 pada Wacana 3, pilihlah 3 (tiga) tindakan yang patut dibiasakan oleh pelajar Muslim!',
    options: [
      {
        letter: 'A',
        text: 'Bertutur kata lembut, santun, dan penuh penghormatan saat berbicara langsung maupun mengirim pesan kepada orang tua.',
      },
      {
        letter: 'B',
        text: 'Melakukan pemeriksaan fakta (tabayyun) dari sumber kredibel sebelum membagikan informasi publik di media sosial.',
      },
      {
        letter: 'C',
        text: 'Menjaga privasi serta kehormatan tetangga dengan tidak mencari-cari kesalahan maupun menyebarkan aibnya.',
      },
      {
        letter: 'D',
        text: 'Membagikan potongan video pertengkaran warga sekitar ke media sosial agar segera menjadi sorotan publik.',
      },
      {
        letter: 'E',
        text: 'Menyampaikan nasihat kepada orang tua dengan nada tinggi apabila berbeda pendapat mengenai pilihan jurusan kuliah.',
      },
    ],
    correctAnswers: ['A', 'B', 'C'],
    maxScore: 3,
    explanation:
      'Opsi A (qaulan kariman kepada orang tua), B (tabayyun sesuai Al-Hujurat: 6), dan C (menjauhi tajassus dan ghibah sesuai Al-Hujurat: 12) selaras dengan Wacana 3. Opsi D dan E melanggar adab bertetangga, etika digital, serta birrul walidain.',
  },
  {
    number: 13,
    stimulusId: 5,
    type: 'pg_kompleks',
    level: 'L3',
    domain: 'literasi',
    topic: 'Strategi Persiapan Keluarga Sakinah (Q.S. Ar-Rum: 21)',
    instruction: 'Pilih tepat 3 jawaban benar!',
    prompt:
      'Berdasarkan kandungan Q.S. Ar-Rum (30): 21 dan kegiatan penyusunan \'Peta Pemikiran Keluarga Sakinah\' pada Wacana 5, pilihlah 3 (tiga) strategi paling tepat dalam mempersiapkan rumah tangga yang mawaddah warahmah!',
    options: [
      {
        letter: 'A',
        text: 'Menjadikan kesamaan komitmen beragama dan keluhuran akhlak sebagai kriteria utama dalam memilih calon pasangan.',
      },
      {
        letter: 'B',
        text: 'Membangun kesiapan mental-emosional melalui latihan komunikasi asertif dan pengelolaan konflik secara dewasa.',
      },
      {
        letter: 'C',
        text: 'Menyusun perencanaan keuangan keluarga yang sehat, meliputi dana darurat dan pengendalian gaya hidup konsumtif.',
      },
      {
        letter: 'D',
        text: 'Mengalokasikan seluruh tabungan masa depan untuk menggelar pesta pernikahan mewah demi menjaga prestise sosial.',
      },
      {
        letter: 'E',
        text: 'Menunda penyelesaian perbedaan prinsip hidup hingga seluruh persoalan muncul setelah resmi berkeluarga.',
      },
    ],
    correctAnswers: ['A', 'B', 'C'],
    maxScore: 3,
    explanation:
      'Opsi A (kriteria agama & akhlak), B (kesiapan mental & komunikasi sehat), dan C (literasi keuangan & dana darurat) sejalan dengan tuntunan syarak dan Peta Pemikiran Keluarga Sakinah pada Wacana 5.',
  },
  {
    number: 14,
    stimulusId: 6,
    type: 'pg_kompleks',
    level: 'L3',
    domain: 'literasi',
    topic: 'Klasifikasi Mahram Muabbad (Q.S. An-Nisa: 22–23)',
    instruction: 'Pilih tepat 3 jawaban benar!',
    prompt:
      'Berdasarkan ketentuan Q.S. An-Nisa (4): 22–23 dan proyek Carta Mahram pada Wacana 6, pilihlah 3 (tiga) perempuan yang termasuk kategori mahram muabbad (haram dinikahi selamanya dan tidak membatalkan wudu saat bersentuhan kulit) bagi seorang laki-laki!',
    options: [
      {
        letter: 'A',
        text: 'Bibi kandung, baik saudara perempuan dari ayah maupun saudara perempuan dari ibu.',
      },
      {
        letter: 'B',
        text: 'Ibu mertua (ibu kandung dari istri), meskipun kelak terjadi perceraian dengan istrinya.',
      },
      {
        letter: 'C',
        text: 'Saudara perempuan sepersusuan yang disusui oleh ibu susuan yang sama sesuai ketentuan syarak.',
      },
      {
        letter: 'D',
        text: 'Saudara perempuan kandung dari istri (ipar) selama ikatan pernikahan masih berlangsung.',
      },
      {
        letter: 'E',
        text: 'Anak perempuan dari paman (sepupu perempuan dari jalur ayah maupun jalur ibu).',
      },
    ],
    correctAnswers: ['A', 'B', 'C'],
    maxScore: 3,
    explanation:
      'Opsi A (mahram nasab), B (mahram mushaharah permanen), dan C (mahram radha\'ah) adalah mahram muabbad. Opsi D adalah mahram muaqqat (sementara), sedangkan opsi E (sepupu) bukan mahram.',
  },
  {
    number: 15,
    stimulusId: 7,
    type: 'pg_kompleks',
    level: 'L3',
    domain: 'literasi',
    topic: 'Prinsip Qawwamah & Mu\'asyarah bil Ma\'ruf (Q.S. An-Nisa: 34)',
    instruction: 'Pilih tepat 3 jawaban benar!',
    prompt:
      'Berdasarkan prinsip keseimbangan hak dan kewajiban suami istri dalam Q.S. An-Nisa (4): 34 pada Wacana 7, pilihlah 3 (tiga) pernyataan yang mencerminkan pemahaman yang tepat dan berkeadilan!',
    options: [
      {
        letter: 'A',
        text: 'Konsep qawwamah menempatkan suami sebagai penanggung jawab utama nafkah, perlindungan, dan teladan akhlak keluarga.',
      },
      {
        letter: 'B',
        text: 'Ketaatan istri kepada suami merupakan bentuk penghormatan dalam perkara kebaikan (ma\'ruf), bukan kepatuhan pada kemaksiatan.',
      },
      {
        letter: 'C',
        text: 'Pendidikan karakter, akhlak, dan keimanan anak merupakan tanggung jawab kolaboratif yang dipikul bersama oleh ayah dan ibu.',
      },
      {
        letter: 'D',
        text: 'Status suami sebagai kepala keluarga membenarkan tindakan kasar atau mengabaikan pendapat istri dalam musyawarah keluarga.',
      },
      {
        letter: 'E',
        text: 'Kewajiban suami memberi nafkah lahir gugur secara otomatis apabila istri memiliki penghasilan sendiri dari pekerjaannya.',
      },
    ],
    correctAnswers: ['A', 'B', 'C'],
    maxScore: 3,
    explanation:
      'Opsi A, B, dan C selaras dengan kandungan Q.S. An-Nisa (4): 34 dan Wacana 7. Opsi D bertentangan dengan prinsip mu\'asyarah bil ma\'ruf, sedangkan opsi E keliru karena nafkah tetap kewajiban utama suami.',
  },
  {
    number: 16,
    stimulusId: 9,
    type: 'pg_kompleks',
    level: 'L3',
    domain: 'numerasi',
    topic: 'Evaluasi Data Penilaian 40 Kelompok Simulasi Akad Nikah',
    instruction: 'Pilih tepat 3 jawaban benar!',
    prompt:
      'Cermati data penilaian 40 kelompok praktik simulasi akad nikah dan walimatul urus pada tabel Wacana 9. Pilihlah 3 (tiga) pernyataan matematis yang BENAR!',
    options: [
      {
        letter: 'A',
        text: 'Rata-rata persentase kelulusan sempurna pada keempat aspek penilaian praktik akad nikah adalah 87,5%.',
      },
      {
        letter: 'B',
        text: 'Terdapat 8 kelompok yang masih memerlukan perbaikan pada aspek kelancaran shighat ijab kabul bersambung (ittishal).',
      },
      {
        letter: 'C',
        text: 'Perbandingan paling sederhana antara kelompok yang lulus sempurna dan perlu perbaikan pada aspek walimatul urus adalah 17 : 3.',
      },
      {
        letter: 'D',
        text: 'Selisih jumlah kelompok yang lulus sempurna antara aspek penyebutan mahar dan aspek kelancaran ijab kabul adalah 8 kelompok.',
      },
      {
        letter: 'E',
        text: 'Jumlah kelompok yang perlu perbaikan pada aspek kelengkapan 5 rukun nikah sama banyak dengan aspek walimatul urus.',
      },
    ],
    correctAnswers: ['A', 'B', 'C'],
    maxScore: 3,
    explanation:
      'Verifikasi matematis: A benar: (90% + 80% + 95% + 85%) ÷ 4 = 350% ÷ 4 = 87,5%. B benar: 40 - 32 = 8 kelompok. C benar: 34 : 6 dibagi 2 = 17 : 3. D salah: 38 - 32 = 6 kelompok (bukan 8). E salah: Rukun nikah perlu perbaikan = 4 kelompok, walimatul urus = 6 kelompok.',
  },

  // ==========================================
  // BAGIAN C — BENAR / SALAH (No. 17 - 31)
  // ==========================================
  {
    number: 17,
    stimulusId: 1,
    type: 'benar_salah',
    level: 'L1',
    domain: 'literasi',
    topic: 'Batas Toleransi Antarumat Beragama (Q.S. Al-Kafirun)',
    prompt: 'Tentukan apakah pernyataan berikut BENAR atau SALAH berdasarkan Wacana 1:',
    statements: [
      {
        index: 1,
        text: 'Dalam perspektif Q.S. Al-Kafirun (109): 1–6, sikap toleransi (tasamuh) mewajibkan umat Islam bekerja sama dalam kebaikan sosial dengan pemeluk agama lain tanpa mencampuradukkan urusan akidah dan tata cara ibadah.',
        correct: 'B',
      },
    ],
    maxScore: 1,
    explanation:
      'Sesuai kalimat terakhir paragraf pertama Wacana 1, Q.S. Al-Kafirun mengajarkan kerja sama dalam kebaikan sosial dengan tetap menjaga kemurnian akidah dan ibadah masing-masing.',
  },
  {
    number: 18,
    stimulusId: 2,
    type: 'benar_salah',
    level: 'L2',
    domain: 'literasi',
    topic: 'Karakter Ulil Albab dalam Q.S. Ali \'Imran: 190–191',
    prompt: 'Tentukan apakah pernyataan berikut BENAR atau SALAH berdasarkan Wacana 2:',
    statements: [
      {
        index: 1,
        text: 'Golongan ulil albab dalam Q.S. Ali \'Imran (3): 190–191 adalah cendekiawan yang memisahkan antara aktivitas mengingat Allah (dzikir) dan penelitian ilmiah (fikir) karena sains dianggap berdiri terpisah dari nilai keimanan.',
        correct: 'S',
      },
    ],
    maxScore: 1,
    explanation:
      'Sebaliknya, paragraf pertama Wacana 2 menjelaskan bahwa golongan ulil albab justru memadukan aktivitas dzikir dan fikir hingga menyimpulkan tidak ada ciptaan Allah yang sia-sia.',
  },
  {
    number: 19,
    stimulusId: 2,
    type: 'benar_salah',
    level: 'L2',
    domain: 'numerasi',
    topic: 'Selisih Peningkatan Penyelesaian Proyek Tepat Waktu',
    prompt: 'Tentukan apakah pernyataan berikut BENAR atau SALAH berdasarkan tabel pada Wacana 2:',
    statements: [
      {
        index: 1,
        text: 'Jumlah siswa yang menyelesaikan tugas proyek tepat waktu dengan disiplin dan jujur mengalami peningkatan sebanyak 100 orang siswa dari awal semester hingga akhir semester.',
        correct: 'B',
      },
    ],
    maxScore: 1,
    explanation:
      'Berdasarkan baris ketiga tabel Wacana 2: awal semester = 125 siswa, akhir semester = 225 siswa. Selisih peningkatan = 225 - 125 = 100 siswa. Pernyataan Benar.',
  },
  {
    number: 20,
    stimulusId: 3,
    type: 'benar_salah',
    level: 'L1',
    domain: 'literasi',
    topic: 'Larangan Tajassus dalam Q.S. Al-Hujurat: 12',
    prompt: 'Tentukan apakah pernyataan berikut BENAR atau SALAH berdasarkan Wacana 3:',
    statements: [
      {
        index: 1,
        text: 'Perilaku mencari-cari kesalahan atau aib pribadi orang lain di media sosial termasuk perbuatan tajassus yang dilarang secara tegas dalam Q.S. Al-Hujurat (49): 12.',
        correct: 'B',
      },
    ],
    maxScore: 1,
    explanation:
      'Sesuai paragraf pertama Wacana 3, Q.S. Al-Hujurat (49): 12 melarang prasangka buruk (su\'uzhan), mencari-cari kesalahan atau aib orang lain (tajassus), serta ghibah.',
  },
  {
    number: 21,
    stimulusId: 3,
    type: 'benar_salah',
    level: 'L2',
    domain: 'literasi',
    topic: 'Prinsip Qaulan Kariman di Dunia Nyata & Digital',
    prompt: 'Tentukan apakah pernyataan berikut BENAR atau SALAH berdasarkan Wacana 3:',
    statements: [
      {
        index: 1,
        text: 'Perintah bertutur kata yang mulia (qaulan kariman) dalam Q.S. Al-Isra\' (17): 23 hanya berlaku saat anak berbicara tatap muka di rumah, sehingga tidak perlu diterapkan dalam pesan singkat digital.',
        correct: 'S',
      },
    ],
    maxScore: 1,
    explanation:
      'Wacana 3 menegaskan bahwa adab sosial dan kesantunan tutur kata (qaulan kariman) kepada orang tua dan guru wajib diterapkan baik dalam interaksi dunia nyata maupun komunikasi digital.',
  },
  {
    number: 22,
    stimulusId: 4,
    type: 'benar_salah',
    level: 'L1',
    domain: 'literasi',
    topic: 'Kriteria Pendusta Agama dalam Q.S. Al-Ma\'un: 1–7',
    prompt: 'Tentukan apakah pernyataan berikut BENAR atau SALAH berdasarkan Wacana 4:',
    statements: [
      {
        index: 1,
        text: 'Dalam Q.S. Al-Ma\'un (107): 1–7, orang yang rajin melaksanakan salat tetapi menghardik anak yatim, enggan membantu fakir miskin, dan berbuat riya tetap dikecam oleh Allah Swt. sebagai pendusta agama.',
        correct: 'B',
      },
    ],
    maxScore: 1,
    explanation:
      'Sesuai paragraf pertama Wacana 4, Q.S. Al-Ma\'un (107): 1–7 mengecam orang yang menghardik anak yatim, enggan memberi makan orang miskin, lalai dalam salatnya, berbuat riya, dan enggan memberi bantuan sebagai pendusta agama.',
  },
  {
    number: 23,
    stimulusId: 5,
    type: 'benar_salah',
    level: 'L2',
    domain: 'literasi',
    topic: 'Status Hukum Pernikahan yang Bertujuan Menyakiti Pasangan',
    prompt: 'Tentukan apakah pernyataan berikut BENAR atau SALAH berdasarkan Wacana 5:',
    statements: [
      {
        index: 1,
        text: 'Apabila seseorang berniat menikahi pasangannya dengan tujuan untuk menyakiti, menelantarkan, atau merampas hartanya, maka hukum pernikahan tersebut menurut fikih Islam adalah makruh.',
        correct: 'S',
      },
    ],
    maxScore: 1,
    explanation:
      'Sesuai paragraf pertama Wacana 5, hukum pernikahan menjadi haram (bukan makruh) apabila bertujuan menyakiti atau menzalimi pasangan.',
  },
  {
    number: 24,
    stimulusId: 6,
    type: 'benar_salah',
    level: 'L2',
    domain: 'numerasi',
    topic: 'Rasio Kemampuan Membedakan Mahram Muabbad & Muaqqat',
    prompt: 'Tentukan apakah pernyataan berikut BENAR atau SALAH berdasarkan tabel pada Wacana 6:',
    statements: [
      {
        index: 1,
        text: 'Perbandingan (rasio) paling sederhana antara jumlah siswa yang tepat membedakan mahram muabbad dan mahram muaqqat sebelum praktik dan sesudah praktik adalah 1 : 4.',
        correct: 'B',
      },
    ],
    maxScore: 1,
    explanation:
      'Berdasarkan baris ketiga tabel Wacana 6: sebelum praktik = 50 siswa, sesudah praktik = 200 siswa. Rasio 50 : 200 dibagi 50 menghasilkan 1 : 4. Pernyataan Benar.',
  },
  {
    number: 25,
    stimulusId: 6,
    type: 'benar_salah',
    level: 'L3',
    domain: 'literasi',
    topic: 'Status Kemahraman Anak Tiri (Rabibah) Qabla al-Dukhul',
    prompt: 'Tentukan apakah pernyataan berikut BENAR atau SALAH berdasarkan Wacana 6:',
    statements: [
      {
        index: 1,
        text: 'Seorang laki-laki yang menikahi seorang perempuan berstatus janda yang membawa anak perempuan, kemudian menceraikan janda tersebut sebelum sempat menggaulinya (qabla al-dukhul), maka anak tiri perempuan tersebut menjadi mahram muabbad yang haram dinikahi selamanya.',
        correct: 'S',
      },
    ],
    maxScore: 1,
    explanation:
      'Sesuai Q.S. An-Nisa (4): 23 dan paragraf pertama Wacana 6, anak tiri perempuan (rabibah) hanya menjadi mahram muabbad apabila ibunya telah digauli (ba\'da al-dukhul).',
  },
  {
    number: 26,
    stimulusId: 7,
    type: 'benar_salah',
    level: 'L3',
    domain: 'literasi',
    topic: 'Batasan Ketaatan Istri dalam Perkara Ma\'ruf',
    prompt: 'Tentukan apakah pernyataan berikut BENAR atau SALAH berdasarkan Wacana 7:',
    statements: [
      {
        index: 1,
        text: 'Dalam perspektif Q.S. An-Nisa (4): 34, apabila seorang suami meminta istrinya memanipulasi laporan keuangan atau melanggar ketentuan syariat demi keuntungan keluarga, maka istri wajib menolak perintah tersebut dengan santun karena ketaatan hanya berlaku dalam perkara ma\'ruf.',
        correct: 'B',
      },
    ],
    maxScore: 1,
    explanation:
      'Ketaatan istri kepada suami dalam kerangka qawwamah dan mu\'asyarah bil ma\'ruf dibatasi pada perkara yang ma\'ruf (baik dan sesuai syariat). Tidak ada ketaatan kepada manusia dalam hal bermaksiat kepada Allah Swt.',
  },
  {
    number: 27,
    stimulusId: 8,
    type: 'benar_salah',
    level: 'L3',
    domain: 'literasi',
    topic: 'Peran Mediasi & Konseling Keluarga dalam Syariat',
    prompt: 'Tentukan apakah pernyataan berikut BENAR atau SALAH berdasarkan Wacana 8:',
    statements: [
      {
        index: 1,
        text: 'Dalam perspektif Q.S. At-Talaq (65): 1–2, kehadiran layanan konseling keluarga dan mediasi konflik merupakan langkah yang keliru karena mencampuri urusan pribadi pasangan yang sudah berniat bercerai.',
        correct: 'S',
      },
    ],
    maxScore: 1,
    explanation:
      'Islam sangat menganjurkan upaya perdamaian (ishlah) dan penengah (hakam) untuk menyelamatkan ikatan pernikahan, sebagaimana 80% kasus pada Wacana 8 berhasil diselamatkan melalui mediasi dan rujuk.',
  },
  {
    number: 28,
    stimulusId: 9,
    type: 'benar_salah',
    level: 'L1',
    domain: 'literasi',
    topic: 'Lima Rukun Nikah dalam Syariat Islam',
    prompt: 'Tentukan apakah pernyataan berikut BENAR atau SALAH berdasarkan Wacana 9:',
    statements: [
      {
        index: 1,
        text: 'Lima rukun nikah yang wajib terpenuhi agar akad nikah sah menurut syariat Islam adalah calon suami, calon istri, wali nikah, dua orang saksi laki-laki yang adil, serta shighat ijab kabul.',
        correct: 'B',
      },
    ],
    maxScore: 1,
    explanation:
      'Sesuai kalimat kedua paragraf pertama Wacana 9, lima rukun nikah meliputi calon suami, calon istri, wali nikah, dua saksi laki-laki yang adil, dan shighat ijab kabul.',
  },
  {
    number: 29,
    stimulusId: 9,
    type: 'benar_salah',
    level: 'L3',
    domain: 'literasi',
    topic: 'Keabsahan Akad Nikah & Syarat Saksi',
    prompt: 'Tentukan apakah pernyataan berikut BENAR atau SALAH berdasarkan Wacana 9:',
    statements: [
      {
        index: 1,
        text: 'Apabila dalam suatu prosesi akad nikah diketahui bahwa salah satu dari dua saksi yang hadir ternyata belum balig atau tidak memahami maksud akad nikah, maka akad nikah tersebut tetap sah asalkan wali dan mempelai pria fasih melafalkan ijab kabul.',
        correct: 'S',
      },
    ],
    maxScore: 1,
    explanation:
      'Kehadiran dua saksi laki-laki yang balig, berakal, adil, serta memahami maksud akad nikah merupakan syarat sah rukun saksi. Jika salah satu saksi tidak memenuhi syarat, maka akad nikah tidak sah.',
  },
  {
    number: 30,
    stimulusId: 10,
    type: 'benar_salah',
    level: 'L3',
    domain: 'numerasi',
    topic: 'Selisih Kebutuhan Sesi Bimbingan Penguatan',
    prompt: 'Tentukan apakah pernyataan berikut BENAR atau SALAH berdasarkan tabel pada Wacana 10:',
    statements: [
      {
        index: 1,
        text: 'Apabila tim guru PAI menyelenggarakan klinik bimbingan penguatan bagi siswa yang belum tuntas pada masing-masing klaster dengan kapasitas 15 siswa per sesi, maka Klaster 4 membutuhkan 4 sesi bimbingan lebih banyak dibandingkan Klaster 1.',
        correct: 'B',
      },
    ],
    maxScore: 1,
    explanation:
      'Klaster 4 memiliki 105 siswa perlu penguatan → 105 ÷ 15 = 7 sesi. Klaster 1 memiliki 45 siswa perlu penguatan → 45 ÷ 15 = 3 sesi. Selisih = 7 - 3 = 4 sesi. Pernyataan Benar.',
  },
  {
    number: 31,
    stimulusId: 10,
    type: 'benar_salah',
    level: 'L3',
    domain: 'literasi',
    topic: 'Prioritas Pengayaan Berdasarkan Data Ketuntasan Klaster',
    prompt: 'Tentukan apakah pernyataan berikut BENAR atau SALAH berdasarkan tabel pada Wacana 10:',
    statements: [
      {
        index: 1,
        text: 'Berdasarkan capaian ketuntasan pada keempat klaster, program pengayaan dan ulang kaji menjelang Sumatif Akhir Semester sebaiknya diprioritaskan pada materi Fikih Munakahat (Klaster 3 dan Klaster 4) karena memiliki tingkat ketuntasan paling rendah dibandingkan klaster lainnya.',
        correct: 'B',
      },
    ],
    maxScore: 1,
    explanation:
      'Klaster 3 (70%) dan Klaster 4 (65%) memiliki persentase ketuntasan terendah (sekaligus jumlah siswa perlu penguatan terbanyak: 90 dan 105 siswa) dibandingkan Klaster 1 (85%) dan Klaster 2 (80%), sehingga paling tepat diprioritaskan.',
  },

  // ==========================================
  // BAGIAN D — URAIAN ANALITIS (No. 32 - 35)
  // ==========================================
  {
    number: 32,
    stimulusId: 4,
    type: 'uraian',
    level: 'L3',
    domain: 'numerasi',
    topic: 'Alokasi Dana ZIS, Rata-Rata Beasiswa & Spirit Q.S. Al-Ma\'un serta Dakwah Nusantara',
    prompt:
      'Cermati data penyaluran dana zakat, infak, dan sedekah (ZIS) Rohis SMA Negeri Bahari Utama sebesar Rp24.000.000,00 pada tabel Wacana 4, kemudian selesaikan secara runtut:\n1) Hitunglah nominal rupiah yang dialokasikan untuk masing-masing dari keempat program penyaluran ZIS tersebut!\n2) Hitunglah rata-rata nominal bantuan beasiswa yang diterima oleh setiap pelajar yatim/piatu!\n3) Jelaskan bagaimana pengelolaan dana ZIS yang menyasar pendidikan anak yatim dan modal usaha keluarga prasejahtera mencerminkan pengamalan Q.S. Al-Ma\'un (107): 1–7 sekaligus meneladani strategi dakwah damai para ulama Nusantara!',
    maxScore: 4,
    idealAnswer: [
      '1) Perhitungan nominal tiap program dari total Rp24.000.000,00: Beasiswa yatim/piatu (40%) = Rp9.600.000,00; Modal usaha mikro bergulir (30%) = Rp7.200.000,00; Paket sembako bergizi (20%) = Rp4.800.000,00; Cadangan darurat kesehatan/bencana (10%) = Rp2.400.000,00.',
      '2) Rata-rata beasiswa per pelajar yatim/piatu = Rp9.600.000,00 ÷ 32 pelajar = Rp300.000,00.',
      '3) Analisis Konseptual: Penyaluran ZIS untuk membiayai sekolah anak yatim dan memberdayakan ekonomi keluarga miskin merupakan jawaban nyata atas peringatan Q.S. Al-Ma\'un agar keimanan tidak berhenti pada ritual semata, melainkan membela kaum lemah. Strategi pemberdayaan ekonomi dan pendidikan tanpa kekerasan ini juga melanjutkan metode dakwah para ulama/Wali Songo di Nusantara yang memikat hati masyarakat melalui keteladanan sosial.',
    ],
    alternativeAnswers: [
      'Perhitungan akurat keempat pos alokasi dana ZIS (Rp9,6 juta; Rp7,2 juta; Rp4,8 juta; Rp2,4 juta), rata-rata beasiswa Rp300.000/pelajar, serta penjelasan keterkaitan Q.S. Al-Ma\'un: 1–7 dan dakwah damai ulama Nusantara memperoleh skor penuh 4.',
    ],
    rubric: [
      {
        id: 'pai12_u32_numerasi',
        aspectName: 'Ketepatan perhitungan 4 pos alokasi ZIS dan rata-rata beasiswa (Rp300.000)',
        maxScore: 2,
        score2Desc: 'Menghitung keempat nominal program (Rp9,6 juta; Rp7,2 juta; Rp4,8 juta; Rp2,4 juta) dan rata-rata beasiswa (Rp300.000) dengan tepat',
        score1Desc: 'Hanya benar pada sebagian perhitungan (misal nominal program benar tetapi rata-rata keliru)',
        score0Desc: 'Perhitungan keliru semua atau kosong',
      },
      {
        id: 'pai12_u32_konsep',
        aspectName: 'Analisis keterkaitan ZIS produktif dengan Q.S. Al-Ma\'un (107): 1–7 & dakwah ulama Nusantara',
        maxScore: 2,
        score2Desc: 'Menjelaskan keterkaitan pengamalan Q.S. Al-Ma\'un (membela yatim/duafa) dan strategi dakwah damai pemberdayaan ulama Nusantara secara mendalam',
        score1Desc: 'Analisis masih singkat atau baru menyentuh salah satu aspek (dalil saja atau sejarah dakwah saja)',
        score0Desc: 'Tidak mengaitkan dengan dalil maupun dakwah Nusantara',
      },
    ],
    explanation:
      'Nominal ZIS: 40% = Rp9.600.000, 30% = Rp7.200.000, 20% = Rp4.800.000, 10% = Rp2.400.000; rata-rata beasiswa = Rp9.600.000 ÷ 32 = Rp300.000. Pengelolaan ini memadukan kesalehan sosial Q.S. Al-Ma\'un dan dakwah filantropi ulama Nusantara.',
  },
  {
    number: 33,
    stimulusId: 7,
    type: 'uraian',
    level: 'L3',
    domain: 'numerasi',
    topic: 'Persentase Gabungan Diskusi, Rasio Anggaran Nafkah & Keadilan Q.S. An-Nisa: 34',
    prompt:
      'Cermati data forum diskusi pada tabel Wacana 7 dan studi kasus anggaran keluarga berikut, lalu selesaikan secara runtut:\n1) Hitunglah persentase gabungan (dari total 240 siswa) untuk indikator pertama (pemahaman qawwamah) dan indikator kedua (ketaatan dalam perkara ma\'ruf)!\n2) Sebuah keluarga muda memiliki penghasilan bulanan Rp6.000.000,00 dan menyusun alokasi nafkah adil dengan perbandingan kebutuhan pokok : pendidikan & kesehatan anak : tabungan darurat : infak/sedekah orang tua = 5 : 2 : 2 : 1. Hitunglah nominal rupiah untuk masing-masing pos anggaran tersebut!\n3) Jelaskan bagaimana keterbukaan pengelolaan nafkah dan kolaborasi mendidik anak mampu mencegah konflik serta mewujudkan keadilan dalam rumah tangga sesuai Q.S. An-Nisa (4): 34!',
    maxScore: 4,
    idealAnswer: [
      '1) Persentase gabungan dari 240 siswa: Indikator 1 (qawwamah) = (108 + 114) ÷ 240 × 100% = 222 ÷ 240 × 100% = 92,5%; Indikator 2 (ketaatan ma\'ruf) = (102 + 108) ÷ 240 × 100% = 210 ÷ 240 × 100% = 87,5%.',
      '2) Alokasi nafkah Rp6.000.000,00 (total rasio = 5 + 2 + 2 + 1 = 10 bagian; 1 bagian = Rp600.000,00): Kebutuhan pokok = Rp3.000.000,00; Pendidikan & kesehatan anak = Rp1.200.000,00; Tabungan darurat = Rp1.200.000,00; Infak/sedekah orang tua = Rp600.000,00.',
      '3) Analisis Keadilan: Keterbukaan nafkah mencegah kecurigaan finansial dan menunjukkan tanggung jawab nyata suami sebagai qawwam, sementara alokasi khusus pendidikan anak dan kolaborasi pengasuhan menegaskan bahwa masa depan anak adalah amanah bersama suami dan istri dalam bingkai mu\'asyarah bil ma\'ruf.',
    ],
    alternativeAnswers: [
      'Perhitungan persentase gabungan (92,5% dan 87,5%) dan pembagian anggaran rasio 5:2:2:1 (Rp3 juta; Rp1,2 juta; Rp1,2 juta; Rp600 ribu) disertai uraian keadilan rumah tangga sesuai Q.S. An-Nisa: 34 mendapat skor penuh 4.',
    ],
    rubric: [
      {
        id: 'pai12_u33_numerasi',
        aspectName: 'Ketepatan hitung persentase gabungan (92,5% & 87,5%) dan alokasi nafkah rasio 5:2:2:1',
        maxScore: 2,
        score2Desc: 'Menghitung kedua persentase gabungan (92,5% dan 87,5%) dan keempat nominal pos anggaran (Rp3 juta, Rp1,2 juta, Rp1,2 juta, Rp600 ribu) secara tepat',
        score1Desc: 'Hanya benar pada perhitungan persentase ATAU nominal anggaran saja',
        score0Desc: 'Perhitungan keliru semua atau kosong',
      },
      {
        id: 'pai12_u33_keadilan',
        aspectName: 'Analisis keterbukaan nafkah & kolaborasi pengasuhan sesuai Q.S. An-Nisa (4): 34',
        maxScore: 2,
        score2Desc: 'Menguraikan analisis keadilan rumah tangga (qawwamah, mu\'asyarah bil ma\'ruf, pencegahan konflik finansial, dan tanggung jawab anak bersama) secara mendalam',
        score1Desc: 'Penjelasan keterkaitan dengan prinsip keadilan dan Q.S. An-Nisa: 34 masih singkat',
        score0Desc: 'Tidak menjelaskan prinsip keadilan rumah tangga secara tepat',
      },
    ],
    explanation:
      'Persentase gabungan Indikator 1 = 92,5%, Indikator 2 = 87,5%. Pembagian Rp6.000.000 dengan rasio 5:2:2:1 menghasilkan Rp3.000.000, Rp1.200.000, Rp1.200.000, dan Rp600.000.',
  },
  {
    number: 34,
    stimulusId: 8,
    type: 'uraian',
    level: 'L3',
    domain: 'numerasi',
    topic: 'Rasio Penyelesaian Konseling, Sisa Masa Iddah & Hikmah Q.S. At-Talaq: 1–2',
    prompt:
      'Perhatikan data hasil simulasi \'Klinik Konseling Rumah Tangga\' pada tabel Wacana 8, kemudian selesaikan analisis berikut secara sistematis:\n1) Hitunglah perbandingan (rasio paling sederhana) antara jumlah kasus yang berakhir dengan perpisahan permanen (khulu\' dan fasakh) terhadap jumlah kasus yang tetap utuh pernikahannya (mediasi damai dan rujuk iddah)!\n2) Seorang istri ditalak raj\'i dan menjalani masa iddah selama 3 kali masa suci (quru\') yang berdurasi tepat 90 hari. Apabila suaminya menyadari kekeliruannya dan berniat rujuk pada hari ke-68 setelah jatuhnya talak, berapa hari sisa waktu maksimal yang masih dimiliki suami untuk merujuk istrinya tanpa akad baru?\n3) Jelaskan hikmah disyariatkannya masa iddah dalam Q.S. At-Talaq (65): 1–2 sebagai ruang jeda emosional, lalu usulkan 2 (dua) langkah konseling preventif bagi pasangan muda agar konflik kecil tidak berujung pada talak!',
    maxScore: 4,
    idealAnswer: [
      '1) Perbandingan (rasio) perpisahan permanen : pernikahan tetap utuh = (12 + 8) : (55 + 25) = 20 : 80 = 1 : 4.',
      '2) Sisa waktu maksimal untuk rujuk tanpa akad baru = 90 hari - 68 hari = 22 hari.',
      '3) Hikmah Iddah & Langkah Preventif: Selain memastikan kebersihan rahim, masa iddah selama 3 kali suci memberi jeda bagi suami dan istri untuk meredakan emosi sesaat, bermuhasabah, dan membuka jalan rujuk sesuai firman Allah dalam Q.S. At-Talaq (65): 1. Dua langkah preventif: (a) Menerapkan aturan \'pendinginan emosi\' (tidak mengambil keputusan besar saat marah); (b) Melibatkan mediator tepercaya (orang tua bijak atau konselor pernikahan/KUA) ketika komunikasi mengalami kebuntuan.',
    ],
    alternativeAnswers: [
      'Rasio 1 : 4, sisa waktu rujuk 22 hari, penjelasan hikmah masa iddah Q.S. At-Talaq: 1–2, serta 2 langkah konseling preventif yang konkret memperoleh skor penuh 4.',
    ],
    rubric: [
      {
        id: 'pai12_u34_numerasi',
        aspectName: 'Ketepatan rasio kasus (1 : 4) dan sisa hari rujuk masa iddah (22 hari)',
        maxScore: 2,
        score2Desc: 'Menghitung rasio perpisahan permanen : pernikahan utuh (20 : 80 = 1 : 4) dan sisa hari rujuk (90 - 68 = 22 hari) dengan tepat',
        score1Desc: 'Hanya benar pada salah satu perhitungan (rasio ATAU sisa hari)',
        score0Desc: 'Kedua perhitungan keliru atau kosong',
      },
      {
        id: 'pai12_u34_iddah',
        aspectName: 'Penjelasan hikmah masa iddah (Q.S. At-Talaq: 1–2) & usulan 2 langkah konseling preventif',
        maxScore: 2,
        score2Desc: 'Menjelaskan hikmah iddah berdasarkan Q.S. At-Talaq: 1–2 secara tajam dan mengusulkan 2 langkah konseling preventif yang konkret',
        score1Desc: 'Hikmah iddah sesuai ayat tetapi hanya menyajikan 1 langkah preventif atau langkah masih terlalu umum',
        score0Desc: 'Tidak mengaitkan hikmah iddah dengan Q.S. At-Talaq: 1–2 secara tepat',
      },
    ],
    explanation:
      'Rasio perpisahan permanen (20) dibanding utuh (80) adalah 1 : 4; sisa waktu rujuk adalah 90 - 68 = 22 hari. Masa iddah memberi peluang rujuk dan ishlah sebagaimana Q.S. At-Talaq: 1–2.',
  },
  {
    number: 35,
    stimulusId: 10,
    type: 'uraian',
    level: 'L3',
    domain: 'literasi',
    topic: 'Sintesis Lintas Topik: Moderasi Beragama, Etika Digital & Fikih Munakahat',
    prompt:
      'Bacalah kasus lintas topik Semester Ganjil berikut dengan saksama:\n"Di sebuah grup media sosial warga, beredar pesan berantai provokatif yang menuduh prosesi walimatul urus sebuah keluarga Muslim tidak sah secara agama hanya karena memadukan adat daerah setempat dengan acara akad nikah yang sederhana, disertai potongan video acara yang disebarkan tanpa izin untuk menggunjing tuan rumah."\nAnalisislah kasus tersebut secara terpadu dengan mengintegrasikan 3 (tiga) landasan materi Semester Ganjil (Minggu Ke-1 s.d. Minggu Ke-14) pada Wacana 10:\n1) Perspektif Moderasi Beragama (wasathiyah & tasamuh) dalam menyikapi akulturasi tradisi walimah dengan syariat Islam!\n2) Perspektif Etika Digital & Tabayyun (Q.S. Al-Hujurat [49]: 6 dan 12) dalam menyikapi penyebaran video tanpa izin dan narasi provokatif tersebut!\n3) Perspektif Fikih Munakahat mengenai tolok ukur sah atau tidaknya sebuah pernikahan (rukun nikah) serta adab walimatul urus yang sederhana!',
    maxScore: 4,
    idealAnswer: [
      '1) Perspektif Moderasi Beragama (Wasathiyah & Tasamuh): Islam bersikap moderat dan menghargai kearifan lokal/adat daerah dalam acara walimah selama tidak mengandung unsur syirik, maksiat, atau pemborosan (israf). Menuduh tradisi baik sebagai sesat adalah sikap ekstrem yang bertentangan dengan Q.S. Al-Baqarah (2): 143.',
      '2) Perspektif Etika Digital & Tabayyun (Q.S. Al-Hujurat: 6 & 12): Merekam dan menyebarkan potongan video acara pribadi untuk mempermalukan tuan rumah melanggar larangan tajassus dan ghibah (Al-Hujurat: 12). Warga wajib melakukan tabayyun (Al-Hujurat: 6) dengan tidak ikut menyebarkan narasi fitnah yang merusak kehormatan tetangga.',
      '3) Perspektif Fikih Munakahat: Sah atau tidaknya pernikahan ditentukan oleh terpenuhinya 5 rukun dan syarat nikah (calon suami, calon istri, wali sah, 2 saksi adil, dan ijab kabul), bukan oleh kemewahan resepsi. Justru walimatul urus yang sederhana dan bebas pemborosan sangat dianjurkan dalam sunah.',
    ],
    alternativeAnswers: [
      'Analisis terpadu dan argumentatif melalui ketiga perspektif (Moderasi Beragama/Wasathiyah, Etika Digital Q.S. Al-Hujurat: 6 & 12, serta Fikih Munakahat rukun nikah & walimah sederhana) mendapat skor penuh 4.',
    ],
    rubric: [
      {
        id: 'pai12_u35_moderasi_digital',
        aspectName: 'Analisis perspektif Moderasi Beragama (wasathiyah & akulturasi adat) dan Etika Digital (Q.S. Al-Hujurat: 6, 12)',
        maxScore: 2,
        score2Desc: 'Menganalisis perspektif Moderasi Beragama (menghargai adat selama bebas syirik/maksiat) dan Etika Digital/Tabayyun (larangan tajassus/ghibah Al-Hujurat: 12 & wajib tabayyun Al-Hujurat: 6) secara mendalam',
        score1Desc: 'Hanya menguraikan salah satu perspektif secara jelas atau tanpa mencantumkan dalil/konsep kunci',
        score0Desc: 'Kedua perspektif terlewat atau tidak tepat',
      },
      {
        id: 'pai12_u35_munakahat',
        aspectName: 'Analisis perspektif Fikih Munakahat (5 rukun nikah & adab walimatul urus sederhana)',
        maxScore: 2,
        score2Desc: 'Menjelaskan secara komprehensif bahwa keabsahan nikah diukur dari terpenuhinya 5 rukun & syarat nikah (bukan kemewahan resepsi) serta anjuran walimatul urus yang sederhana bebas israf',
        score1Desc: 'Menyebut keabsahan nikah/walimah secara singkat tanpa merinci 5 rukun nikah',
        score0Desc: 'Tidak menguraikan perspektif Fikih Munakahat secara tepat',
      },
    ],
    explanation:
      'Sintesis terpadu 3 pilar: (1) Moderasi beragama menghargai adat walimah selama tidak melanggar syariat; (2) Etika digital melarang tajassus/ghibah menyebar video aib (Al-Hujurat: 12) dan mewajibkan tabayyun atas narasi provokatif (Al-Hujurat: 6); (3) Fikih Munakahat menetapkan keabsahan nikah diukur dari 5 rukun nikah, bukan kemewahan resepsi.',
  },
];
