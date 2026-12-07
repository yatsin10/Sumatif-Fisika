import { useCallback, useEffect, useRef, useState } from 'react';
import { AdminView } from './components/AdminView';
import { DashboardView } from './components/DashboardView';
import { ExamRoomView } from './components/ExamRoomView';
import { TopNav } from './components/TopNav';
import { EXAM_METADATA, getExamDurationSeconds } from './data/examData';
import {
  CustomPackPayload,
  SUBJECT_LIST,
  getExamPack,
  normalizeExamGrade,
  normalizeExamSubject,
  setCustomExamPacks,
} from './data/examPacks';
import {
  ActiveExamSession,
  AppRoute,
  EssayGradingResult,
  ExamAttempt,
  ExamGrade,
  ExamSubject,
  ParticipantProfile,
} from './types/exam';
import {
  calculateAttemptTotals,
  getAnswerCompleteness,
  normalizeAttemptWithCurrentRubric,
} from './utils/scoring';
import {
  deleteAttemptFromHistory,
  getOrCreateDeviceId,
  loadActiveSession,
  loadAttemptHistory,
  loadProfile,
  saveActiveSession,
  saveAttemptToHistory,
  saveProfile,
} from './utils/storage';

async function requestEssayGrading(
  answers: ActiveExamSession['answers'],
  examGrade: ExamGrade,
  examSubject: ExamSubject
): Promise<Record<number, EssayGradingResult>> {
  const pack = getExamPack(examGrade, examSubject);
  const essays = pack.essayNumbers.map((num) => ({
    questionNumber: num,
    answer: typeof answers[num] === 'string' ? (answers[num] as string) : '',
  }));

  const response = await fetch('/api/grade-essays', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ examSubject: pack.subjectId, examGrade: pack.grade, essays }),
  });

  const rawText = await response.text();
  let data: {
    results?: Record<number, EssayGradingResult>;
    error?: string;
  } = {};

  if (rawText) {
    try {
      data = JSON.parse(rawText);
    } catch {
      throw new Error(`Server penilaian AI mengembalikan respons non-JSON (HTTP ${response.status}).`);
    }
  }

  if (!response.ok || !data.results) {
    throw new Error(data.error || `Gagal menilai soal uraian (HTTP ${response.status}).`);
  }

  return data.results;
}

async function syncSubmissionToServer(
  attempt: ExamAttempt
): Promise<{ ok: boolean; error?: string }> {
  const sendOnce = async (): Promise<{ ok: boolean; error?: string }> => {
    try {
      const res = await fetch('/api/submissions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(attempt),
        cache: 'no-store',
      });
      if (res.ok) {
        return { ok: true };
      }
      const rawText = await res.text().catch(() => '');
      let serverMsg = `HTTP ${res.status}`;
      if (rawText) {
        try {
          const parsed = JSON.parse(rawText) as { error?: string };
          if (parsed?.error) serverMsg = parsed.error;
        } catch {
          // Keep HTTP status fallback
        }
      }
      return { ok: false, error: serverMsg };
    } catch (err) {
      return {
        ok: false,
        error: err instanceof Error ? err.message : 'Gagal terhubung ke server.',
      };
    }
  };

  const first = await sendOnce();
  if (first.ok) return first;
  await new Promise((resolve) => window.setTimeout(resolve, 1000));
  return sendOnce();
}

interface HeartbeatResult {
  kicked: boolean;
  takenOver?: boolean;
  reason?: string;
  resumeCode?: string;
  syncToken?: string;
  startedAt?: number;
  deadlineAt?: number;
  shuffleSeed?: string;
  failedStatus?: number;
}

