import { PASSING_GRADE_SCORE, getExamDurationMinutes } from '../data/examData';
import { getExamPack } from '../data/examPacks';
import {
  BenarSalahQuestion,
  CognitiveLevel,
  CompetencyDomain,
  EssayGradingResult,
  ExamAttempt,
  ExamGrade,
  ExamQuestion,
  ExamSubject,
  IsianSingkatQuestion,
  MenjodohkanQuestion,
  OptionLetter,
  PGKompleksQuestion,
  PGQuestion,
  QuestionScoreDetail,
  QuestionType,
  TrueFalseValue,
  UserAnswersMap,
} from '../types/exam';

export function normalizeClassKey(raw?: string | null): string {
  const cleaned = (raw ?? '').trim().replace(/\s+/g, ' ');
  return cleaned ? cleaned.toUpperCase() : 'TANPA KELAS';
}

export function formatClassLabel(raw?: string | null): string {
  const cleaned = (raw ?? '').trim().replace(/\s+/g, ' ');
  return cleaned || 'Tanpa Kelas';
}

export function getAnswerCompleteness(
  question: ExamQuestion,
  rawAnswer: UserAnswersMap[number]
): 'complete' | 'incomplete' | 'empty' {
  if (rawAnswer === undefined || rawAnswer === null) return 'empty';

  switch (question.type) {
    case 'pg': {
      return typeof rawAnswer === 'string' && rawAnswer.length > 0 ? 'complete' : 'empty';
    }
    case 'pg_kompleks': {
      if (!Array.isArray(rawAnswer) || rawAnswer.length === 0) return 'empty';
      return rawAnswer.length === 3 ? 'complete' : 'incomplete';
    }
    case 'benar_salah': {
      if (typeof rawAnswer !== 'object' || Array.isArray(rawAnswer)) return 'empty';
      const expectedCount = question.statements.length || 3;
      const count = question.statements.filter((st) => {
        const val = rawAnswer[st.index];
        return val === 'B' || val === 'S';
      }).length;
      if (count === 0) return 'empty';
      return count === expectedCount ? 'complete' : 'incomplete';
    }
    case 'menjodohkan': {
      if (typeof rawAnswer !== 'object' || Array.isArray(rawAnswer)) return 'empty';
      const validLetters = new Set(question.rightOptions.map((o) => o.letter));
      const expectedCount = question.leftItems.length || 3;
      const count = question.leftItems.filter((item) => {
        const val = rawAnswer[item.index];
        return typeof val === 'string' && validLetters.has(val as OptionLetter);
      }).length;
      if (count === 0) return 'empty';
      return count === expectedCount ? 'complete' : 'incomplete';
    }
    case 'isian_singkat':
    case 'uraian': {
      return typeof rawAnswer === 'string' && rawAnswer.trim().length > 0 ? 'complete' : 'empty';
    }
  }
}

function normalizeShortAnswerText(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ');
}

function extractIntegerAmountFromText(raw: string): number | null {
  const cleaned = raw
    .trim()
    .toLowerCase()
    .replace(/rp\.?/g, '')
    .replace(/,-$/g, '')
    .replace(/[.,]00$/g, '')
    .trim();
  const digitsOnly = cleaned.replace(/[.\s,]/g, '');
  if (/^\d+$/.test(digitsOnly)) {
    const num = Number(digitsOnly);
    return Number.isFinite(num) ? num : null;
  }
  return null;
}

