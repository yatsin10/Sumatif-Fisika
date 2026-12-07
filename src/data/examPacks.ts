import { ExamGrade, ExamPack, ExamQuestion, ExamSubject, Stimulus, SubjectMeta } from '../types/exam';
import { QUESTIONS, STIMULI, STIMULUS_MAP } from './examData';
import { ESSAY_NUMBERS_BING_X, QUESTIONS_BING_X, STIMULI_BING_X, STIMULUS_MAP_BING_X } from './examDataBingX';
import { ESSAY_NUMBERS_BING_XI, QUESTIONS_BING_XI, STIMULI_BING_XI, STIMULUS_MAP_BING_XI } from './examDataBingXI';
import { ESSAY_NUMBERS_BING_XII, QUESTIONS_BING_XII, STIMULI_BING_XII, STIMULUS_MAP_BING_XII } from './examDataBingXII';
import { ESSAY_NUMBERS_EKONOMI_X, QUESTIONS_EKONOMI_X, STIMULI_EKONOMI_X, STIMULUS_MAP_EKONOMI_X } from './examDataEkonomiX';
import { ESSAY_NUMBERS_FISIKA_X, QUESTIONS_FISIKA_X, STIMULI_FISIKA_X, STIMULUS_MAP_FISIKA_X } from './examDataFisikaX';
import { ESSAY_NUMBERS_KIMIA_XII, QUESTIONS_KIMIA_XII, STIMULI_KIMIA_XII, STIMULUS_MAP_KIMIA_XII } from './examDataKimiaXII';
import { ESSAY_NUMBERS_KKA_X, QUESTIONS_KKA_X, STIMULI_KKA_X, STIMULUS_MAP_KKA_X } from './examDataKKAX';
import { ESSAY_NUMBERS_PAI_X, QUESTIONS_PAI_X, STIMULI_PAI_X, STIMULUS_MAP_PAI_X } from './examDataPAIX';
import { ESSAY_NUMBERS_PAI_XI, QUESTIONS_PAI_XI, STIMULI_PAI_XI, STIMULUS_MAP_PAI_XI } from './examDataPAIXI';
import { ESSAY_NUMBERS_PAI_XII, QUESTIONS_PAI_XII, STIMULI_PAI_XII, STIMULUS_MAP_PAI_XII } from './examDataPAIXII';
import { ESSAY_NUMBERS_PKWU_X, QUESTIONS_PKWU_X, STIMULI_PKWU_X, STIMULUS_MAP_PKWU_X } from './examDataPKWUX';
import { ESSAY_NUMBERS_PKWU_XI, QUESTIONS_PKWU_XI, STIMULI_PKWU_XI, STIMULUS_MAP_PKWU_XI } from './examDataPKWUXI';
import { ESSAY_NUMBERS_PKWU_XII, QUESTIONS_PKWU_XII, STIMULI_PKWU_XII, STIMULUS_MAP_PKWU_XII } from './examDataPKWUXII';
import { ESSAY_NUMBERS_X, QUESTIONS_X, STIMULI_X, STIMULUS_MAP_X } from './examDataX';
import { ESSAY_NUMBERS_XII, QUESTIONS_XII, STIMULI_XII, STIMULUS_MAP_XII } from './examDataXII';

export const EXAM_PACK_ORDER: ExamGrade[] = ['X', 'XI', 'XII'];