function buildHeartbeatPayload(session: ActiveExamSession): string {
  const pack = getExamPack(session.examGrade, session.examSubject);
  const answeredCount = pack.questions.filter(
    (q) => getAnswerCompleteness(q, session.answers[q.number]) === 'complete'
  ).length;
  const currentQuestionNumber = pack.questions[session.currentQuestionIndex]?.number ?? 1;

  return JSON.stringify({
    action: 'heartbeat',
    sessionId: session.sessionId,
    deviceId: session.deviceId,
    shuffleSeed: session.shuffleSeed,
    syncToken: session.syncToken,
    examSubject: pack.subjectId,
    examGrade: pack.grade,
    profile: session.profile,
    startedAt: session.startedAt,
    deadlineAt: session.deadlineAt,
    currentQuestionIndex: session.currentQuestionIndex,
    currentQuestionNumber,
    answeredCount,
    doubtfulCount: session.doubtfulNumbers.length,
    answers: session.answers,
    doubtfulNumbers: session.doubtfulNumbers,
  });
}

async function sendSessionHeartbeat(
  session: ActiveExamSession,
  keepalive = false
): Promise<HeartbeatResult> {
  try {
    const body = buildHeartbeatPayload(session);
    const useKeepalive = keepalive && body.length < 58_000;

    const res = await fetch('/api/sessions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body,
      keepalive: useKeepalive,
      cache: 'no-store',
    });
    if (!res.ok) return { kicked: false, failedStatus: res.status };
    const data = (await res.json()) as {
      kicked?: boolean;
      takenOver?: boolean;
      reason?: string;
      resumeCode?: string;
      syncToken?: string;
      startedAt?: number;
      deadlineAt?: number;
      shuffleSeed?: string;
    };
    return {
      kicked: Boolean(data.kicked),
      takenOver: Boolean(data.takenOver),
      reason: data.reason,
      resumeCode: typeof data.resumeCode === 'string' ? data.resumeCode : undefined,
      syncToken: typeof data.syncToken === 'string' ? data.syncToken : undefined,
      startedAt: typeof data.startedAt === 'number' ? data.startedAt : undefined,
      deadlineAt: typeof data.deadlineAt === 'number' ? data.deadlineAt : undefined,
      shuffleSeed: typeof data.shuffleSeed === 'string' ? data.shuffleSeed : undefined,
    };
  } catch {
    return { kicked: false };
  }
}

async function notifySessionFinish(sessionId: string, syncToken?: string): Promise<void> {
  try {
    await fetch('/api/sessions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'finish', sessionId, syncToken }),
    });
  } catch {
    // Best-effort cleanup
  }
}

