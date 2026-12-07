import type ExcelJSType from 'exceljs';
import { PASSING_GRADE_SCORE } from '../data/examData';
import {
  getExamPack,
  getSubjectMeta,
  normalizeExamGrade,
  normalizeExamSubject,
} from '../data/examPacks';
import {
  ExamAttempt,
  ExamGrade,
  ExamQuestion,
  ExamSubject,
  OptionLetter,
  QuestionType,
  TrueFalseValue,
  UserAnswersMap,
} from '../types/exam';
import {
  computeDeepAnalytics,
  formatClassLabel,
  formatDurationReadable,
  getPackDisplayMaxScore,
  getPackRawMaxScore,
  normalizeAttemptWithCurrentRubric,
  normalizeClassKey,
} from './scoring';

const NAVY_HEADER_FILL = 'FF0F2A56';
const SUBHEADER_FILL = 'FFE2E8F0';
const ZEBRA_FILL = 'FFF8FAFC';
const SUMMARY_FILL = 'FFEEF2FF';
const PASS_BG = 'FFDCFCE7';
const PASS_TEXT = 'FF166534';
const FAIL_BG = 'FFFEE2E2';
const FAIL_TEXT = 'FF991B1B';
const PARTIAL_BG = 'FFFEF3C7';
const PARTIAL_TEXT = 'FF92400E';
const BORDER_COLOR = 'FFCBD5E1';

const THIN_BORDER: Partial<ExcelJSType.Borders> = {
  top: { style: 'thin', color: { argb: BORDER_COLOR } },
  left: { style: 'thin', color: { argb: BORDER_COLOR } },
  bottom: { style: 'thin', color: { argb: BORDER_COLOR } },
  right: { style: 'thin', color: { argb: BORDER_COLOR } },
};

const TYPE_LABELS: Record<QuestionType, string> = {
  pg: 'Pilihan Ganda',
  pg_kompleks: 'PG Kompleks',
  benar_salah: 'Benar–Salah',
  menjodohkan: 'Menjodohkan',
  isian_singkat: 'Isian Singkat',
  uraian: 'Uraian',
};

const STATUS_LABELS: Record<string, string> = {
  correct: 'Benar',
  partial: 'Parsial',
  wrong: 'Salah',
  unanswered: 'Kosong',
  pending: 'Menunggu AI',
};

/**
 * Neutralize potential Excel formula injection on untrusted text cells.
 * Prefix strings starting with =, +, -, @, tab, or CR with a single quote.
 */
export function safeExcelText(value: unknown): string {
  if (value === null || value === undefined) return '';
  const str = String(value);
  if (str.length === 0) return '';
  const firstChar = str.charAt(0);
  const trimmedFirst = str.trimStart().charAt(0);
  if (
    firstChar === '=' ||
    firstChar === '+' ||
    firstChar === '-' ||
    firstChar === '@' ||
    firstChar === '\t' ||
    firstChar === '\r' ||
    trimmedFirst === '=' ||
    trimmedFirst === '+' ||
    trimmedFirst === '@'
  ) {
    return `'${str}`;
  }
  return str;
}

export function sanitizeFilenamePart(raw: string): string {
  const cleaned = raw
    .trim()
    .replace(/[^a-zA-Z0-9_-]+/g, '_')
    .replace(/^_+|_+$/g, '');
  return cleaned || 'Data';
}

function makeUniqueSheetName(raw: string, used: Set<string>): string {
  const cleaned = raw
    .replace(/[:\\/?*[\]]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim() || 'Sheet';
  let base = cleaned.slice(0, 31).trim();
  if (!used.has(base.toLowerCase())) {
    used.add(base.toLowerCase());
    return base;
  }
  let counter = 2;
  while (counter < 1000) {
    const suffix = ` (${counter})`;
    const candidate = `${base.slice(0, 31 - suffix.length).trim()}${suffix}`;
    if (!used.has(candidate.toLowerCase())) {
      used.add(candidate.toLowerCase());
      return candidate;
    }
    counter++;
  }
  const fallback = `Sheet_${used.size + 1}`;
  used.add(fallback.toLowerCase());
  return fallback;
}

async function loadExcelJS(): Promise<typeof ExcelJSType> {
  const mod = (await import('exceljs')) as unknown as {
    default?: typeof ExcelJSType;
    Workbook?: typeof ExcelJSType.Workbook;
  };
  return (mod.Workbook ? mod : mod.default) as typeof ExcelJSType;
}

function formatDateTimeId(ts: number): string {
  try {
    return new Date(ts).toLocaleString('id-ID', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return '';
  }
}

function formatTodayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

function computeScale100(attempt: ExamAttempt): number {
  const rawMax = getPackRawMaxScore(attempt.examGrade, attempt.examSubject);
  const displayMax = getPackDisplayMaxScore(attempt.examGrade, attempt.examSubject);
  if (displayMax === 100) {
    return attempt.totalScore;
  }
  return rawMax > 0 ? Math.round((attempt.totalScore / rawMax) * 100) : attempt.totalScore;
}

function formatStudentAnswer(question: ExamQuestion, raw: UserAnswersMap[number]): string {
  if (raw === undefined || raw === null) return '(Kosong)';
  switch (question.type) {
    case 'pg':
      return typeof raw === 'string' && raw.trim() ? raw.trim() : '(Kosong)';
    case 'pg_kompleks': {
      if (!Array.isArray(raw) || raw.length === 0) return '(Kosong)';
      return [...raw].sort().join(', ');
    }
    case 'benar_salah': {
      if (typeof raw !== 'object' || Array.isArray(raw)) return '(Kosong)';
      const rec = raw as Partial<Record<1 | 2 | 3, TrueFalseValue>>;
      const parts = question.statements.map((st) => `${st.index}:${rec[st.index] ?? '-'}`);
      return parts.every((p) => p.endsWith(':-')) ? '(Kosong)' : parts.join(' | ');
    }
    case 'menjodohkan': {
      if (typeof raw !== 'object' || Array.isArray(raw)) return '(Kosong)';
      const rec = raw as Partial<Record<1 | 2 | 3, OptionLetter>>;
      const parts = question.leftItems.map((it) => `${it.index}→${rec[it.index] ?? '-'}`);
      return parts.every((p) => p.endsWith('→-')) ? '(Kosong)' : parts.join(' | ');
    }
    case 'isian_singkat':
    case 'uraian': {
      const txt = typeof raw === 'string' ? raw.trim() : '';
      return txt || '(Kosong)';
    }
  }
}

function formatAnswerKey(question: ExamQuestion): string {
  switch (question.type) {
    case 'pg':
      return question.correctAnswer;
    case 'pg_kompleks':
      return [...question.correctAnswers].sort().join(', ');
    case 'benar_salah':
      return question.statements.map((st) => `${st.index}:${st.correct}`).join(' | ');
    case 'menjodohkan':
      return question.leftItems.map((it) => `${it.index}→${it.correct}`).join(' | ');
    case 'isian_singkat':
      return question.correctAnswerText;
    case 'uraian':
      return question.idealAnswer.join(' / ');
  }
}

function styleBannerRow(
  ws: ExcelJSType.Worksheet,
  rowNum: number,
  colCount: number,
  title: string,
  subtitle?: string
): number {
  const safeCols = Math.max(1, colCount);
  const titleRow = ws.getRow(rowNum);
  titleRow.getCell(1).value = safeExcelText(title);
  ws.mergeCells(rowNum, 1, rowNum, safeCols);
  titleRow.height = 28;
  const tCell = titleRow.getCell(1);
  tCell.font = { name: 'Calibri', size: 14, bold: true, color: { argb: 'FFFFFFFF' } };
  tCell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: NAVY_HEADER_FILL } };
  tCell.alignment = { vertical: 'middle', horizontal: 'left', indent: 1 };

  if (subtitle) {
    const subRow = ws.getRow(rowNum + 1);
    subRow.getCell(1).value = safeExcelText(subtitle);
    ws.mergeCells(rowNum + 1, 1, rowNum + 1, safeCols);
    subRow.height = 20;
    const sCell = subRow.getCell(1);
    sCell.font = { name: 'Calibri', size: 10, italic: true, color: { argb: 'FF1E293B' } };
    sCell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: SUBHEADER_FILL } };
    sCell.alignment = { vertical: 'middle', horizontal: 'left', indent: 1 };
    return rowNum + 3;
  }
  return rowNum + 2;
}

