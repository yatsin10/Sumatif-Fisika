import crypto from 'crypto';
import fs from 'fs';
import path from 'path';

export const ESSAY_RUBRICS_BY_GRADE = {
  X: {
    23: {
      questionNumber: 23,
      title: 'Pertumbuhan Eceng Gondok & Batas Pembersihan 25% Teluk (L(t) = 4 · 2^(t/3))',
      prompt:
        'Luas teluk yang dipantau adalah 2.048 hektare dan luas tutupan eceng gondok dimodelkan dengan L(t) = 4 · 2^(t/3). Pengelola menetapkan bahwa pembersihan eceng gondok harus dimulai ketika luas tutupan mencapai 25% dari luas teluk. Tentukan pada minggu ke berapa pembersihan harus dimulai. Tuliskan langkah penyelesaianmu dan simpulkan hasilnya.',
      idealAnswer: [
        '1) Batas pembersihan: 25% × 2.048 = 512 hektare.',
        '2) Persamaan: 4 · 2^(t/3) = 512 → 2^(t/3) = 128.',
        '3) Samakan basis: 128 = 2⁷, sehingga 2^(t/3) = 2⁷ → t/3 = 7 → t = 21.',
        '4) Pemeriksaan: L(21) = 4 · 2⁷ = 512 hektare.',
        '5) Kesimpulan: pembersihan harus dimulai pada minggu ke-21 (saat luas tutupan mencapai 512 hektare).',
      ],
      alternativeAnswers: [
        'Menggandakan luas tiap 3 minggu dari minggu ke-12 (64 ha) sampai minggu ke-21 (512 ha) diterima jika batas 512 hektare dan langkah runtut ditunjukkan.',
      ],
      aspects: [
        {
          aspectName: 'Menghitung batas pembersihan 25% × 2.048 = 512 hektare',
          score2Desc: 'Batas 512 hektare dihitung benar dengan langkah jelas',
          score1Desc: 'Persentase benar tetapi salah hitung',
          score0Desc: 'Tidak ada/keliru',
        },
        {
          aspectName: 'Menyusun persamaan 4 · 2^(t/3) = 512 dan menyederhanakannya menjadi 2^(t/3) = 128',
          score2Desc: 'Persamaan dan penyederhanaan 2^(t/3) = 128 benar',
          score1Desc: 'Persamaan benar tetapi penyederhanaan kurang tepat',
          score0Desc: 'Tidak ada/keliru',
        },
        {
          aspectName: 'Menyamakan basis (128 = 2⁷) dan memperoleh t = 21',
          score2Desc: 'Penyamakan basis dan hasil t = 21 benar',
          score1Desc: 'Kesalahan hitung eksponen kecil',
          score0Desc: 'Tidak memperoleh t = 21',
        },
        {
          aspectName: 'Memeriksa hasil L(21) = 512 dan menyimpulkan secara kontekstual (minggu ke-21)',
          score2Desc: 'Pemeriksaan dan kesimpulan kontekstual minggu ke-21 tepat',
          score1Desc: 'Kesimpulan ada tanpa pemeriksaan atau kurang lengkap',
          score0Desc: 'Tidak ada kesimpulan',
        },
      ],
    },
    27: {
      questionNumber: 27,
      title: 'Optimasi Keuntungan Usaha Olahan Jagung (Program Linear)',
      prompt:
        'Kebutuhan tiap kantong: keripik jagung (x) membutuhkan 2 kg jagung dan 1 jam waktu (untung Rp15.000); marning (y) membutuhkan 1 kg jagung dan 2 jam waktu (untung Rp10.000). Persediaan jagung 24 kg dan waktu 18 jam. Tentukan keuntungan maksimum yang dapat diperoleh kelompok usaha tersebut. Tuliskan model matematikanya dan langkah penyelesaianmu.',
      idealAnswer: [
        '1) Model kendala: 2x + y ≤ 24, x + 2y ≤ 18, x ≥ 0, y ≥ 0. Fungsi tujuan: f(x, y) = 15.000x + 10.000y.',
        '2) Titik sudut: (0, 0), (12, 0), (0, 9), dan titik potong kedua garis batas.',
        '3) Titik potong: y = 24 − 2x disubstitusikan ke x + 2y = 18 → x + 48 − 4x = 18 → x = 10, y = 4 → (10, 4).',
        '4) Nilai f: f(0,0) = 0; f(12,0) = Rp180.000; f(0,9) = Rp90.000; f(10,4) = 150.000 + 40.000 = Rp190.000.',
        '5) Kesimpulan: keuntungan maksimum Rp190.000 diperoleh dengan membuat 10 kantong keripik jagung dan 4 kantong marning.',
      ],
      alternativeAnswers: [
        'Menentukan titik potong dengan eliminasi ataupun garis selidik diterima selama keempat titik sudut dan hasil maksimum Rp190.000 di (10, 4) jelas.',
      ],
      aspects: [
        {
          aspectName: 'Menyusun model kendala lengkap (2x + y ≤ 24, x + 2y ≤ 18, x ≥ 0, y ≥ 0) dan f(x,y) = 15.000x + 10.000y',
          score2Desc: 'Kendala dan fungsi tujuan lengkap serta benar',
          score1Desc: 'Sebagian kendala atau fungsi tujuan kurang lengkap',
          score0Desc: 'Tidak ada/keliru',
        },
        {
          aspectName: 'Menentukan keempat titik sudut, termasuk titik potong (10, 4)',
          score2Desc: 'Keempat titik sudut (0,0), (12,0), (0,9), dan (10,4) tepat',
          score1Desc: 'Hanya sebagian titik sudut atau titik potong (10,4) belum tepat',
          score0Desc: 'Tidak menentukan titik sudut',
        },
        {
          aspectName: 'Menghitung nilai fungsi tujuan pada setiap titik sudut',
          score2Desc: 'Semua nilai uji (0; 180.000; 90.000; 190.000) benar',
          score1Desc: 'Sebagian titik diuji atau ada kesalahan hitung kecil',
          score0Desc: 'Tidak ada perhitungan nilai fungsi tujuan',
        },
        {
          aspectName: 'Menyimpulkan keuntungan maksimum Rp190.000 beserta komposisi (10 keripik jagung, 4 marning)',
          score2Desc: 'Kesimpulan Rp190.000 dan komposisi (10, 4) tepat',
          score1Desc: 'Menyebut Rp190.000 tanpa komposisi atau sebaliknya',
          score0Desc: 'Tidak ada kesimpulan',
        },
      ],
    },
    31: {
      questionNumber: 31,
      title: 'Luas Maksimum Keramba di Tepi Dermaga (Fungsi Kuadrat & Kendala y ≤ 15)',
      prompt:
        'Pembudidaya memiliki jaring 40 m untuk 2 sisi lebar (x) dan 1 sisi panjang (y) yang berimpit dengan dermaga (batas panjang dermaga y ≤ 15 m). Tentukan luas maksimum keramba yang dapat dibuat dengan memperhatikan batas panjang dermaga. Tuliskan model fungsi kuadratnya dan langkah penyelesaianmu.',
      idealAnswer: [
        '1) 2x + y = 40 → y = 40 − 2x.',
        '2) Fungsi luas: A(x) = x(40 − 2x) = −2x² + 40x.',
        '3) Puncak tanpa batas: x = −40/(2·(−2)) = 10, A(10) = 200 m², y = 20 m (melanggar batas y ≤ 15).',
        '4) Kendala y ≤ 15: 40 − 2x ≤ 15 → x ≥ 12,5 (dan x < 20).',
        '5) Parabola membuka ke bawah; di kanan puncak (x ≥ 12,5) nilai A(x) menurun, sehingga maksimum dicapai pada x = 12,5.',
        '6) A(12,5) = −2(156,25) + 40(12,5) = 187,5 m² (dengan x = 12,5 m dan y = 15 m).',
      ],
      alternativeAnswers: [
        'Menguji nilai di batas x = 12,5 disertai argumen kemonotonan parabola setelah x = 10 diterima.',
      ],
      aspects: [
        {
          aspectName: 'Menyusun hubungan 2x + y = 40 (y = 40 − 2x) dan fungsi luas A(x) = −2x² + 40x',
          score2Desc: 'Hubungan jaring dan fungsi luas A(x) = −2x² + 40x benar',
          score1Desc: 'Salah satu persamaan benar atau kesalahan aljabar kecil',
          score0Desc: 'Tidak menyusun model',
        },
        {
          aspectName: 'Menentukan puncak x = 10 (y = 20 > 15) & menerapkan kendala y ≤ 15 → x ≥ 12,5',
          score2Desc: 'Mengidentifikasi puncak melanggar batas dermaga dan menurunkan x ≥ 12,5 benar',
          score1Desc: 'Hanya salah satu langkah (hanya puncak atau hanya x ≥ 12,5)',
          score0Desc: 'Tidak menerapkan kendala dermaga',
        },
        {
          aspectName: 'Menalar bahwa maksimum dicapai di x = 12,5 karena A(x) menurun di kanan puncak',
          score2Desc: 'Penalaran fungsi menurun untuk x ≥ 12,5 di kanan puncak x = 10 jelas',
          score1Desc: 'Memakai x = 12,5 tanpa alasan kemonotonan parabola',
          score0Desc: 'Tidak ada penalaran pemilihan x = 12,5',
        },
        {
          aspectName: 'Menghitung A(12,5) = 187,5 m² dan menyimpulkan ukuran (x = 12,5 m, y = 15 m)',
          score2Desc: 'Hasil 187,5 m² dan satuan/ukuran lengkap benar',
          score1Desc: 'Ada kesalahan hitung kecil atau lupa satuan',
          score0Desc: 'Tidak memperoleh 187,5 m²',
        },
      ],
    },
    35: {
      questionNumber: 35,
      title: 'Populasi Siput Bakau & Batas Daya Tampung 9.600 Ekor (N(t) = a · 2^(t/2))',
      prompt:
        'Populasi siput bakau mengikuti N(t) = a · 2^(t/2) dengan data N(2) = 300, N(4) = 600, N(6) = 1.200, N(8) = 2.400, dan daya tampung maksimum 9.600 ekor. Tentukan pada bulan ke berapa populasi siput bakau mencapai batas daya tampung kawasan tersebut. Tuliskan langkah penyelesaianmu.',
      idealAnswer: [
        '1) Tentukan a: N(2) = 300 → a · 2^(2/2) = 300 → 2a = 300 → a = 150.',
        '2) Model: N(t) = 150 · 2^(t/2), terverifikasi N(4) = 600, N(6) = 1.200, N(8) = 2.400.',
        '3) Syarat daya tampung: 150 · 2^(t/2) = 9.600 → 2^(t/2) = 64.',
        '4) Samakan basis: 64 = 2⁶ → t/2 = 6 → t = 12.',
        '5) Kesimpulan: populasi mencapai batas daya tampung (9.600 ekor) pada bulan ke-12.',
      ],
      alternativeAnswers: [
        'Melanjutkan pola kali 2 setiap 2 bulan (8→2.400, 10→4.800, 12→9.600) diterima bila disertai model atau konsistensi rasio.',
      ],
      aspects: [
        {
          aspectName: 'Menentukan konstanta a = 150, menuliskan N(t) = 150 · 2^(t/2), dan memeriksanya',
          score2Desc: 'Nilai a = 150, model N(t), dan pemeriksaan dengan data lain benar',
          score1Desc: 'a = 150 benar tanpa pemeriksaan atau rumus kurang lengkap',
          score0Desc: 'Tidak menentukan model',
        },
        {
          aspectName: 'Menyusun persamaan 150 · 2^(t/2) = 9.600 dan menyederhanakan menjadi 2^(t/2) = 64',
          score2Desc: 'Persamaan daya tampung dan penyederhanaan 2^(t/2) = 64 benar',
          score1Desc: 'Persamaan benar tetapi salah menyederhanakan',
          score0Desc: 'Tidak menyusun persamaan',
        },
        {
          aspectName: 'Menyamakan basis (64 = 2⁶) dan memperoleh t = 12',
          score2Desc: 'Penyamakan basis dan penyelesaian t = 12 benar',
          score1Desc: 'Kesalahan aljabar kecil',
          score0Desc: 'Tidak memperoleh t = 12',
        },
        {
          aspectName: 'Menyimpulkan secara kontekstual (bulan ke-12 mencapai 9.600 ekor)',
          score2Desc: 'Kesimpulan kontekstual bulan ke-12 tepat',
          score1Desc: 'Menulis angka 12 tanpa konteks bulan',
          score0Desc: 'Tidak ada kesimpulan',
        },
      ],
    },
  },
  XI: {
    22: {
      questionNumber: 22,
      title: 'Hasil Panen Jagung Kelompok Tani (Target Kumulatif Sn ≥ 30.000 kg)',
      prompt:
        'Diketahui hasil panen musim ke-1 = 1.200 kg, musim ke-2 = 1.350 kg, musim ke-3 = 1.500 kg, dst. Target jumlah hasil panen seluruh musim tanam paling sedikit 30.000 kg. Setelah berapa musim tanam target tersebut pertama kali tercapai? Tuliskan model matematika, langkah perhitungan, dan interpretasi hasilnya!',
      idealAnswer: [
        '1) Barisan aritmetika a = 1.200, b = 150. Target: Sn ≥ 30.000.',
        '2) Sn = n/2 × (2a + (n − 1)b) = n/2 × (2.400 + 150(n − 1)) = 1.125n + 75n².',
        '3) 1.125n + 75n² ≥ 30.000 → n² + 15n − 400 ≥ 0 → n ≥ (−15 + √1.825)/2 ≈ 13,86, sehingga n terkecil = 14.',
        '4) Pengecekan: S13 = 27.300 kg (< 30.000) dan S14 = 30.450 kg (≥ 30.000).',
        '5) Interpretasi: target pertama kali tercapai setelah 14 musim tanam, dengan kelebihan 450 kg dari target.',
      ],
      alternativeAnswers: [
        'Mendaftar suku-suku dan jumlah kumulatif sampai musim ke-14 dalam tabel dengan perhitungan benar dan kesimpulan 14 musim.',
        'Memakai Sn = n/2 × (a + Un) dengan Un = 1.050 + 150n.',
      ],
      aspects: [
        {
          aspectName: 'Mengidentifikasi pola dan model (a = 1.200, b = 150, Sn ≥ 30.000)',
          score2Desc: 'Tepat semua dan model Sn benar',
          score1Desc: 'Sebagian tepat atau model belum lengkap',
          score0Desc: 'Tidak ada/keliru',
        },
        {
          aspectName: 'Menyusun persamaan atau pertidaksamaan, atau strategi sistematis',
          score2Desc: 'Pertidaksamaan/strategi tepat dan lengkap',
          score1Desc: 'Strategi ada tetapi kurang sistematis',
          score0Desc: 'Tidak ada/keliru',
        },
        {
          aspectName: 'Perhitungan dan pengecekan (S13, S14, n = 14)',
          score2Desc: 'Perhitungan benar dan dicek',
          score1Desc: 'Ada kesalahan hitung kecil',
          score0Desc: 'Perhitungan salah/tidak ada',
        },
        {
          aspectName: 'Interpretasi dan kesimpulan dengan satuan',
          score2Desc: 'Kesimpulan tepat, berkonteks, bersatuan',
          score1Desc: 'Kesimpulan kurang lengkap',
          score0Desc: 'Tidak ada kesimpulan',
        },
      ],
    },
    26: {
      questionNumber: 26,
      title: 'Penanaman Mangrove di Kawasan Pesisir (Batas Kapasitas 2.500 bibit)',
      prompt:
        'Tahun pertama 400 bibit, tiap tahun 1,5 kali tahun sebelumnya. Kapasitas persemaian maksimal 2.500 bibit/tahun. Pada tahun ke berapa pola penanaman tersebut terakhir kali dapat dilaksanakan? Berapa total bibit yang telah ditanam sampai tahun tersebut? Tuliskan langkah perhitungan dan interpretasi hasilnya!',
      idealAnswer: [
        '1) Barisan geometri: a = 400, r = 1,5, Un = 400 × 1,5^(n−1). Batas kapasitas = 2.500 bibit/tahun.',
        '2) U5 = 400 × 1,5^4 = 2.025 ≤ 2.500 (dapat dilaksanakan); U6 = 400 × 1,5^5 = 3.037,5 > 2.500 (melebihi kapasitas).',
        '3) Total sampai tahun ke-5: S5 = 400 × (1,5^5 − 1)/(1,5 − 1) = 5.275 bibit.',
        '4) Interpretasi: pola terakhir dapat dilaksanakan pada tahun ke-5 dengan total 5.275 bibit; mulai tahun ke-6 kebutuhan (± 3.038 bibit) melebihi kapasitas persemaian.',
      ],
      alternativeAnswers: [
        'Menjumlahkan langsung 400 + 600 + 900 + 1.350 + 2.025 = 5.275.',
        'Mencari tahun terakhir dengan mendaftar suku-suku sampai melebihi 2.500.',
      ],
      aspects: [
        {
          aspectName: 'Mengidentifikasi barisan geometri (a, r) dan batas kapasitas',
          score2Desc: 'a, r, dan batas tepat',
          score1Desc: 'Sebagian tepat',
          score0Desc: 'Tidak ada/keliru',
        },
        {
          aspectName: 'Menentukan tahun terakhir yang masih memenuhi kapasitas',
          score2Desc: 'Tahun ke-5 dengan alasan U5 dan U6 tepat',
          score1Desc: 'Hasil benar tanpa alasan lengkap atau alasan benar dengan hasil keliru',
          score0Desc: 'Tidak ada/keliru',
        },
        {
          aspectName: 'Menghitung total bibit (S5 = 5.275)',
          score2Desc: 'Perhitungan benar',
          score1Desc: 'Ada kesalahan hitung kecil',
          score0Desc: 'Salah/tidak ada',
        },
        {
          aspectName: 'Interpretasi dan kesimpulan',
          score2Desc: 'Kesimpulan tepat, menyebut keterbatasan persemaian',
          score1Desc: 'Kesimpulan kurang lengkap',
          score0Desc: 'Tidak ada kesimpulan',
        },
      ],
    },
    30: {
      questionNumber: 30,
      title: 'Tribun Tamu Festival Pesisir (Minimal 500 Kursi)',
      prompt:
        'Baris ke-1 = 15 kursi, tiap baris berikutnya bertambah 3 kursi. Panitia ingin tribun menampung paling sedikit 500 tamu. Berapa banyak baris kursi minimal yang harus disiapkan? Tuliskan model matematika, langkah perhitungan, dan interpretasi hasilnya!',
      idealAnswer: [
        '1) Barisan aritmetika a = 15, b = 3. Syarat: Sn ≥ 500.',
        '2) Sn = n/2 × (2 × 15 + (n − 1) × 3) = n(3n + 27)/2.',
        '3) n(3n + 27)/2 ≥ 500 → 3n² + 27n − 1.000 ≥ 0 → n ≥ (−27 + √12.729)/6 ≈ 14,3, sehingga n terkecil bulat = 15.',
        '4) Pengecekan: S14 = 483 (< 500) dan S15 = 15 × 72/2 = 540 (≥ 500).',
        '5) Interpretasi: panitia harus menyiapkan minimal 15 baris kursi (540 kursi, kelebihan 40 kursi), sedangkan 14 baris (483 kursi) belum mencukupi.',
      ],
      alternativeAnswers: [
        'Mendaftar jumlah kumulatif kursi baris demi baris sampai melebihi 500 dan menyimpulkan 15 baris.',
        'Memakai Sn = n/2 × (a + Un) dengan Un = 3n + 12.',
      ],
      aspects: [
        {
          aspectName: 'Mengidentifikasi barisan dan model (a = 15, b = 3, Sn ≥ 500)',
          score2Desc: 'Tepat semua dan model Sn benar',
          score1Desc: 'Sebagian tepat',
          score0Desc: 'Tidak ada/keliru',
        },
        {
          aspectName: 'Menyusun pertidaksamaan atau strategi sistematis',
          score2Desc: 'Tepat dan lengkap',
          score1Desc: 'Ada tetapi kurang sistematis',
          score0Desc: 'Tidak ada/keliru',
        },
        {
          aspectName: 'Perhitungan dan pengecekan (S14, S15, n = 15)',
          score2Desc: 'Benar dan dicek',
          score1Desc: 'Ada kesalahan hitung kecil',
          score0Desc: 'Salah/tidak ada',
        },
        {
          aspectName: 'Interpretasi dan kesimpulan',
          score2Desc: 'Kesimpulan tepat dan berkonteks (15 baris, 540 kursi)',
          score1Desc: 'Kesimpulan kurang lengkap',
          score0Desc: 'Tidak ada kesimpulan',
        },
      ],
    },
    35: {
      questionNumber: 35,
      title: 'Perbandingan Skema Pinjaman Koperasi Nelayan vs Bunga Flat 1,5%',
      prompt:
        'Pinjaman Rp12.000.000 jangka waktu 12 bulan, angsuran pokok Rp1.000.000/bulan. Skema stimulus: bunga 2%/bulan dari sisa pinjaman. Skema lain: bunga flat 1,5%/bulan dari pinjaman awal. Bandingkan total bunga kedua skema, mana yang lebih menguntungkan, dan berapa selisih total bunganya?',
      idealAnswer: [
        '1) Skema koperasi nelayan (bunga dari sisa pinjaman): bunga tiap bulan 240.000; 220.000; …; 20.000. Total bunga = 12/2 × (240.000 + 20.000) = Rp1.560.000.',
        '2) Skema bunga flat 1,5%: bunga/bulan = 1,5% × 12.000.000 = 180.000. Total bunga = 12 × 180.000 = Rp2.160.000.',
        '3) Selisih = 2.160.000 − 1.560.000 = Rp600.000.',
        '4) Kesimpulan: skema koperasi nelayan lebih menguntungkan karena total bunganya Rp600.000 lebih kecil meskipun persentase bunganya (2%) tampak lebih besar daripada 1,5%, karena dihitung dari sisa pinjaman yang terus menurun.',
      ],
      alternativeAnswers: [
        'Menghitung total bunga skema pertama dengan 2% × (12 + 11 + … + 1) juta = 2% × 78.000.000 = 1.560.000.',
        'Membandingkan total angsuran: 13.560.000 vs 14.160.000, selisih tetap 600.000.',
      ],
      aspects: [
        {
          aspectName: 'Menghitung total bunga skema koperasi nelayan (1.560.000)',
          score2Desc: 'Model deret dan hasil benar',
          score1Desc: 'Model benar, hasil keliru, atau sebaliknya',
          score0Desc: 'Tidak ada/keliru',
        },
        {
          aspectName: 'Menghitung total bunga skema bunga flat (2.160.000)',
          score2Desc: 'Model dan hasil benar',
          score1Desc: 'Sebagian benar',
          score0Desc: 'Tidak ada/keliru',
        },
        {
          aspectName: 'Menentukan selisih dan membandingkan (600.000)',
          score2Desc: 'Selisih benar dan perbandingan tepat',
          score1Desc: 'Selisih keliru tetapi perbandingan logis',
          score0Desc: 'Tidak ada/keliru',
        },
        {
          aspectName: 'Kesimpulan dan alasan (menyadari bunga dihitung dari dasar yang berbeda)',
          score2Desc: 'Kesimpulan tepat disertai alasan',
          score1Desc: 'Kesimpulan tanpa alasan',
          score0Desc: 'Tidak ada kesimpulan',
        },
      ],
    },
  },
  XII: {
    23: {
      questionNumber: 23,
      title: 'Analisis Usaha Tani Dosis Urea & Hasil Panen Jagung (ŷ = 3,4 + 0,016x)',
      prompt:
        'Seorang petani memiliki lahan jagung seluas 2 hektar dan berencana menaikkan dosis urea dari 100 kg/ha menjadi 200 kg/ha. Harga jual jagung pipilan Rp5.000 per kg dan harga urea Rp2.500 per kg. Gunakan persamaan regresi ŷ = 3,4 + 0,016x untuk menentukan tambahan keuntungan bersih yang diprediksi untuk seluruh lahan, kemudian simpulkan apakah rencana petani menguntungkan.',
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
      aspects: [
        {
          aspectName: 'Prediksi hasil panen untuk dosis 100 dan 200 kg/ha',
          score2Desc: 'Kedua prediksi benar (5,0 dan 6,6 ton/ha)',
          score1Desc: 'Satu prediksi benar atau ada kesalahan hitung kecil',
          score0Desc: 'Tidak ada yang benar',
        },
        {
          aspectName: 'Tambahan hasil dan pendapatan tambahan',
          score2Desc: 'Tambahan 1,6 ton/ha → 3.200 kg → Rp16.000.000 benar, satuan benar',
          score1Desc: 'Sebagian langkah benar (mis. lupa konversi atau luas lahan)',
          score0Desc: 'Tidak ada langkah benar',
        },
        {
          aspectName: 'Biaya tambahan pupuk',
          score2Desc: 'Rp500.000 dengan langkah benar',
          score1Desc: 'Cara benar tetapi hasil salah, atau lupa luas lahan',
          score0Desc: 'Tidak ada',
        },
        {
          aspectName: 'Keuntungan bersih dan kesimpulan',
          score2Desc: 'Rp15.500.000 dan kesimpulan menguntungkan disertai catatan prediksi',
          score1Desc: 'Hasil benar tanpa kesimpulan, atau kesimpulan sesuai tanpa hasil benar',
          score0Desc: 'Tidak ada',
        },
      ],
    },
    27: {
      questionNumber: 27,
      title: 'Korelasi Suhu vs Es Kelapa Muda & Evaluasi Kesimpulan Kausalitas',
      prompt:
        'Pengelola pantai menyimpulkan: "Penjualan es kelapa muda menyebabkan pengunjung kulit terbakar, sehingga penjualannya harus dihentikan." Diketahui n = 5, Σx = 160, Σy = 300, Σxy = 9.780, Σx² = 5.160, dan Σy² = 18.816. (a) Hitunglah koefisien korelasi r antara suhu dan penjualan es kelapa muda (√816.000 ≈ 903). (b) Nilailah kesimpulan pengelola tersebut.',
      idealAnswer: [
        '1) r = (nΣxy − ΣxΣy) / √[(nΣx² − (Σx)²)(nΣy² − (Σy)²)].',
        '2) Pembilang = 5(9.780) − (160)(300) = 48.900 − 48.000 = 900.',
        '3) Penyebut = √[(25.800 − 25.600)(94.080 − 90.000)] = √(200 × 4.080) = √816.000 ≈ 903.',
        '4) r ≈ 900/903 ≈ 0,997 (≈ 0,996 jika memakai 903,3): korelasi positif sangat kuat antara suhu dan penjualan es kelapa muda.',
        '5) Pada tabel, kasus kulit terbakar juga naik seiring suhu (2 → 6 orang). Jadi suhu/jumlah pengunjung menjadi variabel lain yang memengaruhi keduanya.',
        '6) Kesimpulan pengelola kurang tepat: korelasi bukan bukti sebab-akibat; larangan menjual es kelapa tidak beralasan. Penanganan tepat: edukasi pelindung sinar matahari dan penyelidikan lanjutan.',
      ],
      alternativeAnswers: [
        'Hasil r antara 0,99 dan 1,00 diterima. Alasan variabel lain boleh berupa suhu, jumlah pengunjung, atau lama berjemur.',
      ],
      aspects: [
        {
          aspectName: 'Substitusi rumus korelasi',
          score2Desc: 'Pembilang dan penyebut tersusun benar',
          score1Desc: 'Rumus benar tetapi substitusi sebagian salah',
          score0Desc: 'Tidak ada',
        },
        {
          aspectName: 'Nilai dan tafsiran r',
          score2Desc: 'r ≈ 0,996–0,997 dan ditafsirkan sebagai korelasi positif sangat kuat',
          score1Desc: 'Nilai r benar tanpa tafsiran, atau tafsiran benar dengan nilai r salah',
          score0Desc: 'Tidak ada',
        },
        {
          aspectName: 'Identifikasi variabel lain dari data',
          score2Desc: 'Menunjukkan suhu naik diikuti naiknya penjualan dan kasus',
          score1Desc: 'Menyebut variabel lain tanpa merujuk data',
          score0Desc: 'Tidak ada',
        },
        {
          aspectName: 'Evaluasi kesimpulan pengelola',
          score2Desc: 'Menjelaskan korelasi ≠ sebab-akibat, menolak kesimpulan, dan memberi saran',
          score1Desc: 'Menolak kesimpulan tanpa alasan lengkap',
          score0Desc: 'Tidak ada',
        },
      ],
    },
    31: {
      questionNumber: 31,
      title: 'Pembentukan Panitia OSIS (Kombinasi & Permutasi Dua Tahap)',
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
      aspects: [
        {
          aspectName: 'Banyak panitia (kombinasi)',
          score2Desc: 'C(6,3) = 20, C(4,2) = 6, dan 120 benar',
          score1Desc: 'Satu komponen benar atau ada kesalahan hitung kecil',
          score0Desc: 'Tidak ada',
        },
        {
          aspectName: 'Pemilihan ketua dan wakil (permutasi)',
          score2Desc: 'P(5,2) = 20 dengan alasan langkah benar',
          score1Desc: 'Cara benar tetapi hasil salah',
          score0Desc: 'Tidak ada',
        },
        {
          aspectName: 'Hasil akhir',
          score2Desc: '2.400 cara dengan satuan benar',
          score1Desc: 'Memakai penjumlahan, atau hasil dari dua tahap tidak dikalikan dengan benar',
          score0Desc: 'Tidak ada',
        },
        {
          aspectName: 'Penjelasan pemilihan konsep',
          score2Desc: 'Menjelaskan urutan tidak penting (kombinasi) dan urutan penting (permutasi)',
          score1Desc: 'Penjelasan sebagian',
          score0Desc: 'Tidak ada',
        },
      ],
    },
    35: {
      questionNumber: 35,
      title: 'Korelasi Pertumbuhan Bibit Mangrove & Evaluasi Ekstrapolasi',
      prompt:
        'Untuk data pertumbuhan bibit mangrove diketahui n = 5, Σx = 30, Σy = 210, Σxy = 1.492, Σx² = 220, Σy² = 10.178, dan regresi ŷ = 7,2 + 5,8x. (a) Hitunglah koefisien korelasi r (√1.358.000 ≈ 1.165) dan tafsirkan hasilnya. (b) Prediksi tinggi bibit berumur 12 bulan dan jelaskan mengapa hasil tersebut perlu ditafsirkan dengan hati-hati.',
      idealAnswer: [
        '1) r = (5·1.492 − 30·210) / √[(5·220 − 30²)(5·10.178 − 210²)] = (7.460 − 6.300) / √(200 × 6.790) = 1.160 / √1.358.000.',
        '2) r ≈ 1.160/1.165 ≈ 0,995: korelasi positif sangat kuat (semakin tua bibit, semakin tinggi).',
        '3) ŷ(12) = 7,2 + 5,8(12) = 7,2 + 69,6 = 76,8 cm.',
        '4) Umur 12 bulan berada di luar rentang data (2–10 bulan), sehingga merupakan ekstrapolasi; pola pertumbuhan belum tentu tetap linear (dapat melambat) dan dapat dipengaruhi faktor lain, sehingga prediksi kurang andal.',
      ],
      alternativeAnswers: [
        'Nilai r antara 0,99 dan 1,00 diterima. Alasan boleh berupa ekstrapolasi, pertumbuhan tidak selalu linear, atau data hanya lima titik.',
      ],
      aspects: [
        {
          aspectName: 'Substitusi rumus korelasi',
          score2Desc: 'Pembilang 1.160 dan penyebut √(200×6.790) benar',
          score1Desc: 'Rumus benar, substitusi sebagian salah',
          score0Desc: 'Tidak ada',
        },
        {
          aspectName: 'Nilai dan tafsiran r',
          score2Desc: 'r ≈ 0,995 dan korelasi positif sangat kuat',
          score1Desc: 'Nilai r benar tanpa tafsiran, atau sebaliknya',
          score0Desc: 'Tidak ada',
        },
        {
          aspectName: 'Prediksi umur 12 bulan',
          score2Desc: '76,8 cm dengan langkah benar',
          score1Desc: 'Cara benar, hasil salah',
          score0Desc: 'Tidak ada',
        },
        {
          aspectName: 'Keterbatasan prediksi',
          score2Desc: 'Menyebut ekstrapolasi (di luar 2–10 bulan) dan/atau pertumbuhan tak selalu linear',
          score1Desc: 'Alasan umum tanpa merujuk data',
          score0Desc: 'Tidak ada',
        },
      ],
    },
  },
};

