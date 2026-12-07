import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  BarChart3,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  HelpCircle,
  Loader2,
  MinusCircle,
  RefreshCw,
  XCircle,
} from 'lucide-react';
import { getExamPack } from '../data/examPacks';
import {
  ExamAttempt,
  ExamQuestion,
  OptionLetter,
  QuestionType,
  TrueFalseValue,
} from '../types/exam';
import { getPackDisplayMaxScore } from '../utils/scoring';
import { StimulusCard } from './StimulusVisual';

interface ReviewViewProps {
  attempts: ExamAttempt[];
  selectedAttemptId: string | null;
  onSelectAttempt: (attemptId: string) => void;
  onRetryEssayGrading: (attemptId: string) => Promise<void>;
  onOpenAnalytics: (attemptId: string) => void;
  isRetryingEssays: boolean;
}

type StatusFilter = 'all' | 'correct' | 'partial' | 'wrong';
type TypeFilter = 'all' | QuestionType;

export const ReviewView: React.FC<ReviewViewProps> = ({
  attempts,
  selectedAttemptId,
  onSelectAttempt,
  onRetryEssayGrading,
  onOpenAnalytics,
  isRetryingEssays,
}) => {
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [typeFilter, setTypeFilter] = useState<TypeFilter>('all');
  const [expandedStimuli, setExpandedStimuli] = useState<Record<number, boolean>>({});

  const attempt = useMemo(() => {
    if (attempts.length === 0) return null;
    return attempts.find((a) => a.attemptId === selectedAttemptId) ?? attempts[0];
  }, [attempts, selectedAttemptId]);

  if (!attempt) {
    return (
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="bg-white border border-slate-200 rounded-lg p-10 text-center space-y-2">
          <HelpCircle className="w-8 h-8 text-slate-400 mx-auto" />
          <h2 className="text-base font-display font-bold text-slate-900">Belum Ada Data Ujian</h2>
          <p className="text-sm text-slate-500">
            Selesaikan satu sesi ujian terlebih dahulu untuk melihat review jawaban dan pembahasan resmi.
          </p>
        </div>
      </main>
    );
  }

  const pack = getExamPack(attempt.examGrade, attempt.examSubject);

  const toggleStimulus = (qNum: number) => {
    setExpandedStimuli((prev) => ({ ...prev, [qNum]: !prev[qNum] }));
  };

  const filteredQuestions = pack.questions.filter((q) => {
    const detail = attempt.questionDetails[q.number];
    if (typeFilter !== 'all' && q.type !== typeFilter) return false;
    if (statusFilter === 'correct' && detail?.status !== 'correct') return false;
    if (statusFilter === 'partial' && detail?.status !== 'partial') return false;
    if (statusFilter === 'wrong' && detail?.status !== 'wrong' && detail?.status !== 'unanswered')
      return false;
    return true;
  });

  const statusCounts = {
    all: pack.questions.length,
    correct: pack.questions.filter((q) => attempt.questionDetails[q.number]?.status === 'correct').length,
    partial: pack.questions.filter((q) => attempt.questionDetails[q.number]?.status === 'partial').length,
    wrong: pack.questions.filter((q) => {
      const s = attempt.questionDetails[q.number]?.status;
      return s === 'wrong' || s === 'unanswered';
    }).length,
  };

  const typeLabelMap: Record<QuestionType, string> = {
    pg: 'Pilihan Ganda',
    pg_kompleks: 'PG Kompleks',
    benar_salah: 'Benar–Salah',
    menjodohkan: 'Menjodohkan',
    isian_singkat: 'Isian Singkat',
    uraian: 'Uraian',
  };

  const scrollToQuestion = (num: number) => {
    setStatusFilter('all');
    setTypeFilter('all');
    window.setTimeout(() => {
      const el = document.getElementById(`review-q-${num}`);
      el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 30);
  };

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      {/* Header & Attempt Switcher */}
      <div className="bg-white border border-slate-200 rounded-lg p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-display font-bold text-slate-900">
            Review Jawaban & Pembahasan Resmi
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Peserta {attempt.profile.name} · Kelas {attempt.profile.className} · {pack.label} · Skor Akhir{' '}
            <strong className="font-mono text-[#0F2A56]">
              {attempt.totalScore}/{getPackDisplayMaxScore(attempt.examGrade, attempt.examSubject)}
            </strong>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {attempts.length > 1 && (
            <select
              aria-label="Pilih riwayat percobaan"
              value={attempt.attemptId}
              onChange={(e) => onSelectAttempt(e.target.value)}
              className="px-3 py-2 text-xs sm:text-sm bg-white border border-slate-300 rounded-md text-slate-800 focus:outline-none focus:border-[#0F2A56]"
            >
              {attempts.map((a, idx) => (
                <option key={a.attemptId} value={a.attemptId}>
                  Percobaan #{attempts.length - idx} — Skor {a.totalScore}/
                  {getPackDisplayMaxScore(a.examGrade, a.examSubject)} (
                  {new Date(a.submittedAt).toLocaleDateString('id-ID')})
                </option>
              ))}
            </select>
          )}
          <button
            type="button"
            onClick={() => onOpenAnalytics(attempt.attemptId)}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#0F2A56] hover:bg-blue-900 rounded-md transition-colors cursor-pointer"
          >
            <BarChart3 className="w-4 h-4" />
            <span>Analisis Hasil Mendalam</span>
          </button>
        </div>
      </div>

      {/* Essay Grading Error Retry Banner */}
      {attempt.essayStatus === 'partial_error' && (
        <div
          role="alert"
          className="bg-red-50 border border-red-200 rounded-lg p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-red-700 shrink-0 mt-0.5" />
            <div className="space-y-1 text-xs sm:text-sm text-red-900">
              <p className="font-semibold">Penilaian AI Soal Uraian Belum Selesai</p>
              <p>{attempt.essayError || 'Terjadi kendala saat menghubungi layanan penilaian AI.'}</p>
            </div>
          </div>
          <button
            type="button"
            disabled={isRetryingEssays}
            onClick={() => onRetryEssayGrading(attempt.attemptId)}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-red-700 hover:bg-red-800 rounded-md transition-colors shrink-0 disabled:opacity-60 cursor-pointer"
          >
            {isRetryingEssays ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <RefreshCw className="w-4 h-4" />
            )}
            <span>{isRetryingEssays ? 'Menilai Ulang...' : 'Nilai Ulang Soal Uraian'}</span>
          </button>
        </div>
      )}

      {/* Quick Number Strip + Filters */}
      <div className="bg-white border border-slate-200 rounded-lg p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-md text-xs font-medium">
            {(
              [
                { id: 'all', label: `Semua (${statusCounts.all})` },
                { id: 'correct', label: `Benar Penuh (${statusCounts.correct})` },
                { id: 'partial', label: `Sebagian (${statusCounts.partial})` },
                { id: 'wrong', label: `Salah / Kosong (${statusCounts.wrong})` },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setStatusFilter(tab.id)}
                className={`px-3 py-1.5 rounded transition-colors cursor-pointer ${
                  statusFilter === tab.id
                    ? 'bg-white text-slate-900 shadow-xs font-semibold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <select
            aria-label="Filter bentuk soal"
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value as TypeFilter)}
            className="px-3 py-1.5 text-xs sm:text-sm bg-white border border-slate-300 rounded-md text-slate-700"
          >
            <option value="all">Semua Bentuk Soal ({pack.questions.length})</option>
            <option value="pg">
              Pilihan Ganda ({pack.questions.filter((q) => q.type === 'pg').length})
            </option>
            <option value="pg_kompleks">
              Pilihan Ganda Kompleks ({pack.questions.filter((q) => q.type === 'pg_kompleks').length})
            </option>
            <option value="benar_salah">
              Benar–Salah ({pack.questions.filter((q) => q.type === 'benar_salah').length})
            </option>
            {pack.questions.some((q) => q.type === 'menjodohkan') && (
              <option value="menjodohkan">
                Menjodohkan ({pack.questions.filter((q) => q.type === 'menjodohkan').length})
              </option>
            )}
            {pack.questions.some((q) => q.type === 'isian_singkat') && (
              <option value="isian_singkat">
                Isian Singkat ({pack.questions.filter((q) => q.type === 'isian_singkat').length})
              </option>
            )}
            <option value="uraian">
              Uraian ({pack.questions.filter((q) => q.type === 'uraian').length})
            </option>
          </select>
        </div>

        <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-200">
          {pack.questions.map((q) => {
            const st = attempt.questionDetails[q.number]?.status;
            let cls = 'bg-red-50 border-red-300 text-red-800';
            if (st === 'correct') cls = 'bg-emerald-700 border-emerald-800 text-white';
            else if (st === 'partial') cls = 'bg-amber-100 border-amber-400 text-amber-900';
            else if (st === 'pending') cls = 'bg-slate-200 border-slate-400 text-slate-700';

            return (
              <button
                key={q.number}
                type="button"
                onClick={() => scrollToQuestion(q.number)}
                className={`w-8 h-8 rounded border font-mono text-xs font-bold tabular-nums hover:opacity-85 cursor-pointer ${cls}`}
              >
                {q.number}
              </button>
            );
          })}
        </div>
      </div>

      {/* Question Review Cards */}
      <div className="space-y-5">
        {filteredQuestions.map((q: ExamQuestion) => {
          const detail = attempt.questionDetails[q.number];
          const rawAns = attempt.answers[q.number];
          const stimulus = pack.stimulusMap[q.stimulusId];
          const isStimulusOpen = !!expandedStimuli[q.number];

          return (
            <article
              key={q.number}
              id={`review-q-${q.number}`}
              className="bg-white border border-slate-200 rounded-lg p-5 sm:p-6 space-y-4 scroll-mt-24"
            >
              {/* Card Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <span className="font-display font-bold text-base text-[#0F2A56]">
                    No. {q.number}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-semibold text-slate-700">{typeLabelMap[q.type]}</span>
                  <span aria-hidden="true">·</span>
                  <span>Level {q.level}</span>
                  <span aria-hidden="true">·</span>
                  <span className="capitalize">{q.domain}</span>
                  <span aria-hidden="true">·</span>
                  <span>{q.topic}</span>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => toggleStimulus(q.number)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F2A56] hover:underline cursor-pointer"
                  >
                    <span>Stimulus {q.stimulusId}</span>
                    {isStimulusOpen ? (
                      <ChevronUp className="w-3.5 h-3.5" />
                    ) : (
                      <ChevronDown className="w-3.5 h-3.5" />
                    )}
                  </button>

                  {detail?.status === 'correct' && (
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 font-mono tabular-nums">
                      <CheckCircle2 className="w-4 h-4" />
                      {detail.score}/{detail.maxScore} Poin · Benar
                    </span>
                  )}
                  {detail?.status === 'partial' && (
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-700 font-mono tabular-nums">
                      <MinusCircle className="w-4 h-4" />
                      {detail.score}/{detail.maxScore} Poin · Sebagian
                    </span>
                  )}
                  {(detail?.status === 'wrong' || detail?.status === 'unanswered') && (
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-red-700 font-mono tabular-nums">
                      <XCircle className="w-4 h-4" />
                      {detail.score}/{detail.maxScore} Poin ·{' '}
                      {detail.status === 'unanswered' ? 'Kosong' : 'Salah'}
                    </span>
                  )}
                  {detail?.status === 'pending' && (
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 font-mono tabular-nums">
                      <AlertCircle className="w-4 h-4" />
                      Menunggu Penilaian
                    </span>
                  )}
                </div>
              </div>

              {isStimulusOpen && stimulus && <StimulusCard stimulus={stimulus} compact />}

              <p className="text-[15px] font-medium text-slate-900 leading-relaxed">{q.prompt}</p>

              {/* Type-specific Review */}
              {q.type === 'pg' && (
                <div className="space-y-2">
                  {q.options.map((opt) => {
                    const userPicked = rawAns === opt.letter;
                    const isKey = q.correctAnswer === opt.letter;
                    let borderCls = 'border-slate-200 bg-white text-slate-700';
                    let tag = '';
                    if (isKey && userPicked) {
                      borderCls = 'border-emerald-600 bg-emerald-50 text-emerald-950 font-medium';
                      tag = 'Jawaban Anda (Benar)';
                    } else if (isKey) {
                      borderCls = 'border-emerald-500 bg-emerald-50/70 text-emerald-950 font-medium';
                      tag = 'Kunci Jawaban';
                    } else if (userPicked) {
                      borderCls = 'border-red-400 bg-red-50 text-red-900';
                      tag = 'Jawaban Anda (Salah)';
                    }

                    return (
                      <div
                        key={opt.letter}
                        className={`px-3.5 py-2.5 rounded-md border text-sm flex items-center justify-between gap-3 ${borderCls}`}
                      >
                        <span>
                          <strong className="font-mono mr-2">{opt.letter}.</strong>
                          {opt.text}
                        </span>
                        {tag && <span className="text-xs font-semibold shrink-0">{tag}</span>}
                      </div>
                    );
                  })}
                </div>
              )}

              {q.type === 'pg_kompleks' && (
                <div className="space-y-2">
                  {Array.isArray(rawAns) && rawAns.length !== 3 && rawAns.length > 0 && (
                    <p className="text-xs font-semibold text-red-700">
                      Catatan aturan: Anda memilih {rawAns.length} opsi (wajib tepat 3 opsi agar skor dihitung).
                    </p>
                  )}
                  {q.options.map((opt) => {
                    const userArr = Array.isArray(rawAns) ? (rawAns as OptionLetter[]) : [];
                    const userPicked = userArr.includes(opt.letter);
                    const isKey = q.correctAnswers.includes(opt.letter);
                    let borderCls = 'border-slate-200 bg-white text-slate-700';
                    let tag = '';
                    if (isKey && userPicked) {
                      borderCls = 'border-emerald-600 bg-emerald-50 text-emerald-950 font-medium';
                      tag = 'Dipilih · Benar';
                    } else if (isKey) {
                      borderCls = 'border-emerald-500 bg-emerald-50/60 text-emerald-950';
                      tag = 'Kunci (Tidak Dipilih)';
                    } else if (userPicked) {
                      borderCls = 'border-red-400 bg-red-50 text-red-900';
                      tag = 'Dipilih · Keliru';
                    }

                    return (
                      <div
                        key={opt.letter}
                        className={`px-3.5 py-2.5 rounded-md border text-sm flex items-center justify-between gap-3 ${borderCls}`}
                      >
                        <span>
                          <strong className="font-mono mr-2">{opt.letter}.</strong>
                          {opt.text}
                        </span>
                        {tag && <span className="text-xs font-semibold shrink-0">{tag}</span>}
                      </div>
                    );
                  })}
                </div>
              )}

              {q.type === 'benar_salah' && (
                <div className="overflow-x-auto border border-slate-200 rounded-md">
                  <table className="w-full text-xs sm:text-sm border-collapse">
                    <thead>
                      <tr className="bg-slate-50 text-slate-700 border-b border-slate-200">
                        <th className="px-3 py-2 text-center w-10">No</th>
                        <th className="px-3 py-2 text-left">Pernyataan</th>
                        <th className="px-3 py-2 text-center w-28">Jawaban Anda</th>
                        <th className="px-3 py-2 text-center w-24">Kunci</th>
                        <th className="px-3 py-2 text-center w-24">Hasil</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {q.statements.map((st) => {
                        const ansObj =
                          rawAns && typeof rawAns === 'object' && !Array.isArray(rawAns)
                            ? (rawAns as Partial<Record<1 | 2 | 3, TrueFalseValue>>)
                            : {};
                        const uVal = ansObj[st.index];
                        const ok = uVal === st.correct;
                        return (
                          <tr key={st.index}>
                            <td className="px-3 py-2.5 text-center font-mono font-semibold text-slate-500">
                              {st.index}
                            </td>
                            <td className="px-3 py-2.5 text-slate-800">{st.text}</td>
                            <td className="px-3 py-2.5 text-center font-semibold">
                              {uVal === 'B' ? 'Benar' : uVal === 'S' ? 'Salah' : '–'}
                            </td>
                            <td className="px-3 py-2.5 text-center font-semibold text-[#0F2A56]">
                              {st.correct === 'B' ? 'Benar' : 'Salah'}
                            </td>
                            <td className="px-3 py-2.5 text-center font-semibold">
                              {ok ? (
                                <span className="text-emerald-700">Tepat</span>
                              ) : (
                                <span className="text-red-700">Keliru</span>
                              )}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}

              {q.type === 'menjodohkan' && (
                <div className="overflow-x-auto border border-slate-200 rounded-md">
                  <table className="w-full text-xs sm:text-sm border-collapse">
                    <thead>
                      <tr className="bg-slate-50 text-slate-700 border-b border-slate-200">
                        <th className="px-3 py-2 text-center w-10">No</th>
                        <th className="px-3 py-2 text-left">Kolom A (Pernyataan)</th>
                        <th className="px-3 py-2 text-left">Jawaban Anda</th>
                        <th className="px-3 py-2 text-left">Kunci Jawaban</th>
                        <th className="px-3 py-2 text-center w-20">Hasil</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {q.leftItems.map((item) => {
                        const ansObj =
                          rawAns && typeof rawAns === 'object' && !Array.isArray(rawAns)
                            ? (rawAns as Partial<Record<1 | 2 | 3, OptionLetter>>)
                            : {};
                        const uLetter = ansObj[item.index];
                        const uOpt = q.rightOptions.find((o) => o.letter === uLetter);
                        const kOpt = q.rightOptions.find((o) => o.letter === item.correct);
                        const ok = uLetter === item.correct;
                        return (
                          <tr key={item.index}>
                            <td className="px-3 py-2.5 text-center font-mono font-semibold text-slate-500">
                              {item.index}
                            </td>
                            <td className="px-3 py-2.5 text-slate-800">{item.text}</td>
                            <td className="px-3 py-2.5 text-slate-800">
                              {uOpt ? `${uOpt.letter}. ${uOpt.text}` : '–'}
                            </td>
                            <td className="px-3 py-2.5 font-medium text-[#0F2A56]">
                              {kOpt ? `${kOpt.letter}. ${kOpt.text}` : item.correct}
                            </td>
                            <td className="px-3 py-2.5 text-center font-semibold">
                              {ok ? (
                                <span className="text-emerald-700">Tepat</span>
                              ) : (
                                <span className="text-red-700">Keliru</span>
                              )}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}

              {q.type === 'isian_singkat' && (
                <div className="space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="bg-slate-50 border border-slate-200 rounded-md p-3.5 space-y-1">
                      <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
                        Jawaban Peserta
                      </p>
                      <p className="text-sm font-mono font-semibold text-slate-900">
                        {typeof rawAns === 'string' && rawAns.trim()
                          ? rawAns
                          : '(Tidak dijawab)'}
                      </p>
                    </div>
                    <div className="bg-emerald-50/70 border border-emerald-200 rounded-md p-3.5 space-y-1">
                      <p className="text-xs font-semibold text-emerald-900 uppercase tracking-wide">
                        Kunci Jawaban Resmi
                      </p>
                      <p className="text-sm font-mono font-bold text-emerald-950">
                        {q.correctAnswerText}
                      </p>
                    </div>
                  </div>
                  {q.scoringRubricNotes && q.scoringRubricNotes.length > 0 && (
                    <div className="bg-blue-50/60 border border-blue-200 rounded-md p-3.5 text-xs text-slate-700 space-y-1">
                      <p className="font-semibold text-[#0F2A56]">Rubrik Penskoran:</p>
                      <ul className="list-disc pl-4 space-y-0.5">
                        {q.scoringRubricNotes.map((note, idx) => (
                          <li key={idx}>{note}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}

              {q.type === 'uraian' && (
                <div className="space-y-4">
                  <div className="bg-slate-50 border border-slate-200 rounded-md p-4 space-y-1.5">
                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
                      Jawaban Peserta
                    </p>
                    <p className="text-sm text-slate-800 whitespace-pre-wrap leading-relaxed">
                      {typeof rawAns === 'string' && rawAns.trim()
                        ? rawAns
                        : '(Tidak ada jawaban yang dituliskan)'}
                    </p>
                  </div>

                  {attempt.essayEvaluations[q.number] && (
                    <div className="space-y-2">
                      <p className="text-xs font-semibold text-[#0F2A56] uppercase tracking-wide">
                        Rincian Penilaian Rubrik AI (Skor{' '}
                        {attempt.essayEvaluations[q.number].totalScore}/
                        {attempt.essayEvaluations[q.number].maxScore || q.maxScore || 8})
                      </p>
                      <div className="overflow-x-auto border border-slate-200 rounded-md">
                        <table className="w-full text-xs sm:text-sm border-collapse">
                          <thead>
                            <tr className="bg-slate-50 text-slate-700 border-b border-slate-200">
                              <th className="px-3 py-2 text-left">Aspek Rubrik</th>
                              <th className="px-3 py-2 text-center w-20">Skor</th>
                              <th className="px-3 py-2 text-left">Catatan Penilaian</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-200">
                            {attempt.essayEvaluations[q.number].aspects.map((asp, i) => {
                              const aspMax = asp.maxScore ?? q.rubric[i]?.maxScore ?? 2;
                              return (
                                <tr key={i}>
                                  <td className="px-3 py-2.5 font-medium text-slate-800">
                                    {asp.aspectName}
                                  </td>
                                  <td className="px-3 py-2.5 text-center font-mono font-bold tabular-nums text-[#0F2A56]">
                                    {asp.score}/{aspMax}
                                  </td>
                                  <td className="px-3 py-2.5 text-slate-600">{asp.reason}</td>
                                </tr>
                              );
                            })}
                          </tbody>
                        </table>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-700 bg-blue-50/70 border border-blue-200 rounded-md px-3.5 py-2.5">
                        <strong>Umpan Balik:</strong>{' '}
                        {attempt.essayEvaluations[q.number].overallFeedback}
                      </p>
                    </div>
                  )}

                  <div className="bg-emerald-50/60 border border-emerald-200 rounded-md p-4 space-y-2">
                    <p className="text-xs font-semibold text-emerald-900 uppercase tracking-wide">
                      Kunci Jawaban Ideal Guru
                    </p>
                    <ol className="space-y-1 text-xs sm:text-sm text-emerald-950 leading-relaxed">
                      {q.idealAnswer.map((line, idx) => (
                        <li key={idx}>{line}</li>
                      ))}
                    </ol>
                    {q.alternativeAnswers.length > 0 && (
                      <div className="pt-2 border-t border-emerald-200/80 text-xs text-emerald-900">
                        <p className="font-semibold">Alternatif yang dapat diterima:</p>
                        <ul className="list-disc pl-4 mt-1 space-y-0.5">
                          {q.alternativeAnswers.map((alt, idx) => (
                            <li key={idx}>{alt}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Official Explanation */}
              <div className="bg-slate-50 border border-slate-200 rounded-md px-4 py-3 text-xs sm:text-sm text-slate-700 leading-relaxed">
                <strong className="text-slate-900">Pembahasan: </strong>
                {q.explanation}
              </div>
            </article>
          );
        })}

        {filteredQuestions.length === 0 && (
          <div className="bg-white border border-slate-200 rounded-lg p-8 text-center text-sm text-slate-500">
            Tidak ada soal yang sesuai dengan kombinasi filter saat ini.
          </div>
        )}
      </div>
    </main>
  );
};