function styleTableHeaderRow(row: ExcelJSType.Row, colCount: number): void {
  row.height = 24;
  for (let c = 1; c <= colCount; c++) {
    const cell = row.getCell(c);
    cell.font = { name: 'Calibri', size: 10, bold: true, color: { argb: 'FFFFFFFF' } };
    cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: NAVY_HEADER_FILL } };
    cell.alignment = { vertical: 'middle', horizontal: 'center', wrapText: true };
    cell.border = THIN_BORDER;
  }
}

function getRubricCaption(grade?: ExamGrade, subject?: ExamSubject): string {
  const pack = getExamPack(grade, subject);
  const displayMax = getPackDisplayMaxScore(grade, subject);
  if (pack.packKey === 'fisika:X') {
    return 'Skor Maksimal: 97 (PG 10×1=10, PGK 6×3=18, Benar–Salah 15×3=45, Uraian 4×6=24)';
  }
  const rawMax = getPackRawMaxScore(grade, subject);
  if (rawMax !== displayMax) {
    return `Skor Maksimal: ${displayMax} (dikonversi dari total bobot butir ${rawMax})`;
  }
  return `Skor Maksimal: ${displayMax}`;
}

function triggerBlobDownload(buffer: ArrayBuffer, filename: string): void {
  const blob = new Blob([buffer], {
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function toArrayBuffer(raw: ArrayBuffer | Uint8Array): ArrayBuffer {
  if (raw instanceof ArrayBuffer) return raw;
  const copy = new Uint8Array(raw.byteLength);
  copy.set(raw);
  return copy.buffer;
}

/**
 * Build a detailed single-student `.xlsx` workbook buffer.
 */
export async function buildStudentWorkbookBuffer(
  rawAttempt: ExamAttempt
): Promise<{ buffer: ArrayBuffer; filename: string }> {
  const attempt = normalizeAttemptWithCurrentRubric(rawAttempt);
  const ExcelJS = await loadExcelJS();
  const wb = new ExcelJS.Workbook();
  wb.creator = 'Panel Admin Guru SAS';
  wb.created = new Date();

  const grade = normalizeExamGrade(attempt.examGrade);
  const subjectId = normalizeExamSubject(attempt.examSubject);
  const subjectMeta = getSubjectMeta(subjectId);
  const pack = getExamPack(grade, subjectId);
  const analytics = computeDeepAnalytics(attempt);
  const displayMax = getPackDisplayMaxScore(grade, subjectId);
  const scale100 = computeScale100(attempt);
  const classLabel = formatClassLabel(attempt.profile.className);
  const passed = attempt.totalScore >= PASSING_GRADE_SCORE;
  const usedNames = new Set<string>();

  // ── Sheet 1: Ringkasan Siswa ──────────────────────────────────────────────
  const wsSummary = wb.addWorksheet(makeUniqueSheetName('Ringkasan Siswa', usedNames), {
    views: [{ showGridLines: true }],
  });
  wsSummary.columns = [
    { width: 28 },
    { width: 22 },
    { width: 14 },
    { width: 14 },
    { width: 14 },
    { width: 14 },
    { width: 14 },
  ];

  let r = styleBannerRow(
    wsSummary,
    1,
    7,
    `LAPORAN HASIL UJIAN SAS — ${subjectMeta.name.toUpperCase()} (KELAS ${grade})`,
    `Diekspor: ${formatDateTimeId(Date.now())} · ${getRubricCaption(grade, subjectId)}`
  );

  // Identity block
  const metaRows: [string, string | number][] = [
    ['Nama Siswa', safeExcelText(attempt.profile.name)],
    ['Nomor Absen / NIS', safeExcelText(attempt.profile.studentNumber)],
    ['Kelas', safeExcelText(classLabel)],
    ['Mata Pelajaran', safeExcelText(subjectMeta.name)],
    ['Paket Soal', safeExcelText(pack.label)],
    ['Waktu Selesai', formatDateTimeId(attempt.submittedAt)],
    ['Durasi Pengerjaan', formatDurationReadable(attempt.durationSeconds)],
    ['Skor Objektif', attempt.objectiveScore],
    ['Skor Uraian', attempt.essayScore],
    ['Skor Akhir', `${attempt.totalScore} / ${displayMax}`],
    ...(displayMax !== 100 ? ([['Nilai Skala 100 (Konversi)', scale100]] as [string, number][]) : []),
    ['Predikat', safeExcelText(analytics.predicate)],
    ['Status KKM (≥ ' + PASSING_GRADE_SCORE + ')', passed ? 'Lulus KKM' : 'Belum Tuntas'],
  ];

  const idHeader = wsSummary.getRow(r);
  idHeader.getCell(1).value = 'Informasi Peserta & Hasil';
  wsSummary.mergeCells(r, 1, r, 7);
  styleTableHeaderRow(idHeader, 7);
  idHeader.getCell(1).alignment = { vertical: 'middle', horizontal: 'left', indent: 1 };
  r++;

  metaRows.forEach(([label, val], idx) => {
    const row = wsSummary.getRow(r);
    row.height = 20;
    row.getCell(1).value = label;
    row.getCell(1).font = { name: 'Calibri', size: 10, bold: true, color: { argb: 'FF334155' } };
    row.getCell(2).value = val;
    wsSummary.mergeCells(r, 2, r, 7);
    const isScoreRow = label === 'Skor Akhir';
    const isStatusRow = label.startsWith('Status KKM');
    row.getCell(2).font = {
      name: 'Calibri',
      size: isScoreRow ? 12 : 10,
      bold: isScoreRow || isStatusRow,
      color: {
        argb: isStatusRow ? (passed ? PASS_TEXT : FAIL_TEXT) : 'FF0F172A',
      },
    };
    const fillColor = isStatusRow
      ? passed
        ? PASS_BG
        : FAIL_BG
      : isScoreRow
        ? SUMMARY_FILL
        : idx % 2 === 1
          ? ZEBRA_FILL
          : 'FFFFFFFF';
    for (let c = 1; c <= 7; c++) {
      const cell = row.getCell(c);
      cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: fillColor } };
      cell.border = THIN_BORDER;
      cell.alignment = { vertical: 'middle', horizontal: 'left', indent: c === 1 ? 1 : 0 };
    }
    r++;
  });

  r++;

  // Breakdown by Question Type
  const typeTitle = wsSummary.getRow(r);
  typeTitle.getCell(1).value = 'Rekap Skor per Bentuk Soal';
  typeTitle.getCell(1).font = { name: 'Calibri', size: 11, bold: true, color: { argb: 'FF0F2A56' } };
  r++;

  const typeHead = wsSummary.getRow(r);
  ['Bentuk Soal', 'Jumlah Butir', 'Skor', 'Skor Maks', 'Capaian (%)', 'Benar Penuh', 'Parsial / Salah'].forEach(
    (h, i) => {
      typeHead.getCell(i + 1).value = h;
    }
  );
  styleTableHeaderRow(typeHead, 7);
  r++;

  analytics.byType.forEach((t, idx) => {
    const row = wsSummary.getRow(r);
    row.height = 19;
    row.getCell(1).value = t.label;
    row.getCell(2).value = t.questionCount;
    row.getCell(3).value = t.score;
    row.getCell(4).value = t.maxScore;
    row.getCell(5).value = t.percentage / 100;
    row.getCell(5).numFmt = '0%';
    row.getCell(6).value = t.fullCorrectCount;
    row.getCell(7).value = `${t.partialCount} / ${t.wrongCount}`;
    for (let c = 1; c <= 7; c++) {
      const cell = row.getCell(c);
      cell.font = { name: 'Calibri', size: 10 };
      cell.fill = {
        type: 'pattern',
        pattern: 'solid',
        fgColor: { argb: idx % 2 === 1 ? ZEBRA_FILL : 'FFFFFFFF' },
      };
      cell.border = THIN_BORDER;
      cell.alignment = {
        vertical: 'middle',
        horizontal: c === 1 ? 'left' : c === 7 ? 'center' : 'right',
      };
    }
    r++;
  });

  r++;

  // Breakdown by Cognitive Level & Domain
  const lvlTitle = wsSummary.getRow(r);
  lvlTitle.getCell(1).value = 'Rekap per Level Kognitif & Domain';
  lvlTitle.getCell(1).font = { name: 'Calibri', size: 11, bold: true, color: { argb: 'FF0F2A56' } };
  r++;

  const lvlHead = wsSummary.getRow(r);
  ['Kategori', 'Jumlah Butir', 'Skor', 'Skor Maks', 'Capaian (%)', 'Benar Penuh', 'Salah / Kosong'].forEach(
    (h, i) => {
      lvlHead.getCell(i + 1).value = h;
    }
  );
  styleTableHeaderRow(lvlHead, 7);
  r++;

  [...analytics.byLevel, ...analytics.byDomain].forEach((g, idx) => {
    const row = wsSummary.getRow(r);
    row.height = 19;
    row.getCell(1).value = g.label;
    row.getCell(2).value = g.questionCount;
    row.getCell(3).value = g.score;
    row.getCell(4).value = g.maxScore;
    row.getCell(5).value = g.percentage / 100;
    row.getCell(5).numFmt = '0%';
    row.getCell(6).value = g.fullCorrectCount;
    row.getCell(7).value = g.wrongCount;
    for (let c = 1; c <= 7; c++) {
      const cell = row.getCell(c);
      cell.font = { name: 'Calibri', size: 10 };
      cell.fill = {
        type: 'pattern',
        pattern: 'solid',
        fgColor: { argb: idx % 2 === 1 ? ZEBRA_FILL : 'FFFFFFFF' },
      };
      cell.border = THIN_BORDER;
      cell.alignment = { vertical: 'middle', horizontal: c === 1 ? 'left' : 'right' };
    }
    r++;
  });

  // ── Sheet 2: Detail Jawaban ───────────────────────────────────────────────
  const wsDetail = wb.addWorksheet(makeUniqueSheetName('Detail Jawaban', usedNames), {
    views: [{ state: 'frozen', ySplit: 4 }],
  });
  wsDetail.columns = [
    { width: 6 },
    { width: 15 },
    { width: 7 },
    { width: 11 },
    { width: 28 },
    { width: 26 },
    { width: 26 },
    { width: 8 },
    { width: 10 },
    { width: 12 },
    { width: 34 },
  ];

  const detailStart = styleBannerRow(
    wsDetail,
    1,
    11,
    `DETAIL JAWABAN — ${attempt.profile.name} (${classLabel})`,
    `${pack.label} · Skor Akhir: ${attempt.totalScore}/${displayMax}${
      displayMax !== 100 ? ` (Skala 100: ${scale100})` : ''
    }`
  );

  const detailHead = wsDetail.getRow(detailStart);
  [
    'No',
    'Bentuk Soal',
    'Level',
    'Domain',
    'Topik',
    'Jawaban Siswa',
    'Kunci / Jawaban Ideal',
    'Skor',
    'Skor Maks',
    'Status',
    'Catatan Penilaian',
  ].forEach((h, i) => {
    detailHead.getCell(i + 1).value = h;
  });
  styleTableHeaderRow(detailHead, 11);

  pack.questions.forEach((q, idx) => {
    const d = attempt.questionDetails[q.number];
    const row = wsDetail.getRow(detailStart + 1 + idx);
    const score = d?.score ?? 0;
    const maxScore = d?.maxScore ?? q.maxScore;
    const status = d?.status ?? 'unanswered';
    const isLong = q.type === 'uraian';

    row.getCell(1).value = q.number;
    row.getCell(2).value = TYPE_LABELS[q.type] || q.type;
    row.getCell(3).value = q.level;
    row.getCell(4).value = q.domain === 'numerasi' ? 'Numerasi' : 'Literasi';
    row.getCell(5).value = safeExcelText(q.topic);
    row.getCell(6).value = safeExcelText(formatStudentAnswer(q, attempt.answers[q.number]));
    row.getCell(7).value = safeExcelText(formatAnswerKey(q));
    row.getCell(8).value = score;
    row.getCell(9).value = maxScore;
    row.getCell(10).value = STATUS_LABELS[status] || status;
    row.getCell(11).value = safeExcelText(d?.summaryNote || '');

    const statusBg =
      status === 'correct'
        ? PASS_BG
        : status === 'partial'
          ? PARTIAL_BG
          : status === 'wrong' || status === 'unanswered'
            ? FAIL_BG
            : 'FFFFFFFF';
    const statusFg =
      status === 'correct'
        ? PASS_TEXT
        : status === 'partial'
          ? PARTIAL_TEXT
          : status === 'wrong' || status === 'unanswered'
            ? FAIL_TEXT
            : 'FF334155';

    for (let c = 1; c <= 11; c++) {
      const cell = row.getCell(c);
      cell.font = {
        name: 'Calibri',
        size: 10,
        bold: c === 1 || c === 8 || c === 10,
        color: { argb: c === 10 ? statusFg : 'FF0F172A' },
      };
      cell.fill = {
        type: 'pattern',
        pattern: 'solid',
        fgColor: { argb: c === 10 ? statusBg : idx % 2 === 1 ? ZEBRA_FILL : 'FFFFFFFF' },
      };
      cell.border = THIN_BORDER;
      cell.alignment = {
        vertical: isLong ? 'top' : 'middle',
        horizontal: c === 1 || c === 3 || c === 4 || c === 10 ? 'center' : c === 8 || c === 9 ? 'right' : 'left',
        wrapText: c === 5 || c === 6 || c === 7 || c === 11,
      };
    }
    row.height = isLong ? 48 : 20;
  });

  wsDetail.autoFilter = {
    from: { row: detailStart, column: 1 },
    to: { row: detailStart + pack.questions.length, column: 11 },
  };

  // ── Sheet 3: Penilaian Uraian ─────────────────────────────────────────────
  const essayQuestions = pack.questions.filter((q) => q.type === 'uraian');
  if (essayQuestions.length > 0) {
    const wsEssay = wb.addWorksheet(makeUniqueSheetName('Penilaian Uraian', usedNames), {
      views: [{ state: 'frozen', ySplit: 4 }],
    });
    wsEssay.columns = [
      { width: 6 },
      { width: 26 },
      { width: 42 },
      { width: 8 },
      { width: 10 },
      { width: 38 },
      { width: 34 },
    ];

    const eStart = styleBannerRow(
      wsEssay,
      1,
      7,
      `RINCIAN PENILAIAN URAIAN — ${attempt.profile.name} (${classLabel})`,
      `${pack.label} · Total Skor Uraian: ${attempt.essayScore}/${essayQuestions.reduce(
        (s, q) => s + q.maxScore,
        0
      )}`
    );

    const eHead = wsEssay.getRow(eStart);
    ['No', 'Topik', 'Jawaban Siswa', 'Skor', 'Maks', 'Rincian Aspek Rubrik', 'Umpan Balik AI'].forEach(
      (h, i) => {
        eHead.getCell(i + 1).value = h;
      }
    );
    styleTableHeaderRow(eHead, 7);

    essayQuestions.forEach((q, idx) => {
      const ev = attempt.essayEvaluations?.[q.number];
      const detail = attempt.questionDetails[q.number];
      const ans = typeof attempt.answers[q.number] === 'string' ? (attempt.answers[q.number] as string).trim() : '';
      const aspectsText =
        ev?.aspects && ev.aspects.length > 0
          ? ev.aspects
              .map(
                (a) =>
                  `• ${a.aspectName}: ${a.score}${a.maxScore ? `/${a.maxScore}` : ''} — ${a.reason}`
              )
              .join('\n')
          : 'Belum ada rincian aspek.';

      const row = wsEssay.getRow(eStart + 1 + idx);
      row.getCell(1).value = q.number;
      row.getCell(2).value = safeExcelText(q.topic);
      row.getCell(3).value = safeExcelText(ans || '(Tidak dijawab)');
      row.getCell(4).value = detail?.score ?? 0;
      row.getCell(5).value = detail?.maxScore ?? q.maxScore;
      row.getCell(6).value = safeExcelText(aspectsText);
      row.getCell(7).value = safeExcelText(ev?.overallFeedback || detail?.summaryNote || '-');

      for (let c = 1; c <= 7; c++) {
        const cell = row.getCell(c);
        cell.font = { name: 'Calibri', size: 10, bold: c === 1 || c === 4 };
        cell.fill = {
          type: 'pattern',
          pattern: 'solid',
          fgColor: { argb: idx % 2 === 1 ? ZEBRA_FILL : 'FFFFFFFF' },
        };
        cell.border = THIN_BORDER;
        cell.alignment = {
          vertical: 'top',
          horizontal: c === 1 ? 'center' : c === 4 || c === 5 ? 'right' : 'left',
          wrapText: true,
        };
      }
      row.height = 68;
    });
  }

  const rawBuf = await wb.xlsx.writeBuffer();
  const buffer = toArrayBuffer(rawBuf as ArrayBuffer | Uint8Array);
  const filename = `Hasil_SAS_${sanitizeFilenamePart(subjectMeta.shortName)}_Kls${grade}_${sanitizeFilenamePart(
    classLabel
  )}_${sanitizeFilenamePart(attempt.profile.name)}_${sanitizeFilenamePart(
    attempt.profile.studentNumber
  )}_${formatTodayIso()}.xlsx`;

  return { buffer, filename };
}

export async function exportStudentExcel(attempt: ExamAttempt): Promise<string> {
  const { buffer, filename } = await buildStudentWorkbookBuffer(attempt);
  triggerBlobDownload(buffer, filename);
  return filename;
}

export interface ClassSubjectExportOptions {
  attempts: ExamAttempt[];
  subjectId: ExamSubject;
  grade: ExamGrade;
  /** Specific normalized class key or `'all'` */
  classKey: string;
  /** Human-readable class label (e.g. `'X-1'` or `'Semua Kelas'`) */
  classLabel: string;
  /** When `classKey === 'all'`, generate an extra Rekap sheet per student class */
  splitByClass?: boolean;
}

function populateRekapSheet(
  ws: ExcelJSType.Worksheet,
  attempts: ExamAttempt[],
  subjectId: ExamSubject,
  subjectName: string,
  grade: ExamGrade,
  classLabel: string,
  hasMatching: boolean,
  hasShortAnswer: boolean
): void {
  const pack = getExamPack(grade, subjectId);
  const displayMax = getPackDisplayMaxScore(grade, pack.subjectId);
  const isNon100 = displayMax !== 100;

  const headers: string[] = [
    'No',
    'Nama Siswa',
    'No. Absen',
    'Kelas',
    'Waktu Selesai',
    'Durasi',
    'Skor PG',
    'Skor PGK',
    'Skor B–S',
  ];
  if (hasMatching) headers.push('Menjodohkan');
  if (hasShortAnswer) headers.push('Isian Singkat');
  headers.push('Objektif', 'Uraian', `Skor Akhir (/${displayMax})`, 'Skor Maks');
  if (isNon100) headers.push('Skala 100');
  headers.push('Predikat', 'Status KKM');

  const widths: number[] = [5, 28, 12, 12, 19, 15, 10, 10, 10];
  if (hasMatching) widths.push(13);
  if (hasShortAnswer) widths.push(13);
  widths.push(10, 10, 16, 10);
  if (isNon100) widths.push(11);
  widths.push(24, 15);
  ws.columns = widths.map((width) => ({ width }));

  const colCount = headers.length;
  const startRow = styleBannerRow(
    ws,
    1,
    colCount,
    `REKAP HASIL UJIAN SAS — ${subjectName.toUpperCase()} (PAKET KELAS ${grade}) — ${classLabel.toUpperCase()}`,
    `Jumlah Peserta: ${attempts.length} · Diekspor: ${formatDateTimeId(Date.now())} · ${getRubricCaption(
      grade,
      pack.subjectId
    )}`
  );

  const headRow = ws.getRow(startRow);
  headers.forEach((h, i) => {
    headRow.getCell(i + 1).value = h;
  });
  styleTableHeaderRow(headRow, colCount);

  const sorted = [...attempts].sort((a, b) => {
    const cmpClass = formatClassLabel(a.profile.className).localeCompare(
      formatClassLabel(b.profile.className),
      'id'
    );
    if (cmpClass !== 0) return cmpClass;
    const numA = parseInt(a.profile.studentNumber, 10);
    const numB = parseInt(b.profile.studentNumber, 10);
    if (Number.isFinite(numA) && Number.isFinite(numB) && numA !== numB) {
      return numA - numB;
    }
    return a.profile.name.localeCompare(b.profile.name, 'id');
  });

  const finalScores: number[] = [];
  const scale100Scores: number[] = [];
  const objScores: number[] = [];
  const essayScores: number[] = [];
  let passCount = 0;

  sorted.forEach((att, idx) => {
    const analytics = computeDeepAnalytics(att);
    const getTypeScore = (k: QuestionType) =>
      analytics.byType.find((t) => t.key === k)?.score ?? 0;
    const passed = att.totalScore >= PASSING_GRADE_SCORE;
    const s100 = computeScale100(att);
    if (passed) passCount++;
    finalScores.push(att.totalScore);
    scale100Scores.push(s100);
    objScores.push(att.objectiveScore);
    essayScores.push(att.essayScore);

    const values: (string | number)[] = [
      idx + 1,
      safeExcelText(att.profile.name),
      safeExcelText(att.profile.studentNumber),
      safeExcelText(formatClassLabel(att.profile.className)),
      formatDateTimeId(att.submittedAt),
      formatDurationReadable(att.durationSeconds),
      getTypeScore('pg'),
      getTypeScore('pg_kompleks'),
      getTypeScore('benar_salah'),
    ];
    if (hasMatching) values.push(getTypeScore('menjodohkan'));
    if (hasShortAnswer) values.push(getTypeScore('isian_singkat'));
    values.push(att.objectiveScore, att.essayScore, att.totalScore, displayMax);
    if (isNon100) values.push(s100);
    values.push(safeExcelText(analytics.predicate), passed ? 'Lulus KKM' : 'Belum Tuntas');

    const row = ws.getRow(startRow + 1 + idx);
    row.height = 20;
    const statusCol = colCount;
    const finalScoreCol = isNon100 ? colCount - 4 : colCount - 3;

    values.forEach((v, i) => {
      const c = i + 1;
      const cell = row.getCell(c);
      cell.value = v;
      const isStatus = c === statusCol;
      const isTotal = c === finalScoreCol;
      cell.font = {
        name: 'Calibri',
        size: 10,
        bold: isTotal || isStatus,
        color: { argb: isStatus ? (passed ? PASS_TEXT : FAIL_TEXT) : 'FF0F172A' },
      };
      cell.fill = {
        type: 'pattern',
        pattern: 'solid',
        fgColor: {
          argb: isStatus
            ? passed
              ? PASS_BG
              : FAIL_BG
            : idx % 2 === 1
              ? ZEBRA_FILL
              : 'FFFFFFFF',
        },
      };
      cell.border = THIN_BORDER;
      cell.alignment = {
        vertical: 'middle',
        horizontal:
          c === 1 || c === 3 || c === 4 || isStatus
            ? 'center'
            : typeof v === 'number'
              ? 'right'
              : 'left',
      };
    });
  });

  if (sorted.length > 0) {
    ws.autoFilter = {
      from: { row: startRow, column: 1 },
      to: { row: startRow + sorted.length, column: colCount },
    };

    const avg = (arr: number[]) =>
      Math.round((arr.reduce((a, b) => a + b, 0) / arr.length) * 10) / 10;
    const objCol = 9 + (hasMatching ? 1 : 0) + (hasShortAnswer ? 1 : 0) + 1;
    const essayCol = objCol + 1;
    const totalCol = objCol + 2;
    const s100Col = isNon100 ? objCol + 4 : -1;

    const statDefs: {
      label: string;
      obj: number | string;
      essay: number | string;
      total: number | string;
      s100: number | string;
      extra?: string;
    }[] = [
      {
        label: 'Rata-rata Kelas',
        obj: avg(objScores),
        essay: avg(essayScores),
        total: avg(finalScores),
        s100: avg(scale100Scores),
      },
      {
        label: 'Skor Tertinggi',
        obj: Math.max(...objScores),
        essay: Math.max(...essayScores),
        total: Math.max(...finalScores),
        s100: Math.max(...scale100Scores),
      },
      {
        label: 'Skor Terendah',
        obj: Math.min(...objScores),
        essay: Math.min(...essayScores),
        total: Math.min(...finalScores),
        s100: Math.min(...scale100Scores),
      },
      {
        label: `Ketuntasan (KKM ≥ ${PASSING_GRADE_SCORE})`,
        obj: '',
        essay: '',
        total: `${passCount} / ${sorted.length} siswa`,
        s100: '',
        extra: `${Math.round((passCount / sorted.length) * 100)}% Lulus`,
      },
    ];

    const statsStart = startRow + sorted.length + 2;
    statDefs.forEach((st, i) => {
      const row = ws.getRow(statsStart + i);
      row.height = 20;
      row.getCell(1).value = st.label;
      ws.mergeCells(statsStart + i, 1, statsStart + i, objCol - 1);
      row.getCell(objCol).value = st.obj;
      row.getCell(essayCol).value = st.essay;
      row.getCell(totalCol).value = st.total;
      if (s100Col > 0) row.getCell(s100Col).value = st.s100;
      if (st.extra) row.getCell(colCount).value = st.extra;

      for (let c = 1; c <= colCount; c++) {
        const cell = row.getCell(c);
        cell.font = { name: 'Calibri', size: 10, bold: true, color: { argb: 'FF0F2A56' } };
        cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: SUMMARY_FILL } };
        cell.border = THIN_BORDER;
        cell.alignment = {
          vertical: 'middle',
          horizontal: c === 1 ? 'left' : c === colCount ? 'center' : 'right',
          indent: c === 1 ? 1 : 0,
        };
      }
    });
  }
}