export const SUBJECT_LIST: SubjectMeta[] = [
  {
    id: 'pai',
    name: 'Pendidikan Agama dan Budi Pekerti',
    shortName: 'PAI & Budi Pekerti',
    description: 'Aqidah, Akhlak, Al-Qur’an Hadis, Fiqih, dan Sejarah Peradaban Islam.',
  },
  {
    id: 'pkn',
    name: 'PKN',
    shortName: 'PKN',
    description: 'Pancasila, UUD NRI 1945, Bhinneka Tunggal Ika, dan NKRI.',
  },
  {
    id: 'bahasa_indonesia',
    name: 'Bahasa Indonesia',
    shortName: 'B. Indonesia',
    description: 'Teks LHO, Eksposisi, Anekdot, Hikayat, Karya Ilmiah, dan Sastra.',
  },
  {
    id: 'matematika',
    name: 'Matematika',
    shortName: 'Matematika',
    description: 'Eksponen, SPLDV/SPtLDV, Barisan & Deret, Statistika Bivariat, dan Kombinatorika.',
  },
  {
    id: 'bahasa_inggris',
    name: 'Bahasa Inggris',
    shortName: 'B. Inggris',
    description:
      'Conversations, Opinions, Descriptive & Recount Texts, Narrative Texts, News Items & Source Credibility, serta Numerasi Kontekstual.',
  },
  {
    id: 'sejarah',
    name: 'Sejarah',
    shortName: 'Sejarah',
    description: 'Historiografi, Peradaban Nusantara, Pergerakan Nasional, dan Kemerdekaan.',
  },
  {
    id: 'pjok',
    name: 'PJOK',
    shortName: 'PJOK',
    description: 'Permainan Bola Besar/Kecil, Atletik, Kebugaran Jasmani, dan Kesehatan.',
  },
  {
    id: 'seni_budaya',
    name: 'Seni dan Budaya',
    shortName: 'Seni & Budaya',
    description: 'Seni Rupa, Seni Musik, Seni Tari, Teater, dan Apresiasi Budaya Lokal.',
  },
  {
    id: 'pkwu',
    name: 'PKWU',
    shortName: 'PKWU',
    description:
      'Ergonomi Produk Kerajinan, Pengolahan & Uji Bahan Alam, Karawo, Evaluasi Promosi & Biaya Usaha.',
  },
  {
    id: 'kimia',
    name: 'Kimia',
    shortName: 'Kimia',
    description: 'Sifat Koligatif Larutan, Reaksi Redoks, Sel Volta, Elektrolisis, dan Korosi.',
  },
  {
    id: 'ekonomi',
    name: 'Ekonomi',
    shortName: 'Ekonomi',
    description: 'Konsep Dasar Ilmu Ekonomi, Mekanisme Pasar, Lembaga Keuangan, dan Literasi Keuangan.',
  },
  {
    id: 'fisika',
    name: 'Fisika',
    shortName: 'Fisika',
    description: 'Besaran, Satuan, Pengukuran, Angka Penting, serta Kinematika Gerak Lurus (GLB, GLBB & Jatuh Bebas).',
  },
  {
    id: 'kka',
    name: 'Koding dan Kecerdasan Artifisial (KKA)',
    shortName: 'KKA',
    description: 'Konten Digital dalam Multimedia, Produksi & Diseminasi, serta Dasar Kecerdasan Artifisial, Pola Citra/Suara, Etika & XAI.',
  },
];

export const SUBJECT_MAP: Record<ExamSubject, SubjectMeta> = SUBJECT_LIST.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<ExamSubject, SubjectMeta>
);

export const BUILTIN_MATH_PACKS: Record<ExamGrade, ExamPack> = {
  X: {
    packKey: 'matematika:X',
    subjectId: 'matematika',
    grade: 'X',
    label: 'Matematika — Kelas X',
    title: 'Sumatif Akhir Semester Ganjil — Matematika Kelas X (Fase E)',
    subject: 'Matematika',
    subtitle:
      'Eksponen & Bentuk Akar, SPLDV, SPtLDV (Program Linear), Fungsi Kuadrat, dan Pemodelan Eksponensial.',
    available: true,
    stimuli: STIMULI_X,
    stimulusMap: STIMULUS_MAP_X,
    questions: QUESTIONS_X,
    essayNumbers: [...ESSAY_NUMBERS_X],
  },
  XI: {
    packKey: 'matematika:XI',
    subjectId: 'matematika',
    grade: 'XI',
    label: 'Matematika — Kelas XI',
    title: 'Sumatif Akhir Semester Ganjil — Matematika Kelas XI',
    subject: 'Matematika',
    subtitle:
      'Barisan, Deret Aritmetika & Geometri, Bunga Tunggal/Majemuk, dan Aplikasi Kontekstual.',
    available: true,
    stimuli: STIMULI,
    stimulusMap: STIMULUS_MAP,
    questions: QUESTIONS,
    essayNumbers: [22, 26, 30, 35],
  },
  XII: {
    packKey: 'matematika:XII',
    subjectId: 'matematika',
    grade: 'XII',
    label: 'Matematika — Kelas XII',
    title: 'Sumatif Akhir Semester Ganjil — Matematika Kelas XII',
    subject: 'Matematika',
    subtitle:
      'Statistika Bivariat (Diagram Pencar, Regresi Linear, Korelasi), Tabel Kontingensi, dan Kombinatorika.',
    available: true,
    stimuli: STIMULI_XII,
    stimulusMap: STIMULUS_MAP_XII,
    questions: QUESTIONS_XII,
    essayNumbers: [...ESSAY_NUMBERS_XII],
  },
};

