import { ExamQuestion, Stimulus } from '../types/exam';

export const ESSAY_NUMBERS_KIMIA_XII = [28, 29, 30] as const;

export const STIMULI_KIMIA_XII: Stimulus[] = [
  {
    id: 1,
    title: 'MENGAPA AIR RADIATOR TIDAK MEMBEKU?',
    questionRange: 'Untuk soal nomor 1–2',
    paragraphs: [
      'Di negara beriklim dingin, suhu udara pada musim dingin dapat turun hingga jauh di bawah 0 °C. Para pengemudi di sana menambahkan cairan antibeku berupa etilen glikol (C₂H₆O₂) ke dalam air radiator mobil. Etilen glikol adalah zat nonelektrolit, sehingga larut dalam air tanpa terionisasi. Campuran air dan etilen glikol tidak ikut membeku ketika air biasa sudah menjadi es, dan juga tidak cepat mendidih ketika mesin bekerja keras. Dengan demikian, mesin terlindungi dari kerusakan akibat pembekuan maupun panas berlebih.',
    ],
    table: {
      caption: 'Data cairan pendingin buatan bengkel',
      headers: ['Data campuran', 'Nilai'],
      rows: [
        ['Massa etilen glikol', '62 gram (Mr = 62)'],
        ['Massa air (pelarut)', '500 gram'],
        ['Tetapan penurunan titik beku air (Kf)', '1,86 °C/m'],
        ['Tetapan kenaikan titik didih air (Kb)', '0,52 °C/m'],
      ],
    },
    extraLines: [
      'Data penunjang umum: Ar H = 1; C = 12; N = 14; O = 16; Na = 23; Al = 27; Cl = 35,5; Fe = 56; Cu = 63,5; Ag = 108; Kf air = 1,86 °C/m; Kb air = 0,52 °C/m; R = 0,082 L atm mol⁻¹ K⁻¹; 1 Faraday (F) = 96.500 C/mol elektron; volume molar gas (STP) = 22,4 L/mol.',
    ],
    note: 'Cermatilah bacaan dan data tabel campuran sebelum menjawab soal nomor 1–2.',
  },
  {
    id: 2,
    title: 'BESI DARI BIJIH: REAKSI DI DALAM TANUR TINGGI',
    questionRange: 'Untuk soal nomor 3 dan 18',
    paragraphs: [
      'Besi adalah logam yang paling banyak digunakan untuk membuat rangka bangunan, jembatan, dan kendaraan. Di alam, besi tidak ditemukan sebagai logam bebas, melainkan sebagai bijih hematit (Fe₂O₃). Dalam industri baja, bijih hematit dimasukkan ke dalam tanur tinggi bersama kokas (karbon) dan batu kapur. Kokas dibakar menjadi gas karbon monoksida (CO). Gas CO kemudian bereaksi dengan hematit menghasilkan besi cair dan gas karbon dioksida menurut reaksi:',
    ],
    extraLines: [
      'Persamaan reaksi: Fe₂O₃(s) + 3CO(g) → 2Fe(l) + 3CO₂(g)',
      'Gas CO₂ yang dilepaskan ke udara merupakan salah satu penyumbang emisi gas rumah kaca dari industri baja, sehingga banyak pabrik mulai mencari cara untuk menurunkan emisinya.',
    ],
    note: 'Cermatilah persamaan reaksi tanur tinggi di atas untuk menjawab soal nomor 3 dan 18.',
  },
  {
    id: 3,
    title: 'MEMERIKSA KANDUNGAN BESI PADA TABLET TAMBAH DARAH',
    questionRange: 'Untuk soal nomor 4',
    paragraphs: [
      'Tablet tambah darah mengandung besi(II) sulfat (FeSO₄). Untuk memeriksa kandungannya, seorang analis melarutkan satu tablet dalam air hingga volume 100 mL. Sebanyak 25 mL larutan tersebut kemudian dititrasi dengan larutan KMnO₄ 0,01 M dalam suasana asam. Titik akhir titrasi tercapai ketika warna ungu KMnO₄ tidak hilang lagi, yaitu setelah dipakai 5,0 mL larutan KMnO₄.',
    ],
    extraLines: [
      'Persamaan reaksi titrasi: MnO₄⁻ + 5Fe²⁺ + 8H⁺ → Mn²⁺ + 5Fe³⁺ + 4H₂O',
      'Diketahui Ar Fe = 56.',
    ],
    note: 'Gunakan data volume dan molaritas KMnO₄ pada bacaan untuk menjawab soal nomor 4.',
  },
  {
    id: 4,
    title: 'BATERAI SEDERHANA: SEL VOLTA SENG–TEMBAGA',
    questionRange: 'Untuk soal nomor 5, 6, dan 21',
    paragraphs: [
      'Siswa merangkai sel volta dari logam seng dan tembaga seperti pada gambar. Elektrode seng dicelupkan ke dalam larutan ZnSO₄ 1 M dan elektrode tembaga ke dalam larutan CuSO₄ 1 M, kemudian kedua larutan dihubungkan dengan jembatan garam. Setelah rangkaian ditutup dengan kawat dan voltmeter, siswa mengamati bahwa massa elektrode seng makin berkurang, sedangkan massa elektrode tembaga makin bertambah.',
    ],
    visualType: 'kimia_xii_stimulus_4_volta',
    extraLines: [
      'Data potensial reduksi standar: Zn²⁺ + 2e⁻ → Zn (E° = −0,76 V); Cu²⁺ + 2e⁻ → Cu (E° = +0,34 V).',
    ],
    note: 'Cermatilah skema sel volta dan data potensial reduksi standar untuk menjawab soal nomor 5, 6, dan 21.',
  },
  {
    id: 5,
    title: 'CERITA BU SARI, PERAJIN SENDOK PERAK',
    questionRange: 'Untuk soal nomor 7 dan 8',
    paragraphs: [
      'Bu Sari adalah perajin peralatan makan di sebuah sentra kerajinan. Suatu hari ia menerima pesanan seratus sendok besi yang harus tampak seperti perak. Dengan telaten ia membersihkan sendok-sendok itu, menggantungnya pada batang penghantar yang dihubungkan ke sumber arus searah (DC), lalu mencelupkannya ke dalam bak berisi larutan perak nitrat (AgNO₃). Di seberang bak, sebatang perak murni dihubungkan ke kutub sumber arus yang lain.',
      'Beberapa menit kemudian, permukaan sendok yang kusam berubah mengilap keperakan, sedangkan batang perak tampak makin menipis. “Perak yang menempel itu tidak datang dari mana-mana,” ujarnya kepada karyawan barunya, “ia hanya berpindah dari batang ini ke sendok-sendok itu.”',
    ],
    extraLines: [
      'Muatan listrik yang mengalir dihitung dengan Q = I × t, dan 1 mol elektron membawa muatan 96.500 C (1 Faraday). (Ar Ag = 108).',
    ],
    note: 'Gunakan informasi proses penyepuhan perak di atas untuk menjawab soal nomor 7 dan 8.',
  },
  {
    id: 6,
    title: 'JEMBATAN BAJA DAN ATAP SENG',
    questionRange: 'Untuk soal nomor 9 dan 27',
    paragraphs: [
      'Rangka jembatan baja, pagar besi, dan atap rumah selalu berhadapan dengan udara lembap dan air hujan. Besi yang berkarat kehilangan kekuatannya sehingga membahayakan keselamatan. Karena itu, baja sering dilapisi bahan lain: baja galvanis dilapisi seng (Zn), sedangkan kaleng makanan memakai baja berlapis timah (Sn). Dalam pemakaian sehari-hari, lapisan pelindung dapat tergores sehingga baja di bawahnya terbuka dan bersentuhan dengan udara serta air.',
    ],
    table: {
      caption: 'Data potensial reduksi standar (Ar Fe = 56; O = 16)',
      headers: ['Pasangan logam', 'E° reduksi (V)'],
      rows: [
        ['Zn²⁺/Zn', '−0,76'],
        ['Fe²⁺/Fe', '−0,44'],
        ['Sn²⁺/Sn', '−0,14'],
      ],
    },
    extraLines: ['Reaksi pengkaratan besi secara sederhana: 4Fe + 3O₂ → 2Fe₂O₃.'],
    note: 'Cermatilah bacaan, reaksi pengkaratan, dan tabel E° untuk menjawab soal nomor 9 dan 27.',
  },
  {
    id: 7,
    title: 'CAIRAN INFUS DAN TEKANAN OSMOTIK',
    questionRange: 'Untuk soal nomor 10 dan 28',
    paragraphs: [
      'Cairan infus yang dimasukkan ke pembuluh darah harus isotonik dengan darah, yaitu memiliki tekanan osmotik yang sama dengan cairan di dalam sel darah merah. Tekanan osmotik darah manusia pada suhu tubuh 37 °C adalah sekitar 7,7 atm. Larutan infus yang umum dipakai adalah larutan NaCl 0,9% (b/v), artinya 0,9 gram NaCl terlarut dalam 100 mL larutan.',
      'Membran sel darah merah bersifat semipermeabel: hanya molekul air yang dapat melaluinya. Jika sel darah merah dimasukkan ke larutan yang lebih encer (hipotonik), air masuk ke dalam sel sehingga sel membengkak dan dapat pecah. Sebaliknya, dalam larutan yang lebih pekat (hipertonik), air keluar dari sel sehingga sel mengerut.',
    ],
    table: {
      caption: 'Empat larutan diuji di laboratorium rumah sakit (suhu 37 °C)',
      headers: ['Larutan', 'Zat terlarut', 'Konsentrasi (b/v)', 'Tekanan osmotik (atm)'],
      rows: [
        ['P', 'NaCl', '0,9%', '7,8'],
        ['Q', 'NaCl', '0,3%', '2,6'],
        ['R', 'NaCl', '3,0%', '26,1'],
        ['S', 'Glukosa', '5,0%', '7,1'],
      ],
    },
    note: 'Cermatilah bacaan dan data tabel tekanan osmotik di atas untuk menjawab soal nomor 10 dan 28.',
  },
  {
    id: 8,
    title: 'TES NAPAS ALKOHOL (BREATHALYZER)',
    questionRange: 'Untuk soal nomor 11 dan 20',
    paragraphs: [
      'Petugas lalu lintas menggunakan alat tes napas untuk mendeteksi pengemudi yang minum minuman beralkohol. Alat generasi lama berisi kristal kalium dikromat (K₂Cr₂O₇) berwarna jingga yang dilapisi asam sulfat. Jika napas pengemudi mengandung uap etanol (C₂H₅OH), etanol dioksidasi menjadi asam asetat (CH₃COOH), sedangkan ion dikromat (Cr₂O₇²⁻) berubah menjadi ion kromium(III) (Cr³⁺) yang berwarna hijau. Makin banyak etanol, makin panjang bagian kristal yang berubah menjadi hijau.',
    ],
    extraLines: [
      'Persamaan reaksi: 2Cr₂O₇²⁻ + 3C₂H₅OH + 16H⁺ → 4Cr³⁺ + 3CH₃COOH + 11H₂O',
    ],
    note: 'Cermatilah bacaan dan persamaan reaksi breathalyzer untuk menjawab soal nomor 11 dan 20.',
  },
  {
    id: 9,
    title: 'AKI (ACCU) MOBIL',
    questionRange: 'Untuk soal nomor 12',
    paragraphs: [
      'Aki mobil adalah sel volta sekunder yang dapat diisi ulang. Aki 12 volt terdiri atas 6 sel yang dirangkai seri, dan tiap sel menghasilkan sekitar 2 volt. Elektrode negatif aki adalah timbal (Pb), sedangkan elektrode positifnya adalah timbal(IV) oksida (PbO₂); keduanya dicelupkan ke dalam larutan asam sulfat (H₂SO₄). Saat aki digunakan, reaksi totalnya:',
      'Saat aki diisi ulang, reaksi berlangsung sebaliknya dengan memanfaatkan arus listrik dari alternator mobil.',
    ],
    extraLines: ['Reaksi pemakaian aki: Pb + PbO₂ + 2H₂SO₄ → 2PbSO₄ + 2H₂O'],
    note: 'Cermatilah bacaan tentang sel aki mobil di atas untuk menjawab soal nomor 12.',
  },
  {
    id: 10,
    title: 'ELEKTROLISIS LARUTAN DENGAN ELEKTRODE INERT',
    questionRange: 'Untuk soal nomor 13, 23, dan 29',
    paragraphs: [
      'Pada elektrolisis larutan dengan elektrode inert (karbon atau platina), air ikut berperan sebagai pereaksi.',
    ],
    extraLines: [
      'Katode (reduksi): kation dari logam aktif (golongan IA, IIA, dan Al) tidak direduksi; yang direduksi adalah air: 2H₂O + 2e⁻ → H₂ + 2OH⁻ (E° = −0,83 V). Kation yang E°-nya lebih positif daripada air, misalnya Cu²⁺ (E° = +0,34 V), direduksi menjadi logamnya.',
      'Anode (oksidasi): ion halida (Cl⁻, Br⁻, I⁻) dioksidasi menjadi unsur halogennya. Anion sisa asam oksi seperti SO₄²⁻ tidak dioksidasi; yang dioksidasi adalah air: 2H₂O → O₂ + 4H⁺ + 4e⁻.',
    ],
    table: {
      caption: 'Empat larutan dielektrolisis menggunakan elektrode karbon',
      headers: ['Larutan', 'Kation', 'Anion'],
      rows: [
        ['Natrium klorida (NaCl)', 'Na⁺', 'Cl⁻'],
        ['Natrium sulfat (Na₂SO₄)', 'Na⁺', 'SO₄²⁻'],
        ['Tembaga(II) sulfat (CuSO₄)', 'Cu²⁺', 'SO₄²⁻'],
        ['Kalium iodida (KI)', 'K⁺', 'I⁻'],
      ],
    },
    note: 'Gunakan aturan elektrolisis larutan dengan elektrode inert di atas untuk soal nomor 13, 23, dan 29.',
  },
  {
    id: 11,
    title: 'PERCOBAAN PAKU BERKARAT',
    questionRange: 'Untuk soal nomor 14, 26, dan 30',
    paragraphs: [
      'Sekelompok siswa menyelidiki faktor penyebab korosi besi menggunakan enam tabung reaksi yang masing-masing berisi paku besi identik (lihat gambar). Data potensial reduksi standar: Mg²⁺/Mg = −2,37 V; Fe²⁺/Fe = −0,44 V; Cu²⁺/Cu = +0,34 V.',
    ],
    visualType: 'kimia_xii_stimulus_11_korosi',
    table: {
      caption: 'Hasil pengamatan setelah 1 minggu',
      headers: ['Tabung', 'Hasil pengamatan setelah 1 minggu'],
      rows: [
        ['1', 'Paku tidak berkarat'],
        ['2', 'Paku tidak berkarat'],
        ['3', 'Paku berkarat sedang'],
        ['4', 'Paku berkarat sangat parah'],
        ['5', 'Paku tidak berkarat; pita Mg menjadi rapuh dan berwarna keputihan'],
        ['6', 'Paku berkarat lebih parah daripada paku di tabung 3'],
      ],
    },
    note: 'Cermatilah gambar percobaan dan tabel pengamatan untuk menjawab soal nomor 14, 26, dan 30.',
  },
  {
    id: 12,
    title: 'EKSPERIMEN SISWA: TITIK BEKU LARUTAN',
    questionRange: 'Untuk soal nomor 15',
    paragraphs: [
      'Dalam praktikum, empat kelompok siswa mengukur titik beku empat larutan berbeda yang masing-masing memiliki molalitas sama, yaitu 0,10 m. Seluruh larutan menggunakan pelarut air (titik beku air murni = 0 °C; Kf = 1,86 °C/m). Hasil pengukuran disajikan pada tabel berikut.',
    ],
    table: {
      headers: ['Larutan', 'Zat terlarut', 'Jenis zat', 'Titik beku terukur (°C)'],
      rows: [
        ['1', 'Urea, CO(NH₂)₂', 'Nonelektrolit', '−0,19'],
        ['2', 'Glukosa, C₆H₁₂O₆', 'Nonelektrolit', '−0,19'],
        ['3', 'NaCl', 'Elektrolit kuat', '−0,36'],
        ['4', 'CaCl₂', 'Elektrolit kuat', '−0,52'],
      ],
    },
    note: 'Cermatilah data hasil pengukuran titik beku untuk menjawab soal nomor 15.',
  },
  {
    id: 13,
    title: 'DIAGRAM FASE DAN TEKANAN UAP LARUTAN',
    questionRange: 'Untuk soal nomor 16 dan 17',
    paragraphs: [
      'Zat terlarut yang tidak mudah menguap menurunkan tekanan uap pelarut. Menurut Hukum Raoult, tekanan uap larutan P = Xpelarut × P°, dan penurunan tekanan uapnya ΔP = Xterlarut × P°, dengan P° adalah tekanan uap pelarut murni dan X adalah fraksi mol. Gambar berikut membandingkan diagram fase pelarut murni dan larutannya.',
    ],
    visualType: 'kimia_xii_stimulus_13_diagram_fase',
    extraLines: [
      'Pada suhu tertentu, tekanan uap air murni (P°) = 30 mmHg. Sebanyak 1 mol urea (Mr = 60) dilarutkan dalam 162 gram air (Mr = 18).',
    ],
    note: 'Cermatilah diagram fase dan data larutan urea di atas untuk menjawab soal nomor 16 dan 17.',
  },
  {
    id: 14,
    title: 'PEMUTIH PAKAIAN DAN GAS KLORIN',
    questionRange: 'Untuk soal nomor 19',
    paragraphs: [
      'Pagi itu Dina membantu ibunya merendam seragam putih yang bernoda kecap dengan pemutih pakaian. Pada label botol tertulis bahwa pemutih itu mengandung natrium hipoklorit (NaClO). “Kok pemutih ini bisa dibuat dari gas beracun?” tanya Dina kepada gurunya keesokan harinya.',
      'Gurunya menjelaskan bahwa pabrik membuat NaClO dengan mengalirkan gas klorin (Cl₂) ke dalam larutan natrium hidroksida dingin:',
      '“Menariknya,” lanjut gurunya, “hanya Cl₂ yang berubah bilangan oksidasinya. Sebagian atom Cl dalam Cl₂ berubah menjadi NaCl dan sebagian lagi berubah menjadi NaClO. Reaksi semacam ini disebut reaksi autoredoks atau disproporsionasi.”',
    ],
    extraLines: ['Persamaan reaksi: Cl₂ + 2NaOH → NaCl + NaClO + H₂O'],
    note: 'Cermatilah cerita Dina dan reaksi pembuatan NaClO untuk menjawab soal nomor 19.',
  },
  {
    id: 15,
    title: 'DERET VOLTA DAN KESPONTANAN REAKSI',
    questionRange: 'Untuk soal nomor 22',
    paragraphs: [
      'Reaksi redoks berlangsung spontan jika E°sel = E°katode − E°anode bernilai positif. Logam dengan E° lebih negatif lebih mudah teroksidasi dan berperan sebagai anode jika dipasangkan dengan logam ber-E° lebih positif. Berikut data potensial reduksi standar beberapa logam:',
    ],
    table: {
      caption: 'Data potensial reduksi standar (E°)',
      headers: ['Setengah reaksi reduksi', 'E° (V)', 'Setengah reaksi reduksi (2)', 'E° (V)'],
      rows: [
        ['Mg²⁺ + 2e⁻ → Mg', '−2,37', 'Ni²⁺ + 2e⁻ → Ni', '−0,25'],
        ['Al³⁺ + 3e⁻ → Al', '−1,66', 'Pb²⁺ + 2e⁻ → Pb', '−0,13'],
        ['Zn²⁺ + 2e⁻ → Zn', '−0,76', 'Cu²⁺ + 2e⁻ → Cu', '+0,34'],
        ['Fe²⁺ + 2e⁻ → Fe', '−0,44', 'Ag⁺ + e⁻ → Ag', '+0,80'],
      ],
    },
    note: 'Gunakan tabel potensial reduksi standar di atas untuk menjawab soal nomor 22.',
  },
  {
    id: 16,
    title: 'ELEKTROLISIS DI INDUSTRI: TEMBAGA DAN ALUMINIUM',
    questionRange: 'Untuk soal nomor 24 dan 25',
    paragraphs: [
      'Pemurnian tembaga. Tembaga mentah (mengandung pengotor seperti Zn, Fe, Ag, dan Au) dimurnikan dengan elektrolisis. Tembaga mentah dipasang sebagai anode, lempeng tembaga murni sebagai katode, dan larutan CuSO₄ sebagai elektrolit. Saat arus dialirkan, Cu pada anode larut menjadi Cu²⁺ dan Cu²⁺ mengendap sebagai Cu murni di katode. Pengotor yang lebih sukar teroksidasi daripada Cu (Ag dan Au) tidak larut dan jatuh sebagai lumpur anode, sedangkan pengotor yang lebih mudah teroksidasi (Zn dan Fe) larut sebagai ion dan tetap berada di dalam larutan.',
      'Produksi aluminium. Aluminium dibuat dengan elektrolisis lelehan aluminium oksida (Al₂O₃) yang dilarutkan dalam kriolit cair pada suhu sekitar 950 °C. Di katode, ion Al³⁺ direduksi menjadi logam Al menurut reaksi Al³⁺ + 3e⁻ → Al. Proses ini memerlukan energi listrik yang sangat besar. (Ar Al = 27; 1 F = 96.500 C/mol).',
    ],
    note: 'Cermatilah kedua paragraf elektrolisis industri untuk menjawab soal nomor 24 dan 25.',
  },
];