/**
 * Build a multi-sheet `.xlsx` workbook buffer for a class (or all classes) within a specific subject & grade.
 */
export async function buildClassSubjectWorkbookBuffer(
  options: ClassSubjectExportOptions
): Promise<{ buffer: ArrayBuffer; filename: string }> {
  const { subjectId, grade, classKey, classLabel, splitByClass = false } = options;
  const normalized = options.attempts
    .filter(
      (a) =>
        normalizeExamSubject(a.examSubject) === subjectId &&
        normalizeExamGrade(a.examGrade) === grade &&
        (classKey === 'all' || normalizeClassKey(a.profile.className) === classKey)
    )
    .map(normalizeAttemptWithCurrentRubric);

  const ExcelJS = await loadExcelJS();
  const wb = new ExcelJS.Workbook();
  wb.creator = 'Panel Admin Guru SAS';
  wb.created = new Date();

  const subjectMeta = getSubjectMeta(subjectId);
  const pack = getExamPack(grade, subjectId);
  const displayMax = getPackDisplayMaxScore(grade, subjectId);
  const isNon100 = displayMax !== 100;
  const hasMatching = pack.questions.some((q) => q.type === 'menjodohkan');
  const hasShortAnswer = pack.questions.some((q) => q.type === 'isian_singkat');
  const usedNames = new Set<string>();

  // ── Sheet 1: Rekap Nilai (combined) ───────────────────────────────────────
  const wsRekap = wb.addWorksheet(makeUniqueSheetName('Rekap Nilai', usedNames), {
    views: [{ state: 'frozen', ySplit: 4 }],
  });
  populateRekapSheet(
    wsRekap,
    normalized,
    subjectId,
    subjectMeta.name,
    grade,
    classLabel,
    hasMatching,
    hasShortAnswer
  );

  // ── Optional per-class Rekap sheets when exporting Semua Kelas ────────────
  if (classKey === 'all' && splitByClass && normalized.length > 0) {
    const groups = new Map<string, { label: string; items: ExamAttempt[] }>();
    for (const att of normalized) {
      const key = normalizeClassKey(att.profile.className);
      const existing = groups.get(key);
      if (existing) {
        existing.items.push(att);
      } else {
        groups.set(key, { label: formatClassLabel(att.profile.className), items: [att] });
      }
    }
    const sortedGroups = Array.from(groups.values()).sort((a, b) =>
      a.label.localeCompare(b.label, 'id')
    );
    if (sortedGroups.length > 1) {
      for (const grp of sortedGroups) {
        const wsGrp = wb.addWorksheet(makeUniqueSheetName(`Kelas ${grp.label}`, usedNames), {
          views: [{ state: 'frozen', ySplit: 4 }],
        });
        populateRekapSheet(
          wsGrp,
          grp.items,
          subjectId,
          subjectMeta.name,
          grade,
          `Kelas ${grp.label}`,
          hasMatching,
          hasShortAnswer
        );
      }
    }
  }

  // ── Sheet: Skor Per Nomor (Matrix) ────────────────────────────────────────
  const questions = pack.questions;
  if (questions.length > 0) {
    const wsMatrix = wb.addWorksheet(makeUniqueSheetName('Skor Per Nomor', usedNames), {
      views: [{ state: 'frozen', xSplit: 4, ySplit: 5 }],
    });
    const fixedBefore = 4; // No, Nama, Absen, Kelas
    const fixedAfter = isNon100 ? 4 : 3; // Obj, Uraian, Total, (Skala 100)
    const totalCols = fixedBefore + questions.length + fixedAfter;

    wsMatrix.columns = [
      { width: 5 },
      { width: 25 },
      { width: 10 },
      { width: 11 },
      ...questions.map(() => ({ width: 6 })),
      { width: 9 },
      { width: 9 },
      { width: 10 },
      ...(isNon100 ? [{ width: 10 }] : []),
    ];

    const mStart = styleBannerRow(
      wsMatrix,
      1,
      totalCols,
      `MATRIKS SKOR PER NOMOR — ${subjectMeta.name.toUpperCase()} (KELAS ${grade}) — ${classLabel.toUpperCase()}`,
      `Baris 5 menampilkan bobot skor maksimal setiap nomor · ${getRubricCaption(grade, subjectId)}`
    );

    const mHead = wsMatrix.getRow(mStart);
    mHead.getCell(1).value = 'No';
    mHead.getCell(2).value = 'Nama Siswa';
    mHead.getCell(3).value = 'Absen';
    mHead.getCell(4).value = 'Kelas';
    questions.forEach((q, i) => {
      mHead.getCell(fixedBefore + 1 + i).value = `Q${q.number}`;
    });
    const afterStart = fixedBefore + questions.length + 1;
    mHead.getCell(afterStart).value = 'Obj';
    mHead.getCell(afterStart + 1).value = 'Uraian';
    mHead.getCell(afterStart + 2).value = `Total`;
    if (isNon100) mHead.getCell(afterStart + 3).value = 'Skala 100';
    styleTableHeaderRow(mHead, totalCols);

    // Sub-row with max score per item
    const maxRow = wsMatrix.getRow(mStart + 1);
    maxRow.height = 18;
    maxRow.getCell(1).value = '';
    maxRow.getCell(2).value = 'Skor Maksimal Butir';
    wsMatrix.mergeCells(mStart + 1, 2, mStart + 1, 4);
    let objMaxSum = 0;
    let essayMaxSum = 0;
    questions.forEach((q, i) => {
      maxRow.getCell(fixedBefore + 1 + i).value = q.maxScore;
      if (q.type === 'uraian') essayMaxSum += q.maxScore;
      else objMaxSum += q.maxScore;
    });
    maxRow.getCell(afterStart).value = objMaxSum;
    maxRow.getCell(afterStart + 1).value = essayMaxSum;
    maxRow.getCell(afterStart + 2).value = displayMax;
    if (isNon100) maxRow.getCell(afterStart + 3).value = 100;
    for (let c = 1; c <= totalCols; c++) {
      const cell = maxRow.getCell(c);
      cell.font = { name: 'Calibri', size: 9, bold: true, color: { argb: 'FF334155' } };
      cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: SUBHEADER_FILL } };
      cell.border = THIN_BORDER;
      cell.alignment = { vertical: 'middle', horizontal: c === 2 ? 'left' : 'center' };
    }

    const sorted = [...normalized].sort((a, b) => {
      const cmp = formatClassLabel(a.profile.className).localeCompare(
        formatClassLabel(b.profile.className),
        'id'
      );
      if (cmp !== 0) return cmp;
      return a.profile.name.localeCompare(b.profile.name, 'id');
    });

    const itemSums = questions.map(() => 0);
    sorted.forEach((att, idx) => {
      const row = wsMatrix.getRow(mStart + 2 + idx);
      row.height = 19;
      row.getCell(1).value = idx + 1;
      row.getCell(2).value = safeExcelText(att.profile.name);
      row.getCell(3).value = safeExcelText(att.profile.studentNumber);
      row.getCell(4).value = safeExcelText(formatClassLabel(att.profile.className));

      questions.forEach((q, i) => {
        const sc = att.questionDetails[q.number]?.score ?? 0;
        itemSums[i] += sc;
        row.getCell(fixedBefore + 1 + i).value = sc;
      });
      row.getCell(afterStart).value = att.objectiveScore;
      row.getCell(afterStart + 1).value = att.essayScore;
      row.getCell(afterStart + 2).value = att.totalScore;
      if (isNon100) row.getCell(afterStart + 3).value = computeScale100(att);

      for (let c = 1; c <= totalCols; c++) {
        const cell = row.getCell(c);
        cell.font = { name: 'Calibri', size: 9, bold: c === afterStart + 2 };
        cell.fill = {
          type: 'pattern',
          pattern: 'solid',
          fgColor: { argb: idx % 2 === 1 ? ZEBRA_FILL : 'FFFFFFFF' },
        };
        cell.border = THIN_BORDER;
        cell.alignment = {
          vertical: 'middle',
          horizontal: c === 2 ? 'left' : c <= 4 ? 'center' : 'right',
        };
      }
    });

    if (sorted.length > 0) {
      const avgRow = wsMatrix.getRow(mStart + 2 + sorted.length);
      const pctRow = wsMatrix.getRow(mStart + 3 + sorted.length);
      avgRow.height = 19;
      pctRow.height = 19;
      avgRow.getCell(2).value = 'Rata-rata Skor Butir';
      pctRow.getCell(2).value = 'Penguasaan Butir (%)';
      wsMatrix.mergeCells(avgRow.number, 2, avgRow.number, 4);
      wsMatrix.mergeCells(pctRow.number, 2, pctRow.number, 4);

      questions.forEach((q, i) => {
        const mean = itemSums[i] / sorted.length;
        const c = fixedBefore + 1 + i;
        avgRow.getCell(c).value = Math.round(mean * 100) / 100;
        avgRow.getCell(c).numFmt = '0.0';
        const pct = q.maxScore > 0 ? mean / q.maxScore : 0;
        pctRow.getCell(c).value = pct;
        pctRow.getCell(c).numFmt = '0%';
      });

      const avgObj = sorted.reduce((s, a) => s + a.objectiveScore, 0) / sorted.length;
      const avgEss = sorted.reduce((s, a) => s + a.essayScore, 0) / sorted.length;
      const avgTot = sorted.reduce((s, a) => s + a.totalScore, 0) / sorted.length;
      avgRow.getCell(afterStart).value = Math.round(avgObj * 10) / 10;
      avgRow.getCell(afterStart + 1).value = Math.round(avgEss * 10) / 10;
      avgRow.getCell(afterStart + 2).value = Math.round(avgTot * 10) / 10;
      pctRow.getCell(afterStart).value = objMaxSum > 0 ? avgObj / objMaxSum : 0;
      pctRow.getCell(afterStart).numFmt = '0%';
      pctRow.getCell(afterStart + 1).value = essayMaxSum > 0 ? avgEss / essayMaxSum : 0;
      pctRow.getCell(afterStart + 1).numFmt = '0%';
      pctRow.getCell(afterStart + 2).value = displayMax > 0 ? avgTot / displayMax : 0;
      pctRow.getCell(afterStart + 2).numFmt = '0%';
      if (isNon100) {
        const avg100 = sorted.reduce((s, a) => s + computeScale100(a), 0) / sorted.length;
        avgRow.getCell(afterStart + 3).value = Math.round(avg100 * 10) / 10;
        pctRow.getCell(afterStart + 3).value = avg100 / 100;
        pctRow.getCell(afterStart + 3).numFmt = '0%';
      }

      [avgRow, pctRow].forEach((rr) => {
        for (let c = 1; c <= totalCols; c++) {
          const cell = rr.getCell(c);
          cell.font = { name: 'Calibri', size: 9, bold: true, color: { argb: 'FF0F2A56' } };
          cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: SUMMARY_FILL } };
          cell.border = THIN_BORDER;
          cell.alignment = { vertical: 'middle', horizontal: c === 2 ? 'left' : 'right' };
        }
      });
    }
  }

  // ── Sheet: Jawaban Uraian ─────────────────────────────────────────────────
  const essayQuestions = questions.filter((q) => q.type === 'uraian');
  if (essayQuestions.length > 0) {
    const wsEssay = wb.addWorksheet(makeUniqueSheetName('Jawaban Uraian', usedNames), {
      views: [{ state: 'frozen', ySplit: 4 }],
    });
    wsEssay.columns = [
      { width: 5 },
      { width: 24 },
      { width: 10 },
      { width: 11 },
      { width: 8 },
      { width: 24 },
      { width: 42 },
      { width: 8 },
      { width: 8 },
      { width: 34 },
    ];

    const eStart = styleBannerRow(
      wsEssay,
      1,
      10,
      `JAWABAN & UMPAN BALIK URAIAN — ${subjectMeta.name.toUpperCase()} (KELAS ${grade}) — ${classLabel.toUpperCase()}`,
      `Daftar jawaban uraian seluruh peserta (${essayQuestions.map((q) => `No. ${q.number}`).join(', ')})`
    );

    const eHead = wsEssay.getRow(eStart);
    [
      'No',
      'Nama Siswa',
      'Absen',
      'Kelas',
      'No. Soal',
      'Topik',
      'Jawaban Siswa',
      'Skor',
      'Maks',
      'Umpan Balik AI',
    ].forEach((h, i) => {
      eHead.getCell(i + 1).value = h;
    });
    styleTableHeaderRow(eHead, 10);

    let rowIdx = 0;
    const sorted = [...normalized].sort((a, b) => {
      const cmp = formatClassLabel(a.profile.className).localeCompare(
        formatClassLabel(b.profile.className),
        'id'
      );
      if (cmp !== 0) return cmp;
      return a.profile.name.localeCompare(b.profile.name, 'id');
    });

    for (const att of sorted) {
      for (const q of essayQuestions) {
        const row = wsEssay.getRow(eStart + 1 + rowIdx);
        const detail = att.questionDetails[q.number];
        const ev = att.essayEvaluations?.[q.number];
        const ans =
          typeof att.answers[q.number] === 'string' ? (att.answers[q.number] as string).trim() : '';

        row.getCell(1).value = rowIdx + 1;
        row.getCell(2).value = safeExcelText(att.profile.name);
        row.getCell(3).value = safeExcelText(att.profile.studentNumber);
        row.getCell(4).value = safeExcelText(formatClassLabel(att.profile.className));
        row.getCell(5).value = q.number;
        row.getCell(6).value = safeExcelText(q.topic);
        row.getCell(7).value = safeExcelText(ans || '(Tidak dijawab)');
        row.getCell(8).value = detail?.score ?? 0;
        row.getCell(9).value = detail?.maxScore ?? q.maxScore;
        row.getCell(10).value = safeExcelText(ev?.overallFeedback || detail?.summaryNote || '-');

        for (let c = 1; c <= 10; c++) {
          const cell = row.getCell(c);
          cell.font = { name: 'Calibri', size: 9.5, bold: c === 8 };
          cell.fill = {
            type: 'pattern',
            pattern: 'solid',
            fgColor: { argb: rowIdx % 2 === 1 ? ZEBRA_FILL : 'FFFFFFFF' },
          };
          cell.border = THIN_BORDER;
          cell.alignment = {
            vertical: 'top',
            horizontal: c === 1 || c === 3 || c === 4 || c === 5 ? 'center' : c === 8 || c === 9 ? 'right' : 'left',
            wrapText: c === 6 || c === 7 || c === 10,
          };
        }
        row.height = ans.length > 160 ? 54 : 34;
        rowIdx++;
      }
    }

    if (rowIdx > 0) {
      wsEssay.autoFilter = {
        from: { row: eStart, column: 1 },
        to: { row: eStart + rowIdx, column: 10 },
      };
    }
  }

  const rawBuf = await wb.xlsx.writeBuffer();
  const buffer = toArrayBuffer(rawBuf as ArrayBuffer | Uint8Array);
  const classPart = classKey === 'all' ? 'Semua_Kelas' : `Kelas_${sanitizeFilenamePart(classLabel)}`;
  const filename = `Rekap_SAS_${sanitizeFilenamePart(subjectMeta.shortName)}_Paket_${grade}_${classPart}_${formatTodayIso()}.xlsx`;

  return { buffer, filename };
}

export async function exportClassSubjectExcel(
  options: ClassSubjectExportOptions
): Promise<string> {
  const { buffer, filename } = await buildClassSubjectWorkbookBuffer(options);
  triggerBlobDownload(buffer, filename);
  return filename;
}