// Backward-compatible export for components referencing EXAM_PACKS directly
export const EXAM_PACKS: Record<ExamGrade, ExamPack> = BUILTIN_MATH_PACKS;

export const BUILTIN_KIMIA_XII_PACK: ExamPack = {
  packKey: 'kimia:XII',
  subjectId: 'kimia',
  grade: 'XII',
  label: 'Kimia — Kelas XII',
  title: 'Sumatif Akhir Semester Ganjil — Kimia Kelas XII (Fase F)',
  subject: 'Kimia',
  subtitle:
    'Sifat Koligatif Larutan, Penyetaraan & Stoikiometri Redoks, Sel Volta, Elektrolisis & Hukum Faraday, serta Korosi.',
  available: true,
  stimuli: STIMULI_KIMIA_XII,
  stimulusMap: STIMULUS_MAP_KIMIA_XII,
  questions: QUESTIONS_KIMIA_XII,
  essayNumbers: [...ESSAY_NUMBERS_KIMIA_XII],
};

export const BUILTIN_PKWU_X_PACK: ExamPack = {
  packKey: 'pkwu:X',
  subjectId: 'pkwu',
  grade: 'X',
  label: 'PKWU — Kelas X',
  title: 'Sumatif Akhir Semester Ganjil — PKWU Kelas X (Fase E)',
  subject: 'PKWU',
  subtitle:
    'Ergonomi Produk Kerajinan, Uji Bahan Alam (Eceng Gondok, Klobot, Tempurung), Karawo, Promosi & Biaya Produksi.',
  available: true,
  stimuli: STIMULI_PKWU_X,
  stimulusMap: STIMULUS_MAP_PKWU_X,
  questions: QUESTIONS_PKWU_X,
  essayNumbers: [...ESSAY_NUMBERS_PKWU_X],
};

export const BUILTIN_PKWU_XI_PACK: ExamPack = {
  packKey: 'pkwu:XI',
  subjectId: 'pkwu',
  grade: 'XI',
  label: 'PKWU — Kelas XI',
  title: 'Sumatif Akhir Semester Ganjil — PKWU Kelas XI (Fase F)',
  subject: 'PKWU',
  subtitle:
    'Perencanaan Usaha Kerajinan, Uji Bahan & Kemasan Ramah Lingkungan, Survei Pasar, BEP, dan Kekuatan Anyaman.',
  available: true,
  stimuli: STIMULI_PKWU_XI,
  stimulusMap: STIMULUS_MAP_PKWU_XI,
  questions: QUESTIONS_PKWU_XI,
  essayNumbers: [...ESSAY_NUMBERS_PKWU_XI],
};

export const BUILTIN_PKWU_XII_PACK: ExamPack = {
  packKey: 'pkwu:XII',
  subjectId: 'pkwu',
  grade: 'XII',
  label: 'PKWU — Kelas XII',
  title: 'Sumatif Akhir Semester Ganjil — PKWU Kelas XII (Fase F)',
  subject: 'PKWU',
  subtitle:
    'Analisis Peluang & Potensi Usaha Kerajinan, Uji Bahan & Kemasan Ramah Lingkungan, Survei Pasar, BEP, dan Kekuatan Anyaman.',
  available: true,
  stimuli: STIMULI_PKWU_XII,
  stimulusMap: STIMULUS_MAP_PKWU_XII,
  questions: QUESTIONS_PKWU_XII,
  essayNumbers: [...ESSAY_NUMBERS_PKWU_XII],
};

export const BUILTIN_PAI_X_PACK: ExamPack = {
  packKey: 'pai:X',
  subjectId: 'pai',
  grade: 'X',
  label: 'PAI & Budi Pekerti — Kelas X',
  title: 'Sumatif Akhir Semester Ganjil — PAI & Budi Pekerti Kelas X (Fase E)',
  subject: 'Pendidikan Agama dan Budi Pekerti',
  subtitle:
    'Fastābiqul Khairāt (Q.S. al-Mā\'idah/5:48), Syu\'ab al-Īmān, Menghindari Penyakit Hati, Ekonomi Syariah, dan Sumber Hukum Islam.',
  available: true,
  stimuli: STIMULI_PAI_X,
  stimulusMap: STIMULUS_MAP_PAI_X,
  questions: QUESTIONS_PAI_X,
  essayNumbers: [...ESSAY_NUMBERS_PAI_X],
};