function scoreIsianSingkatQuestion(
  question: IsianSingkatQuestion,
  rawAnswer: UserAnswersMap[number]
): QuestionScoreDetail {
  const maxScore = question.maxScore || 3;
  const text = typeof rawAnswer === 'string' ? rawAnswer.trim() : '';

  if (!text) {
    return {
      questionNumber: question.number,
      type: question.type,
      level: question.level,
      domain: question.domain,
      stimulusId: question.stimulusId,
      score: 0,
      maxScore,
      status: 'unanswered',
      summaryNote: `Tidak dijawab (0/${maxScore} poin)`,
    };
  }

  const normalized = normalizeShortAnswerText(text);
  const compact = normalized.replace(/\s+/g, '');
  const exactList = (question.acceptedExactValues || [question.correctAnswerText]).map((v) =>
    normalizeShortAnswerText(v).replace(/\s+/g, '')
  );

  const numericVal = extractIntegerAmountFromText(text);
  const isExact =
    exactList.includes(compact) ||
    (typeof question.acceptedNumericValue === 'number' &&
      numericVal !== null &&
      numericVal === question.acceptedNumericValue);

  if (isExact) {
    return {
      questionNumber: question.number,
      type: question.type,
      level: question.level,
      domain: question.domain,
      stimulusId: question.stimulusId,
      score: maxScore,
      maxScore,
      status: 'correct',
      summaryNote: `Jawaban tepat: ${question.correctAnswerText} (${maxScore}/${maxScore} poin)`,
    };
  }

  const unitPatterns = question.partialUnitPatterns || [];
  const matchesPartialUnit = unitPatterns.some((pat) => compact.includes(pat.toLowerCase().replace(/\s+/g, '')));
  if (matchesPartialUnit) {
    const score = Math.min(maxScore, 2);
    return {
      questionNumber: question.number,
      type: question.type,
      level: question.level,
      domain: question.domain,
      stimulusId: question.stimulusId,
      score,
      maxScore,
      status: 'partial',
      summaryNote: `Nilai benar dengan satuan alternatif (${score}/${maxScore} poin)`,
    };
  }

  const formulaPairs = question.partialFormulaNumberPairs || [];
  const strippedNumsText = normalized.replace(/[.,]/g, '');
  const matchesFormulaOnly = formulaPairs.some(
    ([a, b]) => strippedNumsText.includes(String(a)) && strippedNumsText.includes(String(b))
  );
  if (matchesFormulaOnly) {
    const score = Math.min(maxScore, 1);
    return {
      questionNumber: question.number,
      type: question.type,
      level: question.level,
      domain: question.domain,
      stimulusId: question.stimulusId,
      score,
      maxScore,
      status: 'partial',
      summaryNote: `Menuliskan rumus/operasi tanpa hasil akhir tepat (${score}/${maxScore} poin)`,
    };
  }

  return {
    questionNumber: question.number,
    type: question.type,
    level: question.level,
    domain: question.domain,
    stimulusId: question.stimulusId,
    score: 0,
    maxScore,
    status: 'wrong',
    summaryNote: `Jawaban "${text}", kunci ${question.correctAnswerText} (0/${maxScore} poin)`,
  };
}