export const ESSAY_RUBRICS = ESSAY_RUBRICS_BY_GRADE.XI;

export const ESSAY_RUBRICS_KIMIA_XII = {
  28: {
    questionNumber: 28,
    title: 'Molaritas, Tekanan Osmotik Larutan Infus & Tonisitas',
    prompt:
      'Berdasarkan bacaan tentang cairan infus, selesaikan soal berikut! (Ar Na = 23; Cl = 35,5; R = 0,082 L atm mol⁻¹ K⁻¹; NaCl dianggap terionisasi sempurna) (a) Hitunglah molaritas larutan infus NaCl 0,9% (b/v)! (b) Hitunglah tekanan osmotik larutan infus tersebut pada suhu tubuh 37 °C! (c) Bandingkan hasil perhitunganmu dengan tekanan osmotik darah (7,7 atm). Apakah larutan infus tersebut isotonik dengan darah? Kemudian jelaskan apa yang terjadi pada sel darah merah jika dimasukkan ke dalam larutan Q (NaCl 0,3%)!',
    idealAnswer: [
      'a. 0,9% (b/v) = 0,9 g NaCl dalam 100 mL = 9 g/L. Mr NaCl = 23 + 35,5 = 58,5. n = 9 ÷ 58,5 = 0,154 mol per liter, sehingga M = 0,154 M (≈ 0,15 M).',
      'b. T = 37 + 273 = 310 K. NaCl → Na⁺ + Cl⁻ sehingga i = 2. π = M × R × T × i = 0,154 × 0,082 × 310 × 2 = 7,82 atm ≈ 7,8 atm.',
      'c. Larutan isotonik dengan darah (π ≈ 7,7 atm). Jika dimasukkan ke larutan Q (0,3%, hipotonik), air masuk ke dalam sel secara osmosis sehingga sel membengkak dan dapat pecah (hemolisis).',
    ],
    alternativeAnswers: [
      'Pembulatan 0,15 M menghasilkan π ≈ 7,63 atm diterima selama langkah dan kesimpulan isotonik benar.',
    ],
    aspects: [
      {
        aspectName: 'Bagian a: Molaritas NaCl 0,9%',
        maxScore: 2,
        score2Desc: 'Mengubah 0,9% (b/v) menjadi 9 g/L (atau 0,9 g/0,1 L), memakai Mr=58,5, dan hasil ≈ 0,154 M (0,15 M) dengan satuan benar',
        score1Desc: 'Konversi atau Mr benar namun hasil akhir/satuan kurang tepat',
        score0Desc: 'Tidak ada atau salah seluruhnya',
      },
      {
        aspectName: 'Bagian b: Tekanan osmotik pada 37 °C',
        maxScore: 4,
        score2Desc: 'Mengubah suhu ke 310 K (1), menentukan i=2 (1), substitusi ke π=M·R·T·i (1), dan memperoleh π ≈ 7,8 atm (1) → total 4 poin',
        score1Desc: 'Sebagian komponen benar (skor 1–3 sesuai jumlah langkah benar)',
        score0Desc: 'Tidak ada atau salah seluruhnya',
      },
      {
        aspectName: 'Bagian c: Isotonik & efek larutan Q (hipotonik/osmosis/hemolisis)',
        maxScore: 3,
        score2Desc: 'Menyatakan isotonik dengan darah (1), larutan Q hipotonik & air masuk secara osmosis (1), serta sel membengkak/pecah/hemolisis (1) → total 3 poin',
        score1Desc: 'Menjawab sebagian (1–2 komponen benar)',
        score0Desc: 'Tidak ada atau salah seluruhnya',
      },
    ],
  },
  29: {
    questionNumber: 29,
    title: 'Elektrolisis CuSO₄ & Hukum Faraday (Massa Cu dan Volume Gas O₂)',
    prompt:
      'Larutan CuSO₄ dielektrolisis dengan elektrode karbon menggunakan arus 9,65 A selama 1.000 detik. Gunakan aturan pada stimulus untuk menyelesaikan soal berikut! (Ar Cu = 63,5; 1 F = 96.500 C/mol; volume molar STP = 22,4 L/mol) (a) Tuliskan reaksi yang terjadi di katode dan di anode, serta jelaskan mengapa yang dioksidasi di anode adalah air! (b) Hitunglah massa tembaga yang mengendap di katode! (c) Hitunglah volume gas O₂ yang dihasilkan di anode pada keadaan STP!',
    idealAnswer: [
      'a. Katode: Cu²⁺ + 2e⁻ → Cu. Anode: 2H₂O → O₂ + 4H⁺ + 4e⁻. Air dioksidasi di anode karena SO₄²⁻ merupakan anion sisa asam oksi yang tidak teroksidasi.',
      'b. Q = 9,65 × 1.000 = 9.650 C. Mol e⁻ = 9.650 ÷ 96.500 = 0,1 mol. Mol Cu = 0,1 ÷ 2 = 0,05 mol. Massa Cu = 0,05 × 63,5 = 3,175 g (≈ 3,18 g).',
      'c. Perbandingan mol O₂ : e⁻ = 1 : 4 → mol O₂ = 0,1 ÷ 4 = 0,025 mol. Volume O₂ (STP) = 0,025 × 22,4 = 0,56 L.',
    ],
    alternativeAnswers: [
      'Penggunaan rumus Faraday langsung (m = e·I·t / 96.500) yang benar diterima.',
    ],
    aspects: [
      {
        aspectName: 'Bagian a: Reaksi katode, anode, & alasan SO₄²⁻',
        maxScore: 3,
        score2Desc: 'Reaksi katode Cu²⁺ + 2e⁻ → Cu (1), anode 2H₂O → O₂ + 4H⁺ + 4e⁻ (1), dan alasan SO₄²⁻ sisa asam oksi tidak dioksidasi (1) → total 3 poin',
        score1Desc: 'Sebagian komponen benar (1–2 poin)',
        score0Desc: 'Tidak ada atau salah seluruhnya',
      },
      {
        aspectName: 'Bagian b: Massa Cu mengendap',
        maxScore: 4,
        score2Desc: 'Q = 9.650 C (1), mol e⁻ = 0,1 mol (1), mol Cu = 0,05 mol (1), dan massa Cu = 3,175 g / ≈ 3,18 g dengan satuan (1) → total 4 poin',
        score1Desc: 'Sebagian langkah perhitungan benar (1–3 poin)',
        score0Desc: 'Tidak ada atau salah seluruhnya',
      },
      {
        aspectName: 'Bagian c: Volume O₂ STP',
        maxScore: 3,
        score2Desc: 'Rasio mol O₂ : e⁻ = 1 : 4 (1), mol O₂ = 0,025 mol (1), dan volume = 0,56 L dengan satuan (1) → total 3 poin',
        score1Desc: 'Sebagian langkah benar (1–2 poin)',
        score0Desc: 'Tidak ada atau salah seluruhnya',
      },
    ],
  },
  30: {
    questionNumber: 30,
    title: 'Syarat Korosi Besi, Perlindungan Katodik (E°), dan Pencegahan Karat',
    prompt:
      'Berdasarkan hasil percobaan paku berkarat pada stimulus, jawablah pertanyaan berikut dengan sistematis! (a) Tuliskan dua syarat yang harus dipenuhi agar besi berkorosi, dan sebutkan tabung yang membuktikan masing-masing syarat tersebut! (b) Jelaskan dengan menggunakan data E° mengapa paku di tabung 5 tidak berkarat, sedangkan paku di tabung 6 berkarat lebih parah daripada paku di tabung 3! (c) Tuliskan satu cara mencegah korosi pada pagar besi di rumah dan jelaskan prinsip kerjanya!',
    idealAnswer: [
      'a. Syarat korosi: (1) oksigen (O₂), dibuktikan tabung 1 yang tidak berkarat tanpa O₂; (2) air/uap air, dibuktikan tabung 2 yang tidak berkarat karena udara kering.',
      'b. Tabung 5: E° Mg (−2,37 V) lebih negatif dari E° Fe (−0,44 V) sehingga Mg teroksidasi lebih dulu (anode korban) dan Fe terlindungi. Tabung 6: E° Cu (+0,34 V) lebih positif dari Fe sehingga Fe teroksidasi dan korosi lebih cepat.',
      'c. Contoh: pengecatan, karena lapisan cat mencegah besi bersentuhan dengan oksigen dan air (atau galvanisasi/pelumasan/perlindungan katodik beserta prinsipnya).',
    ],
    alternativeAnswers: [
      'Galvanisasi, pelumasan, atau perlindungan katodik dengan prinsip kerja yang tepat diterima penuh.',
    ],
    aspects: [
      {
        aspectName: 'Bagian a: Dua syarat korosi & tabung pembukti',
        maxScore: 3,
        score2Desc: 'Menyebut oksigen (1), air/uap air (1), dan tabung 1 untuk O₂ serta tabung 2 untuk air (1) → total 3 poin',
        score1Desc: 'Menjawab sebagian (1–2 poin)',
        score0Desc: 'Tidak ada atau salah seluruhnya',
      },
      {
        aspectName: 'Bagian b: Penjelasan E° tabung 5 & 6',
        maxScore: 3,
        score2Desc: 'Tabung 5: E° Mg lebih negatif dari Fe sehingga Mg teroksidasi (anode korban) & Fe terlindungi (2); Tabung 6: E° Cu lebih positif dari Fe sehingga Fe teroksidasi cepat (1) → total 3 poin',
        score1Desc: 'Menjawab sebagian (1–2 poin)',
        score0Desc: 'Tidak ada atau salah seluruhnya',
      },
      {
        aspectName: 'Bagian c: Cara pencegahan korosi pagar & prinsip kerja',
        maxScore: 3,
        score2Desc: 'Menyebutkan satu cara relevan (1) dan menjelaskan prinsip kerjanya secara tepat (2) → total 3 poin',
        score1Desc: 'Hanya menyebut cara tanpa prinsip atau prinsip kurang lengkap (1–2 poin)',
        score0Desc: 'Tidak ada atau tidak relevan',
      },
    ],
  },
};

const ESSAY_RUBRICS_PKWU_X = {
  5: {
    questionNumber: 5,
    title: 'Dokumentasi dan Ujicoba Perbaikan Tali Tas Anyaman',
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
    aspects: [
      {
        aspectName: 'Tujuan ujicoba kenyamanan tali pengganti',
        maxScore: 2,
        score2Desc: 'Menjelaskan tujuan menguji/memantau kenyamanan tali baru dalam pemakaian harian selama seminggu',
        score1Desc: 'Menyebut mencoba tali baru namun kurang mengaitkan dengan tujuan evaluasi kenyamanan',
        score0Desc: 'Tidak relevan atau kosong',
      },
      {
        aspectName: 'Pemantauan perubahan rasa nyaman bertahap (data catatan)',
        maxScore: 2,
        score2Desc: 'Menjelaskan perubahan rasa nyaman dari hari ke-1 (agak pegal), hari ke-3 (hampir tidak terasa), ke hari ke-7 (nyaman)',
        score1Desc: 'Menyebut pemantauan harian tanpa merinci progres hari ke-1 s.d. ke-7',
        score0Desc: 'Tidak menyinggung perkembangan harian',
      },
      {
        aspectName: 'Pembuktian perbaikan satu komponen produk',
        maxScore: 2,
        score2Desc: 'Menjelaskan pencatatan membuktikan bukan tasnya yang dibuang melainkan cukup mengganti bagian tali yang bermasalah',
        score1Desc: 'Menyinggung tas berhasil diperbaiki namun kurang eksplisit tentang fokus komponen',
        score0Desc: 'Tidak menjelaskan pembuktian perbaikan',
      },
      {
        aspectName: 'Dokumentasi hasil ujicoba (foto dan catatan mading)',
        maxScore: 2,
        score2Desc: 'Menjelaskan catatan digunakan sebagai bukti/dokumentasi ujicoba untuk dipasang di mading kelas atau ditunjukkan kepada Dimas',
        score1Desc: 'Menyebut dokumentasi secara umum saja',
        score0Desc: 'Tidak relevan atau kosong',
      },
    ],
  },
  14: {
    questionNumber: 14,
    title: 'Analisis Hubungan Bahan, Teknik Anyam, dan Harga Tas Rotan vs Pandan',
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
    aspects: [
      {
        aspectName: 'Kesesuaian data harga kedua tas dari tabel',
        maxScore: 2,
        score2Desc: 'Menyebutkan harga tas rotan Rp320.000 dan tas pandan Rp135.000 (atau selisihnya) dengan benar',
        score1Desc: 'Hanya menyebut tas rotan lebih mahal tanpa mencantumkan angka harga',
        score0Desc: 'Keliru atau tidak menyebut perbandingan harga',
      },
      {
        aspectName: 'Penghubungan data bahan utama (rotan vs daun pandan)',
        maxScore: 2,
        score2Desc: 'Membandingkan bahan kulit dan inti rotan dengan daun pandan kering beserta karakter kekuatan/nilai bahannya',
        score1Desc: 'Menyebut jenis bahan kedua tas tanpa menjelaskan implikasinya',
        score0Desc: 'Tidak menyebut data bahan',
      },
      {
        aspectName: 'Penghubungan data teknik anyam (kisi berkerangka vs tikar sederhana)',
        maxScore: 2,
        score2Desc: 'Membandingkan anyaman kisi berkerangka pada rotan (lebih rumit/kokoh) dengan anyaman tikar sederhana pada pandan',
        score1Desc: 'Menyebut teknik anyam tanpa membandingkan tingkat kerumitannya',
        score0Desc: 'Tidak menyebut teknik anyam',
      },
      {
        aspectName: 'Alasan logis yang mengaitkan bahan dan teknik dengan harga',
        maxScore: 2,
        score2Desc: 'Menyimpulkan secara runtut mengapa bahan lebih kuat dan teknik lebih rumit mendorong biaya/harga tas rotan lebih tinggi',
        score1Desc: 'Kesimpulan ada tetapi kurang runtut',
        score0Desc: 'Tidak ada alasan kausal yang logis',
      },
    ],
  },
  19: {
    questionNumber: 19,
    title: 'Ekstraksi Kebutuhan Bahan Pilinan 5 mm (Tabel 2)',
    prompt:
      'Berdasarkan Tabel 2, berapa kebutuhan bahan per meter untuk pilinan setebal 5 mm? Tuliskan jawabanmu beserta satuannya!',
    idealAnswer: [
      'Kebutuhan bahan per meter untuk pilinan setebal 5 mm adalah 30 gram (30 g atau 30 g/m).',
    ],
    alternativeAnswers: [
      'Menuliskan secara tepat angka 30 disertai satuan gram / g / g per meter memperoleh skor maksimal.',
    ],
    aspects: [
      {
        aspectName: 'Ketepatan nilai angka kebutuhan bahan untuk pilinan 5 mm',
        maxScore: 4,
        score2Desc: 'Menuliskan nilai tepat yaitu 30 berdasarkan baris ketebalan 5 mm pada Tabel 2',
        score1Desc: 'Menyebut baris 5 mm tetapi angka keliru',
        score0Desc: 'Nilai salah atau kosong',
      },
      {
        aspectName: 'Ketepatan penulisan satuan (gram / g per meter)',
        maxScore: 4,
        score2Desc: 'Menyertakan satuan yang benar yaitu gram (g) atau gram per meter (g/m)',
        score1Desc: 'Menulis satuan kurang lengkap/ambigu',
        score0Desc: 'Tidak menuliskan satuan atau satuan salah',
      },
    ],
  },
  26: {
    questionNumber: 26,
    title: 'Identifikasi Zona Pameran pada Poster Pekan Kriya Nusantara 2026',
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
    aspects: [
      {
        aspectName: 'Menyebutkan Zona Karawo',
        maxScore: 2,
        score2Desc: 'Menyebutkan Zona Karawo dengan tepat',
        score1Desc: 'Menulis karawo tetapi kurang lengkap',
        score0Desc: 'Tidak disebutkan',
      },
      {
        aspectName: 'Menyebutkan Zona Anyaman Eceng Gondok',
        maxScore: 2,
        score2Desc: 'Menyebutkan Zona Anyaman Eceng Gondok dengan tepat',
        score1Desc: 'Menyebutkan eceng gondok kurang lengkap',
        score0Desc: 'Tidak disebutkan',
      },
      {
        aspectName: 'Menyebutkan Zona Tempurung Kelapa dan Klobot Jagung',
        maxScore: 2,
        score2Desc: 'Menyebutkan Zona Tempurung Kelapa dan Klobot Jagung secara lengkap',
        score1Desc: 'Hanya menyebut salah satu (tempurung kelapa atau klobot jagung saja)',
        score0Desc: 'Tidak disebutkan',
      },
      {
        aspectName: 'Menyebutkan Zona Kerajinan Daerah Lain',
        maxScore: 2,
        score2Desc: 'Menyebutkan Zona Kerajinan Daerah Lain dengan tepat',
        score1Desc: 'Menyebutkan kerajinan daerah namun kurang tepat',
        score0Desc: 'Tidak disebutkan',
      },
    ],
  },
};

const ESSAY_RUBRICS_PKWU_XI = {
  3: {
    questionNumber: 3,
    title: 'Alasan Perubahan Ide Usaha Salsa (Tas Besar ke Dompet Anyaman Mini)',
    prompt:
      'Tuliskan dua alasan Salsa mengganti ide “tas besar” dengan “dompet anyaman mini” yang dinyatakan dalam cerita.',
    idealAnswer: [
      '1. Keterbatasan waktu produksi: Salsa hanya punya waktu sepulang sekolah dan akhir pekan, sedangkan satu tas besar baru selesai dalam tiga hari sehingga dompet mini lebih realistis dikerjakan (dan tidak menghabiskan modal tabungan Rp600.000 sekaligus).',
      '2. Kebiasaan calon pembeli dan peluang laku: teman-temannya sering membawa dompet kecil tetapi hampir tidak ada yang membawa tas anyaman besar, ditambah informasi Rian bahwa dompet anyaman mini habis terjual dalam satu pameran sekolah.',
    ],
    alternativeAnswers: [
      'Alasan pertama terkait waktu pembuatan yang terbatas (tas besar 3 hari, sekolah/akhir pekan) dan/atau efisiensi modal; alasan kedua terkait kebiasaan teman memakai dompet kecil dan/atau bukti penjualan dompet mini sepupunya (Rian) di pameran.',
    ],
    aspects: [
      {
        aspectName: 'Alasan pertama berbasis cerita (keterbatasan waktu / skala produksi / modal)',
        maxScore: 4,
        score2Desc: 'Menjelaskan keterbatasan waktu Salsa (sepulang sekolah & akhir pekan; tas besar 3 hari) dan/atau kehati-hatian menjaga tabungan Rp600.000 secara tepat sesuai cerita',
        score1Desc: 'Menyebut waktu atau modal secara singkat tanpa rincian cerita',
        score0Desc: 'Tidak relevan atau kosong',
      },
      {
        aspectName: 'Alasan kedua berbasis cerita (kebiasaan calon pembeli / peluang laku dompet mini)',
        maxScore: 4,
        score2Desc: 'Menjelaskan teman-teman sering membawa dompet kecil (jarang membawa tas anyaman besar) dan/atau dompet mini Rian habis terjual di pameran sekolah',
        score1Desc: 'Menyebut dompet lebih diminati tanpa merujuk fakta cerita',
        score0Desc: 'Tidak relevan atau kosong',
      },
      {
        aspectName: 'Kejelasan dan kesesuaian dua alasan dengan isi cerita',
        maxScore: 1,
        score2Desc: 'Kedua alasan ditulis jelas, berbeda, dan akurat sesuai Stimulus L1',
        score1Desc: 'Hanya menuliskan satu alasan yang jelas',
        score0Desc: 'Tidak ada alasan yang sesuai',
      },
    ],
  },
  6: {
    questionNumber: 6,
    title: 'Hubungan Lama Pengeringan dan Jumlah Batang Retak (Perlakuan A vs B)',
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
    aspects: [
      {
        aspectName: 'Ketepatan data Perlakuan A (lama pengeringan & jumlah retak)',
        maxScore: 3,
        score2Desc: 'Menyebutkan Perlakuan A memerlukan 2 hari dengan 6 batang retak (dari 20)',
        score1Desc: 'Hanya menyebut salah satu (waktu atau jumlah retak A saja)',
        score0Desc: 'Data Perlakuan A salah atau tidak ada',
      },
      {
        aspectName: 'Ketepatan data Perlakuan B (lama pengeringan & jumlah retak)',
        maxScore: 3,
        score2Desc: 'Menyebutkan Perlakuan B memerlukan 5 hari dengan 2 batang retak (dari 20)',
        score1Desc: 'Hanya menyebut salah satu (waktu atau jumlah retak B saja)',
        score0Desc: 'Data Perlakuan B salah atau tidak ada',
      },
      {
        aspectName: 'Penjelasan hubungan antara lama pengeringan dan jumlah batang retak',
        maxScore: 3,
        score2Desc: 'Menjelaskan hubungan berbanding terbalik: semakin lama/perlahan pengeringan (B dibanding A), semakin sedikit batang yang retak (2 vs 6)',
        score1Desc: 'Menyatakan B lebih baik tanpa merumuskan hubungan lama pengeringan vs jumlah retak',
        score0Desc: 'Penjelasan hubungan keliru atau kosong',
      },
    ],
  },
  11: {
    questionNumber: 11,
    title: 'Evaluasi Komparatif Kemasan Sabut Kelapa vs Klobot Jagung & Plastik Gelembung',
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
    aspects: [
      {
        aspectName: 'Penilaian kesesuaian kesimpulan terhadap data Tabel 1',
        maxScore: 2,
        score2Desc: 'Menyatakan dengan tegas bahwa kesimpulan didukung oleh data pada Tabel 1 beserta ringkasan alasannya (perlindungan terbaik/setara + biaya terendah + ramah lingkungan)',
        score1Desc: 'Menyatakan setuju/tidak tanpa mengaitkan langsung dengan kriteria pada Tabel 1',
        score0Desc: 'Tidak ada sikap penilaian atau bertentangan dengan data',
      },
      {
        aspectName: 'Perbandingan sabut kelapa dengan klobot jagung kering',
        maxScore: 4,
        score2Desc: 'Membandingkan keduanya pada kerusakan (sabut kelapa 1/10 lebih sedikit daripada klobot jagung 3/10) dan biaya (Rp300 lebih murah dari Rp500), serta asal limbah lokal',
        score1Desc: 'Hanya membandingkan satu aspek (kerusakan saja atau biaya saja)',
        score0Desc: 'Tidak membandingkan sabut kelapa dengan klobot jagung',
      },
      {
        aspectName: 'Perbandingan sabut kelapa dengan plastik gelembung',
        maxScore: 4,
        score2Desc: 'Membandingkan keduanya pada kerusakan (sama-sama 1/10), biaya (Rp300 jauh lebih murah daripada Rp1.200), dan asal bahan (limbah kelapa lokal ramah lingkungan vs plastik sintetis)',
        score1Desc: 'Hanya membandingkan sebagian aspek antara sabut kelapa dan plastik gelembung',
        score0Desc: 'Tidak membandingkan sabut kelapa dengan plastik gelembung',
      },
    ],
  },
};

const ESSAY_RUBRICS_PKWU_XII = {
  9: {
    questionNumber: 9,
    title: 'Alasan Perubahan Ide Usaha Salsa (Tas Besar ke Dompet Anyaman Mini)',
    prompt:
      'Tuliskan dua alasan Salsa mengganti ide “tas besar” dengan “dompet anyaman mini” yang dinyatakan dalam cerita.',
    idealAnswer: [
      '1. Keterbatasan waktu produksi: Salsa hanya punya waktu sepulang sekolah dan akhir pekan, sedangkan satu tas besar baru selesai dalam tiga hari sehingga dompet mini lebih realistis dikerjakan (dan tidak menghabiskan modal tabungan Rp600.000 sekaligus).',
      '2. Kebiasaan calon pembeli dan peluang laku: teman-temannya sering membawa dompet kecil tetapi hampir tidak ada yang membawa tas anyaman besar, ditambah informasi Rian bahwa dompet anyaman mini habis terjual dalam satu pameran sekolah.',
    ],
    alternativeAnswers: [
      'Alasan pertama terkait waktu pembuatan yang terbatas (tas besar 3 hari, sekolah/akhir pekan) dan/atau efisiensi modal; alasan kedua terkait kebiasaan teman memakai dompet kecil dan/atau bukti penjualan dompet mini sepupunya (Rian) di pameran.',
    ],
    aspects: [
      {
        aspectName: 'Alasan pertama berbasis cerita (keterbatasan waktu / skala produksi / modal)',
        maxScore: 4,
        score2Desc: 'Menjelaskan keterbatasan waktu Salsa (sepulang sekolah & akhir pekan; tas besar 3 hari) dan/atau kehati-hatian menjaga tabungan Rp600.000 secara tepat sesuai cerita',
        score1Desc: 'Menyebut waktu atau modal secara singkat tanpa rincian cerita',
        score0Desc: 'Tidak relevan atau kosong',
      },
      {
        aspectName: 'Alasan kedua berbasis cerita (kebiasaan calon pembeli / peluang laku dompet mini)',
        maxScore: 4,
        score2Desc: 'Menjelaskan teman-teman sering membawa dompet kecil (jarang membawa tas anyaman besar) dan/atau dompet mini Rian habis terjual di pameran sekolah',
        score1Desc: 'Menyebut dompet lebih diminati tanpa merujuk fakta cerita',
        score0Desc: 'Tidak relevan atau kosong',
      },
      {
        aspectName: 'Kejelasan dan kesesuaian dua alasan dengan isi cerita',
        maxScore: 1,
        score2Desc: 'Kedua alasan ditulis jelas, berbeda, dan akurat sesuai Stimulus L3',
        score1Desc: 'Hanya menuliskan satu alasan yang jelas',
        score0Desc: 'Tidak ada alasan yang sesuai',
      },
    ],
  },
  15: {
    questionNumber: 15,
    title: 'Hubungan Lama Pengeringan dan Jumlah Batang Retak (Perlakuan A vs B)',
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
    aspects: [
      {
        aspectName: 'Ketepatan data Perlakuan A (lama pengeringan & jumlah retak)',
        maxScore: 3,
        score2Desc: 'Menyebutkan Perlakuan A memerlukan 2 hari dengan 6 batang retak (dari 20)',
        score1Desc: 'Hanya menyebut salah satu (waktu atau jumlah retak A saja)',
        score0Desc: 'Data Perlakuan A salah atau tidak ada',
      },
      {
        aspectName: 'Ketepatan data Perlakuan B (lama pengeringan & jumlah retak)',
        maxScore: 3,
        score2Desc: 'Menyebutkan Perlakuan B memerlukan 5 hari dengan 2 batang retak (dari 20)',
        score1Desc: 'Hanya menyebut salah satu (waktu atau jumlah retak B saja)',
        score0Desc: 'Data Perlakuan B salah atau tidak ada',
      },
      {
        aspectName: 'Penjelasan hubungan antara lama pengeringan dan jumlah batang retak',
        maxScore: 3,
        score2Desc: 'Menjelaskan hubungan berbanding terbalik: semakin lama/perlahan pengeringan (B dibanding A), semakin sedikit batang yang retak (2 vs 6)',
        score1Desc: 'Menyatakan B lebih baik tanpa merumuskan hubungan lama pengeringan vs jumlah retak',
        score0Desc: 'Penjelasan hubungan keliru atau kosong',
      },
    ],
  },
  20: {
    questionNumber: 20,
    title: 'Evaluasi Komparatif Kemasan Sabut Kelapa vs Klobot Jagung & Plastik Gelembung',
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
    aspects: [
      {
        aspectName: 'Penilaian kesesuaian kesimpulan terhadap data Tabel 1',
        maxScore: 2,
        score2Desc: 'Menyatakan dengan tegas bahwa kesimpulan didukung oleh data pada Tabel 1 beserta ringkasan alasannya (perlindungan terbaik/setara + biaya terendah + ramah lingkungan)',
        score1Desc: 'Menyatakan setuju/tidak tanpa mengaitkan langsung dengan kriteria pada Tabel 1',
        score0Desc: 'Tidak ada sikap penilaian atau bertentangan dengan data',
      },
      {
        aspectName: 'Perbandingan sabut kelapa dengan klobot jagung kering',
        maxScore: 4,
        score2Desc: 'Membandingkan keduanya pada kerusakan (sabut kelapa 1/10 lebih sedikit daripada klobot jagung 3/10) dan biaya (Rp300 lebih murah dari Rp500), serta asal limbah lokal',
        score1Desc: 'Hanya membandingkan satu aspek (kerusakan saja atau biaya saja)',
        score0Desc: 'Tidak membandingkan sabut kelapa dengan klobot jagung',
      },
      {
        aspectName: 'Perbandingan sabut kelapa dengan plastik gelembung',
        maxScore: 4,
        score2Desc: 'Membandingkan keduanya pada kerusakan (sama-sama 1/10), biaya (Rp300 jauh lebih murah daripada Rp1.200), dan asal bahan (limbah kelapa lokal ramah lingkungan vs plastik sintetis)',
        score1Desc: 'Hanya membandingkan sebagian aspek antara sabut kelapa dan plastik gelembung',
        score0Desc: 'Tidak membandingkan sabut kelapa dengan plastik gelembung',
      },
    ],
  },
};