export const BUILTIN_PAI_XI_PACK: ExamPack = {
  packKey: 'pai:XI',
  subjectId: 'pai',
  grade: 'XI',
  label: 'PAI & Budi Pekerti — Kelas XI',
  title: 'Asesmen Sumatif — PAI & Budi Pekerti Kelas XI (Fase F)',
  subject: 'Pendidikan Agama dan Budi Pekerti',
  subtitle:
    'Tafakkur & Berpikir Kritis di Era AI, IPTEK & Ilmuwan Muslim, 77 Cabang Iman, Larangan Zina & Khamr/Narkoba, serta Khotbah, Tablig & Dakwah.',
  available: true,
  stimuli: STIMULI_PAI_XI,
  stimulusMap: STIMULUS_MAP_PAI_XI,
  questions: QUESTIONS_PAI_XI,
  essayNumbers: [...ESSAY_NUMBERS_PAI_XI],
};

export const BUILTIN_PAI_XII_PACK: ExamPack = {
  packKey: 'pai:XII',
  subjectId: 'pai',
  grade: 'XII',
  label: 'PAI & Budi Pekerti — Kelas XII',
  title: 'Sumatif Akhir Semester Ganjil — PAI & Budi Pekerti Kelas XII (Fase F)',
  subject: 'Pendidikan Agama dan Budi Pekerti',
  subtitle:
    'Moderasi Beragama & Toleransi, Berpikir Kritis (Ulil Albab), Etika Digital, Kepedulian Sosial Q.S. Al-Ma\'un, Dakwah Nusantara, dan Fikih Munakahat.',
  available: true,
  stimuli: STIMULI_PAI_XII,
  stimulusMap: STIMULUS_MAP_PAI_XII,
  questions: QUESTIONS_PAI_XII,
  essayNumbers: [...ESSAY_NUMBERS_PAI_XII],
};

export const BUILTIN_EKONOMI_X_PACK: ExamPack = {
  packKey: 'ekonomi:X',
  subjectId: 'ekonomi',
  grade: 'X',
  label: 'Ekonomi — Kelas X',
  title: 'Sumatif Akhir Tahun — Ekonomi Kelas X (Fase E)',
  subject: 'Ekonomi',
  subtitle:
    'Kelangkaan & Tindakan Ekonomi, Biaya Peluang, Mekanisme Pasar (Permintaan & Penawaran), Lembaga Keuangan Bank/Nonbank, serta Prinsip 2L OJK.',
  available: true,
  stimuli: STIMULI_EKONOMI_X,
  stimulusMap: STIMULUS_MAP_EKONOMI_X,
  questions: QUESTIONS_EKONOMI_X,
  essayNumbers: [...ESSAY_NUMBERS_EKONOMI_X],
};

export const BUILTIN_FISIKA_X_PACK: ExamPack = {
  packKey: 'fisika:X',
  subjectId: 'fisika',
  grade: 'X',
  label: 'Fisika — Kelas X',
  title: 'Sumatif Akhir Semester Ganjil — Fisika Kelas X (Fase E)',
  subject: 'Fisika',
  subtitle:
    'Besaran & Satuan SI, Ketelitian Alat Ukur (Mikrometer Sekrup & Jangka Sorong), Angka Penting, Jarak vs Perpindahan, GLB, GLBB, dan Gerak Jatuh Bebas.',
  available: true,
  stimuli: STIMULI_FISIKA_X,
  stimulusMap: STIMULUS_MAP_FISIKA_X,
  questions: QUESTIONS_FISIKA_X,
  essayNumbers: [...ESSAY_NUMBERS_FISIKA_X],
};

export const BUILTIN_KKA_X_PACK: ExamPack = {
  packKey: 'kka:X',
  subjectId: 'kka',
  grade: 'X',
  label: 'KKA — Kelas X',
  title: 'Sumatif Akhir Semester Ganjil — Koding dan Kecerdasan Artifisial (KKA) Kelas X (Fase E)',
  subject: 'Koding dan Kecerdasan Artifisial (KKA)',
  subtitle:
    'Konten Digital dalam Multimedia (Konsep, Produksi, Optimasi, Diseminasi & Evaluasi) serta Dasar Kecerdasan Artifisial, Pola Citra & Suara, Profesi, Bias & Explainable AI.',
  available: true,
  stimuli: STIMULI_KKA_X,
  stimulusMap: STIMULUS_MAP_KKA_X,
  questions: QUESTIONS_KKA_X,
  essayNumbers: [...ESSAY_NUMBERS_KKA_X],
};