export const STIMULUS_MAP_KIMIA_XII: Record<number, Stimulus> = STIMULI_KIMIA_XII.reduce(
  (acc, s) => {
    acc[s.id] = s;
    return acc;
  },
  {} as Record<number, Stimulus>
);

export const QUESTIONS_KIMIA_XII: ExamQuestion[] = [
  // A. Pilihan Ganda (Nomor 1–9) — skor 2 per soal (total 18)
  {
    number: 1,
    stimulusId: 1,
    type: 'pg',
    level: 'L1',
    domain: 'literasi',
    topic: 'Sifat Koligatif: Penerapan Penurunan Titik Beku',
    prompt:
      'Berdasarkan bacaan, penambahan etilen glikol ke dalam air radiator menyebabkan air radiator tidak mudah membeku pada musim dingin. Peristiwa tersebut merupakan penerapan sifat koligatif larutan, yaitu ….',
    options: [
      { letter: 'A', text: 'kenaikan titik didih' },
      { letter: 'B', text: 'penurunan tekanan uap' },
      { letter: 'C', text: 'tekanan osmotik' },
      { letter: 'D', text: 'penurunan titik beku' },
      { letter: 'E', text: 'kenaikan tekanan uap' },
    ],
    correctAnswer: 'D',
    maxScore: 2,
    explanation:
      'Penambahan zat terlarut (etilen glikol) menurunkan titik beku air sehingga cairan radiator tidak mudah membeku di bawah 0 °C (penurunan titik beku).',
  },
  {
    number: 2,
    stimulusId: 1,
    type: 'pg',
    level: 'L2',
    domain: 'numerasi',
    topic: 'Perhitungan Titik Beku Larutan Nonelektrolit',
    prompt: 'Berdasarkan data pada bacaan, titik beku campuran air dan etilen glikol tersebut adalah ….',
    options: [
      { letter: 'A', text: '−7,44 °C' },
      { letter: 'B', text: '−3,72 °C' },
      { letter: 'C', text: '−1,86 °C' },
      { letter: 'D', text: '−0,93 °C' },
      { letter: 'E', text: '+3,72 °C' },
    ],
    correctAnswer: 'B',
    maxScore: 2,
    explanation:
      'Mol etilen glikol = 62 / 62 = 1 mol; massa pelarut = 500 g = 0,5 kg → m = 1 / 0,5 = 2 m. Karena nonelektrolit (i = 1), ΔTf = m × Kf = 2 × 1,86 = 3,72 °C → Tf = 0 − 3,72 = −3,72 °C.',
  },
  {
    number: 3,
    stimulusId: 2,
    type: 'pg',
    level: 'L2',
    domain: 'literasi',
    topic: 'Reaksi Redoks: Penentuan Oksidator',
    prompt: 'Berdasarkan reaksi pada bacaan, zat yang bertindak sebagai oksidator adalah ….',
    options: [
      { letter: 'A', text: 'CO' },
      { letter: 'B', text: 'CO₂' },
      { letter: 'C', text: 'Fe' },
      { letter: 'D', text: 'Fe₂O₃' },
      { letter: 'E', text: 'O₂' },
    ],
    correctAnswer: 'D',
    maxScore: 2,
    explanation:
      'Pada Fe₂O₃ + 3CO → 2Fe + 3CO₂, biloks Fe turun dari +3 (Fe₂O₃) menjadi 0 (Fe) sehingga Fe₂O₃ mengalami reduksi dan bertindak sebagai oksidator.',
  },
  {
    number: 4,
    stimulusId: 3,
    type: 'pg',
    level: 'L1',
    domain: 'numerasi',
    topic: 'Stoikiometri Titrasi Redoks (mmol Pereaksi)',
    prompt: 'Berdasarkan data titrasi pada bacaan, jumlah KMnO₄ yang terpakai pada titrasi adalah … mmol.',
    options: [
      { letter: 'A', text: '0,005' },
      { letter: 'B', text: '0,05' },
      { letter: 'C', text: '0,25' },
      { letter: 'D', text: '0,5' },
      { letter: 'E', text: '5,0' },
    ],
    correctAnswer: 'B',
    maxScore: 2,
    explanation: 'mmol KMnO₄ = M × V(mL) = 0,01 M × 5,0 mL = 0,05 mmol.',
  },
  {
    number: 5,
    stimulusId: 4,
    type: 'pg',
    level: 'L1',
    domain: 'literasi',
    topic: 'Sel Volta: Reaksi di Anode',
    prompt: 'Berdasarkan hasil pengamatan siswa pada bacaan, reaksi yang terjadi di anode adalah ….',
    options: [
      { letter: 'A', text: 'Zn → Zn²⁺ + 2e⁻' },
      { letter: 'B', text: 'Zn²⁺ + 2e⁻ → Zn' },
      { letter: 'C', text: 'Cu → Cu²⁺ + 2e⁻' },
      { letter: 'D', text: 'Cu²⁺ + 2e⁻ → Cu' },
      { letter: 'E', text: '2H₂O + 2e⁻ → H₂ + 2OH⁻' },
    ],
    correctAnswer: 'A',
    maxScore: 2,
    explanation:
      'Massa elektrode Zn berkurang karena Zn teroksidasi menjadi ion Zn²⁺ di anode: Zn → Zn²⁺ + 2e⁻.',
  },
  {
    number: 6,
    stimulusId: 4,
    type: 'pg',
    level: 'L1',
    domain: 'numerasi',
    topic: 'Sel Volta: Menghitung Potensial Sel Standar (E°sel)',
    prompt:
      'Pada rangkaian sel volta di bacaan, elektrode Cu berperan sebagai katode dan elektrode Zn sebagai anode. Jika E°sel = E°katode − E°anode, potensial sel standar (E°sel) rangkaian tersebut adalah ….',
    options: [
      { letter: 'A', text: '+1,10 V' },
      { letter: 'B', text: '+0,42 V' },
      { letter: 'C', text: '−0,42 V' },
      { letter: 'D', text: '−1,10 V' },
      { letter: 'E', text: '+2,20 V' },
    ],
    correctAnswer: 'A',
    maxScore: 2,
    explanation: 'E°sel = E°Cu − E°Zn = +0,34 − (−0,76) = +1,10 V.',
  },
  {
    number: 7,
    stimulusId: 5,
    type: 'pg',
    level: 'L2',
    domain: 'literasi',
    topic: 'Elektrolisis / Penyepuhan Logam',
    prompt:
      'Berdasarkan cerita Bu Sari, sendok besi dalam proses penyepuhan dipasang sebagai … dan reaksi yang terjadi pada sendok tersebut adalah ….',
    options: [
      { letter: 'A', text: 'anode; Ag → Ag⁺ + e⁻' },
      { letter: 'B', text: 'anode; Ag⁺ + e⁻ → Ag' },
      { letter: 'C', text: 'katode; Ag → Ag⁺ + e⁻' },
      { letter: 'D', text: 'katode; Fe → Fe²⁺ + 2e⁻' },
      { letter: 'E', text: 'katode; Ag⁺ + e⁻ → Ag' },
    ],
    correctAnswer: 'E',
    maxScore: 2,
    explanation:
      'Benda yang disepuh (sendok besi) dipasang sebagai katode agar ion Ag⁺ dari larutan tereduksi dan mengendap melapisi sendok: Ag⁺ + e⁻ → Ag.',
  },
  {
    number: 8,
    stimulusId: 5,
    type: 'pg',
    level: 'L1',
    domain: 'numerasi',
    topic: 'Hukum Faraday: Menghitung Muatan Listrik (Q)',
    prompt:
      'Pada satu kali penyepuhan, arus sebesar 1,93 A dialirkan selama 500 detik melalui larutan AgNO₃. Muatan listrik (Q = I × t) yang mengalir selama proses tersebut adalah … C.',
    options: [
      { letter: 'A', text: '96,5' },
      { letter: 'B', text: '259' },
      { letter: 'C', text: '965' },
      { letter: 'D', text: '9.650' },
      { letter: 'E', text: '96.500' },
    ],
    correctAnswer: 'C',
    maxScore: 2,
    explanation: 'Q = I × t = 1,93 A × 500 s = 965 C.',
  },
  {
    number: 9,
    stimulusId: 6,
    type: 'pg',
    level: 'L2',
    domain: 'numerasi',
    topic: 'Stoikiometri Reaksi Korosi Besi',
    prompt:
      'Sebuah tiang baja pada jembatan mengandung 5,6 kg besi. Jika seluruh besi tersebut berkarat menjadi Fe₂O₃ menurut reaksi pada bacaan, massa karat Fe₂O₃ yang terbentuk adalah … kg.',
    options: [
      { letter: 'A', text: '2,4' },
      { letter: 'B', text: '5,6' },
      { letter: 'C', text: '8,0' },
      { letter: 'D', text: '11,2' },
      { letter: 'E', text: '16,0' },
    ],
    correctAnswer: 'C',
    maxScore: 2,
    explanation:
      '5,6 kg = 5.600 g Fe → n(Fe) = 5.600 / 56 = 100 mol. Dari 4Fe → 2Fe₂O₃, n(Fe₂O₃) = 50 mol. Mr Fe₂O₃ = 2(56) + 3(16) = 160 → massa = 50 × 160 = 8.000 g = 8,0 kg.',
  },

  // B. Pilihan Ganda Kompleks / MCMA (Nomor 10–14) — skor 3 per soal (total 15)
  {
    number: 10,
    stimulusId: 7,
    type: 'pg_kompleks',
    level: 'L1',
    domain: 'literasi',
    topic: 'Tekanan Osmotik dan Tonisitas Larutan',
    instruction: 'Pilihlah TIGA jawaban yang benar pada soal berikut!',
    prompt: 'Berdasarkan bacaan dan tabel, pernyataan yang benar adalah …. (pilih 3 jawaban yang benar)',
    options: [
      { letter: 'A', text: 'Larutan yang lebih encer daripada cairan sel darah merah disebut larutan hipertonik.' },
      { letter: 'B', text: 'Tekanan osmotik darah manusia pada suhu tubuh 37 °C adalah sekitar 7,7 atm.' },
      { letter: 'C', text: 'Larutan S merupakan larutan NaCl dengan konsentrasi 5,0% (b/v).' },
      { letter: 'D', text: 'Larutan R memiliki tekanan osmotik tertinggi di antara keempat larutan, yaitu 26,1 atm.' },
      { letter: 'E', text: 'Dalam larutan hipertonik, air keluar dari sel darah merah sehingga sel mengerut.' },
    ],
    correctAnswers: ['B', 'D', 'E'],
    partialRule: 'two_right_only',
    maxScore: 3,
    explanation:
      'B, D, E benar. A salah karena larutan lebih encer disebut hipotonik; C salah karena larutan S mengandung zat terlarut glukosa.',
  },
  {
    number: 11,
    stimulusId: 8,
    type: 'pg_kompleks',
    level: 'L2',
    domain: 'literasi',
    topic: 'Reaksi Redoks Breathalyzer & Bilangan Oksidasi',
    instruction: 'Pilihlah TIGA jawaban yang benar pada soal berikut!',
    prompt: 'Berdasarkan bacaan, pernyataan yang benar adalah …. (pilih 3 jawaban yang benar)',
    options: [
      { letter: 'A', text: 'Etanol dioksidasi menjadi asam asetat.' },
      { letter: 'B', text: 'Bilangan oksidasi Cr dalam ion Cr³⁺ adalah +6.' },
      { letter: 'C', text: 'Kristal K₂Cr₂O₇ berwarna hijau sebelum bereaksi dengan etanol.' },
      { letter: 'D', text: 'Bilangan oksidasi Cr dalam ion Cr₂O₇²⁻ adalah +6.' },
      { letter: 'E', text: 'Makin banyak etanol dalam napas, makin panjang bagian kristal yang berubah menjadi hijau.' },
    ],
    correctAnswers: ['A', 'D', 'E'],
    partialRule: 'two_right_only',
    maxScore: 3,
    explanation:
      'A, D, E benar. B salah (biloks Cr dalam Cr³⁺ adalah +3); C salah (K₂Cr₂O₇ berwarna jingga sebelum bereaksi).',
  },
  {
    number: 12,
    stimulusId: 9,
    type: 'pg_kompleks',
    level: 'L2',
    domain: 'literasi',
    topic: 'Sel Volta Sekunder: Aki Mobil',
    instruction: 'Pilihlah TIGA jawaban yang benar pada soal berikut!',
    prompt: 'Berdasarkan bacaan tentang aki, pernyataan yang benar adalah …. (pilih 3 jawaban yang benar)',
    options: [
      { letter: 'A', text: 'Pb mengalami oksidasi (bilangan oksidasi 0 menjadi +2) pada elektrode negatif saat aki digunakan.' },
      { letter: 'B', text: 'Aki 12 V tersusun atas 3 sel yang dirangkai seri.' },
      { letter: 'C', text: 'PbO₂ mengalami reduksi, bilangan oksidasi Pb turun dari +4 menjadi +2.' },
      { letter: 'D', text: 'Saat diisi ulang, reaksi aki berlangsung spontan tanpa memerlukan sumber arus listrik dari luar.' },
      { letter: 'E', text: 'Selama aki digunakan, kadar H₂SO₄ dalam larutan berkurang karena asam ikut bereaksi dan terbentuk air.' },
    ],
    correctAnswers: ['A', 'C', 'E'],
    partialRule: 'two_right_only',
    maxScore: 3,
    explanation:
      'A, C, E benar. B salah (aki 12 V tersusun atas 6 sel seri); D salah (pengisian ulang memerlukan arus listrik dari alternator/luar).',
  },
  {
    number: 13,
    stimulusId: 10,
    type: 'pg_kompleks',
    level: 'L1',
    domain: 'literasi',
    topic: 'Aturan Elektrolisis Larutan dengan Elektrode Inert',
    instruction: 'Pilihlah TIGA jawaban yang benar pada soal berikut!',
    prompt:
      'Berdasarkan aturan pada bacaan, pernyataan yang benar tentang elektrolisis larutan dengan elektrode inert adalah …. (pilih 3 jawaban yang benar)',
    options: [
      { letter: 'A', text: 'Kation dari logam golongan IA, IIA, dan Al direduksi di katode menjadi logamnya.' },
      { letter: 'B', text: 'Air ikut berperan sebagai pereaksi pada elektrolisis larutan dengan elektrode inert.' },
      { letter: 'C', text: 'Ion halida (Cl⁻, Br⁻, I⁻) dioksidasi di anode menjadi unsur halogennya.' },
      { letter: 'D', text: 'Anion SO₄²⁻ dioksidasi di anode menjadi gas SO₂.' },
      { letter: 'E', text: 'Reaksi reduksi air di katode adalah 2H₂O + 2e⁻ → H₂ + 2OH⁻.' },
    ],
    correctAnswers: ['B', 'C', 'E'],
    partialRule: 'two_right_only',
    maxScore: 3,
    explanation:
      'B, C, E benar. A salah (kation IA, IIA, Al tidak direduksi dalam larutan berair); D salah (SO₄²⁻ tidak dioksidasi, melainkan air).',
  },
  {
    number: 14,
    stimulusId: 11,
    type: 'pg_kompleks',
    level: 'L1',
    domain: 'literasi',
    topic: 'Percobaan Faktor Penyebab Korosi Besi',
    instruction: 'Pilihlah TIGA jawaban yang benar pada soal berikut!',
    prompt: 'Berdasarkan hasil percobaan pada bacaan, pernyataan yang benar adalah …. (pilih 3 jawaban yang benar)',
    options: [
      { letter: 'A', text: 'Paku pada tabung 1 dan tabung 2 tidak berkarat setelah satu minggu.' },
      { letter: 'B', text: 'Paku pada tabung 5 berkarat lebih parah daripada paku pada tabung 3.' },
      { letter: 'C', text: 'Paku pada tabung 4 yang direndam larutan garam dapur berkarat paling parah.' },
      { letter: 'D', text: 'Paku pada tabung 6 yang dililit pita Cu berkarat lebih parah daripada paku pada tabung 3.' },
      { letter: 'E', text: 'Paku pada tabung 3 tidak berkarat karena direndam air biasa.' },
    ],
    correctAnswers: ['A', 'C', 'D'],
    partialRule: 'two_right_only',
    maxScore: 3,
    explanation:
      'A, C, D benar sesuai tabel pengamatan. B salah (tabung 5 paku tidak berkarat); E salah (tabung 3 paku berkarat sedang).',
  },

  // C. Benar–Salah (Nomor 15–27) — skor 1 per pernyataan (maks. 3 per nomor = 39)
  {
    number: 15,
    stimulusId: 12,
    type: 'benar_salah',
    level: 'L2',
    domain: 'literasi',
    topic: 'Titik Beku Larutan Nonelektrolit & Faktor van’t Hoff',
    prompt: 'Berdasarkan data praktikum pada bacaan, tentukan Benar (B) atau Salah (S) untuk setiap pernyataan berikut!',
    statements: [
      {
        index: 1,
        text: 'Larutan urea dan larutan glukosa memiliki titik beku yang sama karena keduanya nonelektrolit dengan molalitas yang sama.',
        correct: 'B',
      },
      {
        index: 2,
        text: 'Penurunan titik beku larutan elektrolit tidak bergantung pada jumlah ion yang dihasilkan oleh zat terlarut.',
        correct: 'S',
      },
      {
        index: 3,
        text: 'Faktor van’t Hoff (i) larutan NaCl mendekati 2 dan larutan CaCl₂ mendekati 3.',
        correct: 'B',
      },
    ],
    maxScore: 3,
    explanation:
      '(1) Benar (keduanya nonelektrolit 0,10 m sehingga ΔTf sama); (2) Salah (justru bergantung pada jumlah ion/faktor i); (3) Benar (−0,36/−0,19 ≈ 1,9 ≈ 2 dan −0,52/−0,19 ≈ 2,74 ≈ 3).',
  },
  {
    number: 16,
    stimulusId: 13,
    type: 'benar_salah',
    level: 'L2',
    domain: 'literasi',
    topic: 'Interpretasi Diagram Fase Pelarut & Larutan',
    prompt: 'Berdasarkan diagram fase pada bacaan, tentukan Benar (B) atau Salah (S) untuk setiap pernyataan berikut!',
    statements: [
      {
        index: 1,
        text: 'Titik didih larutan lebih rendah daripada titik didih pelarut murni.',
        correct: 'S',
      },
      {
        index: 2,
        text: 'Pada suhu yang sama, kurva tekanan uap larutan berada di bawah kurva tekanan uap pelarut murni.',
        correct: 'B',
      },
      {
        index: 3,
        text: 'Titik beku larutan lebih rendah daripada titik beku pelarut murni.',
        correct: 'B',
      },
    ],
    maxScore: 3,
    explanation:
      '(1) Salah (titik didih larutan lebih tinggi karena kenaikan titik didih ΔTb); (2) Benar (penurunan tekanan uap); (3) Benar (penurunan titik beku ΔTf).',
  },
  {
    number: 17,
    stimulusId: 13,
    type: 'benar_salah',
    level: 'L2',
    domain: 'numerasi',
    topic: 'Hukum Raoult & Fraksi Mol Larutan Urea',
    prompt: 'Berdasarkan data pada bacaan, tentukan Benar (B) atau Salah (S) untuk setiap pernyataan berikut!',
    statements: [
      {
        index: 1,
        text: 'Jumlah mol air (Mr = 18) dalam 162 gram air adalah 9 mol.',
        correct: 'B',
      },
      {
        index: 2,
        text: 'Fraksi mol air dalam larutan urea tersebut adalah 0,9.',
        correct: 'B',
      },
      {
        index: 3,
        text: 'Massa 1 mol urea (Mr = 60) yang dilarutkan adalah 6 gram.',
        correct: 'S',
      },
    ],
    maxScore: 3,
    explanation:
      '(1) Benar (162 ÷ 18 = 9 mol); (2) Benar (Xair = 9 / (9 + 1) = 0,9); (3) Salah (1 mol urea = 1 × 60 = 60 gram).',
  },
  {
    number: 18,
    stimulusId: 2,
    type: 'benar_salah',
    level: 'L1',
    domain: 'literasi',
    topic: 'Reaksi Tanur Tinggi & Bilangan Oksidasi Fe',
    prompt: 'Berdasarkan reaksi pada bacaan, tentukan Benar (B) atau Salah (S) untuk setiap pernyataan berikut!',
    statements: [
      {
        index: 1,
        text: 'Bijih besi yang digunakan dalam tanur tinggi menurut bacaan adalah hematit (Fe₂O₃).',
        correct: 'B',
      },
      {
        index: 2,
        text: 'Berdasarkan persamaan reaksi pada bacaan, 1 mol Fe₂O₃ bereaksi dengan 2 mol CO.',
        correct: 'S',
      },
      {
        index: 3,
        text: 'Bilangan oksidasi Fe dalam Fe₂O₃ adalah +3.',
        correct: 'B',
      },
    ],
    maxScore: 3,
    explanation:
      '(1) Benar; (2) Salah (menurut koefisien Fe₂O₃ + 3CO → 2Fe + 3CO₂, 1 mol Fe₂O₃ bereaksi dengan 3 mol CO); (3) Benar (2×biloks Fe + 3×(−2) = 0 → +3).',
  },
  {
    number: 19,
    stimulusId: 14,
    type: 'benar_salah',
    level: 'L2',
    domain: 'literasi',
    topic: 'Reaksi Autoredoks (Disproporsionasi) Pembuatan Pemutih',
    prompt: 'Berdasarkan cerita Dina, tentukan Benar (B) atau Salah (S) untuk setiap pernyataan berikut!',
    statements: [
      {
        index: 1,
        text: 'Bilangan oksidasi Cl dalam NaClO adalah +1.',
        correct: 'B',
      },
      {
        index: 2,
        text: 'Pada reaksi pembuatan pemutih, Cl₂ mengalami reduksi dan oksidasi sekaligus.',
        correct: 'B',
      },
      {
        index: 3,
        text: 'Bilangan oksidasi Cl dalam NaCl adalah +1, sama dengan bilangan oksidasi Cl dalam NaClO.',
        correct: 'S',
      },
    ],
    maxScore: 3,
    explanation:
      '(1) Benar (+1 + x − 2 = 0 → x = +1); (2) Benar (reaksi autoredoks); (3) Salah (biloks Cl dalam NaCl adalah −1).',
  },
  {
    number: 20,
    stimulusId: 8,
    type: 'benar_salah',
    level: 'L1',
    domain: 'literasi',
    topic: 'Penyetaraan Persamaan Reaksi Redoks Breathalyzer',
    prompt: 'Berdasarkan persamaan reaksi pada bacaan, tentukan Benar (B) atau Salah (S) untuk setiap pernyataan berikut!',
    statements: [
      {
        index: 1,
        text: 'Koefisien H₂O pada persamaan reaksi tersebut adalah 16.',
        correct: 'S',
      },
      {
        index: 2,
        text: 'Koefisien C₂H₅OH pada persamaan reaksi tersebut adalah 3.',
        correct: 'B',
      },
      {
        index: 3,
        text: 'Ion Cr₂O₇²⁻ berubah menjadi ion Cr³⁺ yang berwarna hijau.',
        correct: 'B',
      },
    ],
    maxScore: 3,
    explanation:
      '(1) Salah (koefisien H₂O adalah 11, sedangkan 16 adalah koefisien H⁺); (2) Benar; (3) Benar.',
  },
  {
    number: 21,
    stimulusId: 4,
    type: 'benar_salah',
    level: 'L1',
    domain: 'literasi',
    topic: 'Prinsip Kerja Sel Volta dan Jembatan Garam',
    prompt: 'Berdasarkan rangkaian sel volta pada bacaan, tentukan Benar (B) atau Salah (S) untuk setiap pernyataan berikut!',
    statements: [
      {
        index: 1,
        text: 'Pada rangkaian tersebut, massa elektrode seng berkurang sedangkan massa elektrode tembaga bertambah.',
        correct: 'B',
      },
      {
        index: 2,
        text: 'Elektrode seng bertindak sebagai katode karena massanya berkurang.',
        correct: 'S',
      },
      {
        index: 3,
        text: 'Jembatan garam berfungsi menjaga kenetralan muatan listrik larutan pada kedua setengah sel.',
        correct: 'B',
      },
    ],
    maxScore: 3,
    explanation:
      '(1) Benar; (2) Salah (elektrode seng bertindak sebagai anode karena mengalami oksidasi sehingga massanya berkurang); (3) Benar.',
  },
  {
    number: 22,
    stimulusId: 15,
    type: 'benar_salah',
    level: 'L2',
    domain: 'numerasi',
    topic: 'Deret Volta & Kespontanan Reaksi Redoks',
    prompt: 'Berdasarkan data E° pada bacaan, tentukan Benar (B) atau Salah (S) untuk setiap pernyataan berikut!',
    statements: [
      {
        index: 1,
        text: 'Reaksi Cu + Zn²⁺ → Cu²⁺ + Zn berlangsung spontan.',
        correct: 'S',
      },
      {
        index: 2,
        text: 'Sel volta Mg | Mg²⁺ || Ag⁺ | Ag memiliki E°sel = 3,17 V.',
        correct: 'B',
      },
      {
        index: 3,
        text: 'Reaksi Fe + Ni²⁺ → Fe²⁺ + Ni berlangsung spontan.',
        correct: 'B',
      },
    ],
    maxScore: 3,
    explanation:
      '(1) Salah (E°sel = −0,76 − (+0,34) = −1,10 V < 0, tidak spontan); (2) Benar (+0,80 − (−2,37) = +3,17 V); (3) Benar (−0,25 − (−0,44) = +0,19 V > 0, spontan).',
  },
  {
    number: 23,
    stimulusId: 10,
    type: 'benar_salah',
    level: 'L2',
    domain: 'literasi',
    topic: 'Elektrolisis Larutan NaCl dengan Elektrode Karbon',
    prompt:
      'Berdasarkan bacaan, tentukan Benar (B) atau Salah (S) untuk setiap pernyataan tentang elektrolisis larutan NaCl dengan elektrode karbon!',
    statements: [
      {
        index: 1,
        text: 'Di katode terbentuk logam natrium karena ion Na⁺ tereduksi.',
        correct: 'S',
      },
      {
        index: 2,
        text: 'Di anode terbentuk gas klorin (Cl₂).',
        correct: 'B',
      },
      {
        index: 3,
        text: 'Larutan di sekitar katode bersifat asam karena terbentuk ion H⁺.',
        correct: 'S',
      },
    ],
    maxScore: 3,
    explanation:
      '(1) Salah (Na⁺ golongan IA tidak direduksi; air yang direduksi menghasilkan H₂ dan OH⁻); (2) Benar (ion halida Cl⁻ dioksidasi menjadi Cl₂); (3) Salah (di katode terbentuk ion OH⁻ sehingga larutan bersifat basa).',
  },
  {
    number: 24,
    stimulusId: 16,
    type: 'benar_salah',
    level: 'L1',
    domain: 'literasi',
    topic: 'Pemurnian Tembaga secara Elektrolisis',
    prompt:
      'Berdasarkan paragraf pemurnian tembaga pada bacaan, tentukan Benar (B) atau Salah (S) untuk setiap pernyataan berikut!',
    statements: [
      {
        index: 1,
        text: 'Pada pemurnian tembaga, tembaga mentah dipasang sebagai anode dan tembaga murni sebagai katode.',
        correct: 'B',
      },
      {
        index: 2,
        text: 'Larutan elektrolit yang digunakan pada pemurnian tembaga adalah larutan CuSO₄.',
        correct: 'B',
      },
      {
        index: 3,
        text: 'Pengotor Ag dan Au larut sebagai ion dan tetap berada di dalam larutan.',
        correct: 'S',
      },
    ],
    maxScore: 3,
    explanation:
      '(1) Benar; (2) Benar; (3) Salah (Ag dan Au lebih sukar teroksidasi sehingga tidak larut dan mengendap sebagai lumpur anode).',
  },
  {
    number: 25,
    stimulusId: 16,
    type: 'benar_salah',
    level: 'L2',
    domain: 'numerasi',
    topic: 'Stoikiometri Elektrolisis Produksi Aluminium',
    prompt:
      'Berdasarkan paragraf produksi aluminium pada bacaan, tentukan Benar (B) atau Salah (S) untuk setiap pernyataan tentang pembuatan 27 gram aluminium!',
    statements: [
      {
        index: 1,
        text: 'Jumlah mol Al dalam 27 gram aluminium (Ar Al = 27) adalah 2 mol.',
        correct: 'S',
      },
      {
        index: 2,
        text: 'Berdasarkan reaksi Al³⁺ + 3e⁻ → Al, pembentukan 1 mol Al memerlukan 3 mol elektron.',
        correct: 'B',
      },
      {
        index: 3,
        text: 'Muatan listrik yang diperlukan untuk 3 mol elektron adalah 289.500 C.',
        correct: 'B',
      },
    ],
    maxScore: 3,
    explanation:
      '(1) Salah (27 ÷ 27 = 1 mol Al); (2) Benar; (3) Benar (3 × 96.500 C = 289.500 C).',
  },
  {
    number: 26,
    stimulusId: 11,
    type: 'benar_salah',
    level: 'L1',
    domain: 'literasi',
    topic: 'Proteksi Katodik dan Korosi Paku Besi',
    prompt:
      'Berdasarkan hasil percobaan pada bacaan, tentukan Benar (B) atau Salah (S) untuk setiap pernyataan berikut!',
    statements: [
      {
        index: 1,
        text: 'Pada tabung 5, paku tidak berkarat sedangkan pita Mg menjadi rapuh dan berwarna keputihan.',
        correct: 'B',
      },
      {
        index: 2,
        text: 'Paku pada tabung 6 berkarat lebih ringan daripada paku pada tabung 3.',
        correct: 'S',
      },
      {
        index: 3,
        text: 'Nilai E° Mg²⁺/Mg lebih negatif daripada nilai E° Fe²⁺/Fe.',
        correct: 'B',
      },
    ],
    maxScore: 3,
    explanation:
      '(1) Benar; (2) Salah (paku di tabung 6 yang dililit Cu berkarat lebih parah daripada tabung 3); (3) Benar (−2,37 V < −0,44 V).',
  },
  {
    number: 27,
    stimulusId: 6,
    type: 'benar_salah',
    level: 'L1',
    domain: 'literasi',
    topic: 'Pelapisan Baja Galvanis vs Kaleng Timah',
    prompt: 'Berdasarkan bacaan, tentukan Benar (B) atau Salah (S) untuk setiap pernyataan berikut!',
    statements: [
      {
        index: 1,
        text: 'Baja galvanis adalah baja yang dilapisi seng (Zn).',
        correct: 'B',
      },
      {
        index: 2,
        text: 'Kaleng makanan menggunakan baja yang dilapisi timah (Sn).',
        correct: 'B',
      },
      {
        index: 3,
        text: 'Nilai E° Fe²⁺/Fe (−0,44 V) lebih negatif daripada E° Zn²⁺/Zn (−0,76 V).',
        correct: 'S',
      },
    ],
    maxScore: 3,
    explanation:
      '(1) Benar; (2) Benar; (3) Salah (−0,44 V lebih positif daripada −0,76 V; Zn yang lebih negatif).',
  },

  // D. Uraian (Nomor 28–30) — skor maksimum 9 / 10 / 9 (total 28)
  {
    number: 28,
    stimulusId: 7,
    type: 'uraian',
    level: 'L2',
    domain: 'numerasi',
    topic: 'Molaritas, Tekanan Osmotik Larutan Infus & Tonisitas',
    prompt:
      'Berdasarkan bacaan tentang cairan infus, selesaikan soal berikut! (Ar Na = 23; Cl = 35,5; R = 0,082 L atm mol⁻¹ K⁻¹; NaCl dianggap terionisasi sempurna)\na. Hitunglah molaritas larutan infus NaCl 0,9% (b/v)!\nb. Hitunglah tekanan osmotik larutan infus tersebut pada suhu tubuh 37 °C!\nc. Bandingkan hasil perhitunganmu dengan tekanan osmotik darah (7,7 atm). Apakah larutan infus tersebut isotonik dengan darah? Kemudian jelaskan apa yang terjadi pada sel darah merah jika dimasukkan ke dalam larutan Q (NaCl 0,3%)!',
    idealAnswer: [
      'a. 0,9% (b/v) = 0,9 g NaCl dalam 100 mL = 9 g/L. Mr NaCl = 23 + 35,5 = 58,5. n = 9 ÷ 58,5 = 0,154 mol per liter, sehingga M = 0,154 M (≈ 0,15 M).',
      'b. T = 37 + 273 = 310 K. NaCl → Na⁺ + Cl⁻ sehingga i = 2. π = M × R × T × i = 0,154 × 0,082 × 310 × 2 = 7,82 atm ≈ 7,8 atm.',
      'c. Karena π ≈ 7,8 atm hampir sama dengan tekanan osmotik darah (7,7 atm), larutan infus NaCl 0,9% bersifat isotonik dengan darah. Jika sel darah merah dimasukkan ke larutan Q (NaCl 0,3%, hipotonik), air masuk ke dalam sel melalui osmosis sehingga sel membengkak dan dapat pecah (hemolisis).',
    ],
    alternativeAnswers: [
      'Pembulatan molaritas 0,15 M menghasilkan π = 0,15 × 0,082 × 310 × 2 = 7,626 atm ≈ 7,6 atm juga diterima selama langkah dan perbandingan dengan darah (isotonik) tepat.',
    ],
    rubric: [
      {
        id: 'a',
        aspectName: 'Bagian a: Menghitung molaritas NaCl 0,9% (konversi g/L, Mr=58,5, hasil 0,154 M)',
        maxScore: 2,
        score2Desc: 'Mengubah 0,9% (b/v) menjadi 9 g/L (atau 0,9 g per 0,1 L), memakai Mr = 58,5, dan memperoleh ≈ 0,154 M (0,15 M) dengan satuan benar.',
        score1Desc: 'Langkah konversi atau Mr benar namun hasil akhir atau satuan kurang tepat.',
        score0Desc: 'Tidak ada jawaban atau seluruhnya keliru.',
      },
      {
        id: 'b',
        aspectName: 'Bagian b: Tekanan osmotik pada 37 °C (T=310 K, i=2, rumus π=M·R·T·i, hasil ≈ 7,8 atm)',
        maxScore: 4,
        score2Desc: 'Mengubah suhu ke 310 K, menentukan i = 2, mensubstitusi ke π = M·R·T·i dengan benar, dan memperoleh π ≈ 7,8 atm (4 poin penuh).',
        score1Desc: 'Sebagian komponen benar (misalnya T=310 K dan rumus benar tanpa i=2 atau salah hitung).',
        score0Desc: 'Tidak ada jawaban atau seluruhnya keliru.',
      },
      {
        id: 'c',
        aspectName: 'Bagian c: Perbandingan isotonik darah & efek larutan Q (hipotonik/osmosis/hemolisis)',
        maxScore: 3,
        score2Desc: 'Menyatakan larutan isotonik (π ≈ 7,7 atm), menyatakan larutan Q hipotonik sehingga air masuk secara osmosis, dan menyimpulkan sel membengkak/pecah (hemolisis) (3 poin penuh).',
        score1Desc: 'Hanya menjawab sebagian (misalnya menyebut isotonik saja tanpa menjelaskan hemolisis pada larutan Q).',
        score0Desc: 'Tidak ada jawaban atau kesimpulan keliru.',
      },
    ],
    maxScore: 9,
    explanation:
      'Skor maksimum nomor 28 adalah 9 poin: 2 poin untuk molaritas (a), 4 poin untuk tekanan osmotik (b), dan 3 poin untuk analisis isotonik & hemolisis pada larutan Q (c).',
  },
  {
    number: 29,
    stimulusId: 10,
    type: 'uraian',
    level: 'L2',
    domain: 'numerasi',
    topic: 'Elektrolisis CuSO₄ & Hukum Faraday (Massa Cu dan Volume Gas O₂)',
    prompt:
      'Larutan CuSO₄ dielektrolisis dengan elektrode karbon menggunakan arus 9,65 A selama 1.000 detik. Gunakan aturan pada stimulus untuk menyelesaikan soal berikut! (Ar Cu = 63,5; 1 F = 96.500 C/mol; volume molar STP = 22,4 L/mol)\na. Tuliskan reaksi yang terjadi di katode dan di anode, serta jelaskan mengapa yang dioksidasi di anode adalah air!\nb. Hitunglah massa tembaga yang mengendap di katode!\nc. Hitunglah volume gas O₂ yang dihasilkan di anode pada keadaan STP!',
    idealAnswer: [
      'a. Katode: Cu²⁺ + 2e⁻ → Cu. Anode: 2H₂O → O₂ + 4H⁺ + 4e⁻. Di anode yang dioksidasi adalah air karena SO₄²⁻ merupakan anion sisa asam oksi yang tidak teroksidasi.',
      'b. Q = I × t = 9,65 × 1.000 = 9.650 C. Mol elektron = 9.650 ÷ 96.500 = 0,1 mol. Dari Cu²⁺ + 2e⁻ → Cu, mol Cu = 0,1 ÷ 2 = 0,05 mol. Massa Cu = 0,05 × 63,5 = 3,175 g ≈ 3,18 gram.',
      'c. Dari 2H₂O → O₂ + 4H⁺ + 4e⁻, perbandingan mol O₂ : mol e⁻ = 1 : 4 sehingga mol O₂ = 0,1 ÷ 4 = 0,025 mol. Volume O₂ (STP) = 0,025 × 22,4 = 0,56 liter.',
    ],
    alternativeAnswers: [
      'Rumus cepat Hukum Faraday I (m = e·I·t / 96.500) dengan e = 63,5/2 diterima apabila menghasilkan 3,175 g (atau 3,18 g).',
    ],
    rubric: [
      {
        id: 'a',
        aspectName: 'Bagian a: Reaksi katode, reaksi anode, dan alasan SO₄²⁻ tidak teroksidasi',
        maxScore: 3,
        score2Desc: 'Reaksi katode (Cu²⁺ + 2e⁻ → Cu) benar, reaksi anode (2H₂O → O₂ + 4H⁺ + 4e⁻) benar, dan menjelaskan SO₄²⁻ adalah sisa asam oksi sehingga air yang dioksidasi (3 poin penuh).',
        score1Desc: 'Salah satu atau dua komponen benar.',
        score0Desc: 'Tidak ada jawaban atau reaksi keliru seluruhnya.',
      },
      {
        id: 'b',
        aspectName: 'Bagian b: Massa Cu mengendap (Q=9.650 C, n(e⁻)=0,1 mol, n(Cu)=0,05 mol, m=3,175 g)',
        maxScore: 4,
        score2Desc: 'Menghitung Q = 9.650 C, mol e⁻ = 0,1 mol, mol Cu = 0,05 mol, dan massa Cu = 3,175 g (≈ 3,18 g) dengan satuan benar (4 poin penuh).',
        score1Desc: 'Sebagian langkah perhitungan benar namun hasil akhir atau perbandingan mol keliru.',
        score0Desc: 'Tidak ada jawaban atau seluruhnya keliru.',
      },
      {
        id: 'c',
        aspectName: 'Bagian c: Volume O₂ STP (rasio 1:4, n(O₂)=0,025 mol, V=0,56 L)',
        maxScore: 3,
        score2Desc: 'Memakai rasio mol O₂ : e⁻ = 1 : 4, memperoleh mol O₂ = 0,025 mol, dan volume O₂ = 0,56 L dengan satuan benar (3 poin penuh).',
        score1Desc: 'Sebagian langkah perhitungan benar namun hasil akhir kurang tepat.',
        score0Desc: 'Tidak ada jawaban atau seluruhnya keliru.',
      },
    ],
    maxScore: 10,
    explanation:
      'Skor maksimum nomor 29 adalah 10 poin: 3 poin untuk reaksi & alasan (a), 4 poin untuk massa Cu (b), dan 3 poin untuk volume O₂ STP (c).',
  },
  {
    number: 30,
    stimulusId: 11,
    type: 'uraian',
    level: 'L3',
    domain: 'literasi',
    topic: 'Syarat Korosi Besi, Perlindungan Katodik (E°), dan Pencegahan Karat',
    prompt:
      'Berdasarkan hasil percobaan paku berkarat pada stimulus, jawablah pertanyaan berikut dengan sistematis!\na. Tuliskan dua syarat yang harus dipenuhi agar besi berkorosi, dan sebutkan tabung yang membuktikan masing-masing syarat tersebut!\nb. Jelaskan dengan menggunakan data E° mengapa paku di tabung 5 tidak berkarat, sedangkan paku di tabung 6 berkarat lebih parah daripada paku di tabung 3!\nc. Tuliskan satu cara mencegah korosi pada pagar besi di rumah dan jelaskan prinsip kerjanya!',
    idealAnswer: [
      'a. Syarat korosi besi: (1) adanya oksigen (O₂), dibuktikan oleh tabung 1 yang tidak berkarat karena air mendidih bebas O₂ dan ditutup minyak; (2) adanya air/uap air, dibuktikan oleh tabung 2 yang tidak berkarat karena udara dikeringkan dengan CaCl₂.',
      'b. Tabung 5: E° Mg (−2,37 V) lebih negatif daripada E° Fe (−0,44 V), sehingga Mg lebih mudah teroksidasi dan bertindak sebagai anode (anode korban), sedangkan paku Fe menjadi katode dan terlindungi. Tabung 6: E° Cu (+0,34 V) lebih positif daripada E° Fe (−0,44 V), sehingga Fe yang teroksidasi (anode) dan korosi dipercepat.',
      'c. Contoh jawaban: pengecatan, karena lapisan cat menghalangi besi bersentuhan langsung dengan oksigen (O₂) dan air (uap air).',
    ],
    alternativeAnswers: [
      'Jawaban lain yang benar untuk bagian c: galvanisasi/pelapisan seng, pelumasan dengan minyak/gemuk, atau perlindungan katodik dengan logam yang lebih reaktif, beserta penjelasan prinsip kerjanya.',
    ],
    rubric: [
      {
        id: 'a',
        aspectName: 'Bagian a: Dua syarat korosi (O₂ & air) beserta tabung pembukti (tabung 1 & 2)',
        maxScore: 3,
        score2Desc: 'Menyebutkan oksigen (O₂), air/uap air, serta menyebutkan tabung pembukti yang tepat (tabung 1 untuk O₂ dan tabung 2 untuk air) (3 poin penuh).',
        score1Desc: 'Menyebutkan syarat korosi tanpa tabung pembukti yang lengkap atau hanya 1 syarat.',
        score0Desc: 'Tidak ada jawaban atau seluruhnya keliru.',
      },
      {
        id: 'b',
        aspectName: 'Bagian b: Analisis data E° untuk tabung 5 (anode korban Mg) dan tabung 6 (Fe teroksidasi oleh Cu)',
        maxScore: 3,
        score2Desc: 'Tabung 5 membandingkan E° Mg lebih negatif dari Fe sehingga Mg teroksidasi (anode korban) dan Fe terlindungi (2 poin), serta tabung 6 E° Cu lebih positif dari Fe sehingga korosi Fe dipercepat (1 poin) (3 poin penuh).',
        score1Desc: 'Hanya menjelaskan salah satu tabung dengan benar atau penjelasan E° kurang tepat.',
        score0Desc: 'Tidak ada jawaban atau seluruhnya keliru.',
      },
      {
        id: 'c',
        aspectName: 'Bagian c: Cara pencegahan korosi pagar besi dan prinsip kerjanya',
        maxScore: 3,
        score2Desc: 'Menyebutkan satu cara pencegahan yang relevan (pengecatan/galvanisasi/pelumasan/perlindungan katodik) (1 poin) dan menjelaskan prinsip kerjanya dengan benar (2 poin) (3 poin penuh).',
        score1Desc: 'Menyebutkan cara pencegahan tanpa menjelaskan prinsip kerjanya secara memadai.',
        score0Desc: 'Tidak ada jawaban atau tidak relevan.',
      },
    ],
    maxScore: 9,
    explanation:
      'Skor maksimum nomor 30 adalah 9 poin: 3 poin untuk syarat & tabung pembukti (a), 3 poin untuk analisis E° tabung 5 & 6 (b), dan 3 poin untuk cara pencegahan korosi beserta prinsip kerjanya (c).',
  },
];