const ESSAY_RUBRICS_PAI_X = {
  7: {
    questionNumber: 7,
    title: 'Rancangan Program Kolaboratif Pengurangan Sampah Plastik (Fastābiqul Khairāt)',
    prompt:
      'Aksi bersih pantai selama empat pekan pada Stimulus 1 menunjukkan tren partisipasi yang terus meningkat, tetapi volume sampah plastik masih sangat dominan (260 kg dari 330 kg). Rancanglah sebuah gagasan program lanjutan berbasis kolaborasi siswa dan warga Batudaa Pantai agar masalah sampah plastik berkurang dari sumbernya, serta jelaskan bagaimana gagasan Anda mencerminkan nilai fastābiqul khairāt tanpa memicu perdebatan sia-sia!',
    idealAnswer: [
      '1. Analisis akar masalah: Sampah plastik mendominasi sekitar 78,79% (260 kg dari 330 kg total sampah), sehingga pemungutan di hilir saja belum cukup tanpa pencegahan di sumbernya.',
      '2. Rancangan program kolaboratif hulu: Membentuk gerakan "Pesisir Minim Plastik" melalui kolaborasi siswa, karang taruna, pedagang pantai, dan warga—misalnya bank sampah pesisir, wadah pilah terpisah di titik wisata, serta kampanye bawa botol minum isi ulang (tumbler) dan tas kain bagi pengunjung.',
      '3. Keterkaitan dengan Q.S. al-Mā\'idah/5:48 (fastābiqul khairāt): Program memfokuskan energi seluruh pihak pada kompetisi solusi kreatif dan kebermanfaatan nyata karena Allah Swt., bukan mencari pihak yang paling bersalah.',
    ],
    alternativeAnswers: [
      'Gagasan program pencegahan hulu lain yang realistis di Batudaa Pantai beserta analisis dominasi plastik (78,8%) dan kaitan fastābiqul khairāt diterima penuh.',
    ],
    aspects: [
      {
        aspectName: 'Analisis data akar masalah dominasi sampah plastik (260/330 kg = 78,8%)',
        maxScore: 1,
        score2Desc: 'Mengaitkan urgensi pencegahan dari sumber dengan data dominasi plastik (260 dari 330 kg atau ~78,8%)',
        score1Desc: 'Menyinggung tingginya sampah plastik tanpa rincian data',
        score0Desc: 'Tidak ada analisis masalah sampah plastik',
      },
      {
        aspectName: 'Rancangan program pencegahan hulu yang konkret & kolaboratif (siswa + warga)',
        maxScore: 2,
        score2Desc: 'Merancang program pencegahan hulu yang konkret, realistis, dan melibatkan kolaborasi aktif siswa serta warga/pedagang/wisatawan Batudaa Pantai',
        score1Desc: 'Program masih bersifat kebersihan umum atau kolaborasi kurang operasional',
        score0Desc: 'Tidak ada rancangan program atau tidak relevan',
      },
      {
        aspectName: 'Keterkaitan logis dengan nilai fastābiqul khairāt (Q.S. al-Mā\'idah/5:48)',
        maxScore: 1,
        score2Desc: 'Menjelaskan keterkaitan gagasan dengan nilai fastābiqul khairāt berupa fokus pada aksi solusi & manfaat bersama tanpa perdebatan sia-sia',
        score1Desc: 'Menyebut fastābiqul khairāt secara singkat',
        score0Desc: 'Tidak mengaitkan dengan nilai fastābiqul khairāt',
      },
    ],
  },
  14: {
    questionNumber: 14,
    title: 'Kaitan Akar Iman dengan Menyingkirkan Bahaya & Rencana Jurnal Refleksi 3 Ranah',
    prompt:
      'Mengapa tindakan sederhana seperti menyingkirkan pecahan kaca dari jalan dipandang Rasulullah saw. sebagai bukti nyata keimanan? Selanjutnya, susunlah rencana jurnal refleksi pribadi Anda dengan mencantumkan tiga contoh perilaku konkret yang mewakili cabang iman hati, lisan, dan anggota badan di lingkungan sekolah!',
    idealAnswer: [
      '1. Makna keimanan: Tindakan kecil tersebut lahir dari akar keyakinan dalam hati—kesadaran diawasi Allah Swt. dan kasih sayang terhadap sesama—yang melahirkan kepedulian sosial tanpa pamrih.',
      '2. Tiga contoh konkret di sekolah: Hati (meluruskan niat belajar & menjaga rasa malu agar tidak menyontek), Lisan (berkata jujur/santun & menepati janji), Anggota badan (datang tepat waktu, menjaga fasilitas, dan menyingkirkan benda berbahaya di area sekolah).',
    ],
    alternativeAnswers: [
      'Penjelasan alasan teologis-sosial disertai masing-masing satu contoh konkret yang tepat untuk hati, lisan, dan anggota badan di sekolah memperoleh skor penuh 4.',
    ],
    aspects: [
      {
        aspectName: 'Penjelasan hubungan akar iman dengan tindakan menyingkirkan bahaya dari jalan',
        maxScore: 1,
        score2Desc: 'Menjelaskan keterkaitan akar iman (kesadaran diawasi Allah Swt. & kasih sayang/kepedulian keselamatan sesama) dengan tindakan sederhana yang bernilai ibadah',
        score1Desc: 'Penjelasan singkat tanpa mengaitkan akar iman dengan kepedulian sosial',
        score0Desc: 'Tidak menjelaskan alasan keimanan',
      },
      {
        aspectName: 'Contoh perilaku konkret cabang iman ranah Hati di sekolah',
        maxScore: 1,
        score2Desc: 'Menuliskan contoh perilaku konkret ranah hati yang spesifik di sekolah (meluruskan niat, malu menyontek dalam hati, atau menahan dengki)',
        score1Desc: 'Contoh masih sangat umum',
        score0Desc: 'Tidak mencantumkan contoh ranah hati',
      },
      {
        aspectName: 'Contoh perilaku konkret cabang iman ranah Lisan di sekolah',
        maxScore: 1,
        score2Desc: 'Menuliskan contoh perilaku konkret ranah lisan yang spesifik di sekolah (berkata santun/jujur, menjauhi ghibah & kata kasar)',
        score1Desc: 'Contoh kurang spesifik',
        score0Desc: 'Tidak mencantumkan contoh ranah lisan',
      },
      {
        aspectName: 'Contoh perilaku konkret cabang iman ranah Anggota Badan di sekolah',
        maxScore: 1,
        score2Desc: 'Menuliskan contoh perilaku konkret ranah anggota badan di sekolah (hadir tepat waktu, menjaga fasilitas, atau menyingkirkan benda berbahaya)',
        score1Desc: 'Contoh kurang spesifik',
        score0Desc: 'Tidak mencantumkan contoh ranah anggota badan',
      },
    ],
  },
  21: {
    questionNumber: 21,
    title: 'Strategi Membentengi Diri dari Riya\' dan Sum\'ah di Media Sosial',
    prompt:
      'Melihat tingginya indikasi riya\' dan sum\'ah (50% responden) pada Tabel 3, rumuskan empat langkah konkret yang dapat dilakukan pelajar SMA untuk membentengi diri dari riya\' dan sum\'ah saat bermedia sosial, lengkap dengan dasar nilai Islam atau dalil pendukungnya!',
    idealAnswer: [
      'Empat langkah operasional: (1) Tajdīdun Niyyah sebelum mengunggah; (2) Membiasakan amal sirr/sedekah rahasia tanpa mengunggah struk/nominal; (3) Tidak memantau jumlah like/viewers/komentar secara obsesif; (4) Membatasi unggahan ibadah pribadi dan fokus pada konten edukatif.',
      'Dasar nilai/dalil: Q.S. al-Bayyinah/98:5 tentang mengikhlaskan ketaatan hanya kepada Allah Swt., serta hadis tentang keutamaan sedekah tersembunyi (tangan kiri tidak mengetahui apa yang diinfakkan tangan kanan) atau hadis niat.',
    ],
    alternativeAnswers: [
      'Empat langkah praktis berbeda yang operasional untuk remaja di media sosial disertai nilai atau dalil keikhlasan yang tepat memperoleh skor penuh 4.',
    ],
    aspects: [
      {
        aspectName: 'Empat langkah praktis dan operasional membentengi diri dari riya\' & sum\'ah di media sosial',
        maxScore: 3,
        score2Desc: 'Merumuskan 4 langkah konkret, berbeda, dan operasional dalam konteks media sosial remaja',
        score1Desc: 'Hanya merumuskan 2–3 langkah operasional atau masih normatif/umum',
        score0Desc: 'Kurang dari 2 langkah relevan',
      },
      {
        aspectName: 'Dasar nilai Islam atau dalil pendukung tentang keikhlasan',
        maxScore: 1,
        score2Desc: 'Menyertakan dasar nilai keikhlasan dan dalil Al-Qur\'an/Hadis yang relevan (Q.S. al-Bayyinah/98:5, hadis niat, atau hadis sedekah tersembunyi)',
        score1Desc: 'Menyebut konsep ikhlas tanpa rujukan dalil yang jelas',
        score0Desc: 'Tidak menyertakan nilai atau dalil pendukung',
      },
    ],
  },
  28: {
    questionNumber: 28,
    title: 'Perhitungan Komparatif dan Rekomendasi Pembiayaan Nelayan (Skema A vs B)',
    prompt:
      'Berdasarkan Tabel 4, hitunglah secara terperinci besar pendapatan bersih atau beban utang yang dialami nelayan penggarap pada Skema A (Tengkulak) dan Skema B (Muḍārabah 40:60) untuk Kondisi 1 (Panen Bagus) dan Kondisi 2 (Cuaca Buruk)! Selanjutnya, berikan rekomendasi Anda: skema mana yang lebih melindungi keberlanjutan ekonomi nelayan Batudaa Pantai dan mengapa?',
    idealAnswer: [
      'Kondisi 1 (Panen Bagus): Skema A = Rp7.000.000 - Rp4.800.000 = Rp2.200.000; Skema B = 60% × (Rp7.000.000 - Rp4.000.000) = 60% × Rp3.000.000 = Rp1.800.000 (pemilik modal Rp1.200.000; selisih Rp400.000).',
      'Kondisi 2 (Cuaca Buruk): Skema A = Rp3.500.000 - Rp4.800.000 = -Rp1.300.000 (nelayan berutang Rp1.300.000); Skema B = kerugian modal Rp500.000 ditanggung pemilik modal sehingga utang nelayan Rp0 (selisih perlindungan Rp1.300.000).',
      'Rekomendasi: Skema B (Muḍārabah) lebih melindungi keberlanjutan ekonomi nelayan karena bebas riba, membagi risiko secara adil, dan mencegah jerat utang saat musim paceklik.',
    ],
    alternativeAnswers: [
      'Hitungan akurat kedua skema pada Kondisi 1 & Kondisi 2 beserta rekomendasi memilih Skema B dengan alasan perlindungan ekonomi & syariah bebas riba memperoleh skor penuh 5.',
    ],
    aspects: [
      {
        aspectName: 'Perhitungan rinci Kondisi 1 (Panen Bagus): Skema A Rp2.200.000 vs Skema B Rp1.800.000',
        maxScore: 2,
        score2Desc: 'Menghitung tepat Skema A (Rp2.200.000) dan Skema B (60% × Rp3.000.000 = Rp1.800.000; pemilik modal Rp1.200.000) beserta langkah hitung',
        score1Desc: 'Hanya tepat pada salah satu skema di Kondisi 1',
        score0Desc: 'Hitungan Kondisi 1 salah atau kosong',
      },
      {
        aspectName: 'Perhitungan rinci Kondisi 2 (Cuaca Buruk): Skema A utang Rp1.300.000 vs Skema B utang Rp0',
        maxScore: 2,
        score2Desc: 'Menghitung tepat Skema A berutang Rp1.300.000 dan Skema B utang Rp0 (kerugian modal Rp500.000 ditanggung pemilik modal)',
        score1Desc: 'Hanya tepat pada salah satu skema di Kondisi 2',
        score0Desc: 'Hitungan Kondisi 2 salah atau kosong',
      },
      {
        aspectName: 'Rekomendasi tajam memilih Skema B dengan argumen keberlanjutan ekonomi & syariah',
        maxScore: 1,
        score2Desc: 'Merekomendasikan Skema B disertai argumen tajam perlindungan saat paceklik & prinsip syariah (bebas riba, bagi risiko adil)',
        score1Desc: 'Memilih Skema B tetapi argumen kurang mendalam',
        score0Desc: 'Tidak ada rekomendasi atau rekomendasi keliru',
      },
    ],
  },
};

const ESSAY_RUBRICS_PAI_XI = {
  32: {
    questionNumber: 32,
    title: 'Integrasi Zikir-Fikir Ulul Albab & Prinsip Etis AI',
    prompt:
      'Berdasarkan Wacana 1, jelaskan bagaimana seorang pelajar Muslim menerapkan sikap ulul albab (perpaduan zikir dan pikir dalam Q.S. Ali \'Imran [3]: 190–191) ketika memanfaatkan kecerdasan buatan (AI) untuk menyelesaikan tugas ilmiah di sekolah! Sertakan minimal 3 (tiga) prinsip etis yang harus dipegang!',
    idealAnswer: [
      'Penerapan sikap ulul albab dalam penggunaan AI memadukan ketajaman nalar kritis (pikir) dengan kesadaran diawasi Allah Swt. (zikir), melalui 3 prinsip etis:',
      '(1) Kejujuran & anti-plagiarisme (AI hanya sebagai alat bantu riset, bukan menyalin mentah);',
      '(2) Tabayyun & verifikasi dalil/fakta ilmiah;',
      '(3) Orientasi kemaslahatan (memanfaatkan teknologi untuk kebaikan dan menjaga privasi data).',
    ],
    alternativeAnswers: [
      'Menjelaskan integrasi zikir-pikir Q.S. Ali \'Imran (3): 190–191 secara utuh serta menguraikan minimal 3 prinsip etis penggunaan AI (kejujuran/anti-plagiarisme, tabayyun fakta/dalil, dan orientasi maslahat/privasi data) memperoleh skor penuh 4.',
    ],
    aspects: [
      {
        aspectName: 'Penjelasan integrasi zikir dan pikir ulul albab (Q.S. Ali \'Imran [3]: 190–191)',
        maxScore: 2,
        score2Desc: 'Menjelaskan integrasi ketajaman nalar ilmiah (pikir) dan kesadaran pengawasan Allah/etika tauhid (zikir) dalam konteks penggunaan AI secara utuh',
        score1Desc: 'Menyebut konsep ulul albab secara singkat atau hanya menyinggung salah satu aspek (zikir atau pikir saja)',
        score0Desc: 'Tidak mengaitkan dengan kandungan Q.S. Ali \'Imran (3): 190–191 atau tidak relevan',
      },
      {
        aspectName: 'Uraian minimal 3 prinsip etis pemanfaatan AI oleh pelajar Muslim',
        maxScore: 2,
        score2Desc: 'Menguraikan minimal 3 prinsip etis penggunaan AI (kejujuran/anti-plagiarisme, tabayyun fakta/dalil, dan orientasi maslahat/privasi data) secara jelas',
        score1Desc: 'Hanya mencantumkan 1–2 prinsip etis yang relevan tanpa uraian memadai',
        score0Desc: 'Tidak mencantumkan prinsip etis penggunaan AI atau salah seluruhnya',
      },
    ],
  },
  33: {
    questionNumber: 33,
    title: 'Keterkaitan Cabang Iman Lisan dan Perbuatan di Sekolah',
    prompt:
      'Berdasarkan Wacana 4 (Q.S. Qaf [50]: 18 dan hadis tentang menyingkirkan duri dari jalan), analisislah keterkaitan antara cabang iman bagian lisan dan cabang iman bagian perbuatan dalam menciptakan budaya sekolah yang aman dan nyaman! Berikan masing-masing 2 (dua) contoh praktik nyata yang dapat Anda lakukan!',
    idealAnswer: [
      'Cabang iman lisan dan perbuatan saling melengkapi: lisan yang terjaga mencegah luka batin/konflik sosial (Q.S. Qaf: 18), sedangkan perbuatan nyata menghilangkan bahaya fisik dan menghadirkan manfaat (hadis menyingkirkan duri).',
      'Contoh lisan: (1) Berkata santun dan tidak melakukan perundungan verbal/ghibah; (2) Menyebarkan informasi terverifikasi dan nasihat baik.',
      'Contoh perbuatan: (1) Menyingkirkan benda tajam/sampah yang menghalangi jalan di sekolah; (2) Bergotong-royong membersihkan musala dan fasilitas kelas.',
    ],
    alternativeAnswers: [
      'Menjelaskan keterkaitan konseptual cabang iman lisan dan perbuatan sesuai dalil Wacana 4 serta memberikan 2 contoh praktik nyata lisan dan 2 contoh perbuatan yang tepat memperoleh skor penuh 4.',
    ],
    aspects: [
      {
        aspectName: 'Analisis keterkaitan konseptual cabang iman lisan (Q.S. Qaf: 18) dan perbuatan (hadis menyingkirkan duri)',
        maxScore: 2,
        score2Desc: 'Menjelaskan secara konseptual bahwa lisan terjaga mencegah konflik sosial/batin dan perbuatan nyata menghadirkan keselamatan fisik sesuai dalil Wacana 4',
        score1Desc: 'Menyebut keterkaitan secara umum tanpa merujuk dalil atau hanya membahas salah satu ranah',
        score0Desc: 'Tidak menganalisis keterkaitan kedua cabang iman atau tidak relevan',
      },
      {
        aspectName: 'Pemberian masing-masing 2 contoh praktik nyata lisan dan 2 contoh perbuatan di sekolah',
        maxScore: 2,
        score2Desc: 'Memberikan tepat >= 2 contoh praktik nyata lisan dan >= 2 contoh perbuatan yang konkret dan relevan di lingkungan sekolah',
        score1Desc: 'Total contoh kurang dari 4 (misal 2–3 contoh) atau hanya mencakup salah satu ranah',
        score0Desc: 'Tidak memberikan contoh praktik nyata yang tepat',
      },
    ],
  },
  34: {
    questionNumber: 34,
    title: 'Audit Rukun & Teks Perbaikan Khotbah Kedua',
    prompt:
      'Berdasarkan Wacana 6, seorang siswa menemukan naskah khotbah Jumat yang pada khotbah pertama sudah memuat hamdalah, selawat Nabi saw., wasiat takwa, dan bacaan Q.S. Al-Isra\' (17): 32, tetapi pada khotbah kedua langsung ditutup dengan salam tanpa membaca hamdalah, selawat, wasiat takwa, maupun doa.\n(a) Jelaskan mengapa khotbah tersebut tidak sah menurut fikih!\n(b) Tuliskan teks perbaikan singkat untuk Khotbah Kedua sehingga seluruh rukun khotbah kedua terpenuhi secara tertib!',
    idealAnswer: [
      '(a) Tidak sah karena rukun hamdalah, selawat Nabi saw., dan wasiat takwa wajib ada pada kedua khotbah, serta doa memohon ampunan bagi kaum mukminin wajib dibaca pada khotbah kedua.',
      '(b) Teks Khotbah Kedua lengkap memuat: Hamdalah (\'Alhamdulillahi rabbil \'alamin\'), Selawat (\'Allahumma shalli wa sallim \'ala Sayyidina Muhammad\'), Wasiat Takwa (\'Ma\'asyiral muslimin rahimakumullah, bertakwalah kepada Allah Swt. dengan sebenar-benar takwa\'), dan Doa bagi Kaum Mukminin (\'Allahummaghfir lil mukminina wal mukminat, wal muslimina wal muslimat... Rabbana atina fid-dunya hasanah wa fil-akhirati hasanah wa qina \'adzaban-nar\').',
    ],
    alternativeAnswers: [
      'Penjelasan ketidakabsahan khotbah kedua sesuai fikih rukun khotbah (bagian a) ditambah teks perbaikan khotbah kedua yang runtut memuat hamdalah, selawat, wasiat takwa, dan doa kaum mukminin (bagian b) memperoleh skor penuh 4.',
    ],
    aspects: [
      {
        aspectName: 'Penjelasan alasan ketidakabsahan khotbah kedua menurut fikih rukun khotbah (bagian a)',
        maxScore: 2,
        score2Desc: 'Menjelaskan dengan tepat bahwa hamdalah, selawat, dan wasiat takwa wajib diulang pada khotbah kedua serta doa kaum mukminin wajib pada khotbah kedua',
        score1Desc: 'Menyebut kurang rukun secara umum tanpa merinci rukun-rukun yang hilang pada khotbah kedua',
        score0Desc: 'Alasan tidak tepat atau kosong',
      },
      {
        aspectName: 'Penyusunan teks perbaikan singkat Khotbah Kedua secara tertib (bagian b)',
        maxScore: 2,
        score2Desc: 'Menyusun teks Khotbah Kedua secara runtut memuat lengkap 4 unsur wajib khotbah kedua: hamdalah, selawat, wasiat takwa, dan doa kaum mukminin',
        score1Desc: 'Menyusun teks Khotbah Kedua namun kurang 1–2 unsur rukun wajib',
        score0Desc: 'Tidak menyusun teks perbaikan atau tidak memenuhi unsur rukun khotbah kedua',
      },
    ],
  },
  35: {
    questionNumber: 35,
    title: 'Perhitungan Nilai Gabungan & Strategi Peningkatan Praktik Mimbar',
    prompt:
      'Berdasarkan data 80 siswa (36 siswa laki-laki dan 44 siswa perempuan) pada Wacana 7 dan Tabel 7:\n(a) Hitunglah nilai akhir terbobot rata-rata peserta didik perempuan (praktik tablig) dan nilai rata-rata gabungan keseluruhan kelas (dari 80 siswa)!\n(b) Komponen penilaian manakah yang memiliki skor rata-rata paling rendah baik pada kelompok laki-laki maupun perempuan, dan tuliskan 2 (dua) strategi latihan agar skor komponen tersebut meningkat!',
    idealAnswer: [
      '(a) Nilai akhir terbobot perempuan = (35%×88) + (25%×84) + (25%×86) + (15%×82) = 30,8 + 21,0 + 21,5 + 12,3 = 85,6. Nilai akhir terbobot laki-laki = 83,6. Rata-rata gabungan kelas (80 siswa) = [(36 × 83,6) + (44 × 85,6)] ÷ 80 = (3.009,6 + 3.766,4) ÷ 80 = 6.776 ÷ 80 = 84,7.',
      '(b) Komponen skor terendah adalah \'Adab mimbar, ketenangan sikap, dan ketepatan durasi\' (80 pada laki-laki dan 82 pada perempuan). Strategi latihan: (1) Latihan simulasi menggunakan pengatur waktu (timer) agar durasi penyampaian tepat; (2) Latihan berbicara di depan kelompok kecil dengan kartu poin inti (cue card) untuk melatih ketenangan dan kontak mata.',
    ],
    alternativeAnswers: [
      'Menghitung tepat nilai terbobot perempuan (85,6) dan rata-rata gabungan kelas (84,7), mengidentifikasi komponen adab mimbar/ketenangan sikap/ketepatan durasi, serta memberikan minimal 2 strategi latihan relevan memperoleh skor penuh 4.',
    ],
    aspects: [
      {
        aspectName: 'Perhitungan nilai terbobot perempuan (85,6) dan rata-rata gabungan 80 siswa (84,7)',
        maxScore: 2,
        score2Desc: 'Menghitung tepat nilai terbobot perempuan = 85,6 dan rata-rata gabungan 80 siswa = 84,7 beserta langkah perhitungannya',
        score1Desc: 'Hanya benar pada salah satu perhitungan (nilai terbobot perempuan atau rata-rata gabungan kelas)',
        score0Desc: 'Kedua perhitungan keliru atau kosong',
      },
      {
        aspectName: 'Identifikasi komponen skor terendah dan 2 strategi latihan peningkatan skor',
        maxScore: 2,
        score2Desc: 'Mengidentifikasi tepat komponen \'Adab mimbar, ketenangan sikap, dan ketepatan durasi\' beserta >= 2 strategi latihan yang konkret dan relevan',
        score1Desc: 'Hanya mengidentifikasi komponen terendah atau hanya memberikan 1 strategi latihan',
        score0Desc: 'Tidak mengidentifikasi komponen terendah maupun strategi latihan yang sesuai',
      },
    ],
  },
};