export const BUILTIN_BING_X_PACK: ExamPack = {
  packKey: 'bahasa_inggris:X',
  subjectId: 'bahasa_inggris',
  grade: 'X',
  label: 'B. Inggris — Kelas X',
  title: 'Asesmen Sumatif Akhir Semester — Bahasa Inggris Kelas X (Fase E)',
  subject: 'Bahasa Inggris',
  subtitle:
    'Opening & Closing Conversations, Formal/Informal Greetings & Emails, Congratulations & Compliments, Asking & Giving Opinions, serta Literasi Numerasi Kontekstual.',
  available: true,
  stimuli: STIMULI_BING_X,
  stimulusMap: STIMULUS_MAP_BING_X,
  questions: QUESTIONS_BING_X,
  essayNumbers: [...ESSAY_NUMBERS_BING_X],
};

export const BUILTIN_BING_XI_PACK: ExamPack = {
  packKey: 'bahasa_inggris:XI',
  subjectId: 'bahasa_inggris',
  grade: 'XI',
  label: 'B. Inggris — Kelas XI',
  title: 'Asesmen Sumatif Akhir Semester — Bahasa Inggris Kelas XI (Fase F)',
  subject: 'Bahasa Inggris',
  subtitle:
    'Recount Text & Descriptive Text (Konteks Wisata & Budaya Batudaa Pantai: Bubohu, Pantai Dulanga, Masjid Walima Emas, Tradisi Walima, dan Karawo) serta Numerasi Kontekstual.',
  available: true,
  stimuli: STIMULI_BING_XI,
  stimulusMap: STIMULUS_MAP_BING_XI,
  questions: QUESTIONS_BING_XI,
  essayNumbers: [...ESSAY_NUMBERS_BING_XI],
};

export const BUILTIN_BING_XII_PACK: ExamPack = {
  packKey: 'bahasa_inggris:XII',
  subjectId: 'bahasa_inggris',
  grade: 'XII',
  label: 'B. Inggris — Kelas XII',
  title: 'Asesmen Sumatif Akhir Semester Ganjil — Bahasa Inggris Kelas XII (Fase F)',
  subject: 'Bahasa Inggris',
  subtitle:
    'Narrative Text (Kejujuran & Kearifan Lokal), News Item Text & Perbandingan Kredibilitas Sumber (Konteks Bongo, Pantai Olele & Tradisi Maulid), serta Numerasi Kontekstual.',
  available: true,
  stimuli: STIMULI_BING_XII,
  stimulusMap: STIMULUS_MAP_BING_XII,
  questions: QUESTIONS_BING_XII,
  essayNumbers: [...ESSAY_NUMBERS_BING_XII],
};

export interface CustomPackPayload {
  packKey: string;
  subjectId: ExamSubject;
  grade: ExamGrade;
  subtitle?: string;
  stimuli: Stimulus[];
  questions: ExamQuestion[];
  updatedAt?: number;
}

let customPacksMap: Record<string, ExamPack> = {};

export function buildPackKey(subject: ExamSubject, grade: ExamGrade): string {
  return `${subject}:${grade}`;
}

export function normalizeExamGrade(grade?: string | null): ExamGrade {
  if (grade === 'X' || grade === 'XI' || grade === 'XII') {
    return grade;
  }
  return 'XI';
}

export function normalizeExamSubject(subject?: string | null): ExamSubject {
  if (subject && subject in SUBJECT_MAP) {
    return subject as ExamSubject;
  }
  return 'matematika';
}

export function getSubjectMeta(subject?: ExamSubject | string | null): SubjectMeta {
  return SUBJECT_MAP[normalizeExamSubject(subject)];
}