export default function App() {
  const [route, setRoute] = useState<AppRoute>('dashboard');
  const [profile, setProfile] = useState<ParticipantProfile>(() => loadProfile());
  const [activeSession, setActiveSession] = useState<ActiveExamSession | null>(() =>
    loadActiveSession()
  );
  const [selectedSubject, setSelectedSubject] = useState<ExamSubject>(() => {
    const savedSess = loadActiveSession();
    return normalizeExamSubject(savedSess?.examSubject);
  });
  const [selectedGrade, setSelectedGrade] = useState<ExamGrade>(() => {
    const savedSess = loadActiveSession();
    if (savedSess?.examGrade) return normalizeExamGrade(savedSess.examGrade);
    const savedClass = loadProfile().className.trim().toUpperCase();
    if (savedClass.startsWith('XII')) return 'XII';
    if (savedClass.startsWith('X') && !savedClass.startsWith('XI')) return 'X';
    return 'XI';
  });
  const [packsRevision, setPacksRevision] = useState(0);
  const [attempts, setAttempts] = useState<ExamAttempt[]>(() =>
    loadAttemptHistory().map(normalizeAttemptWithCurrentRubric)
  );

  // ID perangkat unik per browser/device agar token wajib per device
  const [deviceId] = useState<string>(() => getOrCreateDeviceId());
  // Token Admin Guru hanya disimpan di memori React (tidak pernah di localStorage)
  const [adminToken, setAdminToken] = useState<string | null>(null);
  const [tokenPolicy, setTokenPolicy] = useState<{
    requireToken: boolean;
    protectedSubjects: ExamSubject[];
  }>(() => ({
    requireToken: true,
    protectedSubjects: SUBJECT_LIST.map((s) => s.id),
  }));
  // Kunci paket mapel:kelas yang sudah dibuka token untuk peserta saat ini (direset tiap mulai/selesai ujian)
  const [unlockedPackKeys, setUnlockedPackKeys] = useState<string[]>([]);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [gradingStageText, setGradingStageText] = useState('');
  const [kickedNotice, setKickedNotice] = useState<string | null>(null);
  const [submissionNotice, setSubmissionNotice] = useState<{
    studentName: string;
    serverSynced: boolean;
    syncError?: string;
  } | null>(null);

  const activeSessionRef = useRef<ActiveExamSession | null>(activeSession);
  activeSessionRef.current = activeSession;
  const heartbeatInFlightRef = useRef(false);
  const heartbeatQueuedRef = useRef(false);
  const heartbeatBackoffUntilRef = useRef(0);
  const autoRetriedIdsRef = useRef<Set<string>>(new Set());

  useEffect(() => {
    saveProfile(profile);
  }, [profile]);

  useEffect(() => {
    saveActiveSession(activeSession);
  }, [activeSession]);

  const handleSessionKicked = useCallback((reason?: string) => {
    setActiveSession(null);
    setIsSubmitting(false);
    setGradingStageText('');
    setSubmissionNotice(null);
    setKickedNotice(reason || 'Sesi ujian Anda telah dihentikan oleh Guru / Pengawas Admin.');
    setRoute('dashboard');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const syncActiveSessionNow = useCallback(
    async (expectedSessionId: string, force = false) => {
      if (!force && Date.now() < heartbeatBackoffUntilRef.current) {
        return;
      }
      if (heartbeatInFlightRef.current) {
        heartbeatQueuedRef.current = true;
        return;
      }
      const latest = activeSessionRef.current;
      if (!latest || latest.sessionId !== expectedSessionId) return;

      heartbeatInFlightRef.current = true;
      heartbeatQueuedRef.current = false;
      try {
        const res = await sendSessionHeartbeat(latest);
        if (res.failedStatus && (res.failedStatus === 403 || res.failedStatus === 429 || res.failedStatus >= 500)) {
          heartbeatBackoffUntilRef.current = Date.now() + 60_000;
          heartbeatQueuedRef.current = false;
          return;
        }
        heartbeatBackoffUntilRef.current = 0;

        const current = activeSessionRef.current;
        if (!current || current.sessionId !== expectedSessionId) return;

        if (res.kicked || res.takenOver) {
          handleSessionKicked(res.reason);
          return;
        }

        const needsMetaUpdate =
          (res.resumeCode && current.resumeCode !== res.resumeCode) ||
          (res.syncToken && current.syncToken !== res.syncToken) ||
          (res.shuffleSeed && current.shuffleSeed !== res.shuffleSeed) ||
          (typeof res.deadlineAt === 'number' && current.deadlineAt !== res.deadlineAt) ||
          (typeof res.startedAt === 'number' && current.startedAt !== res.startedAt);

        if (needsMetaUpdate) {
          const merged: ActiveExamSession = {
            ...current,
            resumeCode: res.resumeCode || current.resumeCode,
            syncToken: res.syncToken || current.syncToken,
            shuffleSeed: res.shuffleSeed || current.shuffleSeed,
            startedAt: typeof res.startedAt === 'number' ? res.startedAt : current.startedAt,
            deadlineAt: typeof res.deadlineAt === 'number' ? res.deadlineAt : current.deadlineAt,
          };
          activeSessionRef.current = merged;
          saveActiveSession(merged);
          setActiveSession((prev) =>
            prev && prev.sessionId === expectedSessionId
              ? {
                  ...prev,
                  resumeCode: merged.resumeCode,
                  syncToken: merged.syncToken,
                  shuffleSeed: merged.shuffleSeed,
                  startedAt: merged.startedAt,
                  deadlineAt: merged.deadlineAt,
                }
              : prev
          );
        }
      } finally {
        heartbeatInFlightRef.current = false;
        if (
          heartbeatQueuedRef.current &&
          activeSessionRef.current?.sessionId === expectedSessionId
        ) {
          heartbeatQueuedRef.current = false;
          void syncActiveSessionNow(expectedSessionId);
        }
      }
    },
    [handleSessionKicked]
  );

  // Periodic heartbeat & exit/reconnect flush while an exam session is active
  useEffect(() => {
    const currentId = activeSession?.sessionId;
    if (!currentId) return;

    void syncActiveSessionNow(currentId, true);
    const intervalId = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        void syncActiveSessionNow(currentId);
      }
    }, 30000);

    const flushOnLeave = () => {
      const latest = activeSessionRef.current;
      if (!latest || latest.sessionId !== currentId) return;
      saveActiveSession(latest);
      if (latest.syncToken && Date.now() >= heartbeatBackoffUntilRef.current) {
        void sendSessionHeartbeat(latest, true);
      }
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'hidden') {
        flushOnLeave();
      } else if (document.visibilityState === 'visible') {
        void syncActiveSessionNow(currentId);
      }
    };

    const handleOnline = () => {
      void syncActiveSessionNow(currentId, true);
    };

    window.addEventListener('pagehide', flushOnLeave);
    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('online', handleOnline);

    return () => {
      window.clearInterval(intervalId);
      window.removeEventListener('pagehide', flushOnLeave);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('online', handleOnline);
    };
  }, [activeSession?.sessionId, syncActiveSessionNow]);

  // Throttled answer backup update when answers or doubtful flags change (immediate flush still fires on page exit)
  useEffect(() => {
    const currentId = activeSession?.sessionId;
    if (!currentId) return;
    const timeoutId = window.setTimeout(() => {
      void syncActiveSessionNow(currentId);
    }, 5000);
    return () => window.clearTimeout(timeoutId);
  }, [
    activeSession?.sessionId,
    activeSession?.answers,
    activeSession?.doubtfulNumbers,
    syncActiveSessionNow,
  ]);

  // Automatically retry syncing any locally-saved unsynced attempts to server
  useEffect(() => {
    const pending = attempts.filter(
      (a) => !a.serverSynced && !autoRetriedIdsRef.current.has(a.attemptId)
    );
    if (pending.length === 0) return;

    let cancelled = false;
    (async () => {
      for (const att of pending) {
        autoRetriedIdsRef.current.add(att.attemptId);
        const res = await syncSubmissionToServer(att);
        if (!cancelled && res.ok) {
          const updated = { ...att, serverSynced: true };
          const nextHistory = saveAttemptToHistory(updated);
          setAttempts(nextHistory);
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [attempts]);

  const refreshCustomPacks = useCallback(async () => {
    try {
      const res = await fetch('/api/packs', { cache: 'no-store' });
      if (!res.ok) return;
      const data = (await res.json()) as { packs?: CustomPackPayload[] };
      if (Array.isArray(data.packs)) {
        setCustomExamPacks(data.packs);
        setPacksRevision((v) => v + 1);
      }
    } catch {
      // Non-blocking fallback to built-in packs
    }
  }, []);

  const refreshTokenPolicy = useCallback(async () => {
    try {
      const res = await fetch('/api/tokens?mode=policy', { cache: 'no-store' });
      if (!res.ok) return;
      const data = (await res.json()) as {
        requireToken?: boolean;
        protectedSubjects?: ExamSubject[];
      };
      if (typeof data.requireToken === 'boolean' && Array.isArray(data.protectedSubjects)) {
        setTokenPolicy({
          requireToken: data.requireToken,
          protectedSubjects: data.protectedSubjects.map((s) => normalizeExamSubject(s)),
        });
      }
    } catch {
      // Keep default/current token policy on transient network failure
    }
  }, []);

  useEffect(() => {
    refreshCustomPacks();
    refreshTokenPolicy();
  }, [refreshCustomPacks, refreshTokenPolicy]);

  const isSessionAuthorized = useCallback(
    (sess: ActiveExamSession | null): boolean => {
      if (!sess) return false;
      const subj = normalizeExamSubject(sess.examSubject);
      const isProtected =
        tokenPolicy.requireToken && tokenPolicy.protectedSubjects.includes(subj);
      if (!isProtected) return true;
      return Boolean(sess.tokenVerified && sess.deviceId === deviceId);
    },
    [deviceId, tokenPolicy]
  );

  const handleSubjectUnlocked = useCallback((subjectId: ExamSubject, grade: ExamGrade) => {
    const key = `${subjectId}:${grade}`;
    setUnlockedPackKeys((prev) => (prev.includes(key) ? prev : [...prev, key]));
  }, []);

  const handleUpdateSession = useCallback((next: ActiveExamSession) => {
    setActiveSession(next);
  }, []);

  const handleStartExam = useCallback(
    (confirmedProfile: ParticipantProfile, grade: ExamGrade, subject: ExamSubject) => {
      const pack = getExamPack(grade, subject);
      if (!pack.available) return;

      setProfile(confirmedProfile);
      setSelectedGrade(pack.grade);
      setSelectedSubject(pack.subjectId);
      setKickedNotice(null);
      setSubmissionNotice(null);
      // Reset token unlock setelah dipakai agar siswa berikutnya wajib memasukkan token lagi
      setUnlockedPackKeys([]);
      const now = Date.now();
      const newSession: ActiveExamSession = {
        sessionId: `ses_${now}_${Math.random().toString(36).slice(2, 7)}`,
        examSubject: pack.subjectId,
        examGrade: pack.grade,
        deviceId,
        shuffleSeed: deviceId,
        tokenVerified: true,
        tokenVerifiedAt: now,
        profile: confirmedProfile,
        startedAt: now,
        deadlineAt: now + getExamDurationSeconds(pack.subjectId) * 1000,
        currentQuestionIndex: 0,
        answers: {},
        doubtfulNumbers: [],
      };
      setActiveSession(newSession);
      setRoute('exam');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [deviceId]
  );

  const handleRestoreServerSession = useCallback(
    (restored: ActiveExamSession) => {
      const grade = normalizeExamGrade(restored.examGrade);
      const subject = normalizeExamSubject(restored.examSubject);
      const normalized: ActiveExamSession = {
        ...restored,
        examGrade: grade,
        examSubject: subject,
        deviceId,
        shuffleSeed: restored.shuffleSeed || restored.deviceId || deviceId,
        tokenVerified: true,
        tokenVerifiedAt: restored.tokenVerifiedAt || Date.now(),
        answers: restored.answers || {},
        doubtfulNumbers: Array.isArray(restored.doubtfulNumbers) ? restored.doubtfulNumbers : [],
      };
      setProfile(normalized.profile);
      setSelectedGrade(grade);
      setSelectedSubject(subject);
      setKickedNotice(null);
      setSubmissionNotice(null);
      setUnlockedPackKeys([]);
      activeSessionRef.current = normalized;
      saveActiveSession(normalized);
      setActiveSession(normalized);
      setRoute('exam');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [deviceId]
  );

  const handleResumeExam = useCallback(() => {
    if (!activeSession) return;
    if (!isSessionAuthorized(activeSession)) {
      setKickedNotice(
        'Sesi ujian ini belum terverifikasi token pada perangkat ini. Gunakan fitur "Lanjutkan Sesi Terputus" dengan token aktif dari Guru Pengawas.'
      );
      setActiveSession(null);
      setUnlockedPackKeys([]);
      setRoute('dashboard');
      return;
    }
    setRoute('exam');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeSession, isSessionAuthorized]);

  const handleDiscardSession = useCallback(() => {
    if (activeSession?.sessionId) {
      void notifySessionFinish(activeSession.sessionId, activeSession.syncToken);
    }
    setActiveSession(null);
    setUnlockedPackKeys([]);
  }, [activeSession?.sessionId, activeSession?.syncToken]);

  const handleFinishExam = useCallback(
    async (autoSubmitted: boolean) => {
      if (!activeSession || isSubmitting) return;
      setIsSubmitting(true);
      setGradingStageText('Memproses pengiriman jawaban dan memeriksa kelengkapan uraian...');

      const examGrade = normalizeExamGrade(activeSession.examGrade);
      const examSubject = normalizeExamSubject(activeSession.examSubject);
      const pack = getExamPack(examGrade, examSubject);
      const essayNumbers = pack.essayNumbers;

      const submittedAt = Date.now();
      const maxDurationSeconds = getExamDurationSeconds(examSubject);
      const durationSeconds = Math.min(
        maxDurationSeconds,
        Math.max(1, Math.round((submittedAt - activeSession.startedAt) / 1000))
      );

      let essayEvaluations: Record<number, EssayGradingResult> = {};
      let essayStatus: ExamAttempt['essayStatus'] = 'completed';
      let essayError: string | undefined;

      const hasAnyEssayText = essayNumbers.some((num) => {
        const val = activeSession.answers[num];
        return typeof val === 'string' && val.trim().length > 0;
      });

      if (hasAnyEssayText) {
        setGradingStageText(
          `Menilai ${essayNumbers.length} soal uraian ${pack.label} (No. ${essayNumbers.join(', ')}) untuk rekapitulasi Guru...`
        );
      }

      if (essayNumbers.length > 0) {
        try {
          essayEvaluations = await requestEssayGrading(
            activeSession.answers,
            examGrade,
            examSubject
          );
        } catch (err) {
          essayStatus = 'partial_error';
          essayError =
            err instanceof Error
              ? err.message
              : 'Gagal menghubungi server penilaian AI untuk soal uraian.';
          for (const num of essayNumbers) {
            const raw = activeSession.answers[num];
            const isBlank = typeof raw !== 'string' || raw.trim().length === 0;
            const qMax = pack.questions.find((q) => q.number === num)?.maxScore || 8;
            essayEvaluations[num] = {
              questionNumber: num,
              totalScore: 0,
              maxScore: qMax,
              aspects: [],
              overallFeedback: isBlank
                ? 'Jawaban kosong.'
                : 'Menunggu penilaian ulang karena terjadi gangguan koneksi.',
              gradedBy: isBlank ? 'blank' : 'error',
              errorMessage: isBlank ? undefined : essayError,
            };
          }
        }
      }

      const totals = calculateAttemptTotals(
        activeSession.answers,
        essayEvaluations,
        examGrade,
        examSubject
      );

      const newAttempt: ExamAttempt = {
        attemptId: `att_${submittedAt}_${Math.random().toString(36).slice(2, 7)}`,
        examSubject,
        examGrade,
        profile: activeSession.profile,
        startedAt: activeSession.startedAt,
        submittedAt,
        durationSeconds,
        autoSubmitted,
        answers: activeSession.answers,
        doubtfulNumbers: activeSession.doubtfulNumbers,
        objectiveScore: totals.objectiveScore,
        essayScore: totals.essayScore,
        totalScore: totals.totalScore,
        essayStatus,
        essayError,
        essayEvaluations,
        questionDetails: totals.questionDetails,
      };

      setGradingStageText('Mengirim hasil ujian ke rekapitulasi server Guru...');
      const syncRes = await syncSubmissionToServer(newAttempt);
      await notifySessionFinish(activeSession.sessionId, activeSession.syncToken);

      const finalAttempt: ExamAttempt = { ...newAttempt, serverSynced: syncRes.ok };
      const nextHistory = saveAttemptToHistory(finalAttempt);
      setAttempts(nextHistory);
      setSubmissionNotice({
        studentName: finalAttempt.profile.name,
        serverSynced: syncRes.ok,
        syncError: syncRes.error,
      });
      setActiveSession(null);
      setUnlockedPackKeys([]);
      setIsSubmitting(false);
      setGradingStageText('');
      setRoute('dashboard');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [activeSession, isSubmitting]
  );

  const handleResendToServer = useCallback(
    async (attemptId: string) => {
      const target = attempts.find((a) => a.attemptId === attemptId);
      if (!target) return;
      const syncRes = await syncSubmissionToServer(target);
      const updated = { ...target, serverSynced: syncRes.ok };
      const nextHistory = saveAttemptToHistory(updated);
      setAttempts(nextHistory);
      setSubmissionNotice({
        studentName: target.profile.name,
        serverSynced: syncRes.ok,
        syncError: syncRes.error,
      });
    },
    [attempts]
  );

  const handleDeleteAttempt = useCallback((attemptId: string) => {
    const next = deleteAttemptFromHistory(attemptId);
    setAttempts(next);
  }, []);

  const handleTopNavStartOrResume = useCallback(() => {
    if (activeSession && isSessionAuthorized(activeSession)) {
      setRoute('exam');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setRoute('dashboard');
      window.setTimeout(() => {
        document.getElementById('participant-name')?.focus();
      }, 60);
    }
  }, [activeSession, isSessionAuthorized]);

  if (route === 'exam' && activeSession && isSessionAuthorized(activeSession)) {
    const activeSubj = normalizeExamSubject(activeSession.examSubject);
    const requireFinishToken =
      tokenPolicy.requireToken && tokenPolicy.protectedSubjects.includes(activeSubj);
    return (
      <ExamRoomView
        session={activeSession}
        onUpdateSession={handleUpdateSession}
        onFinishExam={handleFinishExam}
        onExitToDashboard={() => setRoute('dashboard')}
        isSubmitting={isSubmitting}
        gradingStageText={gradingStageText}
        requireFinishToken={requireFinishToken}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#F4F6FA] flex flex-col">
      <TopNav
        currentRoute={route}
        onNavigate={(nextRoute) => {
          if (nextRoute === 'exam' && (!activeSession || !isSessionAuthorized(activeSession))) return;
          setRoute(nextRoute);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        hasActiveSession={!!activeSession && isSessionAuthorized(activeSession)}
        onStartOrResume={handleTopNavStartOrResume}
      />

      <div className="flex-1">
        {route === 'dashboard' && (
          <DashboardView
            profile={profile}
            onUpdateProfile={setProfile}
            selectedSubject={selectedSubject}
            onSelectSubject={setSelectedSubject}
            selectedGrade={selectedGrade}
            onSelectGrade={setSelectedGrade}
            packsRevision={packsRevision}
            activeSession={activeSession}
            attempts={attempts}
            onStartExam={handleStartExam}
            onResumeExam={handleResumeExam}
            onRestoreServerSession={handleRestoreServerSession}
            onDiscardSession={handleDiscardSession}
            onResendToServer={handleResendToServer}
            onDeleteAttempt={handleDeleteAttempt}
            kickedNotice={kickedNotice}
            onDismissKickedNotice={() => setKickedNotice(null)}
            submissionNotice={submissionNotice}
            onDismissSubmissionNotice={() => setSubmissionNotice(null)}
            tokenPolicy={tokenPolicy}
            deviceId={deviceId}
            unlockedPackKeys={unlockedPackKeys}
            onSubjectUnlocked={handleSubjectUnlocked}
          />
        )}

        {route === 'admin' && (
          <AdminView
            adminToken={adminToken}
            onSetAdminToken={setAdminToken}
            packsRevision={packsRevision}
            onPacksUpdated={refreshCustomPacks}
            onTokenPolicyUpdated={refreshTokenPolicy}
          />
        )}
      </div>

      <footer className="border-t border-slate-200 bg-white py-4 px-4 sm:px-6 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>
            Simulasi CATASN · {EXAM_METADATA.title} Multi-Mata Pelajaran ({EXAM_METADATA.durationMinutes} Menit · Matematika {EXAM_METADATA.mathDurationMinutes} Menit)
          </span>
          <span>
            {EXAM_METADATA.school} · Tahun Pelajaran {EXAM_METADATA.academicYear}
          </span>
        </div>
      </footer>
    </div>
  );
}