const ESSAY_RUBRICS_PAI_XII = {
  32: {
    questionNumber: 32,
    title: 'Alokasi Dana ZIS, Rata-Rata Beasiswa & Spirit Q.S. Al-Ma\'un serta Dakwah Nusantara',
    prompt:
      'Cermati data penyaluran dana zakat, infak, dan sedekah (ZIS) Rohis SMA Negeri Bahari Utama sebesar Rp24.000.000,00 pada tabel Wacana 4, kemudian selesaikan secara runtut:\n1) Hitunglah nominal rupiah yang dialokasikan untuk masing-masing dari keempat program penyaluran ZIS tersebut!\n2) Hitunglah rata-rata nominal bantuan beasiswa yang diterima oleh setiap pelajar yatim/piatu!\n3) Jelaskan bagaimana pengelolaan dana ZIS yang menyasar pendidikan anak yatim dan modal usaha keluarga prasejahtera mencerminkan pengamalan Q.S. Al-Ma\'un (107): 1–7 sekaligus meneladani strategi dakwah damai para ulama Nusantara!',
    idealAnswer: [
      '1) Perhitungan nominal tiap program dari total Rp24.000.000,00: Beasiswa yatim/piatu (40%) = Rp9.600.000,00; Modal usaha mikro bergulir (30%) = Rp7.200.000,00; Paket sembako bergizi (20%) = Rp4.800.000,00; Cadangan darurat kesehatan/bencana (10%) = Rp2.400.000,00.',
      '2) Rata-rata beasiswa per pelajar yatim/piatu = Rp9.600.000,00 ÷ 32 pelajar = Rp300.000,00.',
      '3) Analisis Konseptual: Penyaluran ZIS untuk membiayai sekolah anak yatim dan memberdayakan ekonomi keluarga miskin merupakan jawaban nyata atas peringatan Q.S. Al-Ma\'un agar keimanan tidak berhenti pada ritual semata, melainkan membela kaum lemah. Strategi pemberdayaan ekonomi dan pendidikan tanpa kekerasan ini juga melanjutkan metode dakwah para ulama/Wali Songo di Nusantara yang memikat hati masyarakat melalui keteladanan sosial.',
    ],
    alternativeAnswers: [
      'Perhitungan akurat keempat pos alokasi dana ZIS (Rp9,6 juta; Rp7,2 juta; Rp4,8 juta; Rp2,4 juta), rata-rata beasiswa Rp300.000/pelajar, serta penjelasan keterkaitan Q.S. Al-Ma\'un: 1–7 dan dakwah damai ulama Nusantara memperoleh skor penuh 4.',
    ],
    aspects: [
      {
        aspectName: 'Ketepatan perhitungan 4 pos alokasi ZIS dan rata-rata beasiswa (Rp300.000)',
        maxScore: 2,
        score2Desc: 'Menghitung keempat nominal program (Rp9,6 juta; Rp7,2 juta; Rp4,8 juta; Rp2,4 juta) dan rata-rata beasiswa (Rp300.000) dengan tepat',
        score1Desc: 'Hanya benar pada sebagian perhitungan (misal nominal program benar tetapi rata-rata keliru)',
        score0Desc: 'Perhitungan keliru semua atau kosong',
      },
      {
        aspectName: 'Analisis keterkaitan ZIS produktif dengan Q.S. Al-Ma\'un (107): 1–7 & dakwah ulama Nusantara',
        maxScore: 2,
        score2Desc: 'Menjelaskan keterkaitan pengamalan Q.S. Al-Ma\'un (membela yatim/duafa) dan strategi dakwah damai pemberdayaan ulama Nusantara secara mendalam',
        score1Desc: 'Analisis masih singkat atau baru menyentuh salah satu aspek (dalil saja atau sejarah dakwah saja)',
        score0Desc: 'Tidak mengaitkan dengan dalil maupun dakwah Nusantara',
      },
    ],
  },
  33: {
    questionNumber: 33,
    title: 'Persentase Gabungan Diskusi, Rasio Anggaran Nafkah & Keadilan Q.S. An-Nisa: 34',
    prompt:
      'Cermati data forum diskusi pada tabel Wacana 7 dan studi kasus anggaran keluarga berikut, lalu selesaikan secara runtut:\n1) Hitunglah persentase gabungan (dari total 240 siswa) untuk indikator pertama (pemahaman qawwamah) dan indikator kedua (ketaatan dalam perkara ma\'ruf)!\n2) Sebuah keluarga muda memiliki penghasilan bulanan Rp6.000.000,00 dan menyusun alokasi nafkah adil dengan perbandingan kebutuhan pokok : pendidikan & kesehatan anak : tabungan darurat : infak/sedekah orang tua = 5 : 2 : 2 : 1. Hitunglah nominal rupiah untuk masing-masing pos anggaran tersebut!\n3) Jelaskan bagaimana keterbukaan pengelolaan nafkah dan kolaborasi mendidik anak mampu mencegah konflik serta mewujudkan keadilan dalam rumah tangga sesuai Q.S. An-Nisa (4): 34!',
    idealAnswer: [
      '1) Persentase gabungan dari 240 siswa: Indikator 1 (qawwamah) = (108 + 114) ÷ 240 × 100% = 222 ÷ 240 × 100% = 92,5%; Indikator 2 (ketaatan ma\'ruf) = (102 + 108) ÷ 240 × 100% = 210 ÷ 240 × 100% = 87,5%.',
      '2) Alokasi nafkah Rp6.000.000,00 (total rasio = 5 + 2 + 2 + 1 = 10 bagian; 1 bagian = Rp600.000,00): Kebutuhan pokok = Rp3.000.000,00; Pendidikan & kesehatan anak = Rp1.200.000,00; Tabungan darurat = Rp1.200.000,00; Infak/sedekah orang tua = Rp600.000,00.',
      '3) Analisis Keadilan: Keterbukaan nafkah mencegah kecurigaan finansial dan menunjukkan tanggung jawab nyata suami sebagai qawwam, sementara alokasi khusus pendidikan anak dan kolaborasi pengasuhan menegaskan bahwa masa depan anak adalah amanah bersama suami dan istri dalam bingkai mu\'asyarah bil ma\'ruf.',
    ],
    alternativeAnswers: [
      'Perhitungan persentase gabungan (92,5% dan 87,5%) dan pembagian anggaran rasio 5:2:2:1 (Rp3 juta; Rp1,2 juta; Rp1,2 juta; Rp600 ribu) disertai uraian keadilan rumah tangga sesuai Q.S. An-Nisa: 34 mendapat skor penuh 4.',
    ],
    aspects: [
      {
        aspectName: 'Ketepatan hitung persentase gabungan (92,5% & 87,5%) dan alokasi nafkah rasio 5:2:2:1',
        maxScore: 2,
        score2Desc: 'Menghitung kedua persentase gabungan (92,5% dan 87,5%) dan keempat nominal pos anggaran (Rp3 juta, Rp1,2 juta, Rp1,2 juta, Rp600 ribu) secara tepat',
        score1Desc: 'Hanya benar pada perhitungan persentase ATAU nominal anggaran saja',
        score0Desc: 'Perhitungan keliru semua atau kosong',
      },
      {
        aspectName: 'Analisis keterbukaan nafkah & kolaborasi pengasuhan sesuai Q.S. An-Nisa (4): 34',
        maxScore: 2,
        score2Desc: 'Menguraikan analisis keadilan rumah tangga (qawwamah, mu\'asyarah bil ma\'ruf, pencegahan konflik finansial, dan tanggung jawab anak bersama) secara mendalam',
        score1Desc: 'Penjelasan keterkaitan dengan prinsip keadilan dan Q.S. An-Nisa: 34 masih singkat',
        score0Desc: 'Tidak menjelaskan prinsip keadilan rumah tangga secara tepat',
      },
    ],
  },
  34: {
    questionNumber: 34,
    title: 'Rasio Penyelesaian Konseling, Sisa Masa Iddah & Hikmah Q.S. At-Talaq: 1–2',
    prompt:
      'Perhatikan data hasil simulasi \'Klinik Konseling Rumah Tangga\' pada tabel Wacana 8, kemudian selesaikan analisis berikut secara sistematis:\n1) Hitunglah perbandingan (rasio paling sederhana) antara jumlah kasus yang berakhir dengan perpisahan permanen (khulu\' dan fasakh) terhadap jumlah kasus yang tetap utuh pernikahannya (mediasi damai dan rujuk iddah)!\n2) Seorang istri ditalak raj\'i dan menjalani masa iddah selama 3 kali masa suci (quru\') yang berdurasi tepat 90 hari. Apabila suaminya menyadari kekeliruannya dan berniat rujuk pada hari ke-68 setelah jatuhnya talak, berapa hari sisa waktu maksimal yang masih dimiliki suami untuk merujuk istrinya tanpa akad baru?\n3) Jelaskan hikmah disyariatkannya masa iddah dalam Q.S. At-Talaq (65): 1–2 sebagai ruang jeda emosional, lalu usulkan 2 (dua) langkah konseling preventif bagi pasangan muda agar konflik kecil tidak berujung pada talak!',
    idealAnswer: [
      '1) Perbandingan (rasio) perpisahan permanen : pernikahan tetap utuh = (12 + 8) : (55 + 25) = 20 : 80 = 1 : 4.',
      '2) Sisa waktu maksimal untuk rujuk tanpa akad baru = 90 hari - 68 hari = 22 hari.',
      '3) Hikmah Iddah & Langkah Preventif: Selain memastikan kebersihan rahim, masa iddah selama 3 kali suci memberi jeda bagi suami dan istri untuk meredakan emosi sesaat, bermuhasabah, dan membuka jalan rujuk sesuai firman Allah dalam Q.S. At-Talaq (65): 1. Dua langkah preventif: (a) Menerapkan aturan \'pendinginan emosi\' (tidak mengambil keputusan besar saat marah); (b) Melibatkan mediator tepercaya (orang tua bijak atau konselor pernikahan/KUA) ketika komunikasi mengalami kebuntuan.',
    ],
    alternativeAnswers: [
      'Rasio 1 : 4, sisa waktu rujuk 22 hari, penjelasan hikmah masa iddah Q.S. At-Talaq: 1–2, serta 2 langkah konseling preventif yang konkret memperoleh skor penuh 4.',
    ],
    aspects: [
      {
        aspectName: 'Ketepatan rasio kasus (1 : 4) dan sisa hari rujuk masa iddah (22 hari)',
        maxScore: 2,
        score2Desc: 'Menghitung rasio perpisahan permanen : pernikahan utuh (20 : 80 = 1 : 4) dan sisa hari rujuk (90 - 68 = 22 hari) dengan tepat',
        score1Desc: 'Hanya benar pada salah satu perhitungan (rasio ATAU sisa hari)',
        score0Desc: 'Kedua perhitungan keliru atau kosong',
      },
      {
        aspectName: 'Penjelasan hikmah masa iddah (Q.S. At-Talaq: 1–2) & usulan 2 langkah konseling preventif',
        maxScore: 2,
        score2Desc: 'Menjelaskan hikmah iddah berdasarkan Q.S. At-Talaq: 1–2 secara tajam dan mengusulkan 2 langkah konseling preventif yang konkret',
        score1Desc: 'Hikmah iddah sesuai ayat tetapi hanya menyajikan 1 langkah preventif atau langkah masih terlalu umum',
        score0Desc: 'Tidak mengaitkan hikmah iddah dengan Q.S. At-Talaq: 1–2 secara tepat',
      },
    ],
  },
  35: {
    questionNumber: 35,
    title: 'Sintesis Lintas Topik: Moderasi Beragama, Etika Digital & Fikih Munakahat',
    prompt:
      'Bacalah kasus lintas topik Semester Ganjil berikut dengan saksama:\n"Di sebuah grup media sosial warga, beredar pesan berantai provokatif yang menuduh prosesi walimatul urus sebuah keluarga Muslim tidak sah secara agama hanya karena memadukan adat daerah setempat dengan acara akad nikah yang sederhana, disertai potongan video acara yang disebarkan tanpa izin untuk menggunjing tuan rumah."\nAnalisislah kasus tersebut secara terpadu dengan mengintegrasikan 3 (tiga) landasan materi Semester Ganjil (Minggu Ke-1 s.d. Minggu Ke-14) pada Wacana 10:\n1) Perspektif Moderasi Beragama (wasathiyah & tasamuh) dalam menyikapi akulturasi tradisi walimah dengan syariat Islam!\n2) Perspektif Etika Digital & Tabayyun (Q.S. Al-Hujurat [49]: 6 dan 12) dalam menyikapi penyebaran video tanpa izin dan narasi provokatif tersebut!\n3) Perspektif Fikih Munakahat mengenai tolok ukur sah atau tidaknya sebuah pernikahan (rukun nikah) serta adab walimatul urus yang sederhana!',
    idealAnswer: [
      '1) Perspektif Moderasi Beragama (Wasathiyah & Tasamuh): Islam bersikap moderat dan menghargai kearifan lokal/adat daerah dalam acara walimah selama tidak mengandung unsur syirik, maksiat, atau pemborosan (israf). Menuduh tradisi baik sebagai sesat adalah sikap ekstrem yang bertentangan dengan Q.S. Al-Baqarah (2): 143.',
      '2) Perspektif Etika Digital & Tabayyun (Q.S. Al-Hujurat: 6 & 12): Merekam dan menyebarkan potongan video acara pribadi untuk mempermalukan tuan rumah melanggar larangan tajassus dan ghibah (Al-Hujurat: 12). Warga wajib melakukan tabayyun (Al-Hujurat: 6) dengan tidak ikut menyebarkan narasi fitnah yang merusak kehormatan tetangga.',
      '3) Perspektif Fikih Munakahat: Sah atau tidaknya pernikahan ditentukan oleh terpenuhinya 5 rukun dan syarat nikah (calon suami, calon istri, wali sah, 2 saksi adil, dan ijab kabul), bukan oleh kemewahan resepsi. Justru walimatul urus yang sederhana dan bebas pemborosan sangat dianjurkan dalam sunah.',
    ],
    alternativeAnswers: [
      'Analisis terpadu dan argumentatif melalui ketiga perspektif (Moderasi Beragama/Wasathiyah, Etika Digital Q.S. Al-Hujurat: 6 & 12, serta Fikih Munakahat rukun nikah & walimah sederhana) mendapat skor penuh 4.',
    ],
    aspects: [
      {
        aspectName: 'Analisis perspektif Moderasi Beragama (wasathiyah & akulturasi adat) dan Etika Digital (Q.S. Al-Hujurat: 6, 12)',
        maxScore: 2,
        score2Desc: 'Menganalisis perspektif Moderasi Beragama (menghargai adat selama bebas syirik/maksiat) dan Etika Digital/Tabayyun (larangan tajassus/ghibah Al-Hujurat: 12 & wajib tabayyun Al-Hujurat: 6) secara mendalam',
        score1Desc: 'Hanya menguraikan salah satu perspektif secara jelas atau tanpa mencantumkan dalil/konsep kunci',
        score0Desc: 'Kedua perspektif terlewat atau tidak tepat',
      },
      {
        aspectName: 'Analisis perspektif Fikih Munakahat (5 rukun nikah & adab walimatul urus sederhana)',
        maxScore: 2,
        score2Desc: 'Menjelaskan secara komprehensif bahwa keabsahan nikah diukur dari terpenuhinya 5 rukun & syarat nikah (bukan kemewahan resepsi) serta anjuran walimatul urus yang sederhana bebas israf',
        score1Desc: 'Menyebut keabsahan nikah/walimah secara singkat tanpa merinci 5 rukun nikah',
        score0Desc: 'Tidak menguraikan perspektif Fikih Munakahat secara tepat',
      },
    ],
  },
};

const ESSAY_RUBRICS_EKONOMI_X = {
  34: {
    questionNumber: 34,
    title: 'Analisis Pergeseran Penawaran & Keseimbangan Baru Ikan Cakalang',
    prompt:
      'Berdasarkan Stimulus Numerasi 1, lakukan analisis perubahan keseimbangan pasar ikan cakalang saat musim angin barat!\n(a) Susunlah data penawaran baru (Qs\') pada setiap tingkat harga apabila pasokan ikan berkurang 40 kg.\n(b) Tentukan harga keseimbangan baru (Pe\') dan jumlah keseimbangan baru (Qe\') yang terbentuk.\n(c) Jelaskan secara logis mengapa penurunan pasokan ikan saat musim angin barat menyebabkan harga keseimbangan meningkat dan jumlah transaksi berkurang!',
    idealAnswer: [
      '(a) Penawaran baru (Qs\' = Qs − 40 kg): Rp20.000 → 0 kg; Rp25.000 → 20 kg; Rp30.000 → 40 kg; Rp35.000 → 60 kg; Rp40.000 → 80 kg.',
      '(b) Keseimbangan baru tercapai saat Qd = Qs\' = 60 kg pada tingkat harga Pe\' = Rp35.000 per kg (Qe\' = 60 kg).',
      '(c) Ketika pasokan ikan berkurang sementara permintaan masyarakat tetap, terjadi kelangkaan/kelebihan permintaan pada harga lama (Rp30.000: Qd 80 kg > Qs\' 40 kg). Kondisi ini mendorong pembeli bersaing menaikkan harga hingga tercapai keseimbangan baru yang lebih tinggi (Rp35.000), sehingga sebagian konsumen mengurangi pembelian dan jumlah transaksi turun dari 80 kg menjadi 60 kg.',
    ],
    alternativeAnswers: [
      'Menyusun lengkap daftar Qs\' di kelima tingkat harga, menentukan Pe\' = Rp35.000/kg dan Qe\' = 60 kg, serta menjelaskan mekanisme kelebihan permintaan saat harga lama hingga terbentuk keseimbangan baru memperoleh skor penuh 4.',
    ],
    aspects: [
      {
        aspectName: '(a) Penyusunan data penawaran baru (Qs\' = Qs − 40 kg) di seluruh tingkat harga',
        maxScore: 1,
        score2Desc: 'Menyusun lengkap 5 pasangan harga dan Qs\' baru (0, 20, 40, 60, 80 kg) dengan benar',
        score1Desc: 'Hanya menuliskan sebagian perhitungan Qs\'',
        score0Desc: 'Tidak menyusun data Qs\' atau salah seluruhnya',
      },
      {
        aspectName: '(b) Penentuan harga (Pe\' = Rp35.000) dan jumlah keseimbangan baru (Qe\' = 60 kg)',
        maxScore: 1,
        score2Desc: 'Menentukan Pe\' = Rp35.000 per kg dan Qe\' = 60 kg dengan tepat',
        score1Desc: 'Hanya salah satu nilai keseimbangan baru yang tepat',
        score0Desc: 'Tidak menentukan Pe\' dan Qe\' dengan benar',
      },
      {
        aspectName: '(c) Penjelasan logis mekanisme naiknya harga dan turunnya jumlah transaksi',
        maxScore: 2,
        score2Desc: 'Menjelaskan logika kelangkaan/excess demand pada harga lama (Qd 80 > Qs\' 40), persaingan harga naik ke Rp35.000, dan penurunan jumlah transaksi ke 60 kg',
        score1Desc: 'Penjelasan mekanisme pasar masih singkat atau kurang runtut',
        score0Desc: 'Tidak memberikan penjelasan mekanisme pasar yang logis',
      },
    ],
  },
  35: {
    questionNumber: 35,
    title: 'Evaluasi Rasio Cicilan, Kelayakan 30% & Rekomendasi Pembiayaan Modal Melaut',
    prompt:
      'Berdasarkan Stimulus Numerasi 2, bantulah Pak Hasan mengevaluasi dan memilih produk pembiayaan yang paling tepat!\n(a) Hitunglah persentase rasio cicilan bulanan terhadap pendapatan bersih Pak Hasan (Rp4.000.000/bulan) untuk ketiga alternatif pembiayaan.\n(b) Bandingkan ketiga rasio tersebut dengan batas sehat maksimal 30% dan tentukan produk mana yang paling direkomendasikan bagi Pak Hasan.\n(c) Tuliskan minimal 2 (dua) alasan finansial dan legalitas mengapa Pak Hasan harus menghindari pinjaman dari Rentenir/Pengijon!',
    idealAnswer: [
      '(a) Rasio cicilan bulanan: KUR Mikro = (Rp1.060.000 ÷ Rp4.000.000) × 100% = 26,5%; Koperasi Nelayan = (Rp1.120.000 ÷ Rp4.000.000) × 100% = 28,0%; Rentenir/Pengijon = (Rp1.600.000 ÷ Rp4.000.000) × 100% = 40,0%.',
      '(b) KUR Mikro (26,5%) dan Koperasi Nelayan (28,0%) berada di bawah batas sehat 30%, sedangkan Rentenir (40,0%) melampaui batas sehat. Produk paling direkomendasikan adalah KUR Mikro karena rasio cicilan paling rendah, bunga paling ringan (6%/tahun), dan legal diawasi OJK.',
      '(c) Alasan menghindari Rentenir/Pengijon (minimal 2): (1) Rasio cicilan 40% melampaui batas sehat 30% sehingga mengancam kebutuhan pokok keluarga; (2) Total bunga sangat tinggi (Rp7.200.000 atau 60%/tahun), lebih mahal Rp6.480.000 dibanding KUR Mikro; (3) Berstatus informal/ilegal dan tidak diawasi OJK; (4) Sering disertai ikatan penjualan hasil tangkapan di bawah harga pasar.',
    ],
    alternativeAnswers: [
      'Menghitung tepat ketiga rasio (26,5%; 28,0%; 40,0%), membandingkan dengan batas 30% dan merekomendasikan KUR Mikro, serta menuliskan minimal 2 alasan finansial dan legalitas menghindari rentenir memperoleh skor penuh 4.',
    ],
    aspects: [
      {
        aspectName: '(a) Perhitungan persentase rasio cicilan ketiga alternatif (26,5%; 28,0%; 40,0%)',
        maxScore: 1,
        score2Desc: 'Menghitung tepat ketiga rasio cicilan: KUR Mikro 26,5%, Koperasi 28,0%, dan Rentenir 40,0%',
        score1Desc: 'Hanya benar pada sebagian perhitungan rasio',
        score0Desc: 'Perhitungan rasio salah semua atau kosong',
      },
      {
        aspectName: '(b) Perbandingan dengan batas sehat 30% dan rekomendasi produk KUR Mikro',
        maxScore: 1,
        score2Desc: 'Membandingkan ketiga rasio terhadap batas 30% secara tepat dan merekomendasikan KUR Mikro dengan alasan kuat',
        score1Desc: 'Memilih KUR Mikro tanpa perbandingan eksplisit batas 30%',
        score0Desc: 'Tidak membandingkan atau rekomendasi keliru',
      },
      {
        aspectName: '(c) Minimal 2 alasan finansial & legalitas menghindari Rentenir/Pengijon',
        maxScore: 2,
        score2Desc: 'Menuliskan >= 2 alasan finansial (beban bunga 60%/tahun, rasio 40% > 30%, ikatan jual ikan murah) dan legalitas (ilegal/tanpa pengawasan OJK) secara tepat',
        score1Desc: 'Hanya menuliskan 1 alasan relevan atau hanya aspek finansial tanpa legalitas',
        score0Desc: 'Tidak menuliskan alasan relevan',
      },
    ],
  },
};

const ESSAY_RUBRICS_FISIKA_X = {
  32: {
    questionNumber: 32,
    title: 'Satuan Baku, Satuan Tidak Baku, dan Alat Ukur SI (Pasar Ikan)',
    prompt:
      'Di pasar ikan, pedagang A dan B mengukur ikan memakai jengkal tangannya masing-masing sehingga hasilnya berbeda dan diprotes pembeli. Siswa menyarankan memakai mistar dan timbangan. (a) Jelaskan dua alasan mengapa jengkal tidak layak digunakan sebagai satuan baku. (b) Tuliskan satuan SI dan satu alat ukur yang sesuai untuk mengukur (i) panjang ikan dan (ii) massa ikan.',
    idealAnswer: [
      'a. (1) Panjang jengkal berbeda-beda untuk setiap orang sehingga hasil ukur tidak sama. (2) Jengkal tidak tetap dan tidak dapat dibandingkan atau diverifikasi oleh orang lain.',
      'b. (i) Panjang: meter (m), alat: mistar/meteran. (ii) Massa: kilogram (kg), alat: timbangan/neraca.',
    ],
    alternativeAnswers: [
      'Alasan setara seperti jengkal bergantung postur/usia dan tidak berstandar internasional diterima; alat ukur timbangan pasar/neraca digital terkalibrasi diterima.',
    ],
    aspects: [
      {
        aspectName: 'a. Alasan jengkal tidak baku',
        maxScore: 2,
        score2Desc: 'Dua alasan tepat dan ilmiah (berbeda tiap orang sehingga hasil tidak sama, serta tidak tetap/tidak dapat dibandingkan atau diverifikasi)',
        score1Desc: 'Satu alasan tepat',
        score0Desc: 'Tidak ada alasan tepat/kosong',
      },
      {
        aspectName: 'b(i). Satuan SI dan alat ukur panjang',
        maxScore: 2,
        score2Desc: 'Satuan SI meter (m) dan alat ukur mistar/meteran tepat',
        score1Desc: 'Salah satu benar (satuan atau alat ukur saja)',
        score0Desc: 'Tidak tepat/kosong',
      },
      {
        aspectName: 'b(ii). Satuan SI dan alat ukur massa',
        maxScore: 2,
        score2Desc: 'Satuan SI kilogram (kg) dan alat ukur timbangan/neraca tepat',
        score1Desc: 'Salah satu benar (satuan atau alat ukur saja)',
        score0Desc: 'Tidak tepat/kosong',
      },
    ],
  },
  33: {
    questionNumber: 33,
    title: 'Gerak Jatuh Bebas dan Pengaruh Hambatan Udara (Jembatan vs Bulan)',
    prompt:
      'Bayu menjatuhkan batu dan selembar daun kering bersamaan dari atas jembatan; batu tiba lebih dahulu. Kamila mengingat astronot di Bulan (tanpa atmosfer) menjatuhkan palu dan bulu burung bersamaan dan keduanya menyentuh permukaan Bulan bersamaan. (a) Jelaskan mengapa batu dan daun kering tidak tiba bersamaan di jembatan. (b) Jelaskan mengapa palu dan bulu burung tiba bersamaan di Bulan.',
    idealAnswer: [
      'a. Daun memiliki luas permukaan lebar dan ringan sehingga hambatan udara pada daun besar dan memperlambat jatuhnya. Pada batu, hambatan udara relatif kecil sehingga batu jatuh hampir bebas dan tiba lebih dahulu.',
      'b. Di Bulan tidak ada atmosfer sehingga tidak ada hambatan udara. Kedua benda hanya dipengaruhi gravitasi dan jatuh dengan percepatan yang sama, sehingga tiba bersamaan.',
    ],
    alternativeAnswers: [
      'Penjelasan yang menyebut perbandingan gaya hambat udara vs berat dan gerak jatuh bebas pada ruang hampa dengan percepatan gravitasi sama diterima penuh.',
    ],
    aspects: [
      {
        aspectName: 'a. Penyebab di jembatan',
        maxScore: 2,
        score2Desc: 'Menyebut hambatan udara pada daun lebih besar (luas permukaan/ringan) dan pada batu relatif kecil sehingga batu tiba lebih dahulu',
        score1Desc: 'Menyebut daun ringan tanpa kaitan lengkap dengan hambatan udara',
        score0Desc: 'Penjelasan salah/kosong',
      },
      {
        aspectName: 'b(i). Ketiadaan atmosfer/hambatan udara di Bulan',
        maxScore: 2,
        score2Desc: 'Menyebut di Bulan tidak ada atmosfer sehingga tidak ada hambatan udara',
        score1Desc: 'Menyebut Bulan hampa udara tetapi kurang jelas kaitannya dengan hambatan udara',
        score0Desc: 'Penjelasan salah/kosong',
      },
      {
        aspectName: 'b(ii). Percepatan jatuh sama di Bulan',
        maxScore: 2,
        score2Desc: 'Menyebut kedua benda hanya dipengaruhi gravitasi dengan percepatan jatuh sama sehingga tiba bersamaan',
        score1Desc: 'Menyebut tiba bersamaan tanpa kaitan percepatan gravitasi yang sama',
        score0Desc: 'Penjelasan salah/kosong',
      },
    ],
  },
  34: {
    questionNumber: 34,
    title: 'Menghitung Kecepatan Akhir Sepeda Motor pada GLBB',
    prompt:
      'Sebuah sepeda motor bergerak dengan kecepatan awal v0 = 10 m/s dan mengalami percepatan tetap a = 3 m/s² selama t = 4 s. Tentukan kecepatan akhir dari sepeda motor tersebut!',
    idealAnswer: [
      'Diketahui: v0 = 10 m/s, a = 3 m/s², t = 4 s',
      'v_t = v0 + a.t = 10 + 3 x 4 = 10 + 12 = 22 m/s',
    ],
    alternativeAnswers: [
      'Pertambahan kecepatan dv = 3 x 4 = 12 m/s sehingga v_t = 10 + 12 = 22 m/s diterima penuh.',
    ],
    aspects: [
      {
        aspectName: 'Identifikasi diketahui dan rumus GLBB',
        maxScore: 2,
        score2Desc: 'Menuliskan v0 = 10 m/s, a = 3 m/s², t = 4 s dan rumus v_t = v0 + a.t dengan tepat',
        score1Desc: 'Hanya menuliskan sebagian diketahui atau rumus tanpa keterangan satuan',
        score0Desc: 'Salah/kosong',
      },
      {
        aspectName: 'Langkah pengerjaan berurutan',
        maxScore: 2,
        score2Desc: 'Pengerjaan berurutan sesuai kaidah penyelesaian soal: v_t = 10 + 3 x 4 = 10 + 12',
        score1Desc: 'Dikerjakan langsung penyelesaian tanpa langkah substitusi runtut',
        score0Desc: 'Salah/kosong',
      },
      {
        aspectName: 'Kecepatan akhir (v_t)',
        maxScore: 2,
        score2Desc: 'Kecepatan akhir (v_t) = 22 m/s benar disertai satuan tepat',
        score1Desc: 'Salah satu satuan benar atau hasil 22 benar tanpa satuan/langkah',
        score0Desc: 'Salah/kosong',
      },
    ],
  },
  35: {
    questionNumber: 35,
    title: 'Kecepatan Akhir dan Jarak Tempuh Mobil Balap (GLBB)',
    prompt:
      'Sebuah mobil balap mula-mula melaju 15 m/s lalu dipercepat tetap a = 2 m/s² selama t = 10 s. Hitunglah: (a) kecepatan akhir mobil setelah dipercepat selama 10 s; (b) jarak yang ditempuh mobil selama proses percepatan tersebut!',
    idealAnswer: [
      'Diketahui: v0 = 15 m/s, a = 2 m/s², t = 10 s',
      'a. v_t = v0 + a.t = 15 + 2 x 10 = 35 m/s',
      'b. s = v0.t + 1/2.a.t² = 15 x 10 + 1/2 x 2 x 10² = 150 + 100 = 250 m',
    ],
    alternativeAnswers: [
      'Untuk (b), cara alternatif memakai s = (v_t² - v0²)/(2a) = (35² - 15²)/4 = 250 m atau s = 1/2(v0 + v_t).t = 250 m diterima penuh.',
    ],
    aspects: [
      {
        aspectName: 'Identifikasi diketahui dan rumus GLBB',
        maxScore: 2,
        score2Desc: 'Menuliskan v0 = 15 m/s, a = 2 m/s², t = 10 s serta rumus v_t = v0 + a.t dan s = v0.t + 1/2.a.t² (atau ekuivalennya)',
        score1Desc: 'Hanya menuliskan sebagian diketahui atau salah satu rumus saja',
        score0Desc: 'Salah/kosong',
      },
      {
        aspectName: 'a. Kecepatan akhir',
        maxScore: 2,
        score2Desc: 'Kecepatan akhir = 35 m/s benar disertai langkah dan satuan',
        score1Desc: 'Hasil benar tanpa langkah/satuan atau langkah benar hasil keliru',
        score0Desc: 'Salah/kosong',
      },
      {
        aspectName: 'b. Jarak',
        maxScore: 2,
        score2Desc: '250 m benar dengan model persamaan tepat, langkah runtut, dan satuan m',
        score1Desc: 'Model benar tetapi hasil keliru (termasuk penskoran konsekuen bila terbawa hasil poin a), atau hasil benar tanpa model',
        score0Desc: 'Salah/kosong',
      },
    ],
  },
};