export function toExamPackFromCustom(raw: CustomPackPayload): ExamPack {
  const subjectId = normalizeExamSubject(raw.subjectId);
  const grade = normalizeExamGrade(raw.grade);
  const meta = SUBJECT_MAP[subjectId];
  const stimuli = Array.isArray(raw.stimuli) ? raw.stimuli : [];
  const questions = Array.isArray(raw.questions) ? raw.questions : [];
  const stimulusMap: Record<number, Stimulus> = {};
  for (const st of stimuli) {
    if (st && typeof st.id === 'number') {
      stimulusMap[st.id] = st;
    }
  }
  const essayNumbers = questions.filter((q) => q.type === 'uraian').map((q) => q.number);

  return {
    packKey: buildPackKey(subjectId, grade),
    subjectId,
    grade,
    label: `${meta.shortName} — Kelas ${grade}`,
    title: `Sumatif Akhir Semester Ganjil — ${meta.name} Kelas ${grade}`,
    subject: meta.name,
    subtitle: raw.subtitle?.trim() || meta.description,
    available: questions.length > 0,
    isCustom: true,
    stimuli,
    stimulusMap,
    questions,
    essayNumbers,
  };
}

export function setCustomExamPacks(list: CustomPackPayload[]): void {
  const next: Record<string, ExamPack> = {};
  for (const item of list) {
    if (!item || !item.questions || item.questions.length === 0) continue;
    const pack = toExamPackFromCustom(item);
    next[pack.packKey] = pack;
  }
  customPacksMap = next;
}

export function getCustomExamPacksMap(): Record<string, ExamPack> {
  return customPacksMap;
}

export function getExamPack(
  grade?: ExamGrade | string | null,
  subject?: ExamSubject | string | null
): ExamPack {
  const normGrade = normalizeExamGrade(grade);
  const normSubject = normalizeExamSubject(subject);
  const key = buildPackKey(normSubject, normGrade);

  if (customPacksMap[key]) {
    return customPacksMap[key];
  }

  if (normSubject === 'matematika') {
    return BUILTIN_MATH_PACKS[normGrade];
  }

  if (normSubject === 'kimia' && normGrade === 'XII') {
    return BUILTIN_KIMIA_XII_PACK;
  }

  if (normSubject === 'pkwu' && normGrade === 'X') {
    return BUILTIN_PKWU_X_PACK;
  }

  if (normSubject === 'pkwu' && normGrade === 'XI') {
    return BUILTIN_PKWU_XI_PACK;
  }

  if (normSubject === 'pkwu' && normGrade === 'XII') {
    return BUILTIN_PKWU_XII_PACK;
  }

  if (normSubject === 'pai' && normGrade === 'X') {
    return BUILTIN_PAI_X_PACK;
  }

  if (normSubject === 'pai' && normGrade === 'XI') {
    return BUILTIN_PAI_XI_PACK;
  }

  if (normSubject === 'pai' && normGrade === 'XII') {
    return BUILTIN_PAI_XII_PACK;
  }

  if (normSubject === 'ekonomi' && normGrade === 'X') {
    return BUILTIN_EKONOMI_X_PACK;
  }

  if (normSubject === 'fisika' && normGrade === 'X') {
    return BUILTIN_FISIKA_X_PACK;
  }

  if (normSubject === 'kka' && normGrade === 'X') {
    return BUILTIN_KKA_X_PACK;
  }

  if (normSubject === 'bahasa_inggris' && normGrade === 'X') {
    return BUILTIN_BING_X_PACK;
  }

  if (normSubject === 'bahasa_inggris' && normGrade === 'XI') {
    return BUILTIN_BING_XI_PACK;
  }

  if (normSubject === 'bahasa_inggris' && normGrade === 'XII') {
    return BUILTIN_BING_XII_PACK;
  }

  const meta = SUBJECT_MAP[normSubject];
  return {
    packKey: key,
    subjectId: normSubject,
    grade: normGrade,
    label: `${meta.shortName} — Kelas ${normGrade}`,
    title: `Sumatif Akhir Semester Ganjil — ${meta.name} Kelas ${normGrade}`,
    subject: meta.name,
    subtitle: meta.description,
    available: false,
    unavailableReason: `Naskah soal ${meta.name} Kelas ${normGrade} belum diunggah oleh Guru. Unggah paket soal JSON pada Panel Admin Guru (tab Bank Soal Mapel) atau kirimkan file naskah PDF untuk mengaktifkannya.`,
    stimuli: [],
    stimulusMap: {},
    questions: [],
    essayNumbers: [],
  };
}

export function getSubjectAvailableGrades(subject: ExamSubject): ExamGrade[] {
  return EXAM_PACK_ORDER.filter((g) => getExamPack(g, subject).available);
}