export function scoreObjectiveQuestion(
  question:
    | PGQuestion
    | PGKompleksQuestion
    | BenarSalahQuestion
    | MenjodohkanQuestion
    | IsianSingkatQuestion,
  rawAnswer: UserAnswersMap[number]
): QuestionScoreDetail {
  const completeness = getAnswerCompleteness(question, rawAnswer);

  if (question.type === 'pg') {
    const pgMax = question.maxScore || 2;
    const selected = typeof rawAnswer === 'string' ? (rawAnswer as OptionLetter) : undefined;
    if (!selected) {
      return {
        questionNumber: question.number,
        type: question.type,
        level: question.level,
        domain: question.domain,
        stimulusId: question.stimulusId,
        score: 0,
        maxScore: pgMax,
        status: 'unanswered',
        summaryNote: `Tidak dijawab (0/${pgMax} poin)`,
      };
    }
    const isCorrect = selected === question.correctAnswer;
    return {
      questionNumber: question.number,
      type: question.type,
      level: question.level,
      domain: question.domain,
      stimulusId: question.stimulusId,
      score: isCorrect ? pgMax : 0,
      maxScore: pgMax,
      status: isCorrect ? 'correct' : 'wrong',
      summaryNote: isCorrect
        ? `Jawaban tepat (${pgMax}/${pgMax} poin)`
        : `Dipilih ${selected}, kunci ${question.correctAnswer} (0/${pgMax} poin)`,
    };
  }

  if (question.type === 'pg_kompleks') {
    const selected = Array.isArray(rawAnswer) ? (rawAnswer as OptionLetter[]) : [];
    if (selected.length === 0) {
      return {
        questionNumber: question.number,
        type: question.type,
        level: question.level,
        domain: question.domain,
        stimulusId: question.stimulusId,
        score: 0,
        maxScore: 3,
        status: 'unanswered',
        summaryNote: 'Tidak dijawab (0/3 poin)',
      };
    }

    const correctCount = selected.filter((opt) => question.correctAnswers.includes(opt)).length;
    const wrongCount = selected.filter((opt) => !question.correctAnswers.includes(opt)).length;

    if (question.partialRule === 'two_right_only') {
      const score =
        correctCount === 3 && wrongCount === 0
          ? 3
          : correctCount === 2 && wrongCount === 0
            ? 1
            : 0;
      const status = score === 3 ? 'correct' : score > 0 ? 'partial' : 'wrong';
      return {
        questionNumber: question.number,
        type: question.type,
        level: question.level,
        domain: question.domain,
        stimulusId: question.stimulusId,
        score,
        maxScore: 3,
        status,
        summaryNote:
          score === 3
            ? '3 pilihan benar (3/3 poin)'
            : score === 1
              ? '2 pilihan benar tanpa salah (1/3 poin)'
              : `${correctCount} benar, ${wrongCount} salah (0/3 poin)`,
      };
    }

    if (selected.length !== 3) {
      return {
        questionNumber: question.number,
        type: question.type,
        level: question.level,
        domain: question.domain,
        stimulusId: question.stimulusId,
        score: 0,
        maxScore: 3,
        status: 'wrong',
        summaryNote: `Jumlah opsi dipilih ${selected.length} (wajib tepat 3 opsi → 0/3 poin)`,
      };
    }
    const status =
      correctCount === 3 ? 'correct' : correctCount > 0 ? 'partial' : 'wrong';
    return {
      questionNumber: question.number,
      type: question.type,
      level: question.level,
      domain: question.domain,
      stimulusId: question.stimulusId,
      score: correctCount,
      maxScore: 3,
      status,
      summaryNote: `${correctCount} dari 3 pilihan benar (${correctCount}/3 poin)`,
    };
  }

  if (question.type === 'isian_singkat') {
    return scoreIsianSingkatQuestion(question, rawAnswer);
  }

  if (question.type === 'menjodohkan') {
    const itemCount = question.leftItems.length || 3;
    const matchMax = question.maxScore || itemCount;
    const record =
      rawAnswer && typeof rawAnswer === 'object' && !Array.isArray(rawAnswer)
        ? (rawAnswer as Partial<Record<1 | 2 | 3, OptionLetter>>)
        : {};
    if (completeness === 'empty') {
      return {
        questionNumber: question.number,
        type: question.type,
        level: question.level,
        domain: question.domain,
        stimulusId: question.stimulusId,
        score: 0,
        maxScore: matchMax,
        status: 'unanswered',
        summaryNote: `Tidak dijawab (0/${matchMax} poin)`,
      };
    }

    const correctCount = question.leftItems.filter((item) => record[item.index] === item.correct).length;
    const score = Math.min(matchMax, correctCount);
    const status = score === matchMax ? 'correct' : score > 0 ? 'partial' : 'wrong';

    return {
      questionNumber: question.number,
      type: question.type,
      level: question.level,
      domain: question.domain,
      stimulusId: question.stimulusId,
      score,
      maxScore: matchMax,
      status,
      summaryNote: `${correctCount} dari ${itemCount} pasangan tepat (${score}/${matchMax} poin)`,
    };
  }

  // benar_salah
  const stmtCount = question.statements.length || 3;
  const bsMax = question.maxScore || (stmtCount === 1 ? 1 : 2);
  const record =
    rawAnswer && typeof rawAnswer === 'object' && !Array.isArray(rawAnswer)
      ? (rawAnswer as Partial<Record<1 | 2 | 3, TrueFalseValue>>)
      : {};
  if (completeness === 'empty') {
    return {
      questionNumber: question.number,
      type: question.type,
      level: question.level,
      domain: question.domain,
      stimulusId: question.stimulusId,
      score: 0,
      maxScore: bsMax,
      status: 'unanswered',
      summaryNote: `Tidak dijawab (0/${bsMax} poin)`,
    };
  }

  const correctCount = question.statements.filter((st) => record[st.index] === st.correct).length;
  let score = 0;
  if (stmtCount === 1) {
    score = correctCount === 1 ? bsMax : 0;
  } else if (bsMax === 3) {
    score = correctCount;
  } else {
    score = correctCount === 3 ? 2 : correctCount === 2 ? 1 : 0;
  }
  const status = score === bsMax ? 'correct' : score > 0 ? 'partial' : 'wrong';

  return {
    questionNumber: question.number,
    type: question.type,
    level: question.level,
    domain: question.domain,
    stimulusId: question.stimulusId,
    score,
    maxScore: bsMax,
    status,
    summaryNote:
      stmtCount === 1
        ? correctCount === 1
          ? `Pernyataan tepat (${score}/${bsMax} poin)`
          : `Pernyataan keliru (0/${bsMax} poin)`
        : `${correctCount} dari ${stmtCount} pernyataan tepat (${score}/${bsMax} poin)`,
  };
}