const ESSAY_RUBRICS_KKA_X = {
  23: {
    questionNumber: 23,
    title: 'Evaluasi Pilihan Platform Iklan Berdasarkan Data (TP 1.4)',
    prompt:
      'Anggaran iklan Rp600.000 pada satu platform saja. Data keterlibatan: A = 640/8.000 (8%), B = 150/5.000 (3%), C = 180/1.200 (15%). Biaya per 1.000 tambahan jangkauan & batas: A = Rp40.000 (batas 20.000), B = Rp30.000 (batas 20.000), C = Rp20.000 (batas 5.000). Tentukan platform yang sebaiknya dipilih agar tambahan interaksi terbanyak beserta perkiraan jumlahnya dan simpulkan hasilnya.',
    idealAnswer: [
      'Tingkat keterlibatan: A = 8%, B = 3%, C = 15%.',
      'Tambahan jangkauan dari anggaran Rp600.000: A = 15.000 orang, B = 20.000 orang, C = 30.000 orang sebelum batas.',
      'Menerapkan batas tambahan jangkauan: C dibatasi menjadi 5.000 orang (A tetap 15.000, B tepat 20.000).',
      'Tambahan interaksi: A = 15.000 x 8% = 1.200; B = 20.000 x 3% = 600; C = 5.000 x 15% = 750.',
      'Kesimpulan: Pilih Platform A dengan perkiraan tambahan 1.200 interaksi (1.200 > 750 > 600).',
    ],
    alternativeAnswers: [
      'Cara alternatif memakai biaya per interaksi tetap diterima selama menerapkan batas 5.000 jangkauan pada Platform C dan menghasilkan A = 1.200, B = 600, C = 750 interaksi.',
    ],
    aspects: [
      {
        aspectName: 'Menghitung tambahan jangkauan dari anggaran untuk setiap platform',
        maxScore: 2,
        score2Desc: 'Menghitung tepat tambahan jangkauan ketiga platform (A = 15.000; B = 20.000; C = 30.000 sebelum batas) dengan langkah jelas',
        score1Desc: 'Sebagian perhitungan jangkauan benar atau benar tanpa langkah perhitungan',
        score0Desc: 'Tidak menghitung atau seluruh perhitungan jangkauan salah',
      },
      {
        aspectName: 'Menerapkan batas tambahan jangkauan',
        maxScore: 2,
        score2Desc: 'Menerapkan batas tambahan jangkauan dengan tepat, khususnya membatasi Platform C menjadi 5.000 orang',
        score1Desc: 'Menyadari adanya batas jangkauan tetapi penerapannya kurang tepat/lengkap',
        score0Desc: 'Tidak menerapkan batas jangkauan (misalnya memakai 30.000 untuk Platform C)',
      },
      {
        aspectName: 'Menghitung tambahan interaksi setiap platform',
        maxScore: 2,
        score2Desc: 'Menghitung tepat tambahan interaksi ketiga platform: A = 1.200, B = 600, dan C = 750 interaksi',
        score1Desc: 'Hanya 1–2 platform benar atau metode benar namun terbawa kesalahan jangkauan sebelumnya',
        score0Desc: 'Seluruh perhitungan tambahan interaksi salah atau kosong',
      },
      {
        aspectName: 'Membandingkan dan menyimpulkan platform A dengan 1.200 interaksi',
        maxScore: 2,
        score2Desc: 'Membandingkan hasil (1.200 > 750 > 600) dan menyimpulkan Platform A dengan perkiraan tambahan 1.200 interaksi',
        score1Desc: 'Menyebut Platform A benar tanpa perbandingan atau tanpa jumlah 1.200 interaksi',
        score0Desc: 'Kesimpulan salah atau kosong',
      },
    ],
  },
  27: {
    questionNumber: 27,
    title: 'Penurunan Persentase Keluhan Audio dan Efektivitas Revisi (TP 1.5)',
    prompt:
      'Responden yang mengeluhkan narasi sulit didengar: sebelum revisi 26 dari 40 siswa (skor audio 2,5), sesudah revisi 9 dari 40 siswa (skor audio 4,0). Hitunglah penurunan persentase responden yang mengeluhkan narasi sulit didengar setelah revisi audio, lalu simpulkan efektivitas revisi tersebut.',
    idealAnswer: [
      'Persentase sebelum revisi = 26 / 40 x 100% = 65%.',
      'Persentase sesudah revisi = 9 / 40 x 100% = 22,5%.',
      'Penurunan persentase = 65% - 22,5% = 42,5 poin persentase.',
      'Interpretasi: revisi audio efektif karena keluhan turun besar dan skor audio naik dari 2,5 menjadi 4,0, tetapi masih ada 22,5% responden mengeluh sehingga perbaikan lanjutan perlu dipertimbangkan.',
    ],
    alternativeAnswers: [
      'Dapat menghitung selisih (26 - 9) / 40 x 100% = 42,5 poin persentase selain mencantumkan 65% dan 22,5%. Tambahan informasi penurunan relatif (~65,4%) dapat diterima sebagai pelengkap.',
    ],
    aspects: [
      {
        aspectName: 'Menghitung persentase sebelum revisi (65%)',
        maxScore: 2,
        score2Desc: 'Menuliskan langkah dan hasil tepat: 26 ÷ 40 × 100% = 65%',
        score1Desc: 'Hasil 65% benar tanpa langkah, atau langkah benar namun keliru hitung',
        score0Desc: 'Salah atau kosong',
      },
      {
        aspectName: 'Menghitung persentase sesudah revisi (22,5%)',
        maxScore: 2,
        score2Desc: 'Menuliskan langkah dan hasil tepat: 9 ÷ 40 × 100% = 22,5%',
        score1Desc: 'Hasil 22,5% benar tanpa langkah, atau langkah benar namun keliru hitung',
        score0Desc: 'Salah atau kosong',
      },
      {
        aspectName: 'Menghitung penurunan persentase (42,5 poin persentase)',
        maxScore: 2,
        score2Desc: 'Menghitung selisih dengan tepat: 65% − 22,5% = 42,5 poin persentase',
        score1Desc: 'Metode pengurangan benar namun terbawa angka salah dari langkah sebelumnya, atau tanpa langkah',
        score0Desc: 'Salah atau kosong',
      },
      {
        aspectName: 'Menginterpretasi efektivitas revisi secara seimbang',
        maxScore: 2,
        score2Desc: 'Menyimpulkan revisi efektif (turun besar / skor naik 2,5 ke 4,0), tetapi masih ada 22,5% keluhan sehingga perlu perbaikan lanjutan',
        score1Desc: 'Menyimpulkan revisi efektif tanpa menyinggung sisa 22,5% keluhan / perlunya perbaikan lanjutan',
        score0Desc: 'Interpretasi salah atau kosong',
      },
    ],
  },
  31: {
    questionNumber: 31,
    title: 'Langkah Perbaikan Bias Sistem KA Bantuan Nelayan (TP 2.4)',
    prompt:
      'Sistem KA mempercepat proses dari 10 hari menjadi 1 hari. Data: perahu bermotor 150/200 disetujui (75%), perahu tanpa motor 30/100 disetujui (30%), sedangkan kelayakan sebenarnya sekitar 70% pada kedua kelompok. Tentukan satu langkah perbaikan yang paling tepat sebelum sistem digunakan kembali, lalu jelaskan alasannya berdasarkan data dan konsekuensi penggunaan KA.',
    idealAnswer: [
      'Langkah paling tepat: melakukan audit kewajaran (bias) terhadap data latih dan hasil keputusan sistem, disertai peninjauan oleh manusia terhadap pengajuan yang ditolak, terutama pada kelompok perahu tanpa motor.',
      'Alasan berbasis data: sistem menyetujui 75% pengajuan perahu bermotor tetapi hanya 30% perahu tanpa motor, padahal kelayakan sebenarnya sekitar 70% pada kedua kelompok.',
      'Konsekuensi: tanpa perbaikan, bantuan tidak tepat sasaran, merugikan nelayan layak, menimbulkan ketidakadilan, dan menurunkan kepercayaan masyarakat.',
      'Pertimbangan manfaat: sistem mempercepat proses dari 10 hari menjadi 1 hari, sehingga tidak perlu dibuang seluruhnya melainkan diperbaiki dan diawasi.',
    ],
    alternativeAnswers: [
      'Menyeimbangkan atau memperbaiki data latih, menetapkan batas kewajaran antarkelompok, atau menyediakan mekanisme keberatan yang ditinjau manusia selama didukung alasan berbasis data.',
    ],
    aspects: [
      {
        aspectName: 'Menyebutkan satu langkah perbaikan yang relevan',
        maxScore: 2,
        score2Desc: 'Menyebutkan satu langkah perbaikan yang relevan dan konkret (audit bias dan/atau peninjauan manusia)',
        score1Desc: 'Menyebutkan perbaikan yang masih umum/kurang spesifik',
        score0Desc: 'Tidak menyebutkan langkah perbaikan atau tidak relevan',
      },
      {
        aspectName: 'Memberi alasan berbasis data (75% dan 30% vs 70%)',
        maxScore: 2,
        score2Desc: 'Membandingkan data 75% (bermotor) dan 30% (tanpa motor) terhadap kelayakan sebenarnya 70%',
        score1Desc: 'Menyebut sebagian data tanpa perbandingan lengkap dengan 70%',
        score0Desc: 'Tidak menggunakan data stimulus atau angka keliru',
      },
      {
        aspectName: 'Menjelaskan konsekuensi penggunaan KA',
        maxScore: 2,
        score2Desc: 'Menjelaskan konsekuensi (ketidakadilan, bantuan tidak tepat sasaran, merugikan nelayan layak, atau menurunnya kepercayaan)',
        score1Desc: 'Menyebut konsekuensi secara singkat/kurang jelas',
        score0Desc: 'Tidak menjelaskan konsekuensi atau kosong',
      },
      {
        aspectName: 'Mempertimbangkan manfaat sistem dan kesimpulan seimbang',
        maxScore: 2,
        score2Desc: 'Mempertimbangkan manfaat kecepatan (10 hari ke 1 hari) dan menyimpulkan secara seimbang bahwa sistem diperbaiki dan diawasi',
        score1Desc: 'Menyimpulkan tanpa mempertimbangkan manfaat kecepatan secara eksplisit',
        score0Desc: 'Kesimpulan tidak seimbang/ekstrem atau kosong',
      },
    ],
  },
  35: {
    questionNumber: 35,
    title: 'Membandingkan Model KA Deteksi Bercak Daun Jagung (TP 2.5)',
    prompt:
      'Model A (200 foto; 80 bercak, 120 sehat): TP=70, FN=10, FP=20, TN=100. Model B: TP=76, FN=4, FP=40, TN=80. Penyuluh ingin agar daun bercak sebisa mungkin tidak terlewatkan. Tentukan model yang lebih sesuai, tuliskan perhitungan akurasi dan recall kedua model, serta simpulkan keputusanmu.',
    idealAnswer: [
      'Model A: akurasi = (70 + 100) / 200 x 100% = 85%; recall = 70 / 80 x 100% = 87,5%.',
      'Model B: akurasi = (76 + 80) / 200 x 100% = 78%; recall = 76 / 80 x 100% = 95%.',
      'Tujuan penyuluh tidak melewatkan daun bercak menuntut recall setinggi mungkin, sehingga Model B lebih sesuai (95% vs 87,5%).',
      'Konsekuensi (trade-off): akurasi Model B lebih rendah (78% vs 85%) dan peringatan keliru pada daun sehat lebih banyak (40 vs 20 foto).',
      'Kesimpulan seimbang: pilih Model B disertai penjelasan (XAI) dan pemeriksaan ulang oleh manusia pada daun yang ditandai bercak.',
    ],
    alternativeAnswers: [
      'Dapat melengkapi dengan perbandingan bercak terlewat (Model B 4 foto vs Model A 10 foto) selama akurasi dan recall kedua model tetap dihitung.',
    ],
    aspects: [
      {
        aspectName: 'Menghitung akurasi Model A (85%) dan Model B (78%)',
        maxScore: 2,
        score2Desc: 'Menghitung tepat akurasi Model A = 85% dan Model B = 78% disertai langkah',
        score1Desc: 'Salah satu model benar, atau hasil benar tanpa langkah perhitungan',
        score0Desc: 'Keduanya salah atau kosong',
      },
      {
        aspectName: 'Menghitung recall Model A (87,5%) dan Model B (95%)',
        maxScore: 2,
        score2Desc: 'Menghitung tepat recall Model A = 87,5% dan Model B = 95% disertai langkah',
        score1Desc: 'Salah satu model benar, atau hasil benar tanpa langkah perhitungan',
        score0Desc: 'Keduanya salah atau kosong',
      },
      {
        aspectName: 'Menghubungkan tujuan dengan recall dan memilih Model B',
        maxScore: 2,
        score2Desc: 'Menghubungkan tujuan (tidak melewatkan daun bercak) dengan recall dan memilih Model B',
        score1Desc: 'Memilih Model B tetapi alasan keterkaitan dengan recall kurang jelas',
        score0Desc: 'Memilih model yang salah atau tanpa pilihan',
      },
      {
        aspectName: 'Menjelaskan konsekuensi pilihan dan kesimpulan seimbang',
        maxScore: 2,
        score2Desc: 'Menjelaskan konsekuensi (akurasi lebih rendah dan lebih banyak peringatan keliru 40 vs 20 foto) serta kesimpulan seimbang',
        score1Desc: 'Menyebut sebagian konsekuensi tanpa kesimpulan seimbang',
        score0Desc: 'Tidak menjelaskan konsekuensi atau kosong',
      },
    ],
  },
};

const ESSAY_RUBRICS_BING_X = {
  32: {
    topic: 'Translating Formal Email Closing',
    prompt:
      'Email from Alya to Mr. Daud (closing part): "Thank you for your kind consideration. I look forward to hearing from you. Yours sincerely, Alya." Write the meaning of the sentence "I look forward to hearing from you." in Indonesian. (Catatan: petunjuk soal meminta SATU jawaban singkat dalam bahasa Indonesia.)',
    idealAnswer: [
      'Saya menantikan kabar/balasan dari Anda.',
      'Atau: Saya berharap segera mendengar kabar dari Anda.',
    ],
    alternativeAnswers: [
      'Terjemahan lain diterima penuh selama maknanya menyatakan harapan atau penantian akan kabar/balasan dari lawan bicara (mis. "Saya sangat menantikan balasan dari Bapak/Ibu").',
    ],
    aspects: [
      {
        aspectName: 'A. Ketepatan makna terjemahan',
        maxScore: 4,
        score2Desc:
          'Makna tepat menyatakan harapan/penantian akan kabar atau balasan dari lawan bicara (mis. "Saya menantikan kabar/balasan dari Anda" atau "Saya berharap segera mendengar kabar dari Anda").',
        score1Desc:
          'Makna sebagian tepat namun kurang lengkap (mis. hanya menyebut menunggu/mendengar tanpa konteks kabar/balasan).',
        score0Desc: 'Terjemahan salah makna atau kosong.',
      },
      {
        aspectName: 'B. Kesesuaian bahasa Indonesia & kesantunan',
        maxScore: 4,
        score2Desc:
          'Bahasa Indonesia alami, jelas, baku, dan sopan sesuai konteks email formal (jawaban satu kalimat singkat yang tepat mendapat skor penuh 4).',
        score1Desc:
          'Dapat dipahami tetapi struktur kaku/harfiah atau kurang formal (mis. memakai "kamu").',
        score0Desc: 'Tidak dapat dipahami atau kosong.',
      },
    ],
  },
  33: {
    topic: 'Translating Opinion Phrase',
    prompt:
      'Student Forum: "As far as I\'m concerned, students should be allowed to bring phones to school." Write the meaning of the phrase "As far as I\'m concerned" in Indonesian. (Catatan: petunjuk soal meminta SATU jawaban singkat dalam bahasa Indonesia.)',
    idealAnswer: [
      'Menurut saya',
      'Atau: Sejauh yang saya pikirkan / Sejauh menyangkut pendapat saya.',
    ],
    alternativeAnswers: [
      'Jawaban singkat lain diterima penuh selama maknanya menyatakan "menurut pendapat saya" (mis. "Sejauh yang saya ketahui/perhatikan", "Bagi saya").',
    ],
    aspects: [
      {
        aspectName: 'A. Ketepatan makna frasa',
        maxScore: 4,
        score2Desc:
          'Tepat menyatakan ungkapan pendapat pribadi ("Menurut saya" / "Sejauh yang saya pikirkan" / "Sejauh menyangkut pendapat saya").',
        score1Desc: 'Makna mendekati namun kurang akurat atau terlalu sempit.',
        score0Desc: 'Terjemahan salah makna atau kosong.',
      },
      {
        aspectName: 'B. Kejelasan & kealamian bahasa Indonesia',
        maxScore: 4,
        score2Desc:
          'Frasa bahasa Indonesia ringkas, jelas, dan alami (jawaban singkat seperti "Menurut saya" mendapat skor penuh 4).',
        score1Desc: 'Terjemahan terlalu harfiah/kaku namun inti masih dapat dipahami.',
        score0Desc: 'Tidak dapat dipahami atau kosong.',
      },
    ],
  },
  34: {
    topic: 'Difference from Line Chart',
    prompt:
      'Line chart Participants in the English Corner (Weeks 1–6): Week 1 = 12, Week 2 = 15, Week 3 = 18, Week 4 = 17, Week 5 = 22, Week 6 = 26. Based on the chart, how many more participants joined the English Corner in Week 6 than in Week 1? (Catatan: petunjuk soal meminta jawaban singkat berupa hasil akhir beserta satuannya.)',
    idealAnswer: [
      '14 peserta.',
      'Penyelesaian: Minggu 6 = 26 peserta dan Minggu 1 = 12 peserta, sehingga selisihnya 26 − 12 = 14 peserta.',
    ],
    alternativeAnswers: [
      'Jawaban singkat "14 peserta" / "14 participants" / "14 siswa" / "14 orang" mendapat skor penuh (8/8). Jawaban "14" tanpa satuan mendapat skor penuh pada aspek A (4) dan skor parsial pada aspek B (2).',
    ],
    aspects: [
      {
        aspectName: 'A. Ketepatan nilai numerik selisih (14)',
        maxScore: 4,
        score2Desc:
          'Nilai akhir tepat 14 (26 − 12 = 14); jawaban singkat tanpa langkah tetap mendapat skor penuh 4 sesuai petunjuk soal.',
        score1Desc:
          'Membaca data Minggu 6 (26) atau Minggu 1 (12) dengan benar tetapi keliru menghitung selisih.',
        score0Desc: 'Nilai salah atau kosong.',
      },
      {
        aspectName: 'B. Kelengkapan satuan & penulisan hasil akhir',
        maxScore: 4,
        score2Desc:
          'Menyertakan satuan yang tepat ("14 peserta", "14 participants", "14 siswa", atau "14 orang").',
        score1Desc:
          'Menuliskan angka "14" yang benar tanpa satuan (beri skor 2 dari 4 sesuai pedoman parsial aspek B).',
        score0Desc: 'Kosong atau angka dan satuan keduanya keliru.',
      },
    ],
  },
  35: {
    topic: 'Percentage & Budget Calculation',
    prompt:
      'Class X-1 has 30 students. Each student pays Rp10,000 to buy a gift for Nadia, who won a speech contest. The class uses half (50%) of the money to buy the gift, and the rest is used for a card and decoration. How much money is used to buy the gift? (Catatan: petunjuk soal meminta jawaban singkat berupa hasil akhir beserta satuan mata uangnya.)',
    idealAnswer: [
      'Rp150.000.',
      'Penyelesaian: Uang terkumpul = 30 × Rp10.000 = Rp300.000. Dana hadiah = 50% × Rp300.000 = Rp150.000.',
    ],
    alternativeAnswers: [
      'Jawaban singkat "Rp150.000" / "Rp 150.000" / "Rp150,000" / "150.000 rupiah" mendapat skor penuh (8/8). Jawaban "150.000" tanpa "Rp"/rupiah mendapat skor penuh pada aspek A (4) dan skor parsial pada aspek B (2).',
    ],
    aspects: [
      {
        aspectName: 'A. Ketepatan nilai numerik dana hadiah (150.000)',
        maxScore: 4,
        score2Desc:
          'Nilai akhir tepat 150.000 (50% × 30 × 10.000 = 150.000); jawaban singkat tanpa langkah tetap mendapat skor penuh 4 sesuai petunjuk soal.',
        score1Desc:
          'Menghitung total uang terkumpul Rp300.000 dengan benar tetapi belum mengambil 50%, atau metode benar namun salah hitung kecil.',
        score0Desc: 'Nilai salah atau kosong.',
      },
      {
        aspectName: 'B. Kelengkapan satuan mata uang (Rp)',
        maxScore: 4,
        score2Desc:
          'Menyertakan satuan mata uang dengan jelas ("Rp150.000", "Rp 150.000", "Rp150,000", atau "150.000 rupiah").',
        score1Desc:
          'Menuliskan "150.000" yang benar tanpa "Rp"/rupiah (beri skor 2 dari 4 sesuai pedoman parsial aspek B).',
        score0Desc: 'Kosong atau angka dan satuan keduanya keliru.',
      },
    ],
  },
};

const ESSAY_RUBRICS_BING_XI = {
  5: {
    questionNumber: 5,
    title: 'Recount Text — Retelling Past Events (My First Night at Sea)',
    topic: 'Recount Text — Retelling Past Events',
    prompt:
      'Stimulus "My First Night at Sea": Last Saturday, Rafli joined his uncle Pak Hasan on his fishing boat. They left the beach at 5 p.m. Two hours later (7 p.m.), Pak Hasan turned on a bright lamp to attract small fish. At 9 p.m., the net felt heavy; together they pulled it into the boat and found many skipjack tuna. At midnight, they ate rice and grilled fish under the stars. They returned to the beach at 4 a.m., where Rafli\'s mother waited with hot tea. Question: Retell in ONE paragraph (3–5 sentences) what Rafli did from 5 p.m. until he came back to the beach. Use past tense and time words.',
    idealAnswer: [
      'They left the beach at 5 p.m. Two hours later, Pak Hasan turned on a bright lamp. At 9 p.m., Rafli and his uncle pulled the heavy net into the boat and found many skipjack tuna. At midnight, they ate rice and grilled fish. Finally, they returned to the beach at 4 a.m.',
    ],
    alternativeAnswers: [
      'Parafrase lain dalam 1 paragraf (3–5 kalimat) berbahasa Inggris diterima penuh selama memuat 5 peristiwa utama secara berurutan (berangkat 5 p.m., menyalakan lampu, menarik jaring/mendapat ikan, makan tengah malam, kembali 4 a.m.) menggunakan past tense dan penanda waktu.',
    ],
    aspects: [
      {
        aspectName: 'A. Kelengkapan peristiwa utama',
        maxScore: 2,
        score2Desc:
          'Memuat 5 peristiwa utama secara lengkap: berangkat (5 p.m.), menyalakan lampu, menarik jaring/mendapat ikan cakalang, makan tengah malam, dan kembali ke pantai (4 a.m.).',
        score1Desc: 'Hanya memuat 3–4 peristiwa utama atau sebagian rincian hilang.',
        score0Desc: 'Memuat kurang dari 3 peristiwa, salah isi, atau kosong.',
      },
      {
        aspectName: 'B. Ketepatan urutan dan kata penunjuk waktu',
        maxScore: 2,
        score2Desc:
          'Urutan kronologis tepat dan menggunakan penanda waktu yang sesuai (at 5 p.m., two hours later, then, at 9 p.m., at midnight, finally, at 4 a.m.).',
        score1Desc:
          'Urutan cukup tepat tetapi penanda waktu terbatas/kurang bervariasi, atau ada sedikit ketidakurutan.',
        score0Desc: 'Urutan acak tanpa penanda waktu atau kosong.',
      },
      {
        aspectName: 'C. Penggunaan simple past tense',
        maxScore: 2,
        score2Desc:
          'Menggunakan kata kerja past tense secara konsisten dan tepat (left, turned on, pulled, found, ate, returned).',
        score1Desc:
          'Sebagian besar sudah past tense tetapi masih terdapat 1–3 kesalahan bentuk kata kerja.',
        score0Desc: 'Tidak menggunakan past tense dengan tepat atau kosong.',
      },
      {
        aspectName: 'D. Kejelasan kalimat, ejaan, dan format paragraf',
        maxScore: 2,
        score2Desc:
          'Ditulis dalam satu paragraf utuh (3–5 kalimat), kalimat jelas mudah dipahami, serta ejaan dan tanda baca tepat.',
        score1Desc:
          'Makna masih dapat dipahami tetapi format kurang sesuai (di luar 3–5 kalimat/berupa poin) atau ada beberapa kesalahan ejaan/tanda baca.',
        score0Desc: 'Kalimat tidak dapat dipahami atau kosong.',
      },
    ],
  },
  14: {
    questionNumber: 14,
    title: 'Recount Text — Giving Opinion with Text Evidence',
    topic: 'Recount Text — Giving Opinion with Text Evidence',
    prompt:
      'Stimulus "Our Sunday at Pantai Dulanga and Bubohu": Last Sunday, Sinta and her family visited Pantai Dulanga and Taman Wisata Bubohu to relax after a busy week. First, they arrived at Dulanga at 8 a.m. (white sand, clear water, brother swam 1 hour). Then they walked to Bubohu at 11 a.m. (ticket Rp 5,000). Because it was noon and very hot, they sat near the pond and ate lunch. At 3 p.m., they took a photo in front of the wooden cottages and went home. Overall, it was a wonderful day. Bubohu was crowded, but Dulanga was quiet in the morning. Next time, she will bring a hat and come earlier. Question: Sinta visited the two places on a Sunday. Do you think Sunday is a good day to visit? Write ONE paragraph (3–5 sentences) with your opinion and TWO reasons from the text.',
    idealAnswer: [
      'I think Sunday is not the best day to visit. First, Sinta said that Bubohu was crowded, so visitors may not enjoy the park comfortably. Second, Dulanga was quiet in the morning, so a quieter day or an earlier time would be better. Therefore, I would go in the morning on a weekday.',
    ],
    alternativeAnswers: [
      'Pendapat SETUJU bahwa hari Minggu baik untuk berkunjung juga diterima penuh jika didukung DUA alasan logis dari teks, misalnya: (1) keluarga bisa bersantai setelah pekan yang sibuk ("relax after a busy week"), dan (2) Pantai Dulanga masih tenang di pagi hari ("quiet in the morning") serta Sinta menyebutnya "wonderful day".',
    ],
    aspects: [
      {
        aspectName: 'A. Kejelasan pendapat (stance)',
        maxScore: 2,
        score2Desc:
          'Menyatakan pendapat secara jelas dan tegas (setuju atau tidak setuju bahwa Minggu hari yang baik untuk berkunjung).',
        score1Desc: 'Pendapat tersirat atau kurang tegas/mendua tanpa simpulan jelas.',
        score0Desc: 'Tidak menyatakan pendapat atau kosong.',
      },
      {
        aspectName: 'B. Ketepatan dua alasan dari teks',
        maxScore: 2,
        score2Desc:
          'Menyertakan dua alasan akurat yang bersumber langsung dari teks (mis. Bubohu ramai, Dulanga tenang di pagi hari, cuaca panas saat siang, atau waktu bersantai setelah pekan sibuk).',
        score1Desc: 'Hanya menyertakan satu alasan yang sesuai teks, atau alasan kedua di luar teks.',
        score0Desc: 'Tidak ada alasan yang relevan dengan teks atau kosong.',
      },
      {
        aspectName: 'C. Penalaran dan keterkaitan argumen',
        maxScore: 2,
        score2Desc:
          'Menghubungkan pendapat dengan alasan secara logis menggunakan kata hubung sebab-akibat/urutan yang tepat (first, second, because, so, therefore).',
        score1Desc: 'Alasan cukup relevan tetapi penalaran kurang padu atau minim kata hubung.',
        score0Desc: 'Tidak logis, tidak saling terkait, atau kosong.',
      },
      {
        aspectName: 'D. Ketepatan bahasa dan format paragraf',
        maxScore: 2,
        score2Desc:
          'Ditulis dalam satu paragraf utuh (3–5 kalimat), tata bahasa, kosakata, dan ejaan bahasa Inggris jelas dan tepat.',
        score1Desc:
          'Makna dapat dipahami tetapi ada beberapa kesalahan tata bahasa/ejaan atau di luar rentang 3–5 kalimat.',
        score0Desc: 'Kalimat tidak dapat dipahami atau kosong.',
      },
    ],
  },
  15: {
    questionNumber: 15,
    title: 'Recount Text — Explaining Development & Feeling',
    topic: 'Recount Text — Explaining Development & Feeling',
    prompt:
      'Stimulus "Our Sunday at Pantai Dulanga and Bubohu": At 8 a.m. arrived at Dulanga (white sand, clear water, brother swam 1 hour); at 11 a.m. walked to Bubohu (ticket Rp 5,000; hot at noon, sat near pond and ate lunch); at 3 p.m. took a photo in front of the wooden cottages and went home. Overall, it was a wonderful day; Bubohu was crowded, Dulanga was quiet in the morning; next time she will bring a hat and come earlier. Question: Based on Sinta\'s blog post, explain in ONE paragraph (3–5 sentences) how her day developed from the morning until the afternoon and how she felt at the end.',
    idealAnswer: [
      "Sinta's day began at Dulanga at 8 a.m., where the sand was white, the water was clear, and her brother swam for an hour. At 11 a.m., the family walked to Bubohu and, because it was hot at noon, they ate lunch near the pond. At 3 p.m., they took a photo in front of the wooden cottages and went home. In the end, Sinta felt happy and called it a wonderful day, and she planned to come earlier next time.",
    ],
    alternativeAnswers: [
      'Parafrase lain dalam 1 paragraf (3–5 kalimat) diterima penuh selama merangkum alur pagi (8 a.m. Dulanga), siang (11 a.m. Bubohu & makan siang dekat kolam karena panas), sore (3 p.m. berfoto & pulang), serta perasaan akhir Sinta (senang/wonderful day).',
    ],
    aspects: [
      {
        aspectName: 'A. Ketepatan alur peristiwa (pagi–siang–sore)',
        maxScore: 2,
        score2Desc:
          'Menjelaskan perkembangan hari secara runtut meliputi pagi (Dulanga), siang (Bubohu/makan siang), dan sore (berfoto lalu pulang).',
        score1Desc: 'Hanya memuat 2 bagian waktu (mis. pagi dan sore saja) atau sedikit kurang runtut.',
        score0Desc: 'Alur tidak sesuai teks, hanya 1 bagian, atau kosong.',
      },
      {
        aspectName: 'B. Penafsiran perasaan akhir penulis',
        maxScore: 2,
        score2Desc:
          'Menjelaskan perasaan akhir Sinta secara tepat (senang/puas/menganggapnya "wonderful day", serta dapat menyebut rencana membawa topi/datang lebih awal).',
        score1Desc: 'Menyebut perasaan secara sangat umum tanpa mengaitkan keterangan teks.',
        score0Desc: 'Tidak menyebutkan perasaan akhir, salah tafsir, atau kosong.',
      },
      {
        aspectName: 'C. Dukungan bukti dari teks (waktu/kegiatan)',
        maxScore: 2,
        score2Desc:
          'Menyertakan bukti spesifik waktu dan kegiatan (8 a.m. berenang 1 jam, 11 a.m. jalan ke Bubohu/makan siang karena panas, 3 p.m. berfoto di depan pondok kayu).',
        score1Desc: 'Menyertakan sebagian bukti waktu atau kegiatan saja.',
        score0Desc: 'Tidak ada bukti spesifik dari teks atau kosong.',
      },
      {
        aspectName: 'D. Ketepatan bahasa (past tense, kalimat utuh, ejaan)',
        maxScore: 2,
        score2Desc:
          'Ditulis dalam satu paragraf (3–5 kalimat) dengan past tense konsisten, kalimat utuh, dan ejaan/tanda baca tepat.',
        score1Desc:
          'Dapat dipahami namun terdapat beberapa kesalahan past tense/ejaan atau format kurang sesuai.',
        score0Desc: 'Tidak dapat dipahami atau kosong.',
      },
    ],
  },
  20: {
    questionNumber: 20,
    title: 'Spoken Descriptive Text — Explaining Attractions (Bubohu)',
    topic: 'Spoken Descriptive Text — Explaining Attractions',
    prompt:
      'Stimulus "Wisata Religius Bubohu (Audio Script)": The park is in Desa Bongo, Batudaa Pantai, Gorontalo, open daily 8 a.m.–5 p.m. (25–30 minutes from Gorontalo city centre). There are many pigeons; visitors can buy corn and the pigeons love it; when visitors bring corn, the birds quickly gather around them. There is also a big green pond; around the pond are wooden cottages with steep roofs and many green plants. It is a calm and beautiful place. Question: Based on the audio script, explain in ONE paragraph (3–5 sentences) why the pigeons and the pond are attractions of Taman Wisata Religius Bubohu.',
    idealAnswer: [
      'The pigeons and the pond make the park special. Visitors can buy corn, and the pigeons quickly gather around them, so people can enjoy feeding the birds. The big green pond, the wooden cottages, and the green plants make the park calm and beautiful.',
    ],
    alternativeAnswers: [
      'Jawaban lain dalam 1 paragraf (3–5 kalimat) diterima penuh selama menjelaskan daya tarik merpati (pengunjung bisa membeli jagung dan merpati berkumpul untuk diberi makan) serta daya tarik kolam hijau besar (dikelilingi pondok kayu beratap curam dan tanaman hijau sehingga suasananya tenang dan indah).',
    ],
    aspects: [
      {
        aspectName: 'A. Ketepatan informasi dari teks lisan',
        maxScore: 2,
        score2Desc:
          'Memuat informasi akurat dari skrip tentang merpati, jagung, dan kolam hijau besar di Bubohu.',
        score1Desc: 'Hanya membahas salah satu (merpati saja atau kolam saja) dengan akurat.',
        score0Desc: 'Informasi keliru, tidak berdasarkan skrip, atau kosong.',
      },
      {
        aspectName: 'B. Penjelasan sebab-akibat daya tarik',
        maxScore: 2,
        score2Desc:
          'Menjelaskan hubungan sebab-akibat dengan jelas (merpati menyukai jagung sehingga cepat berkumpul dan menarik untuk diberi makan; area kolam membuat suasana tenang dan indah).',
        score1Desc: 'Hubungan sebab-akibat hanya dijelaskan untuk satu objek atau masih tersirat.',
        score0Desc: 'Tidak ada penjelasan mengapa keduanya menjadi daya tarik, atau kosong.',
      },
      {
        aspectName: 'C. Kelengkapan rincian pendukung',
        maxScore: 2,
        score2Desc:
          'Menyertakan rincian pendukung dari teks (kolam hijau besar, pondok kayu beratap curam, dan banyak tanaman hijau).',
        score1Desc: 'Hanya menyertakan 1 rincian pendukung.',
        score0Desc: 'Tidak ada rincian pendukung atau kosong.',
      },
      {
        aspectName: 'D. Ketepatan bahasa (present tense, kalimat utuh, ejaan)',
        maxScore: 2,
        score2Desc:
          'Ditulis dalam satu paragraf utuh (3–5 kalimat) menggunakan simple present tense secara tepat dengan ejaan dan tanda baca jelas.',
        score1Desc:
          'Dapat dipahami tetapi terdapat beberapa kesalahan present tense/ejaan atau di luar rentang 3–5 kalimat.',
        score0Desc: 'Tidak dapat dipahami atau kosong.',
      },
    ],
  },
};

