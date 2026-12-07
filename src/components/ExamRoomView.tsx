import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  AlertTriangle,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Clock,
  Eraser,
  Flag,
  KeyRound,
  LayoutDashboard,
  Loader2,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { getExamPack } from '../data/examPacks';
import {
  ActiveExamSession,
  OptionLetter,
  TrueFalseValue,
  UserAnswersMap,
} from '../types/exam';
import { formatDurationHMS, getAnswerCompleteness } from '../utils/scoring';
import { getShuffledOptions } from '../utils/shuffle';
import { StimulusCard } from './StimulusVisual';

interface ExamRoomViewProps {
  session: ActiveExamSession;
  onUpdateSession: (next: ActiveExamSession) => void;
  onFinishExam: (autoSubmitted: boolean) => void;
  onExitToDashboard: () => void;
  isSubmitting: boolean;
  gradingStageText: string;
  requireFinishToken?: boolean;
}

type NavFilter = 'all' | 'unanswered' | 'doubtful';

export const ExamRoomView: React.FC<ExamRoomViewProps> = ({
  session,
  onUpdateSession,
  onFinishExam,
  onExitToDashboard,
  isSubmitting,
  gradingStageText,
  requireFinishToken = true,
}) => {
  const [remainingSeconds, setRemainingSeconds] = useState<number>(() =>
    Math.max(0, Math.ceil((session.deadlineAt - Date.now()) / 1000))
  );
  const [showStimulus, setShowStimulus] = useState(true);
  const [pgkNotice, setPgkNotice] = useState<string | null>(null);
  const [protectionNotice, setProtectionNotice] = useState<string | null>(null);
  const [navFilter, setNavFilter] = useState<NavFilter>('all');
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [finishTokenInput, setFinishTokenInput] = useState('');
  const [verifyingFinishToken, setVerifyingFinishToken] = useState(false);
  const [finishTokenError, setFinishTokenError] = useState<string | null>(null);

  const autoSubmittedRef = useRef(false);
  const protectionTimerRef = useRef<number | null>(null);

  const triggerProtectionNotice = (message: string) => {
    setProtectionNotice(message);
    if (protectionTimerRef.current !== null) {
      window.clearTimeout(protectionTimerRef.current);
    }
    protectionTimerRef.current = window.setTimeout(() => {
      setProtectionNotice(null);
      protectionTimerRef.current = null;
    }, 3500);
  };

  useEffect(() => {
    return () => {
      if (protectionTimerRef.current !== null) {
        window.clearTimeout(protectionTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    autoSubmittedRef.current = false;
  }, [session.sessionId]);

  // Cegah keluar tab / tutup browser tanpa sengaja saat ujian berjalan
  useEffect(() => {
    if (isSubmitting) return;
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = '';
    };
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [isSubmitting]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isEditable = target?.tagName === 'TEXTAREA' || target?.tagName === 'INPUT';
      const key = e.key.toLowerCase();
      const hasModifier = e.ctrlKey || e.metaKey;

      if (e.key === 'F12' || e.key === 'PrintScreen') {
        e.preventDefault();
        triggerProtectionNotice('Pintasan tangkapan layar / inspeksi halaman dinonaktifkan selama ujian.');
        return;
      }

      if (hasModifier && e.shiftKey && (key === 'i' || key === 'j' || key === 'c')) {
        e.preventDefault();
        triggerProtectionNotice('Akses alat pengembang dinonaktifkan selama ujian berlangsung.');
        return;
      }

      if (hasModifier && ['c', 'x', 'v', 'p', 's', 'u'].includes(key)) {
        e.preventDefault();
        triggerProtectionNotice(
          key === 'v'
            ? 'Tempel (paste) dinonaktifkan selama ujian. Ketik jawaban langsung.'
            : 'Salin/potong/cetak halaman dinonaktifkan selama ujian berlangsung.'
        );
        return;
      }

      if (hasModifier && key === 'a' && !isEditable) {
        e.preventDefault();
        triggerProtectionNotice('Seleksi seluruh teks soal dinonaktifkan selama ujian.');
      }
    };

    window.addEventListener('keydown', handleKeyDown, true);
    return () => window.removeEventListener('keydown', handleKeyDown, true);
  }, []);

  useEffect(() => {
    const tick = () => {
      const rem = Math.max(0, Math.ceil((session.deadlineAt - Date.now()) / 1000));
      setRemainingSeconds(rem);
      if (rem === 0 && !autoSubmittedRef.current && !isSubmitting) {
        autoSubmittedRef.current = true;
        setShowConfirmModal(false);
        onFinishExam(true);
      }
    };
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, [session.deadlineAt, isSubmitting, onFinishExam]);

  const pack = useMemo(
    () => getExamPack(session.examGrade, session.examSubject),
    [session.examGrade, session.examSubject]
  );
  const questions = pack.questions;
  const stimulusMap = pack.stimulusMap;

  const currentQuestion = questions[session.currentQuestionIndex] ?? questions[0];
  const currentStimulus = currentQuestion ? stimulusMap[currentQuestion.stimulusId] : undefined;
  const currentAnswer = currentQuestion ? session.answers[currentQuestion.number] : undefined;
  const isDoubtful = currentQuestion ? session.doubtfulNumbers.includes(currentQuestion.number) : false;

  const shuffledOptions = useMemo(() => {
    if (!currentQuestion) return [];
    const seedKey = `${session.sessionId}|${session.shuffleSeed || session.deviceId || 'local'}|${session.profile.name.trim().toLowerCase()}|${session.profile.studentNumber.trim()}|q${currentQuestion.number}`;
    if (currentQuestion.type === 'pg' || currentQuestion.type === 'pg_kompleks') {
      return getShuffledOptions(currentQuestion.options, seedKey);
    }
    if (currentQuestion.type === 'menjodohkan') {
      return getShuffledOptions(currentQuestion.rightOptions, seedKey);
    }
    return [];
  }, [
    currentQuestion,
    session.sessionId,
    session.shuffleSeed,
    session.deviceId,
    session.profile.name,
    session.profile.studentNumber,
  ]);

  useEffect(() => {
    setPgkNotice(null);
  }, [currentQuestion?.number]);

  const stats = useMemo(() => {
    let complete = 0;
    let incomplete = 0;
    let empty = 0;
    for (const q of questions) {
      const st = getAnswerCompleteness(q, session.answers[q.number]);
      if (st === 'complete') complete++;
      else if (st === 'incomplete') incomplete++;
      else empty++;
    }
    return {
      complete,
      incomplete,
      empty,
      doubtful: session.doubtfulNumbers.length,
    };
  }, [questions, session.answers, session.doubtfulNumbers]);

  const updateAnswer = (questionNumber: number, value: UserAnswersMap[number]) => {
    onUpdateSession({
      ...session,
      answers: {
        ...session.answers,
        [questionNumber]: value,
      },
    });
  };

  const goToIndex = (idx: number) => {
    const clamped = Math.max(0, Math.min(questions.length - 1, idx));
    onUpdateSession({
      ...session,
      currentQuestionIndex: clamped,
    });
  };

  const toggleDoubtful = () => {
    const exists = session.doubtfulNumbers.includes(currentQuestion.number);
    const nextDoubtful = exists
      ? session.doubtfulNumbers.filter((n) => n !== currentQuestion.number)
      : [...session.doubtfulNumbers, currentQuestion.number];
    onUpdateSession({
      ...session,
      doubtfulNumbers: nextDoubtful,
    });
  };

  const clearCurrentAnswer = () => {
    const nextAnswers = { ...session.answers };
    delete nextAnswers[currentQuestion.number];
    onUpdateSession({
      ...session,
      answers: nextAnswers,
    });
  };

  const handlePGKToggle = (letter: OptionLetter) => {
    const existing = Array.isArray(currentAnswer) ? (currentAnswer as OptionLetter[]) : [];
    if (existing.includes(letter)) {
      setPgkNotice(null);
      const next = existing.filter((x) => x !== letter);
      updateAnswer(currentQuestion.number, next.length > 0 ? next : undefined);
      return;
    }
    if (existing.length >= 3) {
      setPgkNotice('Anda sudah memilih 3 opsi. Hapus salah satu pilihan terlebih dahulu untuk mengganti.');
      return;
    }
    setPgkNotice(null);
    updateAnswer(currentQuestion.number, [...existing, letter]);
  };

  const handleBSToggle = (statementIdx: 1 | 2 | 3, value: TrueFalseValue) => {
    const existing =
      currentAnswer && typeof currentAnswer === 'object' && !Array.isArray(currentAnswer)
        ? (currentAnswer as Partial<Record<1 | 2 | 3, TrueFalseValue | OptionLetter>>)
        : {};
    updateAnswer(currentQuestion.number, {
      ...existing,
      [statementIdx]: value,
    });
  };

  const handleMatchSelect = (itemIdx: 1 | 2 | 3, letter: OptionLetter | '') => {
    const existing =
      currentAnswer && typeof currentAnswer === 'object' && !Array.isArray(currentAnswer)
        ? { ...(currentAnswer as Partial<Record<1 | 2 | 3, TrueFalseValue | OptionLetter>>) }
        : {};
    if (!letter) {
      delete existing[itemIdx];
    } else {
      existing[itemIdx] = letter;
    }
    const hasAny = Object.keys(existing).length > 0;
    updateAnswer(currentQuestion.number, hasAny ? existing : undefined);
  };

  const typeLabelMap = {
    pg: 'Pilihan Ganda',
    pg_kompleks: 'Pilihan Ganda Kompleks',
    benar_salah: 'Benar–Salah',
    menjodohkan: 'Menjodohkan',
    isian_singkat: 'Isian Singkat',
    uraian: 'Uraian',
  } as const;

  const openConfirmModal = () => {
    setFinishTokenInput('');
    setFinishTokenError(null);
    setShowConfirmModal(true);
  };

  const handleConfirmFinishSubmit = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (verifyingFinishToken || isSubmitting) return;

    if (!requireFinishToken) {
      setShowConfirmModal(false);
      onFinishExam(false);
      return;
    }

    const cleanToken = finishTokenInput.trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (cleanToken.length !== 6) {
      setFinishTokenError(
        'Masukkan 6 karakter token aktif dari Guru / Pengawas untuk mengumpulkan jawaban.'
      );
      return;
    }

    setVerifyingFinishToken(true);
    setFinishTokenError(null);
    try {
      const res = await fetch('/api/tokens', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'verify',
          subjectId: pack.subjectId,
          grade: pack.grade,
          deviceId: session.deviceId,
          stage: 'finish',
          token: cleanToken,
        }),
        cache: 'no-store',
      });
      const data = (await res.json().catch(() => ({}))) as { valid?: boolean; error?: string };
      if (!res.ok || !data.valid) {
        setFinishTokenError(
          data.error ||
            'Token selesai ujian tidak valid atau sudah kedaluwarsa. Minta token terbaru dari Guru Pengawas.'
        );
        return;
      }
      setShowConfirmModal(false);
      setFinishTokenInput('');
      setFinishTokenError(null);
      onFinishExam(false);
    } catch {
      setFinishTokenError('Gagal menghubungi server untuk memverifikasi token selesai ujian.');
    } finally {
      setVerifyingFinishToken(false);
    }
  };

  const isCriticalTime = remainingSeconds <= 180;
  const isWarningTime = remainingSeconds > 180 && remainingSeconds <= 600;

  const filteredQuestions = questions.filter((q) => {
    if (navFilter === 'doubtful') return session.doubtfulNumbers.includes(q.number);
    if (navFilter === 'unanswered') return getAnswerCompleteness(q, session.answers[q.number]) !== 'complete';
    return true;
  });

  return (
    <div
      className="min-h-screen bg-[#F4F6FA] flex flex-col exam-protected-surface exam-no-print select-none"
      onCopy={(e) => {
        e.preventDefault();
        triggerProtectionNotice('Salin (copy) teks soal dan pilihan jawaban dinonaktifkan selama ujian.');
      }}
      onCut={(e) => {
        e.preventDefault();
        triggerProtectionNotice('Potong (cut) teks dinonaktifkan selama ujian.');
      }}
      onPaste={(e) => {
        e.preventDefault();
        triggerProtectionNotice('Tempel (paste) dinonaktifkan selama ujian. Ketik jawaban langsung.');
      }}
      onContextMenu={(e) => {
        e.preventDefault();
        triggerProtectionNotice('Klik kanan dinonaktifkan selama ujian berlangsung.');
      }}
      onDragStart={(e) => e.preventDefault()}
    >
      {/* CATASN Official Sticky Exam Header */}
      <header className="bg-[#0F2A56] text-white border-b border-blue-950 sticky top-0 z-30">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0">
            <span className="font-display font-bold text-base sm:text-lg whitespace-nowrap shrink-0">
              CATASN · {pack.label}
            </span>
            <span className="hidden md:inline text-blue-300" aria-hidden="true">|</span>
            <div className="hidden md:block truncate text-xs sm:text-sm text-blue-100">
              <span className="font-semibold text-white">{session.profile.name}</span>
              <span className="mx-2 text-blue-300">·</span>
              <span>No. {session.profile.studentNumber}</span>
              <span className="mx-2 text-blue-300">·</span>
              <span>Kelas {session.profile.className}</span>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div
              aria-live="polite"
              className={`flex items-center gap-2 px-3 py-1.5 rounded-md border font-mono tabular-nums text-sm sm:text-base font-bold ${
                isCriticalTime
                  ? 'bg-red-700 border-red-400 text-white'
                  : isWarningTime
                    ? 'bg-amber-600 border-amber-300 text-white'
                    : 'bg-blue-950/70 border-blue-700 text-white'
              }`}
            >
              <Clock className="w-4 h-4 shrink-0" />
              <span>{formatDurationHMS(remainingSeconds)}</span>
            </div>

            <button
              type="button"
              onClick={onExitToDashboard}
              title="Kembali ke Dashboard (timer tetap berjalan)"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-blue-100 hover:text-white border border-blue-700 rounded-md hover:bg-blue-900/50 transition-colors cursor-pointer"
            >
              <LayoutDashboard className="w-3.5 h-3.5" />
              <span>Dashboard</span>
            </button>

            <button
              type="button"
              disabled={isSubmitting}
              onClick={openConfirmModal}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold bg-emerald-600 hover:bg-emerald-700 text-white rounded-md transition-colors whitespace-nowrap cursor-pointer disabled:opacity-60"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Selesai Ujian</span>
            </button>
          </div>
        </div>
      </header>

      {/* Security Status & Recovery Code Bar */}
      <div className="bg-slate-900 text-slate-200 border-b border-slate-800 px-4 sm:px-6 py-2">
        <div className="max-w-[1440px] mx-auto flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="inline-flex items-center gap-2">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            <span>
              Mode Ujian Aman Aktif · Anti-Copy-Paste &amp; pilihan jawaban diacak unik · Jawaban tersimpan otomatis.
            </span>
          </div>
          <div className="flex items-center gap-3">
            {protectionNotice && (
              <span
                role="status"
                className="text-amber-300 font-semibold"
              >
                {protectionNotice}
              </span>
            )}
            {session.resumeCode && (
              <span
                title="Catat kode ini agar mudah melanjutkan ujian jika browser tertutup, jaringan terputus, atau pindah perangkat."
                className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-slate-800 border border-slate-700 text-slate-200"
              >
                <KeyRound className="w-3 h-3 text-blue-300 shrink-0" />
                <span className="text-[11px] text-slate-300">Kode Lanjut:</span>
                <strong className="font-mono font-bold tracking-[0.16em] text-white select-text">
                  {session.resumeCode}
                </strong>
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Main Split Workspace */}
      <div className="max-w-[1440px] w-full mx-auto px-4 sm:px-6 py-6 flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Stimulus + Active Question */}
        <section className="lg:col-span-8 space-y-5">
          {/* Question Top Bar */}
          <div className="bg-white border border-slate-200 rounded-lg px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-600">
              <span className="font-display font-bold text-base text-[#0F2A56]">
                Soal No. {currentQuestion.number}
              </span>
              <span className="text-slate-300" aria-hidden="true">·</span>
              <span className="font-semibold text-slate-800">{typeLabelMap[currentQuestion.type]}</span>
              <span className="text-slate-300" aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">Maks {currentQuestion.maxScore} Poin</span>
              <span className="text-slate-300" aria-hidden="true">·</span>
              <span>Stimulus {currentQuestion.stimulusId}</span>
            </div>

            <button
              type="button"
              onClick={() => setShowStimulus((prev) => !prev)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F2A56] hover:text-blue-800 cursor-pointer"
            >
              {showStimulus ? (
                <>
                  <ChevronUp className="w-4 h-4" />
                  <span>Sembunyikan Stimulus</span>
                </>
              ) : (
                <>
                  <ChevronDown className="w-4 h-4" />
                  <span>Tampilkan Stimulus</span>
                </>
              )}
            </button>
          </div>

          {showStimulus && currentStimulus && <StimulusCard stimulus={currentStimulus} />}

          {/* Question Input Surface */}
          <div className="bg-white border border-slate-200 rounded-lg p-5 sm:p-6 space-y-5">
            <div className="space-y-2">
              <p className="text-[15px] sm:text-base font-medium text-slate-900 leading-relaxed">
                {currentQuestion.prompt}
              </p>
              {currentQuestion.type === 'pg_kompleks' && (
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 pt-1">
                  <span className="font-semibold text-blue-900">{currentQuestion.instruction}</span>
                  <span className="font-mono tabular-nums font-semibold">
                    Terpilih: {Array.isArray(currentAnswer) ? currentAnswer.length : 0} / 3 opsi
                  </span>
                </div>
              )}
            </div>

            {/* Pilihan Ganda */}
            {currentQuestion.type === 'pg' && (
              <div className="space-y-2.5" role="radiogroup" aria-label={`Opsi soal ${currentQuestion.number}`}>
                {shuffledOptions.map(({ option: opt, displayLetter }) => {
                  const isSelected = currentAnswer === opt.letter;
                  return (
                    <button
                      key={opt.letter}
                      type="button"
                      onClick={() => updateAnswer(currentQuestion.number, opt.letter)}
                      className={`w-full text-left px-4 py-3 rounded-lg border flex items-start gap-3.5 transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-blue-50/90 border-[#0F2A56] text-slate-900'
                          : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-800'
                      }`}
                    >
                      <span
                        className={`w-7 h-7 rounded-md font-mono font-bold text-xs flex items-center justify-center shrink-0 mt-0.5 border ${
                          isSelected
                            ? 'bg-[#0F2A56] border-[#0F2A56] text-white'
                            : 'bg-slate-50 border-slate-300 text-slate-700'
                        }`}
                      >
                        {displayLetter}
                      </span>
                      <span className="text-sm sm:text-[15px] leading-relaxed">{opt.text}</span>
                    </button>
                  );
                })}
              </div>
            )}

            {/* Pilihan Ganda Kompleks */}
            {currentQuestion.type === 'pg_kompleks' && (
              <div className="space-y-2.5">
                {shuffledOptions.map(({ option: opt, displayLetter }) => {
                  const selectedArr = Array.isArray(currentAnswer) ? (currentAnswer as OptionLetter[]) : [];
                  const isSelected = selectedArr.includes(opt.letter);
                  return (
                    <button
                      key={opt.letter}
                      type="button"
                      onClick={() => handlePGKToggle(opt.letter)}
                      className={`w-full text-left px-4 py-3 rounded-lg border flex items-start gap-3.5 transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-blue-50/90 border-[#0F2A56] text-slate-900'
                          : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-800'
                      }`}
                    >
                      <span
                        className={`w-7 h-7 rounded-md font-mono font-bold text-xs flex items-center justify-center shrink-0 mt-0.5 border ${
                          isSelected
                            ? 'bg-[#0F2A56] border-[#0F2A56] text-white'
                            : 'bg-slate-50 border-slate-300 text-slate-700'
                        }`}
                      >
                        {isSelected ? <Check className="w-4 h-4" /> : displayLetter}
                      </span>
                      <span className="text-sm sm:text-[15px] leading-relaxed">
                        <strong className="font-mono mr-1.5">{displayLetter}.</strong>
                        {opt.text}
                      </span>
                    </button>
                  );
                })}
                {pgkNotice && (
                  <p className="text-xs font-medium text-amber-800 bg-amber-50 border border-amber-200 rounded-md px-3 py-2">
                    {pgkNotice}
                  </p>
                )}
              </div>
            )}

            {/* Benar–Salah */}
            {currentQuestion.type === 'benar_salah' && (
              <div className="overflow-x-auto border border-slate-200 rounded-lg">
                <table className="w-full text-sm border-collapse">
                  <thead>
                    <tr className="bg-[#0F2A56] text-white text-xs font-semibold">
                      <th className="px-3 py-2.5 text-center w-12">No</th>
                      <th className="px-4 py-2.5 text-left">Pernyataan</th>
                      <th className="px-3 py-2.5 text-center w-24">Benar</th>
                      <th className="px-3 py-2.5 text-center w-24">Salah</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {currentQuestion.statements.map((st) => {
                      const val =
                        currentAnswer &&
                        typeof currentAnswer === 'object' &&
                        !Array.isArray(currentAnswer)
                          ? (currentAnswer as Partial<Record<1 | 2 | 3, TrueFalseValue>>)[st.index]
                          : undefined;
                      return (
                        <tr key={st.index} className="even:bg-slate-50/60">
                          <td className="px-3 py-3 text-center font-mono font-semibold text-slate-600">
                            {st.index}
                          </td>
                          <td className="px-4 py-3 text-slate-800 leading-relaxed">{st.text}</td>
                          <td className="px-3 py-3 text-center">
                            <button
                              type="button"
                              onClick={() => handleBSToggle(st.index, 'B')}
                              aria-label={`Pernyataan ${st.index} Benar`}
                              className={`w-16 py-2 text-xs font-semibold rounded border transition-colors cursor-pointer ${
                                val === 'B'
                                  ? 'bg-[#0F2A56] border-[#0F2A56] text-white'
                                  : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-100'
                              }`}
                            >
                              Benar
                            </button>
                          </td>
                          <td className="px-3 py-3 text-center">
                            <button
                              type="button"
                              onClick={() => handleBSToggle(st.index, 'S')}
                              aria-label={`Pernyataan ${st.index} Salah`}
                              className={`w-16 py-2 text-xs font-semibold rounded border transition-colors cursor-pointer ${
                                val === 'S'
                                  ? 'bg-[#0F2A56] border-[#0F2A56] text-white'
                                  : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-100'
                              }`}
                            >
                              Salah
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}

            {/* Menjodohkan */}
            {currentQuestion.type === 'menjodohkan' && (
              <div className="space-y-4">
                {currentQuestion.instruction && (
                  <p className="text-xs font-semibold text-blue-900 bg-blue-50/70 border border-blue-200 rounded-md px-3.5 py-2">
                    {currentQuestion.instruction}
                  </p>
                )}

                <div className="bg-slate-50 border border-slate-200 rounded-lg p-3.5 space-y-2">
                  <p className="text-xs font-bold text-[#0F2A56] uppercase tracking-wide">
                    Pilihan Jawaban Kolom B
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {shuffledOptions.map(({ option: opt, displayLetter }) => (
                      <div
                        key={opt.letter}
                        className="bg-white border border-slate-200 rounded-md px-3 py-2 text-xs sm:text-sm text-slate-800 flex items-start gap-2"
                      >
                        <span className="font-mono font-bold text-[#0F2A56] shrink-0">
                          {displayLetter}.
                        </span>
                        <span>{opt.text}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="overflow-x-auto border border-slate-200 rounded-lg">
                  <table className="w-full text-sm border-collapse">
                    <thead>
                      <tr className="bg-[#0F2A56] text-white text-xs font-semibold">
                        <th className="px-3 py-2.5 text-center w-12">No</th>
                        <th className="px-4 py-2.5 text-left">Kolom A (Pernyataan)</th>
                        <th className="px-4 py-2.5 text-left min-w-[230px]">Pasangan Kolom B</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {currentQuestion.leftItems.map((item) => {
                        const selectedVal =
                          currentAnswer &&
                          typeof currentAnswer === 'object' &&
                          !Array.isArray(currentAnswer)
                            ? ((currentAnswer as Partial<Record<1 | 2 | 3, OptionLetter>>)[item.index] ?? '')
                            : '';
                        return (
                          <tr key={item.index} className="even:bg-slate-50/60">
                            <td className="px-3 py-3 text-center font-mono font-semibold text-slate-600">
                              {item.index}
                            </td>
                            <td className="px-4 py-3 text-slate-800 leading-relaxed">{item.text}</td>
                            <td className="px-4 py-3">
                              <select
                                aria-label={`Pasangan untuk pernyataan ${item.index}`}
                                value={selectedVal}
                                onChange={(e) =>
                                  handleMatchSelect(item.index, e.target.value as OptionLetter | '')
                                }
                                className={`w-full px-3 py-2 text-xs sm:text-sm rounded-md border focus:outline-none focus:ring-2 focus:ring-blue-900/20 focus:border-[#0F2A56] cursor-pointer ${
                                  selectedVal
                                    ? 'bg-blue-50/80 border-[#0F2A56] font-semibold text-slate-900'
                                    : 'bg-white border-slate-300 text-slate-600'
                                }`}
                              >
                                <option value="">— Pilih Pasangan Kolom B —</option>
                                {shuffledOptions.map(({ option: opt, displayLetter }) => (
                                  <option key={opt.letter} value={opt.letter}>
                                    {displayLetter}. {opt.text}
                                  </option>
                                ))}
                              </select>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Isian Singkat */}
            {currentQuestion.type === 'isian_singkat' && (
              <div className="space-y-3">
                <div className="flex items-center rounded-lg border border-slate-300 bg-white overflow-hidden focus-within:ring-2 focus-within:ring-blue-900/20 focus-within:border-[#0F2A56]">
                  {currentQuestion.inputPrefix && (
                    <span className="px-4 py-3 bg-slate-100 border-r border-slate-300 text-sm font-mono font-bold text-slate-700 shrink-0">
                      {currentQuestion.inputPrefix}
                    </span>
                  )}
                  <input
                    type="text"
                    aria-label={`Jawaban isian singkat soal ${currentQuestion.number}`}
                    value={typeof currentAnswer === 'string' ? currentAnswer : ''}
                    onChange={(e) => updateAnswer(currentQuestion.number, e.target.value)}
                    onCopy={(e) => {
                      e.preventDefault();
                      triggerProtectionNotice('Salin (copy) teks dinonaktifkan selama ujian.');
                    }}
                    onCut={(e) => {
                      e.preventDefault();
                      triggerProtectionNotice('Potong (cut) teks dinonaktifkan selama ujian.');
                    }}
                    onPaste={(e) => {
                      e.preventDefault();
                      triggerProtectionNotice('Tempel (paste) dinonaktifkan. Ketik jawaban langsung.');
                    }}
                    onDrop={(e) => e.preventDefault()}
                    onContextMenu={(e) => {
                      e.preventDefault();
                      triggerProtectionNotice('Klik kanan dinonaktifkan selama ujian berlangsung.');
                    }}
                    placeholder={
                      currentQuestion.placeholder || 'Ketik jawaban singkat dan tepat...'
                    }
                    autoComplete="off"
                    className="w-full px-4 py-3 text-sm sm:text-base font-mono font-semibold text-slate-900 bg-white focus:outline-none select-text"
                  />
                </div>
                <div className="flex justify-between text-xs text-slate-500 font-mono tabular-nums">
                  <span>Auto-tersimpan di browser</span>
                  <span>
                    {typeof currentAnswer === 'string' ? currentAnswer.trim().length : 0} karakter
                  </span>
                </div>
              </div>
            )}

            {/* Uraian */}
            {currentQuestion.type === 'uraian' && (
              <div className="space-y-3">
                <div className="bg-slate-50 border border-slate-200 rounded-md p-3.5 text-xs text-slate-600 space-y-1">
                  <p className="font-semibold text-slate-800">
                    Panduan Aspek Penilaian Rubrik (Total {currentQuestion.maxScore} Poin):
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 list-disc pl-4">
                    {currentQuestion.rubric.map((r) => (
                      <li key={r.id}>
                        {r.aspectName} (maks {r.maxScore})
                      </li>
                    ))}
                  </ul>
                </div>
                <textarea
                  rows={8}
                  value={typeof currentAnswer === 'string' ? currentAnswer : ''}
                  onChange={(e) => updateAnswer(currentQuestion.number, e.target.value)}
                  onCopy={(e) => {
                    e.preventDefault();
                    triggerProtectionNotice('Salin (copy) teks dinonaktifkan selama ujian.');
                  }}
                  onCut={(e) => {
                    e.preventDefault();
                    triggerProtectionNotice('Potong (cut) teks dinonaktifkan selama ujian.');
                  }}
                  onPaste={(e) => {
                    e.preventDefault();
                    triggerProtectionNotice('Tempel (paste) dinonaktifkan pada jawaban uraian. Ketik jawaban langsung.');
                  }}
                  onDrop={(e) => e.preventDefault()}
                  onContextMenu={(e) => {
                    e.preventDefault();
                    triggerProtectionNotice('Klik kanan dinonaktifkan selama ujian berlangsung.');
                  }}
                  placeholder="Tuliskan langkah-langkah penyelesaian lengkap beserta alasan/perhitungan dan kesimpulan akhir dengan satuan..."
                  className="w-full p-4 text-sm sm:text-[15px] text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-900/20 focus:border-[#0F2A56] leading-relaxed select-text"
                />
                <div className="flex justify-between text-xs text-slate-500 font-mono tabular-nums">
                  <span>Auto-tersimpan di browser</span>
                  <span>
                    {typeof currentAnswer === 'string' ? currentAnswer.trim().length : 0} karakter
                  </span>
                </div>
              </div>
            )}

            {/* Bottom Question Controls */}
            <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  disabled={session.currentQuestionIndex === 0}
                  onClick={() => goToIndex(session.currentQuestionIndex - 1)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold text-slate-700 bg-white border border-slate-300 rounded-md hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Sebelumnya</span>
                </button>

                <button
                  type="button"
                  onClick={toggleDoubtful}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-md border transition-colors cursor-pointer ${
                    isDoubtful
                      ? 'bg-amber-500 border-amber-600 text-white'
                      : 'bg-amber-50 border-amber-300 text-amber-900 hover:bg-amber-100'
                  }`}
                >
                  <Flag className="w-4 h-4" />
                  <span>{isDoubtful ? 'Ditandai Ragu-Ragu' : 'Ragu-Ragu'}</span>
                </button>

                <button
                  type="button"
                  onClick={clearCurrentAnswer}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-600 hover:text-red-700 border border-slate-200 rounded-md hover:border-red-200 transition-colors cursor-pointer"
                >
                  <Eraser className="w-3.5 h-3.5" />
                  <span>Kosongkan</span>
                </button>
              </div>

              {session.currentQuestionIndex < questions.length - 1 ? (
                <button
                  type="button"
                  onClick={() => goToIndex(session.currentQuestionIndex + 1)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#0F2A56] hover:bg-blue-900 rounded-md transition-colors cursor-pointer"
                >
                  <span>Simpan & Lanjutkan</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={openConfirmModal}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-md transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Tinjau &amp; Selesai</span>
                </button>
              )}
            </div>
          </div>
        </section>

        {/* Right: CATASN Question Navigation Grid */}
        <aside className="lg:col-span-4 bg-white border border-slate-200 rounded-lg p-5 space-y-4 lg:sticky lg:top-22">
          <div className="flex items-center justify-between border-b border-slate-200 pb-3">
            <h2 className="text-sm font-display font-bold text-slate-900">
              Navigasi Soal ({questions.length} Nomor)
            </h2>
            <span className="text-xs font-mono tabular-nums font-semibold text-[#0F2A56]">
              {stats.complete}/{questions.length} Selesai
            </span>
          </div>

          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-md text-xs font-medium">
            {(
              [
                { id: 'all', label: 'Semua' },
                { id: 'unanswered', label: `Belum (${stats.empty + stats.incomplete})` },
                { id: 'doubtful', label: `Ragu (${stats.doubtful})` },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setNavFilter(tab.id)}
                className={`flex-1 py-1.5 px-2 rounded transition-colors whitespace-nowrap cursor-pointer ${
                  navFilter === tab.id
                    ? 'bg-white text-slate-900 shadow-xs font-semibold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-5 gap-2">
            {filteredQuestions.map((q) => {
              const foundIdx = questions.findIndex((item) => item.number === q.number);
              const idx = foundIdx >= 0 ? foundIdx : q.number - 1;
              const isCurrent = idx === session.currentQuestionIndex;
              const completeness = getAnswerCompleteness(q, session.answers[q.number]);
              const doubtful = session.doubtfulNumbers.includes(q.number);

              let cellStyle = 'bg-white border-red-300 text-red-800 hover:bg-red-50';
              if (doubtful) {
                cellStyle = 'bg-amber-400 border-amber-500 text-amber-950 hover:bg-amber-500';
              } else if (completeness === 'complete') {
                cellStyle = 'bg-emerald-700 border-emerald-800 text-white hover:bg-emerald-800';
              } else if (completeness === 'incomplete') {
                cellStyle = 'bg-amber-50 border-amber-400 text-amber-900 hover:bg-amber-100';
              }

              return (
                <button
                  key={q.number}
                  type="button"
                  onClick={() => goToIndex(idx)}
                  className={`h-10 rounded-md border font-mono text-xs font-bold tabular-nums flex items-center justify-center relative transition-transform cursor-pointer ${cellStyle} ${
                    isCurrent ? 'ring-2 ring-offset-1 ring-[#0F2A56]' : ''
                  }`}
                  aria-label={`Soal nomor ${q.number}`}
                >
                  {q.number}
                  {q.type === 'uraian' && (
                    <span className="absolute top-0.5 right-1 text-[8px] font-sans opacity-80">U</span>
                  )}
                </button>
              );
            })}
          </div>

          {filteredQuestions.length === 0 && (
            <p className="text-xs text-slate-500 text-center py-4">
              Tidak ada nomor soal pada filter ini.
            </p>
          )}

          <div className="pt-3 border-t border-slate-200 grid grid-cols-2 gap-2.5 text-xs text-slate-600">
            <div className="flex items-center gap-2">
              <span className="w-4 h-4 rounded bg-emerald-700 border border-emerald-800 shrink-0" />
              <span>Terjawab ({stats.complete})</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-4 h-4 rounded bg-amber-400 border border-amber-500 shrink-0" />
              <span>Ragu-Ragu ({stats.doubtful})</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-4 h-4 rounded bg-amber-50 border border-amber-400 shrink-0" />
              <span>Belum Lengkap ({stats.incomplete})</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-4 h-4 rounded bg-white border border-red-300 shrink-0" />
              <span>Belum Dijawab ({stats.empty})</span>
            </div>
          </div>
        </aside>
      </div>

      {/* Finish Exam Confirmation Modal */}
      {showConfirmModal && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/60 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="finish-modal-title"
        >
          <form
            onSubmit={handleConfirmFinishSubmit}
            className="bg-white border border-slate-200 rounded-lg max-w-md w-full p-6 space-y-5 shadow-xl"
          >
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-6 h-6 text-amber-600 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <h3 id="finish-modal-title" className="text-lg font-display font-bold text-slate-900">
                  Konfirmasi Selesai Ujian
                </h3>
                <p className="text-sm text-slate-600">
                  Setelah dikumpulkan, jawaban tidak dapat diubah lagi dan sistem akan langsung menghitung skor akhir.
                </p>
              </div>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-md p-4 grid grid-cols-2 gap-3 text-xs">
              <div>
                <span className="text-slate-500">Terjawab Lengkap</span>
                <p className="text-base font-mono font-bold text-emerald-700 tabular-nums">
                  {stats.complete} / {questions.length}
                </p>
              </div>
              <div>
                <span className="text-slate-500">Ditandai Ragu-Ragu</span>
                <p className="text-base font-mono font-bold text-amber-700 tabular-nums">
                  {stats.doubtful}
                </p>
              </div>
              <div>
                <span className="text-slate-500">Belum Lengkap</span>
                <p className="text-base font-mono font-bold text-amber-700 tabular-nums">
                  {stats.incomplete}
                </p>
              </div>
              <div>
                <span className="text-slate-500">Masih Kosong</span>
                <p className="text-base font-mono font-bold text-red-700 tabular-nums">
                  {stats.empty}
                </p>
              </div>
            </div>

            {(stats.incomplete > 0 || stats.empty > 0) && (
              <p className="text-xs text-amber-900 bg-amber-50 border border-amber-200 rounded-md px-3 py-2">
                Masih terdapat soal belum lengkap atau kosong. Untuk Pilihan Ganda Kompleks, pastikan memilih tepat 3 opsi.
              </p>
            )}

            {requireFinishToken && (
              <div className="bg-blue-50/80 border border-blue-200 rounded-md p-3.5 space-y-2">
                <label
                  htmlFor="finish-exam-token-input"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F2A56]"
                >
                  <KeyRound className="w-3.5 h-3.5" />
                  <span>Masukkan Token Selesai Ujian (Dari Guru / Pengawas)</span>
                </label>
                <input
                  id="finish-exam-token-input"
                  type="text"
                  maxLength={6}
                  autoFocus
                  value={finishTokenInput}
                  onChange={(e) => {
                    setFinishTokenError(null);
                    setFinishTokenInput(
                      e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, '')
                    );
                  }}
                  placeholder="6 KARAKTER TOKEN"
                  autoComplete="off"
                  spellCheck={false}
                  className="w-full px-3 py-2 text-sm font-mono font-bold tracking-[0.22em] uppercase bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-900/20 focus:border-[#0F2A56] select-text"
                />
                <p className="text-[11px] text-slate-600 leading-snug">
                  Ketik token aktif terbaru yang diberikan oleh Guru / Pengawas untuk mengonfirmasi pengumpulan jawaban.
                </p>
              </div>
            )}

            {finishTokenError && (
              <div
                role="alert"
                className="flex items-start gap-2 text-xs font-medium text-red-700 bg-red-50 border border-red-200 rounded-md px-3 py-2"
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{finishTokenError}</span>
              </div>
            )}

            <div className="flex items-center justify-end gap-3 pt-1">
              <button
                type="button"
                disabled={verifyingFinishToken}
                onClick={() => {
                  setShowConfirmModal(false);
                  setFinishTokenError(null);
                }}
                className="px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-md hover:bg-slate-50 cursor-pointer disabled:opacity-50"
              >
                Periksa Kembali
              </button>
              <button
                type="submit"
                disabled={verifyingFinishToken || (requireFinishToken && finishTokenInput.trim().length < 6)}
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-[#0F2A56] hover:bg-blue-900 disabled:bg-slate-300 disabled:text-slate-600 disabled:cursor-not-allowed rounded-md cursor-pointer"
              >
                {verifyingFinishToken && <Loader2 className="w-4 h-4 animate-spin" />}
                <span>
                  {verifyingFinishToken ? 'Memverifikasi Token...' : 'Kumpulkan & Nilai Sekarang'}
                </span>
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Grading Overlay */}
      {isSubmitting && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/70 flex items-center justify-center p-4"
          role="status"
          aria-live="assertive"
        >
          <div className="bg-white border border-slate-200 rounded-lg max-w-sm w-full p-6 text-center space-y-4 shadow-xl">
            <Loader2 className="w-10 h-10 text-[#0F2A56] animate-spin mx-auto" />
            <div className="space-y-1">
              <h3 className="text-base font-display font-bold text-slate-900">
                Memproses Penilaian Otomatis
              </h3>
              <p className="text-sm text-slate-600">{gradingStageText}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