export function buildQuestionDetailFromEssay(
  question: ExamQuestion,
  rawAnswer: UserAnswersMap[number],
  evalResult?: EssayGradingResult
): QuestionScoreDetail {
  const maxScore = question.maxScore || evalResult?.maxScore || 8;
  const hasAnswer = typeof rawAnswer === 'string' && rawAnswer.trim().length > 0;
  if (!hasAnswer) {
    return {
      questionNumber: question.number,
      type: question.type,
      level: question.level,
      domain: question.domain,
      stimulusId: question.stimulusId,
      score: 0,
      maxScore,
      status: 'unanswered',
      summaryNote: `Tidak dijawab (0/${maxScore} poin)`,
    };
  }

  if (!evalResult || evalResult.gradedBy === 'pending' || evalResult.gradedBy === 'error') {
    return {
      questionNumber: question.number,
      type: question.type,
      level: question.level,
      domain: question.domain,
      stimulusId: question.stimulusId,
      score: 0,
      maxScore,
      status: 'pending',
      summaryNote:
        evalResult?.gradedBy === 'error'
          ? 'Gagal dinilai AI — klik Nilai Ulang pada Review'
          : 'Menunggu penilaian AI',
    };
  }

  let score = evalResult.totalScore;
  if (
    typeof evalResult.maxScore === 'number' &&
    evalResult.maxScore > 0 &&
    evalResult.maxScore !== maxScore
  ) {
    score = Math.round((evalResult.totalScore / evalResult.maxScore) * maxScore);
  }
  score = Math.max(0, Math.min(maxScore, score));
  const status =
    score === maxScore ? 'correct' : score >= Math.ceil(maxScore * 0.35) ? 'partial' : 'wrong';
  return {
    questionNumber: question.number,
    type: question.type,
    level: question.level,
    domain: question.domain,
    stimulusId: question.stimulusId,
    score,
    maxScore,
    status,
    summaryNote: `Skor rubrik AI: ${score}/${maxScore} poin`,
  };
}

export function getPackRawMaxScore(examGrade?: ExamGrade, examSubject?: ExamSubject): number {
  const pack = getExamPack(examGrade, examSubject);
  return pack.questions.reduce((sum, q) => sum + (q.maxScore || 0), 0) || 100;
}

export function getPackDisplayMaxScore(examGrade?: ExamGrade, examSubject?: ExamSubject): number {
  const pack = getExamPack(examGrade, examSubject);
  if (pack.packKey === 'fisika:X') {
    return pack.questions.reduce((sum, q) => sum + (q.maxScore || 0), 0) || 97;
  }
  return 100;
}