const ESSAY_RUBRICS_BING_XII = {
  5: {
    questionNumber: 5,
    title: 'Narrative Text — Moral Value & Application (Rafi and the Red Ribbon Net)',
    topic: 'Narrative Text — Moral Value & Application',
    prompt:
      'Text L1 "Rafi and the Red Ribbon Net": Rafi and his fisherman father Pak Hamid caught very few fish because their old net had many holes. Rafi found a big new net with a red ribbon near the rocks on the beach and was tempted to keep it ("Nobody will know"). Pak Hamid reminded him that a red ribbon means it belongs to someone ("A fisherman without his net is like a farmer without his field"). Rafi remembered how worried he felt when their boat engine was lost last year, so he took the net to the village head. The owner Pak Yunus thanked him and gifted Pak Hamid a good used net. Rafi slept well knowing the best catch was a clean heart. Question: What moral lesson does the story teach? Explain how this lesson can be used in the daily life of students, using evidence from the story. (Petunjuk resmi naskah: jawab dalam satu paragraf pendek 2–4 kalimat; boleh bahasa Inggris sederhana; kesalahan tata bahasa kecil TIDAK mengurangi skor jika gagasan dan buktinya tepat.)',
    idealAnswer: [
      "The story teaches us to be honest and respect other people's things. Rafi wanted to keep the net, but he remembered how it feels to lose something, so he returned it to the owner. Students can use this lesson, for example, by returning a lost wallet or phone to its owner.",
    ],
    alternativeAnswers: [
      'Jawaban berbahasa Inggris sederhana (2–4 kalimat) diterima penuh selama memuat pesan moral (kejujuran/empati/hati nurani bersih), bukti dari cerita Rafi, dan contoh penerapan nyata di kehidupan siswa (mis. mengembalikan barang temuan di sekolah, tidak mencontek). Kesalahan tata bahasa kecil tidak mengurangi skor bila gagasan dan buktinya tepat.',
    ],
    aspects: [
      {
        aspectName: 'A. Ketepatan pesan moral cerita',
        maxScore: 2,
        score2Desc:
          'Menyatakan pesan moral dengan jelas dan tepat (kejujuran, tidak mengambil barang orang lain, empati, atau ketenangan hati/clean heart).',
        score1Desc: 'Pesan moral terlalu umum atau kurang tegas (mis. hanya "be good").',
        score0Desc: 'Pesan moral tidak sesuai cerita atau kosong.',
      },
      {
        aspectName: 'B. Dukungan bukti dari cerita',
        maxScore: 2,
        score2Desc:
          'Menyertakan bukti spesifik dari cerita (Rafi sempat tergoda, teringat mesin perahu yang hilang/nasihat ayah, lalu menyerahkan jaring berpita merah ke kepala desa/pemiliknya).',
        score1Desc: 'Menyinggung cerita secara sangat singkat tanpa rincian bukti yang jelas.',
        score0Desc: 'Tidak ada bukti dari cerita, keliru, atau kosong.',
      },
      {
        aspectName: 'C. Penerapan dalam kehidupan sehari-hari siswa',
        maxScore: 2,
        score2Desc:
          'Memberikan contoh konkret yang relevan bagi siswa (mis. mengembalikan dompet/HP/alat tulis yang ditemukan di sekolah kepada pemilik atau guru).',
        score1Desc: 'Menyebut penerapan secara umum tanpa contoh konkret.',
        score0Desc: 'Tidak menjelaskan penerapan bagi siswa atau kosong.',
      },
      {
        aspectName: 'D. Keterbacaan & kesesuaian format (2–4 kalimat)',
        maxScore: 2,
        score2Desc:
          'Gagasan mudah dipahami dalam satu paragraf pendek (2–4 kalimat); kesalahan tata bahasa kecil dimaklumi sesuai petunjuk soal jika makna jelas.',
        score1Desc:
          'Dapat dipahami tetapi terlalu singkat (1 kalimat) atau berbelit-belit sehingga sebagian makna kurang jelas.',
        score0Desc: 'Tidak dapat dipahami atau kosong.',
      },
    ],
  },
  13: {
    questionNumber: 13,
    title: 'News Item — Personal Stance with Evidence (Nadia Leads Volunteers)',
    topic: 'News Item — Personal Stance with Evidence',
    prompt:
      'Text L3 "Nadia Leads Student Volunteers Before the Maulid Celebration": Nadia led 12 volunteers divided into 3 groups (sweeping, arranging chairs, recycled-paper decorations) on Saturday 7–10 a.m. at the school prayer room. She almost refused because she feared she could not manage her friends and homework at the same time. After talking with her teacher, she made a small schedule to finish homework on Friday night. Ibu Rina said the activity taught students to be responsible and "a big task becomes easier when it is shared." Question: Nadia was afraid at first, but she decided to try the job. If you were offered a similar responsibility at school, would you accept it? Give your opinion and support it with at least one reason from the article. (Petunjuk resmi: 2–4 kalimat; bahasa Inggris sederhana diperbolehkan; kesalahan tata bahasa kecil tidak mengurangi skor jika gagasan dan bukti tepat.)',
    idealAnswer: [
      'I would accept it. Like Nadia, I can make a small schedule so that I can finish my homework. Also, the job is easier when it is shared with friends, so I will not feel afraid.',
    ],
    alternativeAnswers: [
      'Pendapat MENOLAK atau menerima dengan syarat juga dapat diterima penuh jika logis dan didukung minimal satu alasan/bukti dari artikel (mis. khawatir sulit mengatur teman dan pekerjaan rumah sekaligus seperti yang sempat dirasakan Nadia, sehingga perlu konsultasi guru atau jadwal dulu).',
    ],
    aspects: [
      {
        aspectName: 'A. Kejelasan pendapat pribadi',
        maxScore: 2,
        score2Desc:
          'Menyatakan sikap dengan jelas (bersedia menerima / tidak menerima tanggung jawab serupa).',
        score1Desc: 'Pendapat kurang tegas atau tersirat.',
        score0Desc: 'Tidak menyatakan pendapat atau kosong.',
      },
      {
        aspectName: 'B. Dukungan alasan/bukti dari artikel',
        maxScore: 2,
        score2Desc:
          'Mengutip/merujuk minimal satu bukti akurat dari artikel (mis. membuat jadwal kecil untuk PR, membagi tugas dalam kelompok sehingga lebih mudah, belajar bertanggung jawab, atau berdiskusi dengan guru).',
        score1Desc: 'Alasan masih berkaitan tetapi kurang merujuk informasi spesifik dari artikel.',
        score0Desc: 'Tidak ada alasan dari artikel atau keliru/kosong.',
      },
      {
        aspectName: 'C. Penalaran dan keterkaitan argumen',
        maxScore: 2,
        score2Desc:
          'Penalaran logis dan menghubungkan sikap dengan alasan/bukti secara padu (because, so, also).',
        score1Desc: 'Penalaran cukup masuk akal namun singkat atau kurang terhubung.',
        score0Desc: 'Tidak logis atau kosong.',
      },
      {
        aspectName: 'D. Keterbacaan & kesesuaian format (2–4 kalimat)',
        maxScore: 2,
        score2Desc:
          'Ditulis jelas dalam satu paragraf pendek (2–4 kalimat); kesalahan tata bahasa kecil tidak mengurangi skor jika makna tepat.',
        score1Desc: 'Dapat dipahami tetapi hanya 1 kalimat atau sebagian kalimat kurang jelas.',
        score0Desc: 'Tidak dapat dipahami atau kosong.',
      },
    ],
  },
  17: {
    questionNumber: 17,
    title: 'News Item — Making an Inference (Mangrove Seedlings at Pantai Olele)',
    topic: 'News Item — Making an Inference from Evidence',
    prompt:
      'Text L4 "Students Check Growth of Mangrove Seedlings at the Beach": Students checked 50 mangrove seedlings at Pantai Olele and found 42 were growing well. Dimas said "Seedlings with more leaves grew taller. The eight that did not grow well were planted in sandy soil." Coastal ranger Pak Anto said mangrove roots hold the soil and weaken waves, and regular checking is important. Question: Dimas said that the eight seedlings that did not grow well were planted in sandy soil. What can you infer about the best place to plant mangrove seedlings? Explain your answer using information from the article. (Petunjuk resmi: 2–4 kalimat; kesalahan tata bahasa kecil tidak mengurangi skor jika gagasan dan bukti tepat.)',
    idealAnswer: [
      'I think sandy soil is probably not the best place for mangrove seedlings. The article says the eight seedlings in sandy soil did not grow well, while 42 other seedlings grew well. So the club should plant seedlings in other kinds of soil.',
    ],
    alternativeAnswers: [
      'Jawaban lain diterima penuh selama menyimpulkan bahwa tanah berpasir bukan tempat terbaik bagi bibit mangrove (sebaiknya ditanam di jenis tanah lain/berlumpur yang sesuai di pantai) dengan bukti 8 bibit di tanah berpasir tidak tumbuh baik sedangkan 42 lainnya dari 50 tumbuh baik.',
    ],
    aspects: [
      {
        aspectName: 'A. Ketepatan inferensi lokasi tanam',
        maxScore: 2,
        score2Desc:
          'Menyimpulkan dengan tepat bahwa tanah berpasir bukan tempat terbaik untuk bibit mangrove dan sebaiknya ditanam di jenis tanah lain (tidak berpasir/berlumpur).',
        score1Desc: 'Inferensi masih ragu-ragu atau hanya mengulang kalimat Dimas tanpa simpulan.',
        score0Desc: 'Inferensi keliru (mis. menyarankan tanah berpasir) atau kosong.',
      },
      {
        aspectName: 'B. Dukungan bukti data dari artikel',
        maxScore: 2,
        score2Desc:
          'Menyertakan bukti akurat dari teks (8 bibit di tanah berpasir tidak tumbuh baik dibandingkan 42 bibit lain dari 50 yang tumbuh baik).',
        score1Desc: 'Hanya menyebut sebagian bukti (mis. menyebut 8 bibit saja tanpa perbandingan 42/50).',
        score0Desc: 'Tidak ada bukti dari artikel atau kosong.',
      },
      {
        aspectName: 'C. Penjelasan logis / saran tindak lanjut',
        maxScore: 2,
        score2Desc:
          'Menjelaskan keterkaitan bukti dengan inferensi secara logis dan/atau memberi saran tepat (memindahkan/mengganti 8 bibit ke tanah yang lebih cocok dan mengecek rutin).',
        score1Desc: 'Penjelasan sangat singkat namun arah penalarannya benar.',
        score0Desc: 'Penalaran tidak logis atau kosong.',
      },
      {
        aspectName: 'D. Keterbacaan & kesesuaian format (2–4 kalimat)',
        maxScore: 2,
        score2Desc:
          'Ditulis jelas dalam satu paragraf pendek (2–4 kalimat); kesalahan tata bahasa kecil tidak mengurangi skor bila makna jelas.',
        score1Desc: 'Dapat dipahami tetapi hanya 1 kalimat atau sedikit membingungkan.',
        score0Desc: 'Tidak dapat dipahami atau kosong.',
      },
    ],
  },
  28: {
    questionNumber: 28,
    title: 'Critical Literacy — Evaluating Source Credibility (Source 1 vs Source 2)',
    topic: 'Critical Literacy — Evaluating Source Credibility',
    prompt:
      'Texts L6 — Source 1 (Local News Website): 40 volunteers cleaned Bongo Beach on Saturday morning, collected 120 kg waste (70 kg plastic, 30 kg wood, 20 kg other) according to the village office; quotes village head Pak Idris saying waste returns after storms so monthly cleaning is needed. Source 2 (Blog Post): claims fishermen throw rubbish into the sea, "Everybody in this village is lazy, and nobody cares", volunteers just want photos, cleaning does not change anything, no data or named sources. Question: Which source is more accurate and objective, Source 1 or Source 2? Explain your answer with TWO pieces of evidence from the texts. (Petunjuk resmi: 2–4 kalimat; kesalahan tata bahasa kecil tidak mengurangi skor jika gagasan dan bukti tepat.)',
    idealAnswer: [
      'Source 1 is more accurate and objective. It gives data from the village office, such as 120 kg of waste and 70 kg of plastic, and it quotes the village head. Source 2 uses opinions and strong words like "lazy" without any data.',
    ],
    alternativeAnswers: [
      'Jawaban lain diterima penuh selama memilih Source 1 dan menyertakan minimal DUA bukti perbandingan/objektivitas dari teks (data kuantitatif kantor desa 40 relawan / 120 kg sampah / 70 kg plastik, kutipan narasumber bernama Pak Idris, bahasa netral, atau membandingkan Source 2 yang bias/menuduh nelayan/kata "lazy" tanpa data).',
    ],
    aspects: [
      {
        aspectName: 'A. Ketepatan pilihan sumber (Source 1)',
        maxScore: 2,
        score2Desc: 'Memilih Source 1 secara tegas sebagai sumber yang lebih akurat dan objektif.',
        score1Desc: 'Pilihan tersirat mengarah ke Source 1 tetapi tidak dinyatakan tegas.',
        score0Desc: 'Memilih Source 2, tidak memilih, atau kosong.',
      },
      {
        aspectName: 'B. Bukti pertama dari teks',
        maxScore: 2,
        score2Desc:
          'Menyajikan bukti pertama yang akurat dan spesifik (mis. data angka dari kantor desa: 40 relawan, 120 kg sampah, 70 kg plastik, 30 kg kayu, 20 kg lainnya).',
        score1Desc: 'Menyebut "has data/facts" secara umum tanpa contoh spesifik dari teks.',
        score0Desc: 'Tidak ada bukti akurat atau kosong.',
      },
      {
        aspectName: 'C. Bukti kedua dari teks / perbandingan dengan Source 2',
        maxScore: 2,
        score2Desc:
          'Menyajikan bukti kedua yang akurat dan spesifik (mis. mengutip narasumber bernama Pak Idris, atau membandingkan Source 2 yang memakai opini/tuduhan tanpa data & kata emosional seperti "lazy" / "nobody cares").',
        score1Desc: 'Menyinggung bukti kedua secara sangat umum tanpa rincian teks.',
        score0Desc: 'Tidak ada bukti kedua atau kosong.',
      },
      {
        aspectName: 'D. Keterbacaan & kesesuaian format (2–4 kalimat)',
        maxScore: 2,
        score2Desc:
          'Ditulis jelas dan padu dalam satu paragraf pendek (2–4 kalimat); kesalahan tata bahasa kecil tidak mengurangi skor bila gagasan tepat.',
        score1Desc: 'Dapat dipahami tetapi hanya 1 kalimat atau kurang padu.',
        score0Desc: 'Tidak dapat dipahami atau kosong.',
      },
    ],
  },
};

export const VALID_SUBJECTS = [
  'pai',
  'pkn',
  'bahasa_indonesia',
  'matematika',
  'bahasa_inggris',
  'sejarah',
  'pjok',
  'seni_budaya',
  'pkwu',
  'kimia',
  'ekonomi',
  'fisika',
  'kka',
];

export const SUBJECT_NAMES = {
  pai: 'Pendidikan Agama dan Budi Pekerti',
  pkn: 'PKN',
  bahasa_indonesia: 'Bahasa Indonesia',
  matematika: 'Matematika',
  bahasa_inggris: 'Bahasa Inggris',
  sejarah: 'Sejarah',
  pjok: 'PJOK',
  seni_budaya: 'Seni dan Budaya',
  pkwu: 'PKWU',
  kimia: 'Kimia',
  ekonomi: 'Ekonomi',
  fisika: 'Fisika',
  kka: 'Koding dan Kecerdasan Artifisial (KKA)',
};

function sanitizeExamGrade(val) {
  if (val === 'X' || val === 'XI' || val === 'XII') return val;
  return 'XI';
}

function sanitizeExamSubject(val) {
  if (typeof val === 'string' && VALID_SUBJECTS.includes(val)) return val;
  return 'matematika';
}

async function getGeminiSdk() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  const { GoogleGenAI, Type } = await import('@google/genai');
  const ai = new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
  return { ai, Type };
}

async function gradeSingleEssay(sdk, spec, studentAnswer, subjectName = 'Matematika') {
  const { ai, Type } = sdk;
  const truncatedAnswer = studentAnswer.slice(0, 8000);
  const aspects = Array.isArray(spec.aspects) && spec.aspects.length > 0 ? spec.aspects : [
    {
      aspectName: 'Pemahaman konsep dan ketepatan isi jawaban',
      score2Desc: 'Konsep tepat dan uraian lengkap sesuai kunci',
      score1Desc: 'Sebagian konsep benar namun kurang lengkap',
      score0Desc: 'Tidak sesuai atau keliru',
    },
  ];
  const maxPossible = aspects.reduce(
    (sum, a) => sum + (typeof a.maxScore === 'number' && a.maxScore > 0 ? a.maxScore : 2),
    0
  );
  const idealList = Array.isArray(spec.idealAnswer) ? spec.idealAnswer : [];
  const altList = Array.isArray(spec.alternativeAnswers) ? spec.alternativeAnswers : [];

  const promptText = `
Anda adalah guru mata pelajaran ${subjectName} SMA yang melakukan koreksi objektif berdasarkan rubrik analitik resmi.

SOAL NOMOR ${spec.questionNumber} (${spec.title}):
${spec.prompt}

JAWABAN IDEAL GURU:
${idealList.length > 0 ? idealList.join('\n') : '(Mengikuti aspek rubrik di bawah)'}

ALTERNATIF CARA / ARGUMEN YANG DITERIMA:
${altList.length > 0 ? altList.join('\n') : 'Argumen/cara lain yang benar secara keilmuan dan logis dapat diterima.'}

RUBRIK PENSKORAN (${aspects.length} Aspek, total maksimal ${maxPossible}):
${aspects
  .map((a, i) => {
    const aspMax = typeof a.maxScore === 'number' && a.maxScore > 0 ? a.maxScore : 2;
    return `Aspek ${i + 1}: ${a.aspectName} (rentang skor bilangan bulat 0 s.d. ${aspMax})\n  - Skor maksimal (${aspMax}): ${a.score2Desc}\n  - Skor parsial (1..${Math.max(1, aspMax - 1)}): ${a.score1Desc}\n  - Skor 0: ${a.score0Desc}`;
  })
  .join('\n')}

JAWABAN SISWA:
"""
${truncatedAnswer}
"""

INSTRUKSI PENILAIAN:
1. Nilai jawaban siswa secara adil, teliti, dan konsisten mengikuti rubrik di atas (terima cara/argumen alternatif yang benar secara konsep ${subjectName}).
2. Berikan skor bilangan bulat sesuai rentang masing-masing aspek (0 s.d. skor maksimal aspek tersebut) secara berurutan sesuai nama aspeknya.
3. Berikan alasan singkat berbahasa Indonesia yang jelas untuk tiap aspek, serta umpan balik ringkas menyeluruh untuk siswa.
`.trim();

  const response = await ai.models.generateContent({
    model: 'gemini-4-hydrogen',
    contents: promptText,
    config: {
      systemInstruction: `Anda adalah penilai rubrik ujian SMA mata pelajaran ${subjectName} yang presisi, objektif, dan membantu. Selalu kembalikan JSON yang sesuai skema dengan tepat ${aspects.length} aspek penilaian.`,
      responseMimeType: 'application/json',
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          aspects: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                aspectName: { type: Type.STRING },
                score: { type: Type.INTEGER },
                reason: { type: Type.STRING },
              },
              required: ['aspectName', 'score', 'reason'],
            },
          },
          overallFeedback: { type: Type.STRING },
        },
        required: ['aspects', 'overallFeedback'],
      },
    },
  });

  const parsed = JSON.parse((response.text ?? '{}').trim());

  const normalizedAspects = aspects.map((rubricAspect, idx) => {
    const aspMax =
      typeof rubricAspect.maxScore === 'number' && rubricAspect.maxScore > 0
        ? rubricAspect.maxScore
        : 2;
    const raw = parsed.aspects?.[idx];
    const rawScore = typeof raw?.score === 'number' ? Math.round(raw.score) : 0;
    const clampedScore = Math.max(0, Math.min(aspMax, rawScore));
    return {
      aspectName: rubricAspect.aspectName,
      score: clampedScore,
      maxScore: aspMax,
      reason: raw?.reason?.trim() || 'Dinilai berdasarkan kesesuaian dengan rubrik.',
    };
  });

  const totalScore = normalizedAspects.reduce((sum, a) => sum + a.score, 0);

  return {
    questionNumber: spec.questionNumber,
    totalScore,
    maxScore: maxPossible,
    aspects: normalizedAspects,
    overallFeedback:
      parsed.overallFeedback?.trim() ||
      `Total skor rubrik untuk nomor ${spec.questionNumber} adalah ${totalScore} dari ${maxPossible} poin.`,
    gradedBy: 'ai',
  };
}

export async function processGradeEssays(payload) {
  try {
    if (!payload || !Array.isArray(payload.essays)) {
      return { status: 400, body: { error: 'Format payload uraian tidak valid.' } };
    }

    const examSubject = sanitizeExamSubject(payload.examSubject);
    const grade = sanitizeExamGrade(payload.examGrade);
    const subjectName = SUBJECT_NAMES[examSubject] || 'Matematika';
    const packKey = `${examSubject}:${grade}`;

    let gradeRubrics = null;
    try {
      const customStore = await readCustomPacksStore();
      const customPack = customStore.packs?.[packKey];
      if (customPack && Array.isArray(customPack.questions)) {
        const customRubrics = {};
        for (const q of customPack.questions) {
          if (q && q.type === 'uraian' && typeof q.number === 'number') {
            customRubrics[q.number] = {
              questionNumber: q.number,
              title: q.topic || `Soal Uraian No. ${q.number}`,
              prompt: q.prompt || '',
              idealAnswer: Array.isArray(q.idealAnswer) ? q.idealAnswer : [],
              alternativeAnswers: Array.isArray(q.alternativeAnswers) ? q.alternativeAnswers : [],
              aspects: Array.isArray(q.rubric) ? q.rubric : [],
            };
          }
        }
        gradeRubrics = customRubrics;
      }
    } catch {
      // Ignore custom pack lookup error and fall back to built-in rubrics
    }

    if (!gradeRubrics) {
      if (examSubject === 'matematika') {
        gradeRubrics = ESSAY_RUBRICS_BY_GRADE[grade] || ESSAY_RUBRICS_BY_GRADE.XI;
      } else if (examSubject === 'kimia' && grade === 'XII') {
        gradeRubrics = ESSAY_RUBRICS_KIMIA_XII;
      } else if (examSubject === 'pkwu' && grade === 'X') {
        gradeRubrics = ESSAY_RUBRICS_PKWU_X;
      } else if (examSubject === 'pkwu' && grade === 'XI') {
        gradeRubrics = ESSAY_RUBRICS_PKWU_XI;
      } else if (examSubject === 'pkwu' && grade === 'XII') {
        gradeRubrics = ESSAY_RUBRICS_PKWU_XII;
      } else if (examSubject === 'pai' && grade === 'X') {
        gradeRubrics = ESSAY_RUBRICS_PAI_X;
      } else if (examSubject === 'pai' && grade === 'XI') {
        gradeRubrics = ESSAY_RUBRICS_PAI_XI;
      } else if (examSubject === 'pai' && grade === 'XII') {
        gradeRubrics = ESSAY_RUBRICS_PAI_XII;
      } else if (examSubject === 'ekonomi' && grade === 'X') {
        gradeRubrics = ESSAY_RUBRICS_EKONOMI_X;
      } else if (examSubject === 'fisika' && grade === 'X') {
        gradeRubrics = ESSAY_RUBRICS_FISIKA_X;
      } else if (examSubject === 'kka' && grade === 'X') {
        gradeRubrics = ESSAY_RUBRICS_KKA_X;
      } else if (examSubject === 'bahasa_inggris' && grade === 'X') {
        gradeRubrics = ESSAY_RUBRICS_BING_X;
      } else if (examSubject === 'bahasa_inggris' && grade === 'XI') {
        gradeRubrics = ESSAY_RUBRICS_BING_XI;
      } else if (examSubject === 'bahasa_inggris' && grade === 'XII') {
        gradeRubrics = ESSAY_RUBRICS_BING_XII;
      } else {
        gradeRubrics = {};
      }
    }

    const validItems = payload.essays.filter(
      (item) => item && typeof item.questionNumber === 'number' && gradeRubrics[item.questionNumber]
    );

    const results = {};
    const nonEmptyItems = validItems.filter(
      (item) => typeof item.answer === 'string' && item.answer.trim().length > 0
    );

    for (const item of validItems) {
      if (!item.answer || item.answer.trim().length === 0) {
        const spec = gradeRubrics[item.questionNumber];
        const aspects = Array.isArray(spec.aspects) ? spec.aspects : [];
        const maxPossible =
          aspects.reduce(
            (sum, a) => sum + (typeof a.maxScore === 'number' && a.maxScore > 0 ? a.maxScore : 2),
            0
          ) || 8;
        results[item.questionNumber] = {
          questionNumber: item.questionNumber,
          totalScore: 0,
          maxScore: maxPossible,
          aspects: aspects.map((a) => ({
            aspectName: a.aspectName,
            score: 0,
            maxScore: typeof a.maxScore === 'number' && a.maxScore > 0 ? a.maxScore : 2,
            reason: 'Jawaban kosong.',
          })),
          overallFeedback: 'Tidak ada jawaban yang ditulis untuk soal uraian ini.',
          gradedBy: 'blank',
        };
      }
    }

    if (nonEmptyItems.length > 0) {
      const sdk = await getGeminiSdk();
      if (!sdk) {
        return {
          status: 503,
          body: {
            error:
              'Layanan penilaian AI belum dikonfigurasi (GEMINI_API_KEY tidak tersedia pada server).',
          },
        };
      }

      const gradedList = await Promise.all(
        nonEmptyItems.map((item) =>
          gradeSingleEssay(sdk, gradeRubrics[item.questionNumber], item.answer.trim(), subjectName)
        )
      );

      for (const graded of gradedList) {
        results[graded.questionNumber] = graded;
      }
    }

    return { status: 200, body: { results } };
  } catch (err) {
    const message =
      err instanceof Error ? err.message : 'Terjadi kesalahan saat menilai jawaban uraian.';
    console.error('[grade-essays error]', err);
    return {
      status: 500,
      body: { error: `Gagal melakukan penilaian otomatis AI: ${message}` },
    };
  }
}

const STORE_KEY = 'catasn_sas_mtk_store_v1';
let memoryFallbackStore = { submissions: [] };
const runtimeFallbackSecret = crypto.randomBytes(32).toString('hex');

