import React, { useMemo } from 'react';
import {
  AlertCircle,
  Award,
  CheckCircle2,
  Clock,
  FileCheck2,
  Target,
  TrendingUp,
} from 'lucide-react';
import { PASSING_GRADE_SCORE } from '../data/examData';
import { getExamPack } from '../data/examPacks';
import { ExamAttempt } from '../types/exam';
import {
  computeDeepAnalytics,
  formatDurationReadable,
  getPackDisplayMaxScore,
} from '../utils/scoring';

interface AnalyticsViewProps {
  attempts: ExamAttempt[];
  selectedAttemptId: string | null;
  onSelectAttempt: (attemptId: string) => void;
  onOpenReview: (attemptId: string) => void;
  onResendToServer?: (attemptId: string) => Promise<void>;
}

export const AnalyticsView: React.FC<AnalyticsViewProps> = ({
  attempts,
  selectedAttemptId,
  onSelectAttempt,
  onOpenReview,
  onResendToServer,
}) => {
  const attempt = useMemo(() => {
    if (attempts.length === 0) return null;
    return attempts.find((a) => a.attemptId === selectedAttemptId) ?? attempts[0];
  }, [attempts, selectedAttemptId]);

  const analytics = useMemo(() => {
    if (!attempt) return null;
    return computeDeepAnalytics(attempt);
  }, [attempt]);

  if (!attempt || !analytics) {
    return (
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="bg-white border border-slate-200 rounded-lg p-10 text-center space-y-2">
          <Target className="w-8 h-8 text-slate-400 mx-auto" />
          <h2 className="text-base font-display font-bold text-slate-900">
            Belum Ada Hasil Analisis
          </h2>
          <p className="text-sm text-slate-500">
            Selesaikan satu sesi ujian CATASN terlebih dahulu untuk melihat diagnostik hasil akhir.
          </p>
        </div>
      </main>
    );
  }

  const chronologicalAttempts = [...attempts].sort((a, b) => a.submittedAt - b.submittedAt);

  const handleDownloadJsonBackup = () => {
    const blob = new Blob([JSON.stringify(attempt, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    const safeName = attempt.profile.name.replace(/[^a-zA-Z0-9_-]/g, '_');
    link.href = url;
    link.download = `Hasil_CATASN_${safeName}_${attempt.profile.studentNumber}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const pack = getExamPack(attempt.examGrade, attempt.examSubject);
  const displayMaxScore = getPackDisplayMaxScore(attempt.examGrade, attempt.examSubject);
  const objectiveMax = pack.questions
    .filter((q) => q.type !== 'uraian')
    .reduce((s, q) => s + q.maxScore, 0);
  const objectiveCount = pack.questions.filter((q) => q.type !== 'uraian').length;
  const essayMax = pack.questions
    .filter((q) => q.type === 'uraian')
    .reduce((s, q) => s + q.maxScore, 0);
  const l1Count = pack.questions.filter((q) => q.level === 'L1').length;
  const l2Count = pack.questions.filter((q) => q.level === 'L2').length;
  const l3Count = pack.questions.filter((q) => q.level === 'L3').length;

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      {/* Header Controls */}
      <div className="bg-white border border-slate-200 rounded-lg p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-display font-bold text-slate-900">
            Analisis Hasil Akhir Mendalam
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            {attempt.profile.name} · No. {attempt.profile.studentNumber} · Kelas{' '}
            {attempt.profile.className} · {pack.label} ·{' '}
            {new Date(attempt.submittedAt).toLocaleString('id-ID', {
              day: '2-digit',
              month: 'short',
              year: 'numeric',
              hour: '2-digit',
              minute: '2-digit',
            })}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {attempts.length > 1 && (
            <select
              aria-label="Pilih percobaan untuk dianalisis"
              value={attempt.attemptId}
              onChange={(e) => onSelectAttempt(e.target.value)}
              className="px-3 py-2 text-xs sm:text-sm bg-white border border-slate-300 rounded-md text-slate-800"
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
            onClick={handleDownloadJsonBackup}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-md transition-colors cursor-pointer"
          >
            <span>Unduh Berkas (.json)</span>
          </button>
          <button
            type="button"
            onClick={() => onOpenReview(attempt.attemptId)}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#0F2A56] hover:bg-blue-900 rounded-md transition-colors cursor-pointer"
          >
            <FileCheck2 className="w-4 h-4" />
            <span>Buka Review Jawaban</span>
          </button>
        </div>
      </div>

      {onResendToServer && (
        <div
          className={`rounded-lg px-4 py-3 text-xs sm:text-sm border flex flex-wrap items-center justify-between gap-3 ${
            attempt.serverSynced
              ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
              : 'bg-amber-50 border-amber-300 text-amber-950'
          }`}
        >
          <div className="flex items-center gap-2">
            {attempt.serverSynced ? (
              <>
                <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                <span>Hasil ujian Anda telah tercatat otomatis pada Panel Admin Guru.</span>
              </>
            ) : (
              <>
                <AlertCircle className="w-4 h-4 text-amber-700 shrink-0" />
                <span>
                  Hasil belum tersinkron ke server Guru. Anda dapat mencoba kirim ulang atau mengunduh berkas JSON di atas.
                </span>
              </>
            )}
          </div>
          {!attempt.serverSynced && (
            <button
              type="button"
              onClick={() => onResendToServer(attempt.attemptId)}
              className="px-3 py-1.5 text-xs font-semibold text-white bg-amber-800 hover:bg-amber-900 rounded cursor-pointer"
            >
              Kirim Ulang ke Guru
            </button>
          )}
        </div>
      )}

      {/* Executive Score Banner */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-5 bg-[#0F2A56] text-white rounded-lg p-6 sm:p-7 flex flex-col justify-between space-y-5">
          <div className="space-y-1">
            <p className="text-xs font-semibold text-blue-200 uppercase tracking-wider">
              Skor Akhir Evaluasi
            </p>
            <div className="flex items-baseline gap-2">
              <span className="text-5xl sm:text-6xl font-display font-extrabold font-mono tabular-nums">
                {analytics.totalScore}
              </span>
              <span className="text-lg text-blue-200 font-mono">/ {displayMaxScore}</span>
            </div>
            <p className="text-sm font-semibold text-blue-100 pt-1">{analytics.predicate}</p>
          </div>

          <div className="pt-4 border-t border-blue-800/80 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-1.5 font-semibold">
              {analytics.passed ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span className="text-emerald-300">
                    Melampaui Ambang Batas (KKM {PASSING_GRADE_SCORE})
                  </span>
                </>
              ) : (
                <>
                  <AlertCircle className="w-4 h-4 text-amber-300" />
                  <span className="text-amber-200">
                    Di Bawah Ambang Batas (KKM {PASSING_GRADE_SCORE})
                  </span>
                </>
              )}
            </div>
            {attempt.autoSubmitted && (
              <span className="text-blue-200">Dikumpulkan otomatis saat waktu habis</span>
            )}
          </div>
        </div>

        <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="bg-white border border-slate-200 rounded-lg p-4 flex flex-col justify-between">
            <span className="text-xs font-medium text-slate-500">Skor Objektif</span>
            <p className="text-2xl font-display font-bold font-mono tabular-nums text-slate-900 mt-2">
              {attempt.objectiveScore}
              <span className="text-sm font-normal text-slate-400">/{objectiveMax || 68}</span>
            </p>
            <span className="text-xs text-slate-500 mt-1">{objectiveCount} butir otomatis</span>
          </div>

          <div className="bg-white border border-slate-200 rounded-lg p-4 flex flex-col justify-between">
            <span className="text-xs font-medium text-slate-500">Skor Uraian AI</span>
            <p className="text-2xl font-display font-bold font-mono tabular-nums text-slate-900 mt-2">
              {attempt.essayScore}
              <span className="text-sm font-normal text-slate-400">/{essayMax || 32}</span>
            </p>
            <span className="text-xs text-slate-500 mt-1">
              {pack.essayNumbers.length} rubrik analitik
            </span>
          </div>

          <div className="bg-white border border-slate-200 rounded-lg p-4 flex flex-col justify-between">
            <span className="text-xs font-medium text-slate-500">Ketepatan Butir</span>
            <p className="text-2xl font-display font-bold font-mono tabular-nums text-emerald-700 mt-2">
              {analytics.fullCorrectCount}
              <span className="text-sm font-normal text-slate-400">/{pack.questions.length || 35}</span>
            </p>
            <span className="text-xs text-slate-500 mt-1">
              +{analytics.partialCount} parsial · {analytics.wrongOrUnansweredCount} keliru
            </span>
          </div>

          <div className="bg-white border border-slate-200 rounded-lg p-4 flex flex-col justify-between">
            <span className="text-xs font-medium text-slate-500">Waktu & Kecepatan</span>
            <p className="text-lg font-display font-bold font-mono tabular-nums text-slate-900 mt-2">
              {formatDurationReadable(attempt.durationSeconds)}
            </p>
            <span className="text-xs text-slate-500 mt-1 font-mono tabular-nums">
              Rata-rata {analytics.avgSecondsPerQuestion} dtk/soal
            </span>
          </div>
        </div>
      </section>

      {/* Bentuk Soal & Cognitive Level + Domain */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Per Bentuk Soal */}
        <div className="lg:col-span-6 bg-white border border-slate-200 rounded-lg p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-200 pb-3">
            <h2 className="text-base font-display font-bold text-slate-900">
              Capaian per Bentuk Soal
            </h2>
            <span className="text-xs text-slate-500">Bobot Total 100</span>
          </div>

          <div className="space-y-4">
            {analytics.byType.map((item) => (
              <div key={item.key} className="space-y-1.5">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-semibold text-slate-800">
                    {item.label}{' '}
                    <span className="text-xs font-normal text-slate-500">
                      ({item.questionCount} soal)
                    </span>
                  </span>
                  <span className="font-mono tabular-nums text-xs sm:text-sm font-bold text-[#0F2A56]">
                    {item.score}/{item.maxScore} ({item.percentage}%)
                  </span>
                </div>
                <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${
                      item.percentage >= 75
                        ? 'bg-emerald-600'
                        : item.percentage >= 50
                          ? 'bg-amber-500'
                          : 'bg-red-600'
                    }`}
                    style={{ width: `${item.percentage}%` }}
                  />
                </div>
                <p className="text-xs text-slate-500">
                  Benar penuh: {item.fullCorrectCount} · Sebagian: {item.partialCount} · Salah/Kosong:{' '}
                  {item.wrongCount}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Cognitive Level + Literasi vs Numerasi */}
        <div className="lg:col-span-6 bg-white border border-slate-200 rounded-lg p-5 sm:p-6 space-y-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h2 className="text-base font-display font-bold text-slate-900">
                Distribusi Level Kognitif (L1–L3)
              </h2>
              <span className="text-xs text-slate-500">
                {l1Count} L1 · {l2Count} L2 · {l3Count} L3
              </span>
            </div>

            <div className="space-y-3.5">
              {analytics.byLevel.map((lvl) => (
                <div key={lvl.key} className="space-y-1.5">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-semibold text-slate-800">{lvl.label}</span>
                    <span className="font-mono tabular-nums text-xs sm:text-sm font-bold text-[#0F2A56]">
                      {lvl.score}/{lvl.maxScore} ({lvl.percentage}%)
                    </span>
                  </div>
                  <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#0F2A56] rounded-full"
                      style={{ width: `${lvl.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200 space-y-3">
            <h3 className="text-sm font-display font-bold text-slate-900">
              {pack.subjectId === 'matematika'
                ? 'Komparasi Literasi vs Numerasi'
                : 'Komparasi Pemahaman Konsep vs Aplikasi'}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {analytics.byDomain.map((dom) => (
                <div
                  key={dom.key}
                  className="border border-slate-200 bg-slate-50/70 rounded-md p-3.5 space-y-1"
                >
                  <p className="text-xs font-semibold text-slate-600">{dom.label}</p>
                  <p className="text-xl font-display font-bold font-mono tabular-nums text-[#0F2A56]">
                    {dom.percentage}%
                  </p>
                  <p className="text-xs text-slate-500 font-mono tabular-nums">
                    {dom.score}/{dom.maxScore} poin · {dom.questionCount} soal
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Peta Penguasaan per Stimulus (10 Topik) */}
      <section className="bg-white border border-slate-200 rounded-lg overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base sm:text-lg font-display font-bold text-slate-900">
              Peta Penguasaan {pack.stimuli.length} Stimulus & Topik Materi
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Identifikasi konteks materi terkuat dan topik yang perlu pendalaman ulang.
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-slate-50 text-xs font-semibold text-slate-600 border-b border-slate-200">
                <th className="text-left px-6 py-3">Stimulus & Konteks Soal</th>
                <th className="text-center px-4 py-3">Nomor</th>
                <th className="text-right px-4 py-3">Perolehan</th>
                <th className="text-left px-4 py-3 w-52">Tingkat Penguasaan</th>
                <th className="text-left px-6 py-3">Kategori</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {analytics.byStimulus.map((st) => {
                const isStrong = st.percentage >= 75;
                const isMid = st.percentage >= 50 && st.percentage < 75;
                return (
                  <tr key={st.stimulusId} className="hover:bg-slate-50/70">
                    <td className="px-6 py-3">
                      <p className="font-semibold text-slate-900">
                        Stimulus {st.stimulusId}: {st.title}
                      </p>
                    </td>
                    <td className="px-4 py-3 text-center text-xs text-slate-600 whitespace-nowrap">
                      {st.questionRange.replace('Untuk soal nomor ', 'No. ')}
                    </td>
                    <td className="px-4 py-3 text-right font-mono tabular-nums font-semibold text-slate-800 whitespace-nowrap">
                      {st.score}/{st.maxScore}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2.5">
                        <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full ${
                              isStrong
                                ? 'bg-emerald-600'
                                : isMid
                                  ? 'bg-amber-500'
                                  : 'bg-red-600'
                            }`}
                            style={{ width: `${st.percentage}%` }}
                          />
                        </div>
                        <span className="w-10 text-right font-mono text-xs tabular-nums font-semibold text-slate-700">
                          {st.percentage}%
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-3 text-xs font-semibold whitespace-nowrap">
                      {isStrong ? (
                        <span className="text-emerald-700">Kuat</span>
                      ) : isMid ? (
                        <span className="text-amber-700">Cukup</span>
                      ) : (
                        <span className="text-red-700">Perlu Latihan</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Historical Progress + Recommendations */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Recommendations */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-lg p-5 sm:p-6 space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-200 pb-3">
            <Award className="w-5 h-5 text-[#0F2A56]" />
            <h2 className="text-base font-display font-bold text-slate-900">
              Rekomendasi Belajar Terarah
            </h2>
          </div>

          <ul className="space-y-3">
            {analytics.recommendations.map((rec, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 text-sm text-slate-700 leading-relaxed bg-slate-50 border border-slate-200 rounded-md p-3.5"
              >
                <span className="w-6 h-6 rounded bg-[#0F2A56] text-white font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <span>{rec}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Trend Across Attempts */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-lg p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-200 pb-3">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-[#0F2A56]" />
              <h2 className="text-base font-display font-bold text-slate-900">
                Riwayat Perkembangan Skor
              </h2>
            </div>
            <span className="text-xs font-mono text-slate-500">
              {chronologicalAttempts.length} Percobaan
            </span>
          </div>

          {chronologicalAttempts.length < 2 ? (
            <div className="py-8 text-center space-y-2 text-xs text-slate-500">
              <Clock className="w-7 h-7 text-slate-300 mx-auto" />
              <p>
                Grafik tren perbandingan akan muncul otomatis setelah Anda menyelesaikan minimal 2 kali simulasi ujian.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {chronologicalAttempts.map((item, idx) => {
                const isSelected = item.attemptId === attempt.attemptId;
                return (
                  <button
                    key={item.attemptId}
                    type="button"
                    onClick={() => onSelectAttempt(item.attemptId)}
                    className={`w-full text-left p-3 rounded-md border transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-blue-50 border-[#0F2A56]'
                        : 'bg-white border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs mb-1.5">
                      <span className="font-semibold text-slate-800">
                        Percobaan #{idx + 1} ·{' '}
                        {new Date(item.submittedAt).toLocaleDateString('id-ID', {
                          day: '2-digit',
                          month: 'short',
                        })}
                      </span>
                      <span className="font-mono font-bold tabular-nums text-[#0F2A56]">
                        {item.totalScore}/{getPackDisplayMaxScore(item.examGrade, item.examSubject)}
                      </span>
                    </div>
                    <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#0F2A56] rounded-full"
                        style={{
                          width: `${Math.min(
                            100,
                            Math.round(
                              (item.totalScore /
                                getPackDisplayMaxScore(item.examGrade, item.examSubject)) *
                                100
                            )
                          )}%`,
                        }}
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </main>
  );
};