export function calculateAttemptTotals(
  answers: UserAnswersMap,
  essayEvaluations: Record<number, EssayGradingResult>,
  examGrade?: ExamGrade,
  examSubject?: ExamSubject
): {
  objectiveScore: number;
  essayScore: number;
  totalScore: number;
  questionDetails: Record<number, QuestionScoreDetail>;
} {
  const pack = getExamPack(examGrade, examSubject);
  let objectiveScore = 0;
  let essayScore = 0;
  const questionDetails: Record<number, QuestionScoreDetail> = {};

  for (const q of pack.questions) {
    if (q.type === 'uraian') {
      const detail = buildQuestionDetailFromEssay(q, answers[q.number], essayEvaluations[q.number]);
      questionDetails[q.number] = detail;
      essayScore += detail.score;
    } else {
      const detail = scoreObjectiveQuestion(q, answers[q.number]);
      questionDetails[q.number] = detail;
      objectiveScore += detail.score;
    }
  }

  const rawMaxScore = pack.questions.reduce((sum, q) => sum + (q.maxScore || 0), 0) || 100;
  const rawTotal = objectiveScore + essayScore;
  const useRawDirectTotal = pack.packKey === 'fisika:X';
  const totalScore =
    useRawDirectTotal || rawMaxScore === 100
      ? rawTotal
      : Math.round((rawTotal / rawMaxScore) * 100);

  return {
    objectiveScore,
    essayScore,
    totalScore,
    questionDetails,
  };
}

export function normalizeAttemptWithCurrentRubric(attempt: ExamAttempt): ExamAttempt {
  const pack = getExamPack(attempt.examGrade, attempt.examSubject);
  if (pack.packKey !== 'fisika:X') {
    return attempt;
  }
  const recalculated = calculateAttemptTotals(
    attempt.answers,
    attempt.essayEvaluations || {},
    attempt.examGrade,
    attempt.examSubject
  );
  if (
    attempt.objectiveScore === recalculated.objectiveScore &&
    attempt.essayScore === recalculated.essayScore &&
    attempt.totalScore === recalculated.totalScore
  ) {
    return {
      ...attempt,
      questionDetails: recalculated.questionDetails,
    };
  }
  return {
    ...attempt,
    objectiveScore: recalculated.objectiveScore,
    essayScore: recalculated.essayScore,
    totalScore: recalculated.totalScore,
    questionDetails: recalculated.questionDetails,
  };
}

export interface CategoryBreakdown<T extends string> {
  key: T;
  label: string;
  questionCount: number;
  score: number;
  maxScore: number;
  percentage: number;
  fullCorrectCount: number;
  partialCount: number;
  wrongCount: number;
}

export interface StimulusBreakdown {
  stimulusId: number;
  title: string;
  questionRange: string;
  questionCount: number;
  score: number;
  maxScore: number;
  percentage: number;
  levels: CognitiveLevel[];
}

export interface DeepAnalytics {
  totalScore: number;
  maxScore: number;
  passed: boolean;
  predicate: string;
  byType: CategoryBreakdown<QuestionType>[];
  byLevel: CategoryBreakdown<CognitiveLevel>[];
  byDomain: CategoryBreakdown<CompetencyDomain>[];
  byStimulus: StimulusBreakdown[];
  strengths: StimulusBreakdown[];
  weaknesses: StimulusBreakdown[];
  avgSecondsPerQuestion: number;
  answeredCount: number;
  fullCorrectCount: number;
  partialCount: number;
  wrongOrUnansweredCount: number;
  recommendations: string[];
}

export function getPredicate(score: number): string {
  if (score >= 90) return 'Sangat Baik (Cumlaude)';
  if (score >= 80) return 'Baik (Melampaui Target)';
  if (score >= PASSING_GRADE_SCORE) return 'Kompeten (Lulus Ambang Batas)';
  if (score >= 60) return 'Cukup (Perlu Penguatan)';
  return 'Perlu Pendampingan Intensif';
}