function cleanEnvValue(val) {
  return (val || '').trim().replace(/^["']+|["']+$/g, '').trim();
}

function getKvConfig() {
  const kvUrl = cleanEnvValue(process.env.KV_REST_API_URL).replace(/\/+$/, '');
  const kvToken = cleanEnvValue(process.env.KV_REST_API_TOKEN);
  if (kvUrl && kvToken && /^https?:\/\//i.test(kvUrl)) {
    return { url: kvUrl, token: kvToken };
  }

  const upstashUrl = cleanEnvValue(process.env.UPSTASH_REDIS_REST_URL).replace(/\/+$/, '');
  const upstashToken = cleanEnvValue(process.env.UPSTASH_REDIS_REST_TOKEN);
  if (upstashUrl && upstashToken && /^https?:\/\//i.test(upstashUrl)) {
    return { url: upstashUrl, token: upstashToken };
  }

  return null;
}

function getLocalStorePath() {
  const isServerless = Boolean(process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME);
  if (isServerless) {
    return '/tmp/catasn_store.json';
  }
  return path.resolve(process.cwd(), 'data', 'catasn_store.json');
}

export function getStorageMode() {
  if (getKvConfig()) return 'kv';
  if (process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME) return 'ephemeral';
  return 'file';
}

function parseKvJson(rawResult) {
  if (rawResult == null) return null;
  let current = rawResult;
  for (let i = 0; i < 3 && typeof current === 'string'; i++) {
    const trimmed = current.trim();
    if (!trimmed) return null;
    current = JSON.parse(trimmed);
  }
  return current && typeof current === 'object' ? current : null;
}

let cachedSigningSecret = '';
let customPacksCache = { data: null, expiresAt: 0 };
let tokenPolicyCache = { data: null, expiresAt: 0 };

function extractSafeKvErrorDetail(rawText) {
  if (typeof rawText !== 'string') return '';
  const trimmed = rawText.trim();
  if (!trimmed) return '';
  try {
    const parsed = JSON.parse(trimmed);
    if (parsed && typeof parsed.error === 'string' && parsed.error.trim()) {
      return parsed.error.replace(/\s+/g, ' ').trim().slice(0, 140);
    }
  } catch {
    // Plain-text error body
  }
  return trimmed.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 140);
}

function createKvHttpError(label, status, rawText) {
  const detail = extractSafeKvErrorDetail(rawText);
  let message = '';
  if (status === 403) {
    if (/limit|quota|exceeded|max\s+(daily\s+|monthly\s+)?request|bandwidth/i.test(detail)) {
      message = `Kuota database Upstash / Vercel KV telah habis (403). Periksa penggunaan di console.upstash.com untuk reset/upgrade paket atau ganti database KV baru${detail ? ` — ${detail}` : ''}.`;
    } else {
      message = `Akses database Upstash / Vercel KV ditolak (403). Kemungkinan kuota harian/bulanan KV habis, database sedang dijeda/terhapus, atau KV_REST_API_URL / KV_REST_API_TOKEN tidak sesuai${detail ? ` — ${detail}` : ''}.`;
    }
  } else if (status === 401) {
    message = `Token database KV tidak valid (401). Periksa KV_REST_API_TOKEN / UPSTASH_REDIS_REST_TOKEN di Environment Variables lalu Redeploy.`;
  } else {
    message = `${label} (${status})${detail ? `: ${detail}` : ''}`;
  }
  const err = new Error(message);
  err.kvStatus = status;
  return err;
}

async function readStore() {
  const kv = getKvConfig();
  if (kv) {
    const resp = await fetch(`${kv.url}/get/${encodeURIComponent(STORE_KEY)}`, {
      headers: { Authorization: `Bearer ${kv.token}` },
      cache: 'no-store',
    });
    if (!resp.ok) {
      const errText = await resp.text().catch(() => '');
      throw createKvHttpError('KV read failed', resp.status, errText);
    }
    const json = await resp.json();
    if (json.result) {
      const parsed = parseKvJson(json.result);
      if (parsed) {
        if (parsed.signingSecret) {
          cachedSigningSecret = parsed.signingSecret;
        }
        return {
          adminPasswordHash: parsed.adminPasswordHash,
          signingSecret: parsed.signingSecret,
          submissions: Array.isArray(parsed.submissions) ? parsed.submissions : [],
        };
      }
    }
    return { submissions: [] };
  }

  const filePath = getLocalStorePath();
  try {
    if (fs.existsSync(filePath)) {
      const raw = fs.readFileSync(filePath, 'utf8');
      const parsed = JSON.parse(raw);
      return {
        adminPasswordHash: parsed.adminPasswordHash,
        signingSecret: parsed.signingSecret,
        submissions: Array.isArray(parsed.submissions) ? parsed.submissions : [],
      };
    }
  } catch {
    // Fallback to memory store
  }

  return memoryFallbackStore;
}

async function writeStore(store) {
  memoryFallbackStore = store;
  if (store?.signingSecret) {
    cachedSigningSecret = store.signingSecret;
  }
  const kv = getKvConfig();
  if (kv) {
    const resp = await fetch(`${kv.url}/set/${encodeURIComponent(STORE_KEY)}`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${kv.token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(store),
    });
    if (!resp.ok) {
      const errText = await resp.text().catch(() => '');
      throw createKvHttpError('KV write failed', resp.status, errText);
    }
    return;
  }

  try {
    const filePath = getLocalStorePath();
    const dir = path.dirname(filePath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(filePath, JSON.stringify(store, null, 2), 'utf8');
  } catch (err) {
    console.error('[Local store write fallback]', err);
  }
}

export async function readJsonBody(req) {
  if (req.body && typeof req.body === 'object' && !Buffer.isBuffer(req.body)) {
    return req.body;
  }
  if (typeof req.body === 'string') {
    try {
      return JSON.parse(req.body);
    } catch {
      return {};
    }
  }
  if (Buffer.isBuffer(req.body)) {
    try {
      return JSON.parse(req.body.toString('utf8'));
    } catch {
      return {};
    }
  }
  if (typeof req[Symbol.asyncIterator] === 'function') {
    const chunks = [];
    for await (const chunk of req) {
      chunks.push(typeof chunk === 'string' ? Buffer.from(chunk) : chunk);
    }
    const raw = Buffer.concat(chunks).toString('utf8').trim();
    if (!raw) return {};
    try {
      return JSON.parse(raw);
    } catch {
      return {};
    }
  }
  return {};
}

function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

function verifyPasswordHash(password, storedHash) {
  const parts = storedHash.split(':');
  if (parts.length !== 2) return false;
  const [salt, expectedHex] = parts;
  const actualBuf = crypto.scryptSync(password, salt, 64);
  const expectedBuf = Buffer.from(expectedHex, 'hex');
  if (actualBuf.length !== expectedBuf.length) return false;
  return crypto.timingSafeEqual(actualBuf, expectedBuf);
}

function timingSafeCompareStrings(a, b) {
  const hashA = crypto.createHash('sha256').update(a).digest();
  const hashB = crypto.createHash('sha256').update(b).digest();
  return crypto.timingSafeEqual(hashA, hashB);
}

async function getSigningSecret() {
  if (process.env.SESSION_SECRET && process.env.SESSION_SECRET.trim()) {
    return process.env.SESSION_SECRET.trim();
  }

  const envPass = process.env.TEACHER_ADMIN_PASSWORD?.trim();
  if (envPass) {
    return crypto
      .createHmac('sha256', 'catasn-admin-session-v1')
      .update(envPass)
      .digest('hex');
  }

  if (cachedSigningSecret) {
    return cachedSigningSecret;
  }

  const store = await readStore();
  if (store.signingSecret) {
    cachedSigningSecret = store.signingSecret;
    return store.signingSecret;
  }

  if (getStorageMode() === 'ephemeral' && process.env.GEMINI_API_KEY?.trim()) {
    return crypto
      .createHmac('sha256', 'catasn-ephemeral-session-v1')
      .update(process.env.GEMINI_API_KEY.trim())
      .digest('hex');
  }

  const generated = crypto.randomBytes(32).toString('hex');
  try {
    await writeStore({ ...store, signingSecret: generated });
    cachedSigningSecret = generated;
    return generated;
  } catch {
    return runtimeFallbackSecret;
  }
}

async function createAdminToken() {
  const secret = await getSigningSecret();
  const payload = {
    role: 'teacher_admin',
    iat: Date.now(),
    exp: Date.now() + 12 * 60 * 60 * 1000,
  };
  const encodedPayload = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const sig = crypto.createHmac('sha256', secret).update(encodedPayload).digest('base64url');
  return `${encodedPayload}.${sig}`;
}

export async function verifyAdminBearerToken(authHeader) {
  if (!authHeader || !authHeader.startsWith('Bearer ')) return false;
  const token = authHeader.slice('Bearer '.length).trim();
  const parts = token.split('.');
  if (parts.length !== 2) return false;

  const [encodedPayload, providedSig] = parts;
  const secret = await getSigningSecret();
  const expectedSig = crypto
    .createHmac('sha256', secret)
    .update(encodedPayload)
    .digest('base64url');

  const sigBufA = Buffer.from(providedSig);
  const sigBufB = Buffer.from(expectedSig);
  if (sigBufA.length !== sigBufB.length || !crypto.timingSafeEqual(sigBufA, sigBufB)) {
    return false;
  }

  try {
    const parsed = JSON.parse(Buffer.from(encodedPayload, 'base64url').toString('utf8'));
    return parsed.role === 'teacher_admin' && typeof parsed.exp === 'number' && parsed.exp > Date.now();
  } catch {
    return false;
  }
}

export async function handleAdminGetStatus(authHeader) {
  try {
    const envPass = process.env.TEACHER_ADMIN_PASSWORD?.trim();
    if (envPass) {
      const authenticated = await verifyAdminBearerToken(authHeader);
      return {
        status: 200,
        body: {
          hasEnvPassword: true,
          isClaimed: true,
          authenticated,
          storageMode: getStorageMode(),
        },
      };
    }

    const store = await readStore();
    const authenticated = await verifyAdminBearerToken(authHeader);

    return {
      status: 200,
      body: {
        hasEnvPassword: false,
        isClaimed: Boolean(store.adminPasswordHash),
        authenticated,
        storageMode: getStorageMode(),
      },
    };
  } catch (err) {
    console.error('[admin status error]', err);
    const kvStatus = err && typeof err === 'object' ? err.kvStatus : undefined;
    return {
      status: kvStatus === 403 || kvStatus === 401 ? 503 : 500,
      body: {
        error: err instanceof Error ? err.message : 'Gagal memeriksa status admin.',
      },
    };
  }
}

export async function handleAdminAction(payload) {
  try {
    const action = payload?.action;
    const password = typeof payload?.password === 'string' ? payload.password : '';
    const envPass = process.env.TEACHER_ADMIN_PASSWORD?.trim();

    if (action === 'setup') {
      if (envPass) {
        return {
          status: 403,
          body: { error: 'Kata sandi admin telah ditetapkan oleh konfigurasi server (env).' },
        };
      }
      const store = await readStore();
      if (store.adminPasswordHash) {
        return {
          status: 409,
          body: { error: 'Kata sandi admin sudah pernah diaktifkan sebelumnya. Silakan login.' },
        };
      }
      if (password.trim().length < 6 || password.length > 128) {
        return {
          status: 400,
          body: { error: 'Kata sandi minimal 6 karakter dan maksimal 128 karakter.' },
        };
      }
      const hash = hashPassword(password);
      await writeStore({ ...store, adminPasswordHash: hash });
      const token = await createAdminToken();
      return {
        status: 200,
        body: { token, storageMode: getStorageMode() },
      };
    }

    if (action === 'login') {
      if (!password || password.length > 128) {
        return { status: 400, body: { error: 'Masukkan kata sandi guru.' } };
      }

      if (envPass) {
        if (!timingSafeCompareStrings(password, envPass)) {
          return { status: 401, body: { error: 'Kata sandi guru tidak sesuai.' } };
        }
        const token = await createAdminToken();
        return { status: 200, body: { token, storageMode: getStorageMode() } };
      }

      const store = await readStore();
      if (!store.adminPasswordHash) {
        return {
          status: 400,
          body: { error: 'Kata sandi guru belum diaktifkan. Silakan lakukan aktivasi awal.' },
        };
      }

      if (!verifyPasswordHash(password, store.adminPasswordHash)) {
        return { status: 401, body: { error: 'Kata sandi guru tidak sesuai.' } };
      }

      const token = await createAdminToken();
      return { status: 200, body: { token, storageMode: getStorageMode() } };
    }

    return { status: 400, body: { error: 'Aksi admin tidak dikenal.' } };
  } catch (err) {
    console.error('[admin action error]', err);
    return {
      status: 500,
      body: {
        error: err instanceof Error ? err.message : 'Gagal memproses autentikasi admin.',
      },
    };
  }
}

function sanitizeText(val, maxLen, fallback = '') {
  if (typeof val !== 'string') return fallback;
  const trimmed = val.trim().slice(0, maxLen);
  return trimmed || fallback;
}

function clampNum(val, min, max) {
  if (typeof val !== 'number' || Number.isNaN(val)) return min;
  return Math.max(min, Math.min(max, Math.round(val)));
}

export async function handleSubmitAttempt(rawBody) {
  try {
    if (!rawBody || typeof rawBody !== 'object') {
      return { status: 400, body: { error: 'Data hasil ujian tidak valid.' } };
    }
    const input = rawBody;
    const attemptId = sanitizeText(input.attemptId, 80);
    const rawProfile = input.profile && typeof input.profile === 'object' ? input.profile : {};

    const name = sanitizeText(rawProfile.name, 100);
    if (!attemptId || !name) {
      return { status: 400, body: { error: 'Identitas peserta dan ID percobaan wajib diisi.' } };
    }

    const examGrade = sanitizeExamGrade(input.examGrade);
    const examSubject = sanitizeExamSubject(input.examSubject);
    const maxDurationSeconds = examSubject === 'matematika' ? 7200 : 5400;

    const record = {
      attemptId,
      examSubject,
      examGrade,
      profile: {
        name,
        studentNumber: sanitizeText(rawProfile.studentNumber, 30, '-'),
        className: sanitizeText(rawProfile.className, 30, examGrade),
      },
      startedAt: typeof input.startedAt === 'number' ? input.startedAt : Date.now(),
      submittedAt: typeof input.submittedAt === 'number' ? input.submittedAt : Date.now(),
      durationSeconds: clampNum(input.durationSeconds, 1, maxDurationSeconds),
      autoSubmitted: Boolean(input.autoSubmitted),
      answers: input.answers && typeof input.answers === 'object' ? input.answers : {},
      doubtfulNumbers: Array.isArray(input.doubtfulNumbers)
        ? input.doubtfulNumbers.filter((n) => typeof n === 'number').slice(0, 100)
        : [],
      objectiveScore: clampNum(input.objectiveScore, 0, 100),
      essayScore: clampNum(input.essayScore, 0, 100),
      totalScore: clampNum(input.totalScore, 0, 100),
      essayStatus:
        input.essayStatus === 'partial_error'
          ? 'partial_error'
          : input.essayStatus === 'grading'
            ? 'grading'
            : 'completed',
      essayError: typeof input.essayError === 'string' ? input.essayError.slice(0, 400) : undefined,
      essayEvaluations:
        input.essayEvaluations && typeof input.essayEvaluations === 'object'
          ? input.essayEvaluations
          : {},
      questionDetails:
        input.questionDetails && typeof input.questionDetails === 'object'
          ? input.questionDetails
          : {},
      receivedAt: Date.now(),
    };

    const store = await readStore();
    const filtered = store.submissions.filter((s) => s.attemptId !== record.attemptId);
    const updated = [record, ...filtered]
      .sort((a, b) => b.submittedAt - a.submittedAt)
      .slice(0, 200);

    await writeStore({ ...store, submissions: updated });

    return {
      status: 200,
      body: {
        saved: true,
        attemptId: record.attemptId,
        storageMode: getStorageMode(),
      },
    };
  } catch (err) {
    console.error('[submit attempt error]', err);
    return {
      status: 500,
      body: {
        error: err instanceof Error ? err.message : 'Gagal menyimpan hasil ujian ke server.',
      },
    };
  }
}

export async function handleListSubmissions(authHeader) {
  try {
    const isAuthed = await verifyAdminBearerToken(authHeader);
    if (!isAuthed) {
      return { status: 401, body: { error: 'Akses ditolak. Silakan login sebagai Guru Admin.' } };
    }

    const store = await readStore();
    return {
      status: 200,
      body: {
        submissions: store.submissions,
        storageMode: getStorageMode(),
      },
    };
  } catch (err) {
    console.error('[list submissions error]', err);
    return {
      status: 500,
      body: {
        error: err instanceof Error ? err.message : 'Gagal memuat daftar hasil siswa.',
      },
    };
  }
}

export async function handleDeleteSubmission(authHeader, attemptId) {
  try {
    const isAuthed = await verifyAdminBearerToken(authHeader);
    if (!isAuthed) {
      return { status: 401, body: { error: 'Akses ditolak. Silakan login sebagai Guru Admin.' } };
    }

    if (!attemptId) {
      return { status: 400, body: { error: 'attemptId wajib disertakan.' } };
    }

    const store = await readStore();
    const updated = store.submissions.filter((s) => s.attemptId !== attemptId);
    await writeStore({ ...store, submissions: updated });
    return {
      status: 200,
      body: { deleted: true, submissions: updated },
    };
  } catch (err) {
    console.error('[delete submission error]', err);
    return {
      status: 500,
      body: {
        error: err instanceof Error ? err.message : 'Gagal menghapus data siswa.',
      },
    };
  }
}

// ============================================================================
// Live Active Sessions & Admin Kick Control
// ============================================================================

const SESSIONS_STORE_KEY = 'catasn_sas_mtk_sessions_v1';
let memorySessionsFallback = { sessions: [], kicked: {} };

function getLocalSessionsPath() {
  const isServerless = Boolean(process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME);
  if (isServerless) {
    return '/tmp/catasn_sessions.json';
  }
  return path.resolve(process.cwd(), 'data', 'catasn_sessions.json');
}

function pruneSessionsStore(raw) {
  const now = Date.now();
  const maxSessionAgeMs = 6 * 60 * 60 * 1000; // 6 jam
  const maxKickedAgeMs = 24 * 60 * 60 * 1000; // 24 jam

  const sessions = Array.isArray(raw?.sessions)
    ? raw.sessions.filter(
        (s) =>
          s &&
          typeof s.sessionId === 'string' &&
          typeof s.lastSeenAt === 'number' &&
          now - s.lastSeenAt < maxSessionAgeMs
      )
    : [];

  const kicked = {};
  if (raw?.kicked && typeof raw.kicked === 'object') {
    for (const [sid, info] of Object.entries(raw.kicked)) {
      if (
        info &&
        typeof info === 'object' &&
        typeof info.kickedAt === 'number' &&
        now - info.kickedAt < maxKickedAgeMs
      ) {
        kicked[sid] = info;
      }
    }
  }

  return { sessions, kicked };
}

async function readSessionsStore() {
  const kv = getKvConfig();
  if (kv) {
    try {
      const resp = await fetch(`${kv.url}/get/${encodeURIComponent(SESSIONS_STORE_KEY)}`, {
        headers: { Authorization: `Bearer ${kv.token}` },
        cache: 'no-store',
      });
      if (!resp.ok) {
        const errText = await resp.text().catch(() => '');
        throw createKvHttpError('KV sessions read failed', resp.status, errText);
      }
      const json = await resp.json();
      if (json.result) {
        const parsed = parseKvJson(json.result);
        if (parsed) {
          return pruneSessionsStore(parsed);
        }
      }
      return { sessions: [], kicked: {} };
    } catch (err) {
      console.error('[KV sessions read error]', err);
      throw err;
    }
  }

  const filePath = getLocalSessionsPath();
  try {
    if (fs.existsSync(filePath)) {
      const raw = fs.readFileSync(filePath, 'utf8');
      return pruneSessionsStore(JSON.parse(raw));
    }
  } catch {
    // Fallback to memory store
  }

  return pruneSessionsStore(memorySessionsFallback);
}

async function writeSessionsStore(store) {
  const pruned = pruneSessionsStore(store);
  memorySessionsFallback = pruned;
  const kv = getKvConfig();
  if (kv) {
    const resp = await fetch(`${kv.url}/set/${encodeURIComponent(SESSIONS_STORE_KEY)}`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${kv.token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(pruned),
    });
    if (!resp.ok) {
      const errText = await resp.text().catch(() => '');
      throw createKvHttpError('KV sessions write failed', resp.status, errText);
    }
    return;
  }

  try {
    const filePath = getLocalSessionsPath();
    const dir = path.dirname(filePath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(filePath, JSON.stringify(pruned, null, 2), 'utf8');
  } catch (err) {
    console.error('[Local sessions write fallback]', err);
  }
}

const RESUME_RATE_WINDOW_MS = 5 * 60 * 1000; // 5 menit
const RESUME_RATE_MAX = 15;
const resumeRateBuckets = new Map();

function checkResumeRateLimit(bucketKey) {
  const key = sanitizeText(bucketKey, 80, 'anon').toLowerCase();
  const now = Date.now();
  const entry = resumeRateBuckets.get(key);
  if (!entry || now > entry.resetAt) {
    resumeRateBuckets.set(key, { count: 1, resetAt: now + RESUME_RATE_WINDOW_MS });
    if (resumeRateBuckets.size > 500) {
      for (const [k, v] of resumeRateBuckets.entries()) {
        if (now > v.resetAt) resumeRateBuckets.delete(k);
      }
    }
    return true;
  }
  if (entry.count >= RESUME_RATE_MAX) {
    return false;
  }
  entry.count += 1;
  return true;
}

function hashSyncToken(token) {
  return crypto.createHash('sha256').update(String(token)).digest('hex');
}

function generateSyncToken() {
  return crypto.randomBytes(24).toString('hex');
}

function generateUniqueResumeCode(existingSessions) {
  const used = new Set(
    (existingSessions || [])
      .map((s) => (typeof s?.resumeCode === 'string' ? s.resumeCode.toUpperCase() : ''))
      .filter(Boolean)
  );
  for (let attempt = 0; attempt < 25; attempt++) {
    let code = '';
    for (let i = 0; i < 6; i++) {
      code += TOKEN_CHARSET[crypto.randomInt(0, TOKEN_CHARSET.length)];
    }
    if (!used.has(code)) return code;
  }
  return generateRandomExamToken();
}

function normalizeIdentityName(raw) {
  return sanitizeText(raw, 100)
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
}

function normalizeIdentityClass(raw) {
  return sanitizeText(raw, 30)
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, '');
}

function normalizeIdentityNumber(raw) {
  const cleaned = sanitizeText(raw, 30)
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, '');
  if (!cleaned) return '';
  return cleaned.replace(/^0+(?=\d)/, '');
}

function sanitizeSessionAnswers(rawAnswers) {
  if (!rawAnswers || typeof rawAnswers !== 'object' || Array.isArray(rawAnswers)) {
    return {};
  }
  const validOptionLetters = new Set(['A', 'B', 'C', 'D', 'E']);
  const validMapValues = new Set(['B', 'S', 'A', 'C', 'D', 'E']);
  const clean = {};
  const entries = Object.entries(rawAnswers).slice(0, 100);

  for (const [key, val] of entries) {
    if (key === '__proto__' || key === 'constructor' || key === 'prototype') continue;
    const qNum = Number(key);
    if (!Number.isInteger(qNum) || qNum < 1 || qNum > 100) continue;
    if (val === undefined || val === null) continue;

    if (typeof val === 'string') {
      clean[qNum] = val.slice(0, 8000);
    } else if (Array.isArray(val)) {
      const letters = [];
      for (const item of val.slice(0, 5)) {
        if (typeof item === 'string' && validOptionLetters.has(item) && !letters.includes(item)) {
          letters.push(item);
        }
      }
      if (letters.length > 0) {
        clean[qNum] = letters;
      }
    } else if (typeof val === 'object') {
      const mapped = {};
      for (const subKey of ['1', '2', '3']) {
        const subVal = val[subKey];
        if (typeof subVal === 'string' && validMapValues.has(subVal)) {
          mapped[subKey] = subVal;
        }
      }
      if (Object.keys(mapped).length > 0) {
        clean[qNum] = mapped;
      }
    }
  }

  // Cap total serialized answers size to ~40 KB per active session
  if (JSON.stringify(clean).length > 40_000) {
    for (const [k, v] of Object.entries(clean)) {
      if (typeof v === 'string' && v.length > 3000) {
        clean[k] = v.slice(0, 3000);
      }
    }
  }
  return clean;
}

function sanitizeDoubtfulNumbers(raw) {
  if (!Array.isArray(raw)) return [];
  const set = new Set();
  for (const item of raw.slice(0, 100)) {
    const n = Number(item);
    if (Number.isInteger(n) && n >= 1 && n <= 100) {
      set.add(n);
    }
  }
  return Array.from(set).sort((a, b) => a - b);
}

function toPublicAdminSession(s) {
  const savedAnswerCount =
    s?.answers && typeof s.answers === 'object' ? Object.keys(s.answers).length : 0;
  return {
    sessionId: s.sessionId,
    examSubject: s.examSubject,
    examGrade: s.examGrade,
    resumeCode: s.resumeCode || undefined,
    resumeCount: typeof s.resumeCount === 'number' ? s.resumeCount : 0,
    lastResumedAt: typeof s.lastResumedAt === 'number' ? s.lastResumedAt : undefined,
    savedAnswerCount,
    profile: s.profile,
    startedAt: s.startedAt,
    deadlineAt: s.deadlineAt,
    lastSeenAt: s.lastSeenAt,
    currentQuestionNumber: s.currentQuestionNumber,
    answeredCount: s.answeredCount,
    doubtfulCount: s.doubtfulCount,
    status: s.status,
    kickReason: s.kickReason,
  };
}

async function verifyExamAccessTokenForSubject(subjectId, rawToken) {
  const tokenStore = await ensureFreshTokenStore();
  if (!tokenStore.requireToken || !tokenStore.protectedSubjects.includes(subjectId)) {
    return { ok: true, required: false };
  }
  const provided = sanitizeText(rawToken, 16)
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, '');
  if (provided.length !== 6) {
    return {
      ok: false,
      required: true,
      status: 400,
      error: 'Masukkan 6 karakter token ujian aktif dari Guru / Pengawas untuk melanjutkan sesi.',
    };
  }
  const matchesCurrent = timingSafeCompareStrings(provided, tokenStore.currentToken);
  const matchesGracePrevious =
    Boolean(tokenStore.previousToken) &&
    Date.now() - tokenStore.previousRotatedAt <= 30_000 &&
    timingSafeCompareStrings(provided, tokenStore.previousToken);

  if (!matchesCurrent && !matchesGracePrevious) {
    return {
      ok: false,
      required: true,
      status: 403,
      error:
        'Token ujian tidak valid atau sudah kedaluwarsa. Minta token terbaru dari Guru Pengawas.',
    };
  }
  return { ok: true, required: true };
}

function findMatchingSessionByIdentity(sessions, { examSubject, examGrade, name, studentNumber, className }) {
  const targetName = normalizeIdentityName(name);
  const targetClass = normalizeIdentityClass(className);
  const targetNum = normalizeIdentityNumber(studentNumber);
  if (!targetName || !targetClass) return null;

  const candidates = sessions.filter((s) => {
    if (!s || s.examSubject !== examSubject || s.examGrade !== examGrade) return false;
    if (normalizeIdentityName(s.profile?.name) !== targetName) return false;
    if (normalizeIdentityClass(s.profile?.className) !== targetClass) return false;

    const storedNum = normalizeIdentityNumber(s.profile?.studentNumber);
    // Jika sesi asal memiliki nomor absen valid (bukan kosong/'-'), wajib cocok
    if (storedNum && targetNum && storedNum !== targetNum) return false;
    if (storedNum && !targetNum) return false;
    return true;
  });

  if (candidates.length === 0) return null;
  candidates.sort((a, b) => (b.lastSeenAt || 0) - (a.lastSeenAt || 0));
  return candidates[0];
}