export function computeDeepAnalytics(attempt: ExamAttempt): DeepAnalytics {
  const pack = getExamPack(attempt.examGrade, attempt.examSubject);
  const details = Object.values(attempt.questionDetails);
  const isMath = pack.subjectId === 'matematika';

  const typeMeta: Record<QuestionType, string> = {
    pg: 'Pilihan Ganda',
    pg_kompleks: 'Pilihan Ganda Kompleks',
    benar_salah: 'Benar–Salah',
    menjodohkan: 'Menjodohkan',
    isian_singkat: 'Isian Singkat',
    uraian: 'Uraian',
  };

  const levelMeta: Record<CognitiveLevel, string> = {
    L1: 'Level 1 (Pemahaman Dasar)',
    L2: 'Level 2 (Aplikasi & Interpretasi)',
    L3: 'Level 3 (Penalaran / HOTS)',
  };

  const domainMeta: Record<CompetencyDomain, string> = {
    literasi: isMath ? 'Literasi Matematika' : 'Pemahaman Konsep & Teks',
    numerasi: isMath ? 'Numerasi Kontekstual' : 'Aplikasi & Analisis Data',
  };

  const buildGroups = <T extends string>(
    keys: T[],
    labels: Record<T, string>,
    selector: (d: QuestionScoreDetail) => T
  ): CategoryBreakdown<T>[] =>
    keys.map((key) => {
      const items = details.filter((d) => selector(d) === key);
      const score = items.reduce((acc, d) => acc + d.score, 0);
      const maxScore = items.reduce((acc, d) => acc + d.maxScore, 0);
      return {
        key,
        label: labels[key],
        questionCount: items.length,
        score,
        maxScore,
        percentage: maxScore > 0 ? Math.round((score / maxScore) * 100) : 0,
        fullCorrectCount: items.filter((d) => d.status === 'correct').length,
        partialCount: items.filter((d) => d.status === 'partial').length,
        wrongCount: items.filter((d) => d.status === 'wrong' || d.status === 'unanswered').length,
      };
    });

  const baseTypeKeys: QuestionType[] = ['pg', 'pg_kompleks', 'benar_salah'];
  if (details.some((d) => d.type === 'menjodohkan')) baseTypeKeys.push('menjodohkan');
  if (details.some((d) => d.type === 'isian_singkat')) baseTypeKeys.push('isian_singkat');
  baseTypeKeys.push('uraian');

  const byType = buildGroups<QuestionType>(
    baseTypeKeys,
    typeMeta,
    (d) => d.type
  );

  const byLevel = buildGroups<CognitiveLevel>(
    ['L1', 'L2', 'L3'],
    levelMeta,
    (d) => d.level
  );

  const byDomain = buildGroups<CompetencyDomain>(
    ['literasi', 'numerasi'],
    domainMeta,
    (d) => d.domain
  );

  const byStimulus: StimulusBreakdown[] = pack.stimuli.map((stim) => {
    const stimQuestions = pack.questions.filter((q) => q.stimulusId === stim.id);
    const items = stimQuestions.map((q) => attempt.questionDetails[q.number]).filter(Boolean);
    const score = items.reduce((acc, d) => acc + d.score, 0);
    const maxScore = items.reduce((acc, d) => acc + d.maxScore, 0);
    return {
      stimulusId: stim.id,
      title: stim.title,
      questionRange: stim.questionRange,
      questionCount: stimQuestions.length,
      score,
      maxScore,
      percentage: maxScore > 0 ? Math.round((score / maxScore) * 100) : 0,
      levels: Array.from(new Set(stimQuestions.map((q) => q.level))),
    };
  });

  const sortedByScore = [...byStimulus].sort((a, b) => b.percentage - a.percentage);
  const strengths = sortedByScore.filter((s) => s.percentage >= 75).slice(0, 3);
  const weaknesses = [...byStimulus]
    .sort((a, b) => a.percentage - b.percentage)
    .filter((s) => s.percentage < 75)
    .slice(0, 3);

  const answeredCount = pack.questions.filter(
    (q) => getAnswerCompleteness(q, attempt.answers[q.number]) !== 'empty'
  ).length;
  const fullCorrectCount = details.filter((d) => d.status === 'correct').length;
  const partialCount = details.filter((d) => d.status === 'partial').length;
  const wrongOrUnansweredCount = details.filter(
    (d) => d.status === 'wrong' || d.status === 'unanswered'
  ).length;

  const recommendations: string[] = [];
  const l3 = byLevel.find((l) => l.key === 'L3');
  const pgk = byType.find((t) => t.key === 'pg_kompleks');
  const uraian = byType.find((t) => t.key === 'uraian');

  if (weaknesses.length > 0) {
    recommendations.push(
      `Prioritaskan pendalaman materi pada ${weaknesses
        .map((w) => `Stimulus ${w.stimulusId} (${w.title})`)
        .join(', ')} karena tingkat penguasaan masih di bawah 75%.`
    );
  }
  if (l3 && l3.percentage < 70) {
    recommendations.push(
      !isMath
        ? `Tingkatkan latihan soal penalaran tingkat tinggi (L3) pada mata pelajaran ${pack.subject} — khususnya analisis kasus, evaluasi argumen, dan penerapan konsep.`
        : pack.grade === 'XII'
          ? `Tingkatkan latihan soal penalaran tingkat tinggi (L3) — khususnya analisis regresi & korelasi bivariat, permutasi/kombinasi bersyarat, dan evaluasi kesimpulan konteks.`
          : pack.grade === 'X'
            ? `Tingkatkan latihan soal penalaran tingkat tinggi (L3) — khususnya pemodelan eksponensial, optimasi program linear & fungsi kuadrat berkendala, serta analisis grafik.`
            : `Tingkatkan latihan soal penalaran tingkat tinggi (L3) — khususnya analisis perbandingan jangka panjang, pertidaksamaan jumlah deret (Sn ≥ target), dan interpretasi konteks.`
    );
  }
  if (pgk && pgk.percentage < 75) {
    recommendations.push(
      `Pada Pilihan Ganda Kompleks, pastikan selalu memilih tepat 3 opsi dan memverifikasi tiap pernyataan satu per satu agar tidak terkena penalti skor 0.`
    );
  }
  if (uraian && uraian.percentage < 75 && pack.essayNumbers.length > 0) {
    const essayList = pack.essayNumbers.join(', ');
    recommendations.push(
      `Pada soal Uraian (No. ${essayList}), biasakan menulis lengkap 4 komponen rubrik: identifikasi konsep/model, langkah penyelesaian terurut, verifikasi argumen/data, dan kesimpulan.`
    );
  }
  if (recommendations.length === 0) {
    const durationMin = getExamDurationMinutes(pack.subjectId);
    recommendations.push(
      `Penguasaan seluruh kompetensi sudah sangat baik. Pertahankan ketelitian dan efisiensi waktu di bawah ${durationMin} menit.`
    );
  }

  const totalMaxScore = details.reduce((s, d) => s + d.maxScore, 0) || 100;
  const qCount = Math.max(1, pack.questions.length || 35);

  return {
    totalScore: attempt.totalScore,
    maxScore: totalMaxScore,
    passed: attempt.totalScore >= PASSING_GRADE_SCORE,
    predicate: getPredicate(attempt.totalScore),
    byType,
    byLevel,
    byDomain,
    byStimulus,
    strengths,
    weaknesses,
    avgSecondsPerQuestion: Math.round(attempt.durationSeconds / qCount),
    answeredCount,
    fullCorrectCount,
    partialCount,
    wrongOrUnansweredCount,
    recommendations,
  };
}

export function formatDurationHMS(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const hrs = Math.floor(safe / 3600);
  const mins = Math.floor((safe % 3600) / 60);
  const secs = safe % 60;
  return [hrs, mins, secs].map((v) => String(v).padStart(2, '0')).join(':');
}

export function formatDurationReadable(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  if (mins === 0) return `${secs} detik`;
  return `${mins} menit ${secs} detik`;
}