export async function handleSessionAction(authHeader, rawBody) {
  try {
    if (!rawBody || typeof rawBody !== 'object') {
      return { status: 400, body: { error: 'Payload sesi tidak valid.' } };
    }

    const action = rawBody.action;

    if (action === 'heartbeat') {
      const sessionId = sanitizeText(rawBody.sessionId, 80);
      const rawProfile =
        rawBody.profile && typeof rawBody.profile === 'object' ? rawBody.profile : {};
      const name = sanitizeText(rawProfile.name, 100);
      if (!sessionId || !name) {
        return { status: 400, body: { error: 'sessionId dan nama peserta wajib diisi.' } };
      }

      const store = await readSessionsStore();
      const kickedInfo = store.kicked[sessionId];
      if (kickedInfo) {
        const updatedSessions = store.sessions.map((s) =>
          s.sessionId === sessionId
            ? { ...s, status: 'kicked', kickReason: kickedInfo.reason, lastSeenAt: Date.now() }
            : s
        );
        await writeSessionsStore({ ...store, sessions: updatedSessions });
        return {
          status: 200,
          body: {
            ok: true,
            kicked: true,
            reason: kickedInfo.reason,
          },
        };
      }

      const now = Date.now();
      const existing = store.sessions.find((s) => s.sessionId === sessionId) || null;
      const incomingSyncToken = sanitizeText(rawBody.syncToken, 100);

      // Lindungi sesi aktif dari overwrite perangkat lama setelah dilanjutkan di perangkat lain
      if (existing && existing.syncTokenHash) {
        const incomingHash = incomingSyncToken ? hashSyncToken(incomingSyncToken) : '';
        if (!incomingHash || !timingSafeCompareStrings(incomingHash, existing.syncTokenHash)) {
          return {
            status: 200,
            body: {
              ok: false,
              kicked: false,
              takenOver: true,
              reason:
                'Sesi ujian Anda telah dilanjutkan pada browser atau perangkat lain. Tab ini dihentikan agar jawaban terbaru tidak tertimpa.',
            },
          };
        }
      }

      let issuedSyncToken = null;
      let syncTokenHash = existing?.syncTokenHash || null;
      if (!syncTokenHash) {
        // Sesi baru (atau migrasi sesi lama tanpa syncTokenHash)
        if (
          existing &&
          normalizeIdentityName(existing.profile?.name) !== normalizeIdentityName(name)
        ) {
          return { status: 403, body: { error: 'Identitas sesi tidak cocok.' } };
        }
        issuedSyncToken = generateSyncToken();
        syncTokenHash = hashSyncToken(issuedSyncToken);
      }

      const resumeCode =
        existing?.resumeCode || generateUniqueResumeCode(store.sessions);

      const examGrade = existing?.examGrade || sanitizeExamGrade(rawBody.examGrade);
      const examSubject = existing?.examSubject || sanitizeExamSubject(rawBody.examSubject);
      const maxDurationMs = (examSubject === 'matematika' ? 7200 : 5400) * 1000;

      // Server otoritatif atas startedAt dan deadlineAt setelah sesi tercatat
      const rawStartedAt =
        typeof rawBody.startedAt === 'number' && Number.isFinite(rawBody.startedAt)
          ? Math.min(rawBody.startedAt, now + 5000)
          : now;
      const startedAt = existing?.startedAt ?? rawStartedAt;
      const boundedDeadline = Math.min(
        typeof rawBody.deadlineAt === 'number' && Number.isFinite(rawBody.deadlineAt)
          ? rawBody.deadlineAt
          : startedAt + maxDurationMs,
        startedAt + maxDurationMs + 5000
      );
      const deadlineAt = existing?.deadlineAt ?? boundedDeadline;

      const hasAnswersPayload =
        rawBody.answers && typeof rawBody.answers === 'object' && !Array.isArray(rawBody.answers);
      const answers = hasAnswersPayload
        ? sanitizeSessionAnswers(rawBody.answers)
        : existing?.answers || {};

      const hasDoubtfulPayload = Array.isArray(rawBody.doubtfulNumbers);
      const doubtfulNumbers = hasDoubtfulPayload
        ? sanitizeDoubtfulNumbers(rawBody.doubtfulNumbers)
        : existing?.doubtfulNumbers || [];

      const currentQuestionIndex =
        typeof rawBody.currentQuestionIndex === 'number' &&
        Number.isInteger(rawBody.currentQuestionIndex)
          ? clampNum(rawBody.currentQuestionIndex, 0, 99)
          : existing?.currentQuestionIndex ??
            Math.max(0, clampNum(rawBody.currentQuestionNumber, 1, 100) - 1);

      const deviceId = sanitizeText(rawBody.deviceId, 80) || existing?.deviceId || '';
      const shuffleSeed =
        existing?.shuffleSeed || sanitizeText(rawBody.shuffleSeed, 80) || deviceId || 'local';

      const sessionRecord = {
        sessionId,
        examSubject,
        examGrade,
        resumeCode,
        syncTokenHash,
        deviceId,
        shuffleSeed,
        resumeCount: existing?.resumeCount || 0,
        lastResumedAt: existing?.lastResumedAt,
        profile: {
          name,
          studentNumber: sanitizeText(rawProfile.studentNumber, 30, '-'),
          className: sanitizeText(rawProfile.className, 30, examGrade),
        },
        startedAt,
        deadlineAt,
        lastSeenAt: now,
        currentQuestionIndex,
        currentQuestionNumber: clampNum(rawBody.currentQuestionNumber, 1, 100),
        answeredCount: clampNum(rawBody.answeredCount, 0, 100),
        doubtfulCount: hasDoubtfulPayload
          ? doubtfulNumbers.length
          : clampNum(rawBody.doubtfulCount, 0, 100),
        answers,
        doubtfulNumbers,
        status: 'active',
      };

      const filtered = store.sessions.filter((s) => s.sessionId !== sessionId);
      const updated = [sessionRecord, ...filtered]
        .sort((a, b) => b.lastSeenAt - a.lastSeenAt)
        .slice(0, 200);

      await writeSessionsStore({ ...store, sessions: updated });
      return {
        status: 200,
        body: {
          ok: true,
          kicked: false,
          resumeCode,
          ...(issuedSyncToken ? { syncToken: issuedSyncToken } : {}),
          startedAt,
          deadlineAt,
          shuffleSeed,
          storageMode: getStorageMode(),
        },
      };
    }

    if (action === 'check_resume') {
      const deviceId = sanitizeText(rawBody.deviceId, 80, 'anon');
      if (!checkResumeRateLimit(`check:${deviceId}`)) {
        return {
          status: 429,
          body: { error: 'Terlalu banyak percobaan pemeriksaan sesi. Coba lagi beberapa menit lagi.' },
        };
      }

      const examSubject = sanitizeExamSubject(rawBody.examSubject);
      const examGrade = sanitizeExamGrade(rawBody.examGrade);
      const tokenCheck = await verifyExamAccessTokenForSubject(examSubject, rawBody.token);
      if (!tokenCheck.ok) {
        return { status: tokenCheck.status || 403, body: { error: tokenCheck.error } };
      }

      const store = await readSessionsStore();
      const matched = findMatchingSessionByIdentity(store.sessions, {
        examSubject,
        examGrade,
        name: rawBody.name,
        studentNumber: rawBody.studentNumber,
        className: rawBody.className,
      });

      if (!matched || matched.status === 'kicked' || store.kicked[matched.sessionId]) {
        return { status: 200, body: { found: false } };
      }

      const now = Date.now();
      return {
        status: 200,
        body: {
          found: true,
          summary: {
            examSubject: matched.examSubject,
            examGrade: matched.examGrade,
            profile: matched.profile,
            answeredCount: matched.answeredCount || 0,
            savedAnswerCount:
              matched.answers && typeof matched.answers === 'object'
                ? Object.keys(matched.answers).length
                : 0,
            currentQuestionNumber: matched.currentQuestionNumber || 1,
            remainingSeconds: Math.max(0, Math.ceil((matched.deadlineAt - now) / 1000)),
            isExpired: matched.deadlineAt <= now,
            lastSeenAt: matched.lastSeenAt,
            serverTime: now,
          },
        },
      };
    }

    if (action === 'resume') {
      const deviceId = sanitizeText(rawBody.deviceId, 80);
      if (!deviceId) {
        return { status: 400, body: { error: 'Identitas perangkat (deviceId) tidak valid.' } };
      }
      if (!checkResumeRateLimit(`resume:${deviceId}`)) {
        return {
          status: 429,
          body: {
            error:
              'Terlalu banyak percobaan pemulihan sesi. Tunggu beberapa menit atau hubungi Guru Pengawas.',
          },
        };
      }

      const mode = rawBody.mode === 'code' ? 'code' : 'identity';
      const store = await readSessionsStore();
      let matched = null;

      if (mode === 'code') {
        const cleanCode = sanitizeText(rawBody.resumeCode, 16)
          .toUpperCase()
          .replace(/[^A-Z0-9]/g, '');
        if (cleanCode.length !== 6) {
          return {
            status: 400,
            body: { error: 'Masukkan 6 karakter Kode Lanjut yang valid (lihat di Guru Pengawas).' },
          };
        }

        // Validasi token terlebih dahulu bila token global wajib agar tidak membocorkan keberadaan kode
        const tokenStore = await ensureFreshTokenStore();
        let tokenPreValidated = false;
        if (tokenStore.requireToken) {
          const provided = sanitizeText(rawBody.token, 16)
            .toUpperCase()
            .replace(/[^A-Z0-9]/g, '');
          if (provided.length === 6) {
            const matchesCurrent = timingSafeCompareStrings(provided, tokenStore.currentToken);
            const matchesGrace =
              Boolean(tokenStore.previousToken) &&
              Date.now() - tokenStore.previousRotatedAt <= 30_000 &&
              timingSafeCompareStrings(provided, tokenStore.previousToken);
            if (!matchesCurrent && !matchesGrace) {
              return {
                status: 403,
                body: {
                  error:
                    'Token ujian tidak valid atau sudah kedaluwarsa. Minta token terbaru dari Guru Pengawas.',
                },
              };
            }
            tokenPreValidated = true;
          }
        }

        for (const s of store.sessions) {
          if (
            typeof s.resumeCode === 'string' &&
            s.resumeCode.length === 6 &&
            timingSafeCompareStrings(cleanCode, s.resumeCode.toUpperCase())
          ) {
            matched = s;
            break;
          }
        }

        if (!matched) {
          if (tokenStore.requireToken && !tokenPreValidated) {
            return {
              status: 400,
              body: {
                error:
                  'Masukkan 6 karakter token ujian aktif dari Guru / Pengawas untuk melanjutkan sesi.',
              },
            };
          }
          return {
            status: 404,
            body: {
              error:
                'Sesi dengan Kode Lanjut tersebut tidak ditemukan atau sudah selesai dikumpulkan.',
            },
          };
        }

        if (!tokenPreValidated) {
          const tokenCheck = await verifyExamAccessTokenForSubject(
            matched.examSubject,
            rawBody.token
          );
          if (!tokenCheck.ok) {
            return { status: tokenCheck.status || 403, body: { error: tokenCheck.error } };
          }
        }
      } else {
        const examSubject = sanitizeExamSubject(rawBody.examSubject);
        const examGrade = sanitizeExamGrade(rawBody.examGrade);
        const tokenCheck = await verifyExamAccessTokenForSubject(examSubject, rawBody.token);
        if (!tokenCheck.ok) {
          return { status: tokenCheck.status || 403, body: { error: tokenCheck.error } };
        }

        const name = sanitizeText(rawBody.name, 100);
        const className = sanitizeText(rawBody.className, 30);
        if (!name || !className) {
          return {
            status: 400,
            body: { error: 'Nama Lengkap dan Kelas wajib diisi sesuai saat pertama mulai ujian.' },
          };
        }

        matched = findMatchingSessionByIdentity(store.sessions, {
          examSubject,
          examGrade,
          name,
          studentNumber: rawBody.studentNumber,
          className,
        });

        if (!matched) {
          return {
            status: 404,
            body: {
              error:
                'Tidak ditemukan sesi ujian aktif yang cocok dengan Nama, No. Absen, Kelas, dan Mapel tersebut. Coba periksa penulisan atau gunakan Kode Lanjut dari Guru Pengawas.',
            },
          };
        }
      }

      const kickedInfo = store.kicked[matched.sessionId];
      if (matched.status === 'kicked' || kickedInfo) {
        return {
          status: 403,
          body: {
            error:
              kickedInfo?.reason ||
              matched.kickReason ||
              'Sesi ujian ini dihentikan oleh Guru Pengawas. Minta Guru membuka izin lanjut di Panel Admin.',
          },
        };
      }

      // Rotasi syncToken agar perangkat/tab lama tidak dapat menimpa jawaban baru
      const now = Date.now();
      const newSyncToken = generateSyncToken();
      const newSyncTokenHash = hashSyncToken(newSyncToken);
      const nextResumeCount = (matched.resumeCount || 0) + 1;
      const resumeCode = matched.resumeCode || generateUniqueResumeCode(store.sessions);
      const shuffleSeed = matched.shuffleSeed || matched.deviceId || 'local';

      const updatedRecord = {
        ...matched,
        resumeCode,
        syncTokenHash: newSyncTokenHash,
        deviceId,
        shuffleSeed,
        resumeCount: nextResumeCount,
        lastResumedAt: now,
        lastSeenAt: now,
        status: 'active',
      };

      const updatedSessions = store.sessions.map((s) =>
        s.sessionId === matched.sessionId ? updatedRecord : s
      );
      await writeSessionsStore({ ...store, sessions: updatedSessions });

      return {
        status: 200,
        body: {
          ok: true,
          isExpired: updatedRecord.deadlineAt <= now,
          serverTime: now,
          session: {
            sessionId: updatedRecord.sessionId,
            examSubject: updatedRecord.examSubject,
            examGrade: updatedRecord.examGrade,
            deviceId,
            shuffleSeed,
            resumeCode,
            syncToken: newSyncToken,
            resumeCount: nextResumeCount,
            tokenVerified: true,
            tokenVerifiedAt: now,
            profile: updatedRecord.profile,
            startedAt: updatedRecord.startedAt,
            deadlineAt: updatedRecord.deadlineAt,
            currentQuestionIndex: updatedRecord.currentQuestionIndex ?? 0,
            answers: updatedRecord.answers || {},
            doubtfulNumbers: updatedRecord.doubtfulNumbers || [],
          },
        },
      };
    }

    if (action === 'finish') {
      const sessionId = sanitizeText(rawBody.sessionId, 80);
      if (!sessionId) {
        return { status: 400, body: { error: 'sessionId wajib diisi.' } };
      }
      const store = await readSessionsStore();
      const existing = store.sessions.find((s) => s.sessionId === sessionId);
      if (existing && existing.syncTokenHash) {
        const incomingSyncToken = sanitizeText(rawBody.syncToken, 100);
        const incomingHash = incomingSyncToken ? hashSyncToken(incomingSyncToken) : '';
        if (!incomingHash || !timingSafeCompareStrings(incomingHash, existing.syncTokenHash)) {
          return { status: 403, body: { error: 'Token sinkronisasi sesi tidak cocok.' } };
        }
      }
      const updated = store.sessions.filter((s) => s.sessionId !== sessionId);
      await writeSessionsStore({ ...store, sessions: updated });
      return { status: 200, body: { ok: true } };
    }

    if (action === 'kick') {
      const isAuthed = await verifyAdminBearerToken(authHeader);
      if (!isAuthed) {
        return { status: 401, body: { error: 'Akses ditolak. Silakan login sebagai Guru Admin.' } };
      }
      const sessionId = sanitizeText(rawBody.sessionId, 80);
      if (!sessionId) {
        return { status: 400, body: { error: 'sessionId wajib disertakan.' } };
      }
      const reason = sanitizeText(
        rawBody.reason,
        240,
        'Sesi ujian Anda dihentikan oleh Guru / Pengawas Admin.'
      );

      const store = await readSessionsStore();
      const nextKicked = {
        ...store.kicked,
        [sessionId]: { kickedAt: Date.now(), reason },
      };
      const updatedSessions = store.sessions.map((s) =>
        s.sessionId === sessionId ? { ...s, status: 'kicked', kickReason: reason } : s
      );
      await writeSessionsStore({ sessions: updatedSessions, kicked: nextKicked });
      return {
        status: 200,
        body: {
          kicked: true,
          sessions: updatedSessions.map(toPublicAdminSession),
          serverTime: Date.now(),
        },
      };
    }

    if (action === 'unkick') {
      const isAuthed = await verifyAdminBearerToken(authHeader);
      if (!isAuthed) {
        return { status: 401, body: { error: 'Akses ditolak. Silakan login sebagai Guru Admin.' } };
      }
      const sessionId = sanitizeText(rawBody.sessionId, 80);
      if (!sessionId) {
        return { status: 400, body: { error: 'sessionId wajib disertakan.' } };
      }
      const store = await readSessionsStore();
      const nextKicked = { ...store.kicked };
      delete nextKicked[sessionId];
      const updatedSessions = store.sessions.map((s) =>
        s.sessionId === sessionId
          ? { ...s, status: 'active', kickReason: undefined }
          : s
      );
      await writeSessionsStore({ sessions: updatedSessions, kicked: nextKicked });
      return {
        status: 200,
        body: {
          unkicked: true,
          sessions: updatedSessions.map(toPublicAdminSession),
          serverTime: Date.now(),
        },
      };
    }

    if (action === 'remove') {
      const isAuthed = await verifyAdminBearerToken(authHeader);
      if (!isAuthed) {
        return { status: 401, body: { error: 'Akses ditolak. Silakan login sebagai Guru Admin.' } };
      }
      const sessionId = sanitizeText(rawBody.sessionId, 80);
      if (!sessionId) {
        return { status: 400, body: { error: 'sessionId wajib disertakan.' } };
      }
      const store = await readSessionsStore();
      const updatedSessions = store.sessions.filter((s) => s.sessionId !== sessionId);
      await writeSessionsStore({ ...store, sessions: updatedSessions });
      return {
        status: 200,
        body: {
          removed: true,
          sessions: updatedSessions.map(toPublicAdminSession),
          serverTime: Date.now(),
        },
      };
    }

    return { status: 400, body: { error: 'Aksi sesi tidak dikenal.' } };
  } catch (err) {
    console.error('[session action error]', err);
    return {
      status: 500,
      body: {
        error: err instanceof Error ? err.message : 'Gagal memproses status sesi peserta.',
      },
    };
  }
}

export async function handleListActiveSessions(authHeader) {
  try {
    const isAuthed = await verifyAdminBearerToken(authHeader);
    if (!isAuthed) {
      return { status: 401, body: { error: 'Akses ditolak. Silakan login sebagai Guru Admin.' } };
    }

    const store = await readSessionsStore();
    return {
      status: 200,
      body: {
        sessions: store.sessions.map(toPublicAdminSession),
        storageMode: getStorageMode(),
        serverTime: Date.now(),
      },
    };
  } catch (err) {
    console.error('[list active sessions error]', err);
    return {
      status: 500,
      body: {
        error: err instanceof Error ? err.message : 'Gagal memuat daftar peserta aktif.',
      },
    };
  }
}

// ============================================================================
// Custom Subject Question Packs Store (Multi-Subject Exam Bank)
// ============================================================================

const CUSTOM_PACKS_STORE_KEY = 'catasn_sas_custom_packs_v1';
let memoryCustomPacksFallback = { packs: {} };

function getLocalCustomPacksPath() {
  const isServerless = Boolean(process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME);
  if (isServerless) {
    return '/tmp/catasn_custom_packs.json';
  }
  return path.resolve(process.cwd(), 'data', 'catasn_custom_packs.json');
}

async function readCustomPacksStore(useCache = false) {
  const kv = getKvConfig();
  if (kv) {
    if (useCache && customPacksCache.data && Date.now() < customPacksCache.expiresAt) {
      return customPacksCache.data;
    }
    const resp = await fetch(`${kv.url}/get/${encodeURIComponent(CUSTOM_PACKS_STORE_KEY)}`, {
      headers: { Authorization: `Bearer ${kv.token}` },
      cache: 'no-store',
    });
    if (!resp.ok) {
      const errText = await resp.text().catch(() => '');
      throw createKvHttpError('KV packs read failed', resp.status, errText);
    }
    const json = await resp.json();
    let result = { packs: {} };
    if (json.result) {
      const parsed = parseKvJson(json.result);
      if (parsed && parsed.packs && typeof parsed.packs === 'object') {
        result = { packs: parsed.packs };
      }
    }
    customPacksCache = { data: result, expiresAt: Date.now() + 15_000 };
    return result;
  }

  const filePath = getLocalCustomPacksPath();
  try {
    if (fs.existsSync(filePath)) {
      const raw = fs.readFileSync(filePath, 'utf8');
      const parsed = JSON.parse(raw);
      if (parsed && parsed.packs && typeof parsed.packs === 'object') {
        return { packs: parsed.packs };
      }
    }
  } catch {
    // Fallback to memory store
  }

  return memoryCustomPacksFallback;
}

async function writeCustomPacksStore(store) {
  memoryCustomPacksFallback = store;
  customPacksCache = { data: store, expiresAt: Date.now() + 15_000 };
  const kv = getKvConfig();
  if (kv) {
    const resp = await fetch(`${kv.url}/set/${encodeURIComponent(CUSTOM_PACKS_STORE_KEY)}`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${kv.token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(store),
    });
    if (!resp.ok) {
      const errText = await resp.text().catch(() => '');
      customPacksCache = { data: null, expiresAt: 0 };
      throw createKvHttpError('KV packs write failed', resp.status, errText);
    }
    return;
  }

  try {
    const filePath = getLocalCustomPacksPath();
    const dir = path.dirname(filePath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(filePath, JSON.stringify(store, null, 2), 'utf8');
  } catch (err) {
    console.error('[Local custom packs write fallback]', err);
  }
}

export async function handleListCustomPacks() {
  try {
    const store = await readCustomPacksStore(true);
    return {
      status: 200,
      body: {
        packs: Object.values(store.packs || {}),
        storageMode: getStorageMode(),
      },
    };
  } catch (err) {
    console.error('[list custom packs error]', err);
    return {
      status: 500,
      body: {
        error: err instanceof Error ? err.message : 'Gagal memuat bank soal mata pelajaran.',
      },
    };
  }
}

export async function handleSaveCustomPack(authHeader, rawBody) {
  try {
    const isAuthed = await verifyAdminBearerToken(authHeader);
    if (!isAuthed) {
      return { status: 401, body: { error: 'Akses ditolak. Silakan login sebagai Guru Admin.' } };
    }

    if (!rawBody || typeof rawBody !== 'object') {
      return { status: 400, body: { error: 'Format data paket soal tidak valid.' } };
    }

    const rawSubject = rawBody.subjectId;
    if (typeof rawSubject !== 'string' || !VALID_SUBJECTS.includes(rawSubject)) {
      return { status: 400, body: { error: 'Mata pelajaran (subjectId) tidak dikenali.' } };
    }

    const rawGrade = rawBody.grade;
    if (rawGrade !== 'X' && rawGrade !== 'XI' && rawGrade !== 'XII') {
      return { status: 400, body: { error: 'Tingkat kelas harus X, XI, atau XII.' } };
    }

    if (!Array.isArray(rawBody.questions) || rawBody.questions.length === 0) {
      return { status: 400, body: { error: 'Daftar soal (questions) wajib diisi minimal 1 soal.' } };
    }

    const validTypes = ['pg', 'pg_kompleks', 'benar_salah', 'menjodohkan', 'isian_singkat', 'uraian'];
    for (const q of rawBody.questions) {
      if (
        !q ||
        typeof q.number !== 'number' ||
        !validTypes.includes(q.type) ||
        typeof q.prompt !== 'string' ||
        !q.prompt.trim()
      ) {
        return {
          status: 400,
          body: { error: 'Setiap soal wajib memiliki number, type (pg/pg_kompleks/benar_salah/menjodohkan/isian_singkat/uraian), dan prompt.' },
        };
      }
    }

    const packKey = `${rawSubject}:${rawGrade}`;
    const packRecord = {
      packKey,
      subjectId: rawSubject,
      grade: rawGrade,
      subtitle: typeof rawBody.subtitle === 'string' ? rawBody.subtitle.trim().slice(0, 300) : '',
      stimuli: Array.isArray(rawBody.stimuli) ? rawBody.stimuli : [],
      questions: rawBody.questions,
      updatedAt: Date.now(),
    };

    const store = await readCustomPacksStore();
    const nextPacks = { ...(store.packs || {}), [packKey]: packRecord };
    await writeCustomPacksStore({ packs: nextPacks });

    return {
      status: 200,
      body: {
        saved: true,
        pack: packRecord,
        packs: Object.values(nextPacks),
      },
    };
  } catch (err) {
    console.error('[save custom pack error]', err);
    return {
      status: 500,
      body: {
        error: err instanceof Error ? err.message : 'Gagal menyimpan paket soal mata pelajaran.',
      },
    };
  }
}

export async function handleDeleteCustomPack(authHeader, packKey) {
  try {
    const isAuthed = await verifyAdminBearerToken(authHeader);
    if (!isAuthed) {
      return { status: 401, body: { error: 'Akses ditolak. Silakan login sebagai Guru Admin.' } };
    }

    if (!packKey || typeof packKey !== 'string') {
      return { status: 400, body: { error: 'packKey wajib disertakan.' } };
    }

    const store = await readCustomPacksStore();
    const nextPacks = { ...(store.packs || {}) };
    delete nextPacks[packKey];
    await writeCustomPacksStore({ packs: nextPacks });

    return {
      status: 200,
      body: {
        deleted: true,
        packs: Object.values(nextPacks),
      },
    };
  } catch (err) {
    console.error('[delete custom pack error]', err);
    return {
      status: 500,
      body: {
        error: err instanceof Error ? err.message : 'Gagal menghapus paket soal kustom.',
      },
    };
  }
}

// ============================================================================
// Exam Access Token (Auto-Refresh Every 15 Minutes & Per-Subject Unlock Policy)
// ============================================================================

const TOKEN_STORE_KEY = 'catasn_sas_exam_token_v1';
const TOKEN_INTERVAL_MS = 15 * 60 * 1000; // 15 menit
const TOKEN_CHARSET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
let memoryTokenFallback = null;

function getLocalTokenPath() {
  const isServerless = Boolean(process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME);
  if (isServerless) {
    return '/tmp/catasn_token.json';
  }
  return path.resolve(process.cwd(), 'data', 'catasn_token.json');
}

function generateRandomExamToken() {
  let code = '';
  for (let i = 0; i < 6; i++) {
    code += TOKEN_CHARSET[crypto.randomInt(0, TOKEN_CHARSET.length)];
  }
  return code;
}

async function deriveSlotExamToken(slotIndex) {
  const secret = await getSigningSecret();
  const digest = crypto
    .createHmac('sha256', secret)
    .update(`catasn-token-slot:${slotIndex}`)
    .digest();
  let code = '';
  for (let i = 0; i < 6; i++) {
    code += TOKEN_CHARSET[digest[i] % TOKEN_CHARSET.length];
  }
  return code;
}

function normalizeProtectedSubjects(list) {
  if (!Array.isArray(list)) return [...VALID_SUBJECTS];
  const filtered = list.filter((s) => typeof s === 'string' && VALID_SUBJECTS.includes(s));
  return Array.from(new Set(filtered));
}

function normalizeTokenStore(raw) {
  if (!raw || typeof raw !== 'object') return null;
  if (typeof raw.currentToken !== 'string' || raw.currentToken.length !== 6) return null;
  const now = Date.now();
  const issuedAt = typeof raw.issuedAt === 'number' ? raw.issuedAt : now;
  const expiresAt = typeof raw.expiresAt === 'number' ? raw.expiresAt : issuedAt + TOKEN_INTERVAL_MS;
  return {
    currentToken: raw.currentToken,
    previousToken: typeof raw.previousToken === 'string' ? raw.previousToken : null,
    previousRotatedAt: typeof raw.previousRotatedAt === 'number' ? raw.previousRotatedAt : 0,
    issuedAt,
    expiresAt,
    requireToken: typeof raw.requireToken === 'boolean' ? raw.requireToken : true,
    protectedSubjects: normalizeProtectedSubjects(raw.protectedSubjects),
    history: Array.isArray(raw.history) ? raw.history.slice(0, 10) : [],
  };
}

async function readTokenStore() {
  const kv = getKvConfig();
  if (kv) {
    const resp = await fetch(`${kv.url}/get/${encodeURIComponent(TOKEN_STORE_KEY)}`, {
      headers: { Authorization: `Bearer ${kv.token}` },
      cache: 'no-store',
    });
    if (!resp.ok) {
      const errText = await resp.text().catch(() => '');
      throw createKvHttpError('KV token read failed', resp.status, errText);
    }
    const json = await resp.json();
    if (json.result) {
      const parsed = normalizeTokenStore(parseKvJson(json.result));
      if (parsed) return parsed;
    }
    return null;
  }

  const filePath = getLocalTokenPath();
  try {
    if (fs.existsSync(filePath)) {
      const raw = fs.readFileSync(filePath, 'utf8');
      const parsed = normalizeTokenStore(JSON.parse(raw));
      if (parsed) return parsed;
    }
  } catch {
    // Fallback to memory
  }

  return normalizeTokenStore(memoryTokenFallback);
}

async function writeTokenStore(store) {
  memoryTokenFallback = store;
  tokenPolicyCache = { data: null, expiresAt: 0 };
  const kv = getKvConfig();
  if (kv) {
    const resp = await fetch(`${kv.url}/set/${encodeURIComponent(TOKEN_STORE_KEY)}`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${kv.token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(store),
    });
    if (!resp.ok) {
      const errText = await resp.text().catch(() => '');
      throw createKvHttpError('KV token write failed', resp.status, errText);
    }
    return;
  }

  try {
    const filePath = getLocalTokenPath();
    const dir = path.dirname(filePath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(filePath, JSON.stringify(store, null, 2), 'utf8');
  } catch (err) {
    console.error('[Local token write fallback]', err);
  }
}

async function ensureFreshTokenStore() {
  const now = Date.now();
  const mode = getStorageMode();

  if (mode === 'ephemeral') {
    const existing = await readTokenStore();
    const slot = Math.floor(now / TOKEN_INTERVAL_MS);
    const slotStart = slot * TOKEN_INTERVAL_MS;
    const slotEnd = (slot + 1) * TOKEN_INTERVAL_MS;
    if (existing && now < existing.expiresAt) {
      return existing;
    }
    const fresh = {
      currentToken: await deriveSlotExamToken(slot),
      previousToken: await deriveSlotExamToken(slot - 1),
      previousRotatedAt: slotStart,
      issuedAt: slotStart,
      expiresAt: slotEnd,
      requireToken: existing ? existing.requireToken : true,
      protectedSubjects: existing ? existing.protectedSubjects : [...VALID_SUBJECTS],
      history: existing ? existing.history : [],
    };
    return fresh;
  }

  const existing = await readTokenStore();
  if (existing && now < existing.expiresAt) {
    return existing;
  }

  let nextToken = generateRandomExamToken();
  if (existing && nextToken === existing.currentToken) {
    nextToken = generateRandomExamToken();
  }

  const nextStore = {
    currentToken: nextToken,
    previousToken: existing ? existing.currentToken : null,
    previousRotatedAt: existing ? now : 0,
    issuedAt: now,
    expiresAt: now + TOKEN_INTERVAL_MS,
    requireToken: existing ? existing.requireToken : true,
    protectedSubjects: existing ? existing.protectedSubjects : [...VALID_SUBJECTS],
    history: [
      {
        token: nextToken,
        issuedAt: now,
        trigger: existing ? 'auto_15m' : 'init',
      },
      ...(existing?.history || []),
    ].slice(0, 10),
  };

  await writeTokenStore(nextStore);
  return nextStore;
}

export async function handleTokenGet(authHeader, mode) {
  try {
    if (mode === 'policy') {
      if (tokenPolicyCache.data && Date.now() < tokenPolicyCache.expiresAt) {
        return {
          status: 200,
          body: {
            ...tokenPolicyCache.data,
            serverTime: Date.now(),
          },
        };
      }
      const store = await ensureFreshTokenStore();
      const policy = {
        requireToken: store.requireToken,
        protectedSubjects: store.protectedSubjects,
        refreshIntervalMinutes: 15,
      };
      tokenPolicyCache = { data: policy, expiresAt: Date.now() + 15_000 };
      return {
        status: 200,
        body: {
          ...policy,
          serverTime: Date.now(),
        },
      };
    }

    const store = await ensureFreshTokenStore();

    const isAuthed = await verifyAdminBearerToken(authHeader);
    if (!isAuthed) {
      return { status: 401, body: { error: 'Akses ditolak. Silakan login sebagai Guru Admin.' } };
    }

    return {
      status: 200,
      body: {
        currentToken: store.currentToken,
        issuedAt: store.issuedAt,
        expiresAt: store.expiresAt,
        refreshIntervalMinutes: 15,
        requireToken: store.requireToken,
        protectedSubjects: store.protectedSubjects,
        history: store.history,
        serverTime: Date.now(),
        storageMode: getStorageMode(),
      },
    };
  } catch (err) {
    console.error('[token get error]', err);
    return {
      status: 500,
      body: {
        error: err instanceof Error ? err.message : 'Gagal memuat status token ujian.',
      },
    };
  }
}

export async function handleTokenPost(authHeader, rawBody) {
  try {
    if (!rawBody || typeof rawBody !== 'object') {
      return { status: 400, body: { error: 'Payload token tidak valid.' } };
    }

    const action = rawBody.action;

    if (action === 'verify') {
      const subjectId = sanitizeExamSubject(rawBody.subjectId);
      const grade = sanitizeExamGrade(rawBody.grade);
      const deviceId = sanitizeText(rawBody.deviceId, 80);
      const store = await ensureFreshTokenStore();
      if (!store.requireToken || !store.protectedSubjects.includes(subjectId)) {
        return {
          status: 200,
          body: {
            valid: true,
            subjectId,
            grade,
            deviceId: deviceId || undefined,
            verifiedAt: Date.now(),
            bypass: true,
          },
        };
      }

      const provided = sanitizeText(rawBody.token, 16)
        .toUpperCase()
        .replace(/[^A-Z0-9]/g, '');

      if (provided.length !== 6) {
        return {
          status: 400,
          body: {
            valid: false,
            error: 'Masukkan 6 karakter token ujian yang diberikan oleh Guru / Pengawas.',
          },
        };
      }

      const matchesCurrent = timingSafeCompareStrings(provided, store.currentToken);
      const matchesGracePrevious =
        Boolean(store.previousToken) &&
        Date.now() - store.previousRotatedAt <= 30_000 &&
        timingSafeCompareStrings(provided, store.previousToken);

      if (!matchesCurrent && !matchesGracePrevious) {
        return {
          status: 403,
          body: {
            valid: false,
            error:
              'Token ujian tidak valid atau sudah kedaluwarsa (token diperbarui otomatis tiap 15 menit). Minta token terbaru kepada Guru Admin.',
          },
        };
      }

      return {
        status: 200,
        body: {
          valid: true,
          subjectId,
          grade,
          deviceId: deviceId || undefined,
          verifiedAt: Date.now(),
          expiresAt: store.expiresAt,
        },
      };
    }

    const isAuthed = await verifyAdminBearerToken(authHeader);
    if (!isAuthed) {
      return { status: 401, body: { error: 'Akses ditolak. Silakan login sebagai Guru Admin.' } };
    }

    if (action === 'refresh') {
      const now = Date.now();
      const existing = await ensureFreshTokenStore();
      let nextToken = generateRandomExamToken();
      if (nextToken === existing.currentToken) {
        nextToken = generateRandomExamToken();
      }
      const nextStore = {
        ...existing,
        currentToken: nextToken,
        previousToken: existing.currentToken,
        previousRotatedAt: now,
        issuedAt: now,
        expiresAt: now + TOKEN_INTERVAL_MS,
        history: [
          {
            token: nextToken,
            issuedAt: now,
            trigger: 'manual_admin',
          },
          ...(existing.history || []),
        ].slice(0, 10),
      };
      await writeTokenStore(nextStore);
      return {
        status: 200,
        body: {
          currentToken: nextStore.currentToken,
          issuedAt: nextStore.issuedAt,
          expiresAt: nextStore.expiresAt,
          refreshIntervalMinutes: 15,
          requireToken: nextStore.requireToken,
          protectedSubjects: nextStore.protectedSubjects,
          history: nextStore.history,
          serverTime: Date.now(),
          storageMode: getStorageMode(),
        },
      };
    }

    if (action === 'update_policy') {
      const existing = await ensureFreshTokenStore();
      const requireToken =
        typeof rawBody.requireToken === 'boolean' ? rawBody.requireToken : existing.requireToken;
      const protectedSubjects = Array.isArray(rawBody.protectedSubjects)
        ? normalizeProtectedSubjects(rawBody.protectedSubjects)
        : existing.protectedSubjects;

      const nextStore = {
        ...existing,
        requireToken,
        protectedSubjects,
      };
      await writeTokenStore(nextStore);
      return {
        status: 200,
        body: {
          currentToken: nextStore.currentToken,
          issuedAt: nextStore.issuedAt,
          expiresAt: nextStore.expiresAt,
          refreshIntervalMinutes: 15,
          requireToken: nextStore.requireToken,
          protectedSubjects: nextStore.protectedSubjects,
          history: nextStore.history,
          serverTime: Date.now(),
          storageMode: getStorageMode(),
        },
      };
    }

    return { status: 400, body: { error: 'Aksi token tidak dikenali.' } };
  } catch (err) {
    console.error('[token post error]', err);
    return {
      status: 500,
      body: {
        error: err instanceof Error ? err.message : 'Gagal memproses token ujian.',
      },
    };
  }
}



