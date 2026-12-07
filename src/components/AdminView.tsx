import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Activity,
  AlertCircle,
  ArrowLeft,
  BarChart3,
  BookOpen,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Download,
  Eye,
  EyeOff,
  FileCheck2,
  FileSpreadsheet,
  HelpCircle,
  KeyRound,
  Loader2,
  Lock,
  LogOut,
  RefreshCw,
  RotateCcw,
  Search,
  ShieldCheck,
  Trash2,
  Upload,
  UserX,
  Users,
} from 'lucide-react';
import { PASSING_GRADE_SCORE } from '../data/examData';
import {
  SUBJECT_LIST,
  getExamPack,
  getSubjectMeta,
  normalizeExamGrade,
  normalizeExamSubject,
} from '../data/examPacks';
import { ActiveSessionServerRecord, ExamAttempt, ExamGrade, ExamSubject } from '../types/exam';
import {
  calculateAttemptTotals,
  computeDeepAnalytics,
  formatClassLabel,
  formatDurationHMS,
  formatDurationReadable,
  getPackDisplayMaxScore,
  getPackRawMaxScore,
  normalizeAttemptWithCurrentRubric,
  normalizeClassKey,
} from '../utils/scoring';
import { exportStudentExcel, safeExcelText } from '../utils/excelExport';
import { AnalyticsView } from './AnalyticsView';
import { ExcelExportModal } from './ExcelExportModal';
import { QuestionBankManager } from './QuestionBankManager';
import { ReviewView } from './ReviewView';
import { TokenManager } from './TokenManager';

interface AdminStatus {
  hasEnvPassword: boolean;
  isClaimed: boolean;
  authenticated: boolean;
  storageMode: 'kv' | 'file' | 'ephemeral';
}

interface AdminViewProps {
  adminToken: string | null;
  onSetAdminToken: (token: string | null) => void;
  packsRevision?: number;
  onPacksUpdated?: () => Promise<void>;
  onTokenPolicyUpdated?: () => Promise<void> | void;
}

type AdminTab = 'active_users' | 'students' | 'item_analysis' | 'question_bank' | 'tokens';
type SortMode = 'newest' | 'highest' | 'lowest' | 'name';

async function safeParseJsonResponse<T>(
  res: Response
): Promise<{ data: T | null; nonJsonError: string | null }> {
  const rawText = await res.text();
  if (!rawText) {
    return { data: null, nonJsonError: `Server mengembalikan respons kosong (HTTP ${res.status}).` };
  }
  try {
    return { data: JSON.parse(rawText) as T, nonJsonError: null };
  } catch {
    return {
      data: null,
      nonJsonError: `Server mengembalikan respons non-JSON (HTTP ${res.status}). Pastikan endpoint /api berjalan dan vercel.json terbaru sudah ter-deploy.`,
    };
  }
}

export const AdminView: React.FC<AdminViewProps> = ({
  adminToken,
  onSetAdminToken,
  packsRevision,
  onPacksUpdated,
  onTokenPolicyUpdated,
}) => {
  const [status, setStatus] = useState<AdminStatus | null>(null);
  const [loadingStatus, setLoadingStatus] = useState(true);
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [submittingAuth, setSubmittingAuth] = useState(false);

  const [submissions, setSubmissions] = useState<ExamAttempt[]>([]);
  const [loadingSubmissions, setLoadingSubmissions] = useState(false);
  const [dataError, setDataError] = useState<string | null>(null);

  const [activeSessions, setActiveSessions] = useState<ActiveSessionServerRecord[]>([]);
  const [sessionsServerTime, setSessionsServerTime] = useState<number>(() => Date.now());
  const [loadingSessions, setLoadingSessions] = useState(false);
  const [kickTarget, setKickTarget] = useState<ActiveSessionServerRecord | null>(null);
  const [kickReasonInput, setKickReasonInput] = useState(
    'Sesi ujian dihentikan oleh Pengawas / Guru Admin.'
  );
  const [kickingSession, setKickingSession] = useState(false);

  const [adminTab, setAdminTab] = useState<AdminTab>('active_users');
  const [searchQuery, setSearchQuery] = useState('');
  const [classFilter, setClassFilter] = useState('all');
  const [subjectFilter, setSubjectFilter] = useState<'all' | ExamSubject>('all');
  const [gradeFilter, setGradeFilter] = useState<'all' | ExamGrade>('all');
  const [analysisSubject, setAnalysisSubject] = useState<ExamSubject>('matematika');
  const [analysisGrade, setAnalysisGrade] = useState<ExamGrade>('XI');
  const [statusFilter, setStatusFilter] = useState<'all' | 'passed' | 'failed'>('all');
  const [sortMode, setSortMode] = useState<SortMode>('newest');

  const [inspectStudent, setInspectStudent] = useState<{
    attempt: ExamAttempt;
    mode: 'review' | 'analytics';
  } | null>(null);

  const [showVercelGuide, setShowVercelGuide] = useState(false);
  const [showExcelModal, setShowExcelModal] = useState(false);
  const [exportingStudentId, setExportingStudentId] = useState<string | null>(null);
  const [importNotice, setImportNotice] = useState<string | null>(null);
  const [isRetryingEssays, setIsRetryingEssays] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const fetchActiveSessions = useCallback(
    async (tokenOverride?: string | null, silent = false) => {
      const activeToken = tokenOverride !== undefined ? tokenOverride : adminToken;
      if (!activeToken) return;
      if (!silent) setLoadingSessions(true);
      try {
        const res = await fetch('/api/sessions', {
          headers: { Authorization: `Bearer ${activeToken}` },
          cache: 'no-store',
        });
        const { data } = await safeParseJsonResponse<{
          sessions?: ActiveSessionServerRecord[];
          serverTime?: number;
        }>(res);
        if (res.ok && data && Array.isArray(data.sessions)) {
          setActiveSessions(data.sessions);
          setSessionsServerTime(data.serverTime ?? Date.now());
        }
      } catch {
        // Silent polling failure
      } finally {
        if (!silent) setLoadingSessions(false);
      }
    },
    [adminToken]
  );

  const fetchSubmissionsOnly = useCallback(
    async (tokenOverride?: string | null, silent = false) => {
      const activeToken = tokenOverride !== undefined ? tokenOverride : adminToken;
      if (!activeToken) return;
      if (!silent) setLoadingSubmissions(true);
      try {
        const subRes = await fetch('/api/submissions', {
          headers: { Authorization: `Bearer ${activeToken}` },
          cache: 'no-store',
        });
        const { data: subData, nonJsonError: subNonJson } = await safeParseJsonResponse<{
          submissions?: ExamAttempt[];
          error?: string;
        }>(subRes);
        if (subRes.ok && subData && Array.isArray(subData.submissions)) {
          setSubmissions(subData.submissions.map(normalizeAttemptWithCurrentRubric));
          if (!silent) setDataError(null);
        } else if (!silent) {
          setDataError(
            subNonJson || subData?.error || `Gagal memuat daftar hasil siswa (HTTP ${subRes.status}).`
          );
        }
      } catch {
        if (!silent) {
          setDataError('Gagal menghubungi server saat memuat rekapitulasi siswa.');
        }
      } finally {
        if (!silent) setLoadingSubmissions(false);
      }
    },
    [adminToken]
  );

  const fetchStatusAndData = useCallback(
    async (tokenOverride?: string | null) => {
      const activeToken = tokenOverride !== undefined ? tokenOverride : adminToken;
      setLoadingStatus(true);
      setAuthError(null);
      try {
        const res = await fetch('/api/admin', {
          headers: activeToken ? { Authorization: `Bearer ${activeToken}` } : {},
          cache: 'no-store',
        });
        const { data, nonJsonError } = await safeParseJsonResponse<
          AdminStatus & { error?: string }
        >(res);

        if (nonJsonError || !data) {
          setAuthError(nonJsonError || `Gagal memeriksa status admin (HTTP ${res.status}).`);
          return;
        }
        if (!res.ok) {
          setAuthError(data.error || `Gagal memeriksa status admin (HTTP ${res.status}).`);
          return;
        }

        setStatus(data);

        if (activeToken && !data.authenticated) {
          onSetAdminToken(null);
        }

        if (activeToken && data.authenticated) {
          setLoadingSubmissions(true);
          setDataError(null);
          const [subRes] = await Promise.all([
            fetch('/api/submissions', {
              headers: { Authorization: `Bearer ${activeToken}` },
              cache: 'no-store',
            }),
            fetchActiveSessions(activeToken),
          ]);
          const { data: subData, nonJsonError: subNonJson } = await safeParseJsonResponse<{
            submissions?: ExamAttempt[];
            error?: string;
          }>(subRes);

          if (subNonJson || !subData) {
            setDataError(subNonJson || `Gagal memuat daftar hasil siswa (HTTP ${subRes.status}).`);
          } else if (!subRes.ok) {
            setDataError(subData.error || 'Gagal memuat daftar hasil siswa.');
          } else {
            setSubmissions(
              Array.isArray(subData.submissions)
                ? subData.submissions.map(normalizeAttemptWithCurrentRubric)
                : []
            );
          }
          setLoadingSubmissions(false);
        }
      } catch (err) {
        const msg = err instanceof Error ? err.message : '';
        setAuthError(
          msg ? `Tidak dapat terhubung ke server Admin (${msg}).` : 'Tidak dapat terhubung ke server Admin.'
        );
      } finally {
        setLoadingStatus(false);
      }
    },
    [adminToken, fetchActiveSessions, onSetAdminToken]
  );

  const [copiedResumeId, setCopiedResumeId] = useState<string | null>(null);
  const [unkickingId, setUnkickingId] = useState<string | null>(null);

  useEffect(() => {
    fetchStatusAndData();
  }, [fetchStatusAndData]);

  // Auto-poll live active participants & submissions every 25 seconds while tab is visible (paused on KV 403 error)
  useEffect(() => {
    if (!adminToken || !status?.authenticated || inspectStudent) return;
    if (dataError && /\b(403|401|kuota)\b/i.test(dataError)) return;
    const timer = window.setInterval(() => {
      if (document.visibilityState !== 'visible') return;
      fetchActiveSessions(adminToken, true);
      fetchSubmissionsOnly(adminToken, true);
    }, 25000);
    return () => window.clearInterval(timer);
  }, [adminToken, status?.authenticated, inspectStudent, dataError, fetchActiveSessions, fetchSubmissionsOnly]);

  const handleConfirmKick = async () => {
    if (!adminToken || !kickTarget) return;
    setKickingSession(true);
    try {
      const res = await fetch('/api/sessions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify({
          action: 'kick',
          sessionId: kickTarget.sessionId,
          reason: kickReasonInput.trim() || 'Sesi ujian dihentikan oleh Pengawas / Guru Admin.',
        }),
      });
      const { data, nonJsonError } = await safeParseJsonResponse<{
        sessions?: ActiveSessionServerRecord[];
        serverTime?: number;
        error?: string;
      }>(res);
      if (nonJsonError || !data || !res.ok) {
        setDataError(data?.error || nonJsonError || 'Gagal mengeluarkan peserta.');
      } else {
        if (Array.isArray(data.sessions)) {
          setActiveSessions(data.sessions);
          setSessionsServerTime(data.serverTime ?? Date.now());
        }
        setImportNotice(`Peserta ${kickTarget.profile.name} berhasil dikeluarkan dari ujian.`);
        setKickTarget(null);
      }
    } catch {
      setDataError('Gagal menghubungi server saat mengeluarkan peserta.');
    } finally {
      setKickingSession(false);
    }
  };

  const handleRemoveSession = async (sessionId: string) => {
    if (!adminToken) return;
    try {
      const res = await fetch('/api/sessions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify({ action: 'remove', sessionId }),
      });
      const { data } = await safeParseJsonResponse<{
        sessions?: ActiveSessionServerRecord[];
        serverTime?: number;
      }>(res);
      if (res.ok && data && Array.isArray(data.sessions)) {
        setActiveSessions(data.sessions);
        setSessionsServerTime(data.serverTime ?? Date.now());
      }
    } catch {
      // Ignore transient error
    }
  };

  const handleUnkickSession = async (sess: ActiveSessionServerRecord) => {
    if (!adminToken) return;
    setUnkickingId(sess.sessionId);
    try {
      const res = await fetch('/api/sessions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify({ action: 'unkick', sessionId: sess.sessionId }),
      });
      const { data, nonJsonError } = await safeParseJsonResponse<{
        sessions?: ActiveSessionServerRecord[];
        serverTime?: number;
        error?: string;
      }>(res);
      if (nonJsonError || !data || !res.ok) {
        setDataError(data?.error || nonJsonError || 'Gagal mengizinkan peserta melanjutkan sesi.');
      } else if (Array.isArray(data.sessions)) {
        setActiveSessions(data.sessions);
        setSessionsServerTime(data.serverTime ?? Date.now());
        setImportNotice(
          `Peserta ${sess.profile.name} diizinkan melanjutkan ujian${sess.resumeCode ? ` dengan Kode Lanjut ${sess.resumeCode}` : ''}.`
        );
      }
    } catch {
      setDataError('Gagal menghubungi server saat membuka kembali sesi peserta.');
    } finally {
      setUnkickingId(null);
    }
  };

  const handleCopyResumeCode = (sessionId: string, code: string) => {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      void navigator.clipboard.writeText(code);
    }
    setCopiedResumeId(sessionId);
    window.setTimeout(() => {
      setCopiedResumeId((prev) => (prev === sessionId ? null : prev));
    }, 1800);
  };

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    const isFirstRunSetup = status && !status.hasEnvPassword && !status.isClaimed;

    if (isFirstRunSetup) {
      if (password.trim().length < 6) {
        setAuthError('Kata sandi minimal 6 karakter.');
        return;
      }
      if (password !== confirmPassword) {
        setAuthError('Konfirmasi kata sandi tidak cocok.');
        return;
      }
    } else if (!password) {
      setAuthError('Masukkan kata sandi admin guru.');
      return;
    }

    setSubmittingAuth(true);
    try {
      const res = await fetch('/api/admin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: isFirstRunSetup ? 'setup' : 'login',
          password,
        }),
      });
      const { data, nonJsonError } = await safeParseJsonResponse<{
        token?: string;
        error?: string;
      }>(res);
      if (nonJsonError || !data) {
        setAuthError(nonJsonError || `Gagal memproses login admin (HTTP ${res.status}).`);
        return;
      }
      if (!res.ok || !data.token) {
        setAuthError(data.error || `Autentikasi gagal (HTTP ${res.status}).`);
        return;
      }
      setPassword('');
      setConfirmPassword('');
      onSetAdminToken(data.token);
      await fetchStatusAndData(data.token);
    } catch (err) {
      const msg = err instanceof Error ? err.message : '';
      setAuthError(
        msg
          ? `Gagal menghubungi server autentikasi (${msg}).`
          : 'Gagal menghubungi server autentikasi.'
      );
    } finally {
      setSubmittingAuth(false);
    }
  };

  const handleDeleteSubmission = async (attemptId: string, studentName: string) => {
    if (!adminToken) return;
    try {
      const res = await fetch(`/api/submissions?attemptId=${encodeURIComponent(attemptId)}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${adminToken}` },
      });
      const { data, nonJsonError } = await safeParseJsonResponse<{
        submissions?: ExamAttempt[];
        error?: string;
      }>(res);
      if (nonJsonError || !data) {
        setDataError(nonJsonError || `Gagal menghapus data siswa (HTTP ${res.status}).`);
        return;
      }
      if (res.ok && Array.isArray(data.submissions)) {
        setSubmissions(data.submissions.map(normalizeAttemptWithCurrentRubric));
        if (inspectStudent?.attempt.attemptId === attemptId) {
          setInspectStudent(null);
        }
        setImportNotice(`Data ujian milik ${studentName} berhasil dihapus.`);
      } else {
        setDataError(data.error || 'Gagal menghapus data siswa.');
      }
    } catch {
      setDataError('Gagal menghubungi server saat menghapus data.');
    }
  };

  const handleBatchImportJson = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    let imported = 0;
    let failed = 0;

    for (const file of Array.from(files)) {
      try {
        const text = await file.text();
        const parsed = JSON.parse(text) as ExamAttempt;
        if (!parsed || !parsed.attemptId || !parsed.profile?.name) {
          failed++;
          continue;
        }
        const res = await fetch('/api/submissions', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(parsed),
        });
        if (res.ok) imported++;
        else failed++;
      } catch {
        failed++;
      }
    }

    if (fileInputRef.current) fileInputRef.current.value = '';
    setImportNotice(
      `Impor selesai: ${imported} berkas berhasil masuk${failed > 0 ? `, ${failed} berkas gagal/tidak valid` : ''}.`
    );
    await fetchStatusAndData();
  };

  const handleQuickExportStudentExcel = async (att: ExamAttempt) => {
    setExportingStudentId(att.attemptId);
    try {
      const filename = await exportStudentExcel(att);
      setImportNotice(`Berhasil mengunduh Excel milik ${att.profile.name} (${filename}).`);
    } catch (err) {
      setDataError(
        err instanceof Error ? err.message : 'Gagal mengunduh berkas Excel siswa.'
      );
    } finally {
      setExportingStudentId(null);
    }
  };

  const handleExportCsv = () => {
    const headers = [
      'No',
      'Nama Siswa',
      'No Absen',
      'Kelas',
      'Mata Pelajaran',
      'Paket Soal',
      'Waktu Selesai',
      'Durasi (detik)',
      'Skor PG',
      'Skor PGK',
      'Skor Benar-Salah',
      'Skor Uraian',
      'Skor Akhir',
      'Skor Maks',
      'Nilai Skala 100',
      'Status KKM',
    ];

    const rows = filteredSubmissions.map((att, idx) => {
      const analytics = computeDeepAnalytics(att);
      const getTypeScore = (k: 'pg' | 'pg_kompleks' | 'benar_salah' | 'uraian') =>
        analytics.byType.find((t) => t.key === k)?.score ?? 0;
      const displayMax = getPackDisplayMaxScore(att.examGrade, att.examSubject);
      const rawMax = getPackRawMaxScore(att.examGrade, att.examSubject);
      const scale100 =
        displayMax === 100
          ? att.totalScore
          : rawMax > 0
            ? Math.round((att.totalScore / rawMax) * 100)
            : att.totalScore;

      const cols = [
        idx + 1,
        safeExcelText(att.profile.name),
        safeExcelText(att.profile.studentNumber),
        safeExcelText(formatClassLabel(att.profile.className)),
        safeExcelText(getSubjectMeta(att.examSubject).name),
        `Kelas ${normalizeExamGrade(att.examGrade)}`,
        new Date(att.submittedAt).toLocaleString('id-ID'),
        att.durationSeconds,
        getTypeScore('pg'),
        getTypeScore('pg_kompleks'),
        getTypeScore('benar_salah'),
        getTypeScore('uraian'),
        att.totalScore,
        displayMax,
        scale100,
        att.totalScore >= PASSING_GRADE_SCORE ? 'Lulus KKM' : 'Belum Tuntas',
      ];
      return cols
        .map((c) => `"${String(c).replace(/"/g, '""')}"`)
        .join(',');
    });

    const csvContent = '\uFEFF' + [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    const subjSuffix = subjectFilter !== 'all' ? `_${subjectFilter}` : '';
    const classSuffix =
      classFilter !== 'all'
        ? `_Kelas_${classFilter.replace(/[^a-zA-Z0-9_-]/g, '_')}`
        : gradeFilter !== 'all'
          ? `_Soal_Kelas_${gradeFilter}`
          : '';
    link.download = `Rekap_Nilai_SAS${subjSuffix}${classSuffix}_${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleAdminRetryEssay = async (attemptId: string) => {
    const target = submissions.find((s) => s.attemptId === attemptId);
    if (!target) return;
    setIsRetryingEssays(true);
    try {
      const grade = normalizeExamGrade(target.examGrade);
      const examSubject = normalizeExamSubject(target.examSubject);
      const pack = getExamPack(grade, examSubject);
      const essays = pack.essayNumbers.map((num) => ({
        questionNumber: num,
        answer: typeof target.answers[num] === 'string' ? (target.answers[num] as string) : '',
      }));
      const res = await fetch('/api/grade-essays', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ examSubject, examGrade: grade, essays }),
      });
      const { data, nonJsonError } = await safeParseJsonResponse<{
        results?: Record<number, any>;
        error?: string;
      }>(res);
      if (nonJsonError || !data) {
        throw new Error(nonJsonError || `Gagal menilai ulang uraian (HTTP ${res.status}).`);
      }
      if (!res.ok || !data.results) {
        throw new Error(data.error || 'Gagal menilai ulang uraian.');
      }
      const totals = calculateAttemptTotals(target.answers, data.results, grade, examSubject);
      const updated: ExamAttempt = {
        ...target,
        examSubject,
        examGrade: grade,
        essayStatus: 'completed',
        essayError: undefined,
        essayEvaluations: data.results,
        objectiveScore: totals.objectiveScore,
        essayScore: totals.essayScore,
        totalScore: totals.totalScore,
        questionDetails: totals.questionDetails,
      };
      await fetch('/api/submissions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updated),
      });
      setInspectStudent((prev) => (prev ? { ...prev, attempt: updated } : null));
      await fetchStatusAndData();
    } catch (err) {
      setDataError(err instanceof Error ? err.message : 'Gagal menilai ulang uraian.');
    } finally {
      setIsRetryingEssays(false);
    }
  };

  // Group student-typed class names across submissions and active sessions
  const classGroups = useMemo(() => {
    const map = new Map<
      string,
      { key: string; label: string; submissionCount: number; activeCount: number; avgScore: number; sumScore: number }
    >();

    for (const s of submissions) {
      const key = normalizeClassKey(s.profile.className);
      const existing = map.get(key);
      if (existing) {
        existing.submissionCount += 1;
        existing.sumScore += s.totalScore;
        existing.avgScore = Math.round(existing.sumScore / existing.submissionCount);
      } else {
        map.set(key, {
          key,
          label: formatClassLabel(s.profile.className),
          submissionCount: 1,
          activeCount: 0,
          sumScore: s.totalScore,
          avgScore: s.totalScore,
        });
      }
    }

    for (const sess of activeSessions) {
      const key = normalizeClassKey(sess.profile.className);
      const existing = map.get(key);
      const isLive = sess.status === 'active' && sessionsServerTime - sess.lastSeenAt <= 75000;
      if (existing) {
        if (isLive) existing.activeCount += 1;
      } else {
        map.set(key, {
          key,
          label: formatClassLabel(sess.profile.className),
          submissionCount: 0,
          activeCount: isLive ? 1 : 0,
          sumScore: 0,
          avgScore: 0,
        });
      }
    }

    return Array.from(map.values()).sort((a, b) => a.label.localeCompare(b.label, 'id'));
  }, [submissions, activeSessions, sessionsServerTime]);

  const activeClassGroup = useMemo(
    () => classGroups.find((g) => g.key === classFilter) ?? null,
    [classGroups, classFilter]
  );

  // Scope submissions by selected typed class, subject, and exam grade
  const scopedSubmissions = useMemo(() => {
    return submissions.filter((s) => {
      if (classFilter !== 'all' && normalizeClassKey(s.profile.className) !== classFilter) {
        return false;
      }
      if (subjectFilter !== 'all' && normalizeExamSubject(s.examSubject) !== subjectFilter) {
        return false;
      }
      if (gradeFilter !== 'all' && normalizeExamGrade(s.examGrade) !== gradeFilter) {
        return false;
      }
      return true;
    });
  }, [submissions, classFilter, subjectFilter, gradeFilter]);

  const filteredActiveSessions = useMemo(() => {
    return activeSessions.filter((sess) => {
      if (classFilter !== 'all' && normalizeClassKey(sess.profile.className) !== classFilter) {
        return false;
      }
      if (subjectFilter !== 'all' && normalizeExamSubject(sess.examSubject) !== subjectFilter) {
        return false;
      }
      if (gradeFilter !== 'all' && normalizeExamGrade(sess.examGrade) !== gradeFilter) {
        return false;
      }
      return true;
    });
  }, [activeSessions, classFilter, subjectFilter, gradeFilter]);

  // Keep analysisSubject & analysisGrade aligned automatically when filters change
  useEffect(() => {
    if (subjectFilter !== 'all') {
      setAnalysisSubject(subjectFilter);
    }
    if (gradeFilter !== 'all') {
      setAnalysisGrade(gradeFilter);
    }
  }, [subjectFilter, gradeFilter]);

  const filteredSubmissions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = scopedSubmissions.filter((s) => {
      const passed = s.totalScore >= PASSING_GRADE_SCORE;
      if (statusFilter === 'passed' && !passed) return false;
      if (statusFilter === 'failed' && passed) return false;
      if (q) {
        const subjName = getSubjectMeta(s.examSubject).name;
        const hay = `${s.profile.name} ${s.profile.studentNumber} ${s.profile.className} ${subjName}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    return list.sort((a, b) => {
      if (sortMode === 'highest') return b.totalScore - a.totalScore;
      if (sortMode === 'lowest') return a.totalScore - b.totalScore;
      if (sortMode === 'name') return a.profile.name.localeCompare(b.profile.name, 'id');
      return b.submittedAt - a.submittedAt;
    });
  }, [scopedSubmissions, searchQuery, statusFilter, sortMode]);

  const classKpis = useMemo(() => {
    if (scopedSubmissions.length === 0) {
      return {
        count: 0,
        avg: 0,
        min: 0,
        max: 0,
        passRate: 0,
        passCount: 0,
      };
    }
    const scores = scopedSubmissions.map((s) => s.totalScore);
    const passCount = scores.filter((sc) => sc >= PASSING_GRADE_SCORE).length;
    return {
      count: scopedSubmissions.length,
      avg: Math.round(scores.reduce((a, b) => a + b, 0) / scores.length),
      min: Math.min(...scores),
      max: Math.max(...scores),
      passRate: Math.round((passCount / scores.length) * 100),
      passCount,
    };
  }, [scopedSubmissions]);

  const analysisPack = useMemo(
    () => getExamPack(analysisGrade, analysisSubject),
    [analysisGrade, analysisSubject, packsRevision]
  );
  const analysisSubmissions = useMemo(
    () =>
      scopedSubmissions.filter(
        (s) =>
          normalizeExamSubject(s.examSubject) === analysisPack.subjectId &&
          normalizeExamGrade(s.examGrade) === analysisPack.grade
      ),
    [scopedSubmissions, analysisPack.subjectId, analysisPack.grade]
  );

  const itemAnalysis = useMemo(() => {
    if (analysisSubmissions.length === 0 || !analysisPack.available) {
      return { questions: [], stimuli: [] };
    }

    const questions = analysisPack.questions
      .map((q) => {
        let sumScore = 0;
        let fullCount = 0;
        let partialCount = 0;
        let wrongCount = 0;
        for (const s of analysisSubmissions) {
          const d = s.questionDetails[q.number];
          if (!d) {
            wrongCount++;
            continue;
          }
          sumScore += d.score;
          if (d.status === 'correct') fullCount++;
          else if (d.status === 'partial') partialCount++;
          else wrongCount++;
        }
        const maxTotal = analysisSubmissions.length * q.maxScore;
        const masteryPct = maxTotal > 0 ? Math.round((sumScore / maxTotal) * 100) : 0;
        return {
          number: q.number,
          type: q.type,
          level: q.level,
          topic: q.topic,
          stimulusId: q.stimulusId,
          masteryPct,
          fullCount,
          partialCount,
          wrongCount,
        };
      })
      .sort((a, b) => a.masteryPct - b.masteryPct);

    const stimuli = analysisPack.stimuli.map((st) => {
      const qs = analysisPack.questions.filter((q) => q.stimulusId === st.id);
      let sum = 0;
      let max = 0;
      for (const s of analysisSubmissions) {
        for (const q of qs) {
          sum += s.questionDetails[q.number]?.score ?? 0;
          max += q.maxScore;
        }
      }
      return {
        id: st.id,
        title: st.title,
        range: st.questionRange,
        pct: max > 0 ? Math.round((sum / max) * 100) : 0,
      };
    });

    return { questions, stimuli };
  }, [analysisSubmissions, analysisPack]);

  if (loadingStatus) {
    return (
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-16 text-center">
        <Loader2 className="w-8 h-8 text-[#0F2A56] animate-spin mx-auto" />
        <p className="text-sm text-slate-600 mt-3">Memeriksa akses Panel Admin Guru...</p>
      </main>
    );
  }

  // Unauthenticated Gate (Login or First-Run Setup)
  if (!status?.authenticated || !adminToken) {
    const isFirstRunSetup = status && !status.hasEnvPassword && !status.isClaimed;
    return (
      <main className="max-w-lg mx-auto px-4 sm:px-6 py-12">
        <div className="bg-white border border-slate-200 rounded-lg p-6 sm:p-8 space-y-6">
          <div className="space-y-2 border-b border-slate-200 pb-4">
            <div className="flex items-center gap-2.5 text-[#0F2A56]">
              {isFirstRunSetup ? <KeyRound className="w-5 h-5" /> : <Lock className="w-5 h-5" />}
              <h1 className="text-xl font-display font-bold text-slate-900">
                {isFirstRunSetup ? 'Aktivasi Kata Sandi Guru' : 'Akses Khusus Admin Guru'}
              </h1>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {isFirstRunSetup
                ? 'Buat kata sandi khusus guru untuk pertama kali guna melindungi hasil ujian 40 siswa. Setelah dibuat, hanya guru yang mengetahui sandi ini yang dapat membuka rekap nilai.'
                : 'Masukkan kata sandi guru untuk melihat rekapitulasi nilai, detail jawaban per siswa, dan analisis kelas.'}
            </p>
          </div>

          <form onSubmit={handleAuthSubmit} className="space-y-4">
            <div>
              <label htmlFor="admin-pass" className="block text-xs font-semibold text-slate-700 mb-1.5">
                {isFirstRunSetup ? 'Kata Sandi Baru Guru (min. 6 karakter)' : 'Kata Sandi Guru'}
              </label>
              <div className="relative">
                <input
                  id="admin-pass"
                  type={showPass ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => {
                    setAuthError(null);
                    setPassword(e.target.value);
                  }}
                  placeholder="Masukkan kata sandi..."
                  className="w-full px-3.5 py-2.5 pr-10 text-sm bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-900/20 focus:border-[#0F2A56]"
                />
                <button
                  type="button"
                  onClick={() => setShowPass((v) => !v)}
                  aria-label={showPass ? 'Sembunyikan kata sandi' : 'Lihat kata sandi'}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 p-1 cursor-pointer"
                >
                  {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {isFirstRunSetup && (
              <div>
                <label htmlFor="admin-pass-confirm" className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Ulangi Kata Sandi Baru
                </label>
                <input
                  id="admin-pass-confirm"
                  type={showPass ? 'text' : 'password'}
                  value={confirmPassword}
                  onChange={(e) => {
                    setAuthError(null);
                    setConfirmPassword(e.target.value);
                  }}
                  placeholder="Ulangi kata sandi..."
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-900/20 focus:border-[#0F2A56]"
                />
              </div>
            )}

            {authError && (
              <div role="alert" className="flex items-start gap-2 text-xs font-medium text-red-700 bg-red-50 border border-red-200 rounded-md px-3 py-2.5 leading-relaxed">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <div className="space-y-1.5 flex-1">
                  <p>{authError}</p>
                  {!status && (
                    <button
                      type="button"
                      onClick={() => fetchStatusAndData()}
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-red-800 underline hover:text-red-950 cursor-pointer"
                    >
                      <RefreshCw className="w-3 h-3" />
                      <span>Coba periksa ulang koneksi</span>
                    </button>
                  )}
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={submittingAuth}
              className="w-full py-2.5 px-4 bg-[#0F2A56] hover:bg-blue-900 text-white text-sm font-semibold rounded-md flex items-center justify-center gap-2 transition-colors disabled:opacity-60 cursor-pointer"
            >
              {submittingAuth ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <ShieldCheck className="w-4 h-4" />
              )}
              <span>{isFirstRunSetup ? 'Simpan & Buka Panel Guru' : 'Masuk ke Panel Guru'}</span>
            </button>
          </form>

          {status && !status.hasEnvPassword && status.storageMode === 'ephemeral' && (
            <div className="bg-amber-50 border border-amber-200 rounded-md p-3 text-xs text-amber-900 leading-relaxed">
              <strong>Penting untuk Vercel:</strong> Variabel{' '}
              <code className="font-mono font-semibold">TEACHER_ADMIN_PASSWORD</code> dan Vercel KV belum terdeteksi. Tambahkan{' '}
              <code className="font-mono font-semibold">TEACHER_ADMIN_PASSWORD</code> di{' '}
              <strong>Vercel → Project Settings → Environment Variables</strong> lalu <strong>Redeploy</strong> agar sandi guru aktif konsisten di semua server Vercel.
            </div>
          )}

          <p className="text-xs text-slate-500 border-t border-slate-200 pt-3">
            Catatan deployment Vercel: Anda juga dapat menetapkan variabel lingkungan{' '}
            <code className="font-mono text-slate-700">TEACHER_ADMIN_PASSWORD</code> di dashboard Vercel agar sandi terkunci langsung dari server.
          </p>
        </div>
      </main>
    );
  }

  // Detail Student Inspector View
  if (inspectStudent) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 space-y-4">
        <div className="bg-white border border-slate-200 rounded-lg px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setInspectStudent(null)}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#0F2A56] hover:underline cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Kembali ke Rekapitulasi Siswa</span>
          </button>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              disabled={exportingStudentId === inspectStudent.attempt.attemptId}
              onClick={() => void handleQuickExportStudentExcel(inspectStudent.attempt)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-md cursor-pointer disabled:opacity-50"
            >
              {exportingStudentId === inspectStudent.attempt.attemptId ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <FileSpreadsheet className="w-3.5 h-3.5" />
              )}
              <span>Unduh Excel Siswa</span>
            </button>

            <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-md text-xs font-medium">
              <button
                type="button"
                onClick={() =>
                  setInspectStudent((prev) => (prev ? { ...prev, mode: 'review' } : null))
                }
                className={`px-3 py-1.5 rounded cursor-pointer ${
                  inspectStudent.mode === 'review'
                    ? 'bg-white text-slate-900 shadow-xs font-semibold'
                    : 'text-slate-600'
                }`}
              >
                Review{' '}
                {
                  getExamPack(inspectStudent.attempt.examGrade, inspectStudent.attempt.examSubject)
                    .questions.length
                }{' '}
                Jawaban
              </button>
              <button
                type="button"
                onClick={() =>
                  setInspectStudent((prev) => (prev ? { ...prev, mode: 'analytics' } : null))
                }
                className={`px-3 py-1.5 rounded cursor-pointer ${
                  inspectStudent.mode === 'analytics'
                    ? 'bg-white text-slate-900 shadow-xs font-semibold'
                    : 'text-slate-600'
                }`}
              >
                Analisis Mendalam Siswa
              </button>
            </div>
          </div>
        </div>

        {inspectStudent.mode === 'review' ? (
          <ReviewView
            attempts={[inspectStudent.attempt]}
            selectedAttemptId={inspectStudent.attempt.attemptId}
            onSelectAttempt={() => {}}
            onRetryEssayGrading={handleAdminRetryEssay}
            onOpenAnalytics={() =>
              setInspectStudent((prev) => (prev ? { ...prev, mode: 'analytics' } : null))
            }
            isRetryingEssays={isRetryingEssays}
          />
        ) : (
          <AnalyticsView
            attempts={[inspectStudent.attempt]}
            selectedAttemptId={inspectStudent.attempt.attemptId}
            onSelectAttempt={() => {}}
            onOpenReview={() =>
              setInspectStudent((prev) => (prev ? { ...prev, mode: 'review' } : null))
            }
          />
        )}
      </div>
    );
  }

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      {/* Header Bar */}
      <section className="bg-white border border-slate-200 rounded-lg p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-semibold text-blue-900">
            <ShieldCheck className="w-4 h-4" />
            <span>
              Panel Admin Guru ·{' '}
              {status.storageMode === 'kv'
                ? 'Database Cloud Vercel KV Terhubung'
                : status.storageMode === 'file'
                  ? 'Penyimpanan Server Lokal Aktif'
                  : 'Mode Serverless Sementara (Belum Ada KV)'}
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-display font-bold text-slate-900">
            Rekapitulasi Hasil Ujian Siswa (Per Kelas & Paket Soal)
          </h1>
          <p className="text-xs sm:text-sm text-slate-500">
            Jawaban dipisahkan otomatis berdasarkan kelas yang diketik siswa. Pantau peserta aktif, review jawaban, unduh Excel (.xlsx) per siswa atau per kelas sesuai mapel, dan analisis butir soal.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => fetchStatusAndData()}
            disabled={loadingSubmissions}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-300 rounded-md hover:bg-slate-50 cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loadingSubmissions ? 'animate-spin' : ''}`} />
            <span>Segarkan</span>
          </button>

          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept=".json,application/json"
            onChange={handleBatchImportJson}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-300 rounded-md hover:bg-slate-50 cursor-pointer"
          >
            <Upload className="w-3.5 h-3.5" />
            <span>Impor JSON Siswa</span>
          </button>

          <button
            type="button"
            disabled={submissions.length === 0}
            onClick={() => setShowExcelModal(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-md disabled:opacity-40 cursor-pointer"
          >
            <FileSpreadsheet className="w-3.5 h-3.5" />
            <span>Unduh Excel (.xlsx)</span>
          </button>

          <button
            type="button"
            disabled={filteredSubmissions.length === 0}
            onClick={handleExportCsv}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#0F2A56] hover:bg-blue-900 rounded-md disabled:opacity-40 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Ekspor CSV</span>
          </button>

          <button
            type="button"
            onClick={() => setShowVercelGuide(true)}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-[#0F2A56] bg-blue-50 hover:bg-blue-100 rounded-md cursor-pointer"
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Panduan Vercel</span>
          </button>

          <button
            type="button"
            onClick={() => onSetAdminToken(null)}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-red-700 bg-red-50 hover:bg-red-100 rounded-md cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Keluar</span>
          </button>
        </div>
      </section>

      {status.storageMode === 'ephemeral' && (
        <div className="bg-amber-50 border border-amber-300 rounded-lg p-4 text-xs sm:text-sm text-amber-950 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <strong>Perhatian Penyimpanan Vercel:</strong> Variabel{' '}
            <code className="font-mono">KV_REST_API_URL</code> &{' '}
            <code className="font-mono">KV_REST_API_TOKEN</code> belum terpasang. Hubungkan{' '}
            <strong>Upstash Redis / Vercel KV</strong> di dashboard Vercel agar data 40 siswa tersimpan permanen lintas perangkat.
          </div>
          <button
            type="button"
            onClick={() => setShowVercelGuide(true)}
            className="px-3 py-1.5 text-xs font-semibold bg-amber-900 text-white rounded shrink-0 cursor-pointer"
          >
            Lihat Cara Setup
          </button>
        </div>
      )}

      {importNotice && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg px-4 py-3 text-xs sm:text-sm text-blue-900 flex items-center justify-between gap-3">
          <span>{importNotice}</span>
          <button
            type="button"
            onClick={() => setImportNotice(null)}
            className="text-xs font-semibold underline cursor-pointer"
          >
            Tutup
          </button>
        </div>
      )}

      {dataError && (
        <div role="alert" className="bg-red-50 border border-red-200 rounded-lg px-4 py-3 text-xs sm:text-sm text-red-800">
          {dataError}
        </div>
      )}

      {/* Class Separation Folder Tabs (by typed className) */}
      <section
        aria-label="Pemisah folder kelas"
        className="bg-white border border-slate-200 rounded-lg p-4 sm:p-5 space-y-3"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-xs sm:text-sm font-display font-bold text-slate-900 uppercase tracking-wider">
              Pisahkan Jawaban Berdasarkan Kelas yang Diketik Siswa
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Pilih folder kelas untuk memisahkan rekap nilai, peserta aktif, dan analisis butir soal secara langsung.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <select
              aria-label="Filter mata pelajaran"
              value={subjectFilter}
              onChange={(e) => setSubjectFilter(e.target.value as 'all' | ExamSubject)}
              className="px-2.5 py-1.5 bg-white border border-slate-300 rounded-md text-slate-700 font-medium"
            >
              <option value="all">Semua Mata Pelajaran ({SUBJECT_LIST.length})</option>
              {SUBJECT_LIST.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>

            <select
              aria-label="Filter paket soal"
              value={gradeFilter}
              onChange={(e) => setGradeFilter(e.target.value as 'all' | ExamGrade)}
              className="px-2.5 py-1.5 bg-white border border-slate-300 rounded-md text-slate-700 font-medium"
            >
              <option value="all">Semua Tingkat Kelas</option>
              <option value="X">Kelas X</option>
              <option value="XI">Kelas XI</option>
              <option value="XII">Kelas XII</option>
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setClassFilter('all')}
            className={`px-3.5 py-2 rounded-md border text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
              classFilter === 'all'
                ? 'bg-[#0F2A56] border-[#0F2A56] text-white'
                : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
            }`}
          >
            Semua Kelas ({submissions.length})
          </button>

          {classGroups.map((grp) => {
            const isSelected = classFilter === grp.key;
            return (
              <button
                key={grp.key}
                type="button"
                onClick={() => setClassFilter(grp.key)}
                className={`px-3.5 py-2 rounded-md border text-xs sm:text-sm font-semibold transition-colors cursor-pointer inline-flex items-center gap-2 ${
                  isSelected
                    ? 'bg-[#0F2A56] border-[#0F2A56] text-white'
                    : 'bg-white border-slate-300 text-slate-800 hover:bg-slate-50'
                }`}
              >
                <span>Kelas {grp.label}</span>
                <span
                  className={`font-mono text-xs ${
                    isSelected ? 'text-blue-200' : 'text-slate-500'
                  }`}
                >
                  ({grp.submissionCount})
                </span>
                {grp.activeCount > 0 && (
                  <span
                    className={`w-2 h-2 rounded-full ${
                      isSelected ? 'bg-emerald-300' : 'bg-emerald-500'
                    }`}
                    title={`${grp.activeCount} sedang aktif`}
                  />
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* Class KPIs (scoped to selected class & grade) */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200 rounded-lg p-5">
          <p className="text-xs font-medium text-slate-500">
            {activeClassGroup ? `Mengumpulkan (Kelas ${activeClassGroup.label})` : 'Siswa Mengumpulkan'}
          </p>
          <p className="text-2xl font-display font-bold font-mono tabular-nums text-[#0F2A56] mt-1.5">
            {classKpis.count}
          </p>
          <p className="text-xs text-slate-500 mt-1">
            {activeClassGroup ? `Folder Kelas ${activeClassGroup.label}` : 'Total seluruh kelas terfilter'}
          </p>
        </div>
        <div className="bg-white border border-slate-200 rounded-lg p-5">
          <p className="text-xs font-medium text-slate-500">Rata-Rata Kelas</p>
          <p className="text-2xl font-display font-bold font-mono tabular-nums text-slate-900 mt-1.5">
            {classKpis.count > 0 ? classKpis.avg : '–'}
          </p>
          <p className="text-xs text-slate-500 mt-1">Skala maksimal 100</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-lg p-5">
          <p className="text-xs font-medium text-slate-500">Rentang Nilai</p>
          <p className="text-2xl font-display font-bold font-mono tabular-nums text-slate-900 mt-1.5">
            {classKpis.count > 0 ? `${classKpis.min}–${classKpis.max}` : '–'}
          </p>
          <p className="text-xs text-slate-500 mt-1">Terendah – Tertinggi</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-lg p-5">
          <p className="text-xs font-medium text-slate-500">Ketuntasan KKM ({PASSING_GRADE_SCORE})</p>
          <p className="text-2xl font-display font-bold font-mono tabular-nums text-emerald-700 mt-1.5">
            {classKpis.count > 0 ? `${classKpis.passRate}%` : '–'}
          </p>
          <p className="text-xs text-slate-500 mt-1">
            {classKpis.passCount} dari {classKpis.count} siswa lulus
          </p>
        </div>
      </section>

      {/* Segmented View Tabs */}
      <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-lg w-fit text-xs sm:text-sm font-medium">
        <button
          type="button"
          onClick={() => setAdminTab('active_users')}
          className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-md transition-colors cursor-pointer ${
            adminTab === 'active_users'
              ? 'bg-white text-[#0F2A56] shadow-xs font-semibold'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <Activity className="w-4 h-4" />
          <span>
            Peserta Aktif (
            {
              filteredActiveSessions.filter(
                (s) => s.status === 'active' && sessionsServerTime - s.lastSeenAt <= 75000
              ).length
            }
            )
          </span>
        </button>
        <button
          type="button"
          onClick={() => setAdminTab('students')}
          className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-md transition-colors cursor-pointer ${
            adminTab === 'students'
              ? 'bg-white text-[#0F2A56] shadow-xs font-semibold'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <Users className="w-4 h-4" />
          <span>Daftar Hasil Siswa ({scopedSubmissions.length})</span>
        </button>
        <button
          type="button"
          onClick={() => setAdminTab('item_analysis')}
          className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-md transition-colors cursor-pointer ${
            adminTab === 'item_analysis'
              ? 'bg-white text-[#0F2A56] shadow-xs font-semibold'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <BarChart3 className="w-4 h-4" />
          <span>Analisis Butir Soal</span>
        </button>
        <button
          type="button"
          onClick={() => setAdminTab('question_bank')}
          className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-md transition-colors cursor-pointer ${
            adminTab === 'question_bank'
              ? 'bg-white text-[#0F2A56] shadow-xs font-semibold'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <BookOpen className="w-4 h-4" />
          <span>Bank Soal Mapel (10)</span>
        </button>
        <button
          type="button"
          onClick={() => setAdminTab('tokens')}
          className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-md transition-colors cursor-pointer ${
            adminTab === 'tokens'
              ? 'bg-white text-[#0F2A56] shadow-xs font-semibold'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <KeyRound className="w-4 h-4" />
          <span>Token Ujian (15 Menit)</span>
        </button>
      </div>

      {adminTab === 'active_users' ? (
        <section className="bg-white border border-slate-200 rounded-lg overflow-hidden">
          <div className="p-4 sm:p-5 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-display font-bold text-slate-900">
                Pemantauan Peserta Ujian Aktif (Real-Time)
                {activeClassGroup ? ` — Kelas ${activeClassGroup.label}` : ''}
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Diperbarui otomatis tiap 8 detik. Klik <strong>Keluarkan</strong> untuk menghentikan paksa sesi peserta dari jarak jauh.
              </p>
            </div>
            <button
              type="button"
              onClick={() => fetchActiveSessions(adminToken)}
              disabled={loadingSessions}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-300 rounded-md hover:bg-slate-50 cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loadingSessions ? 'animate-spin' : ''}`} />
              <span>Segarkan Sesi</span>
            </button>
          </div>

          {filteredActiveSessions.length === 0 ? (
            <div className="p-12 text-center space-y-2 text-slate-500">
              <Activity className="w-8 h-8 text-slate-300 mx-auto" />
              <p className="text-sm font-semibold text-slate-700">
                Belum ada peserta aktif{activeClassGroup ? ` di Kelas ${activeClassGroup.label}` : ''}
              </p>
              <p className="text-xs max-w-md mx-auto">
                Begitu siswa menekan tombol Mulai Ujian, nama, kelas yang diketik, paket soal, progres, dan sisa waktu mereka akan muncul di panel ini.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-slate-50 text-xs font-semibold text-slate-600 border-b border-slate-200">
                    <th className="text-left px-5 py-3">Peserta</th>
                    <th className="text-center px-3 py-3">No. Absen</th>
                    <th className="text-center px-3 py-3">Kelas</th>
                    <th className="text-left px-3 py-3">Mapel & Paket</th>
                    <th className="text-left px-3 py-3">Status</th>
                    <th className="text-left px-3 py-3">Progres Soal</th>
                    <th className="text-right px-3 py-3">Sisa Waktu</th>
                    <th className="text-right px-3 py-3">Aktivitas Terakhir</th>
                    <th className="text-right px-5 py-3">Kontrol</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {filteredActiveSessions.map((sess) => {
                    const ageSec = Math.max(
                      0,
                      Math.round((sessionsServerTime - sess.lastSeenAt) / 1000)
                    );
                    const isOnline = sess.status === 'active' && ageSec <= 75;
                    const remSec = Math.max(
                      0,
                      Math.ceil((sess.deadlineAt - sessionsServerTime) / 1000)
                    );
                    const sessGrade = normalizeExamGrade(sess.examGrade);
                    const sessSubject = normalizeExamSubject(sess.examSubject);
                    const sessPack = getExamPack(sessGrade, sessSubject);
                    const totalQ = sessPack.questions.length || 35;
                    const pct = Math.min(100, Math.round((sess.answeredCount / totalQ) * 100));

                    return (
                      <tr key={sess.sessionId} className="hover:bg-slate-50/70">
                        <td className="px-5 py-3.5">
                          <p className="font-semibold text-slate-900">{sess.profile.name}</p>
                          <div className="flex flex-wrap items-center gap-1.5 mt-0.5">
                            {sess.resumeCode ? (
                              <button
                                type="button"
                                onClick={() => handleCopyResumeCode(sess.sessionId, sess.resumeCode!)}
                                title="Klik untuk menyalin Kode Lanjut siswa"
                                className="inline-flex items-center gap-1 px-1.5 py-0.5 text-[11px] font-mono font-bold text-[#0F2A56] bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded cursor-pointer"
                              >
                                <span>Kode: {sess.resumeCode}</span>
                                {copiedResumeId === sess.sessionId ? (
                                  <Check className="w-3 h-3 text-emerald-600" />
                                ) : (
                                  <Copy className="w-3 h-3 text-blue-600" />
                                )}
                              </button>
                            ) : (
                              <span className="text-[11px] text-slate-400 font-mono">
                                ID: {sess.sessionId.slice(-8)}
                              </span>
                            )}
                            {(sess.resumeCount ?? 0) > 0 && (
                              <span className="text-[10px] font-medium text-slate-500">
                                · Lanjut {sess.resumeCount}×
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="px-3 py-3.5 text-center font-mono text-xs text-slate-700">
                          {sess.profile.studentNumber}
                        </td>
                        <td className="px-3 py-3.5 text-center text-xs font-semibold text-slate-800">
                          {formatClassLabel(sess.profile.className)}
                        </td>
                        <td className="px-3 py-3.5 text-xs">
                          <p className="font-semibold text-[#0F2A56]">
                            {getSubjectMeta(sessSubject).shortName}
                          </p>
                          <p className="text-[11px] font-mono text-slate-500">Kelas {sessGrade}</p>
                        </td>
                        <td className="px-3 py-3.5 whitespace-nowrap">
                          {sess.status === 'kicked' ? (
                            <span className="inline-flex items-center gap-1 text-xs font-semibold text-red-700">
                              <UserX className="w-3.5 h-3.5" />
                              Dikeluarkan
                            </span>
                          ) : isOnline ? (
                            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                              Aktif Mengerjakan
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-700">
                              <Clock className="w-3.5 h-3.5" />
                              Jeda / Terputus
                            </span>
                          )}
                        </td>
                        <td className="px-3 py-3.5 min-w-[160px]">
                          <div className="flex items-center justify-between text-xs mb-1">
                            <span className="font-mono font-semibold text-slate-800">
                              {sess.answeredCount}/{totalQ} terjawab
                            </span>
                            <span className="text-slate-500">No. {sess.currentQuestionNumber}</span>
                          </div>
                          <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-[#0F2A56] rounded-full"
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </td>
                        <td className="px-3 py-3.5 text-right font-mono tabular-nums text-xs font-semibold text-slate-700 whitespace-nowrap">
                          {formatDurationHMS(remSec)}
                        </td>
                        <td className="px-3 py-3.5 text-right text-xs text-slate-500 whitespace-nowrap">
                          {ageSec < 10
                            ? 'Baru saja'
                            : ageSec < 60
                              ? `${ageSec} dtk lalu`
                              : `${Math.floor(ageSec / 60)} mnt lalu`}
                        </td>
                        <td className="px-5 py-3.5 text-right whitespace-nowrap">
                          <div className="inline-flex items-center gap-2">
                            {sess.status !== 'kicked' ? (
                              <button
                                type="button"
                                onClick={() => {
                                  setKickReasonInput(
                                    'Sesi ujian dihentikan oleh Pengawas / Guru Admin.'
                                  );
                                  setKickTarget(sess);
                                }}
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-red-700 bg-red-50 hover:bg-red-100 border border-red-200 rounded cursor-pointer"
                              >
                                <UserX className="w-3.5 h-3.5" />
                                Keluarkan
                              </button>
                            ) : (
                              <button
                                type="button"
                                disabled={unkickingId === sess.sessionId}
                                onClick={() => handleUnkickSession(sess)}
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded cursor-pointer disabled:opacity-60"
                              >
                                {unkickingId === sess.sessionId ? (
                                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                ) : (
                                  <RotateCcw className="w-3.5 h-3.5" />
                                )}
                                Izinkan Lanjut
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => handleRemoveSession(sess.sessionId)}
                              aria-label={`Hapus sesi ${sess.profile.name} dari daftar`}
                              title="Bersihkan dari daftar pemantauan"
                              className="p-1.5 text-slate-400 hover:text-slate-700 rounded cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>
      ) : adminTab === 'students' ? (
        <section className="bg-white border border-slate-200 rounded-lg overflow-hidden">
          {/* Filter Controls */}
          <div className="p-4 sm:p-5 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
            <div className="relative flex-1 min-w-[220px] max-w-sm">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari nama, no. absen, atau kelas..."
                className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#0F2A56]"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2.5 text-xs sm:text-sm">
              <select
                aria-label="Filter status kelulusan"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as 'all' | 'passed' | 'failed')}
                className="px-3 py-2 bg-white border border-slate-300 rounded-md text-slate-700"
              >
                <option value="all">Semua Status</option>
                <option value="passed">Lulus KKM (≥{PASSING_GRADE_SCORE})</option>
                <option value="failed">Belum Tuntas (&lt;{PASSING_GRADE_SCORE})</option>
              </select>

              <select
                aria-label="Urutkan hasil"
                value={sortMode}
                onChange={(e) => setSortMode(e.target.value as SortMode)}
                className="px-3 py-2 bg-white border border-slate-300 rounded-md text-slate-700"
              >
                <option value="newest">Terbaru Masuk</option>
                <option value="highest">Skor Tertinggi</option>
                <option value="lowest">Skor Terendah</option>
                <option value="name">Nama (A–Z)</option>
              </select>
            </div>
          </div>

          {filteredSubmissions.length === 0 ? (
            <div className="p-12 text-center space-y-2 text-slate-500">
              <Users className="w-8 h-8 text-slate-300 mx-auto" />
              <p className="text-sm font-semibold text-slate-700">
                Belum ada hasil ujian siswa{activeClassGroup ? ` di Kelas ${activeClassGroup.label}` : ''}
              </p>
              <p className="text-xs max-w-md mx-auto">
                Saat siswa menyelesaikan ujian di perangkat masing-masing, hasilnya otomatis dipisahkan ke folder kelas sesuai kelas yang mereka ketik.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-slate-50 text-xs font-semibold text-slate-600 border-b border-slate-200">
                    <th className="text-left px-5 py-3">Siswa</th>
                    <th className="text-center px-3 py-3">No. Absen</th>
                    <th className="text-center px-3 py-3">Kelas</th>
                    <th className="text-left px-3 py-3">Mapel & Paket</th>
                    <th className="text-right px-3 py-3">Objektif</th>
                    <th className="text-right px-3 py-3">Uraian</th>
                    <th className="text-right px-3 py-3">Skor Akhir</th>
                    <th className="text-right px-3 py-3">Durasi</th>
                    <th className="text-left px-4 py-3">Status</th>
                    <th className="text-right px-5 py-3">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {filteredSubmissions.map((att) => {
                    const passed = att.totalScore >= PASSING_GRADE_SCORE;
                    const grade = normalizeExamGrade(att.examGrade);
                    const subject = normalizeExamSubject(att.examSubject);
                    const displayMax = getPackDisplayMaxScore(grade, subject);
                    return (
                      <tr key={att.attemptId} className="hover:bg-slate-50/70">
                        <td className="px-5 py-3.5">
                          <p className="font-semibold text-slate-900">{att.profile.name}</p>
                          <p className="text-xs text-slate-500 font-mono tabular-nums">
                            {new Date(att.submittedAt).toLocaleString('id-ID', {
                              day: '2-digit',
                              month: 'short',
                              hour: '2-digit',
                              minute: '2-digit',
                            })}
                          </p>
                        </td>
                        <td className="px-3 py-3.5 text-center font-mono text-xs text-slate-700">
                          {att.profile.studentNumber}
                        </td>
                        <td className="px-3 py-3.5 text-center text-xs font-semibold text-slate-800">
                          {formatClassLabel(att.profile.className)}
                        </td>
                        <td className="px-3 py-3.5 text-xs">
                          <p className="font-semibold text-[#0F2A56]">
                            {getSubjectMeta(subject).shortName}
                          </p>
                          <p className="text-[11px] font-mono text-slate-500">Kelas {grade}</p>
                        </td>
                        <td className="px-3 py-3.5 text-right font-mono tabular-nums text-slate-700">
                          {att.objectiveScore}
                        </td>
                        <td className="px-3 py-3.5 text-right font-mono tabular-nums text-slate-700">
                          {att.essayScore}
                        </td>
                        <td className="px-3 py-3.5 text-right font-mono tabular-nums font-bold text-base text-[#0F2A56] whitespace-nowrap">
                          {att.totalScore}
                          {displayMax !== 100 && (
                            <span className="text-[11px] font-normal text-slate-400">
                              /{displayMax}
                            </span>
                          )}
                        </td>
                        <td className="px-3 py-3.5 text-right text-xs font-mono tabular-nums text-slate-600 whitespace-nowrap">
                          {formatDurationReadable(att.durationSeconds)}
                        </td>
                        <td className="px-4 py-3.5 whitespace-nowrap">
                          {passed ? (
                            <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              Lulus KKM
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-xs font-semibold text-red-700">
                              <AlertCircle className="w-3.5 h-3.5" />
                              Belum Tuntas
                            </span>
                          )}
                        </td>
                        <td className="px-5 py-3.5 text-right whitespace-nowrap">
                          <div className="inline-flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => setInspectStudent({ attempt: att, mode: 'review' })}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-[#0F2A56] bg-blue-50 hover:bg-blue-100 rounded cursor-pointer"
                            >
                              <FileCheck2 className="w-3.5 h-3.5" />
                              Lihat Jawaban
                            </button>
                            <button
                              type="button"
                              disabled={exportingStudentId === att.attemptId}
                              onClick={() => void handleQuickExportStudentExcel(att)}
                              title="Unduh Excel Siswa (.xlsx)"
                              aria-label={`Unduh Excel hasil ${att.profile.name}`}
                              className="inline-flex items-center gap-1 px-2 py-1.5 text-xs font-semibold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded cursor-pointer disabled:opacity-50"
                            >
                              {exportingStudentId === att.attemptId ? (
                                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                              ) : (
                                <FileSpreadsheet className="w-3.5 h-3.5" />
                              )}
                              <span className="hidden xl:inline">.xlsx</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteSubmission(att.attemptId, att.profile.name)}
                              aria-label={`Hapus hasil ${att.profile.name}`}
                              className="p-1.5 text-slate-400 hover:text-red-700 rounded cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>
      ) : adminTab === 'item_analysis' ? (
        <div className="space-y-6">
          {/* Subject & Grade Selector for Item Analysis */}
          <div className="bg-white border border-slate-200 rounded-lg p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-sm sm:text-base font-display font-bold text-slate-900">
                Paket Soal yang Dianalisis
                {activeClassGroup ? ` (Kelas ${activeClassGroup.label})` : ''}
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Menghitung analisis butir dari {analysisSubmissions.length} peserta yang mengerjakan{' '}
                {analysisPack.label}.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <select
                aria-label="Pilih mata pelajaran untuk analisis"
                value={analysisSubject}
                onChange={(e) => setAnalysisSubject(e.target.value as ExamSubject)}
                className="px-3 py-1.5 text-xs font-semibold bg-white border border-slate-300 rounded-md text-slate-700"
              >
                {SUBJECT_LIST.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
              <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-md text-xs font-semibold">
                {(['X', 'XI', 'XII'] as ExamGrade[]).map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setAnalysisGrade(g)}
                    className={`px-3.5 py-1.5 rounded cursor-pointer ${
                      analysisGrade === g
                        ? 'bg-white text-[#0F2A56] shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Kelas {g}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Stimulus Class Mastery */}
          <section className="bg-white border border-slate-200 rounded-lg p-5 sm:p-6 space-y-4">
            <h2 className="text-base font-display font-bold text-slate-900 border-b border-slate-200 pb-3">
              Rata-Rata Penguasaan per Stimulus ({analysisPack.stimuli.length}) — {analysisPack.label}
            </h2>
            {analysisSubmissions.length === 0 ? (
              <p className="text-xs text-slate-500 py-4 text-center">
                Belum ada data siswa pada filter ini untuk {analysisPack.label}.
              </p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {itemAnalysis.stimuli.map((st) => (
                  <div key={st.id} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs sm:text-sm">
                      <span className="font-semibold text-slate-800 truncate pr-2">
                        Stimulus {st.id}: {st.title}
                      </span>
                      <span className="font-mono font-bold tabular-nums text-[#0F2A56] shrink-0">
                        {st.pct}%
                      </span>
                    </div>
                    <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${
                          st.pct >= 75
                            ? 'bg-emerald-600'
                            : st.pct >= 50
                              ? 'bg-amber-500'
                              : 'bg-red-600'
                        }`}
                        style={{ width: `${st.pct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Question Item Difficulty Table */}
          <section className="bg-white border border-slate-200 rounded-lg overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-200">
              <h2 className="text-base font-display font-bold text-slate-900">
                Analisis Kesulitan {analysisPack.questions.length} Butir Soal — {analysisPack.label} (Urut dari Tersulit)
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Menunjukkan soal yang paling sering salah dijawab oleh siswa pada kelas & paket yang dipilih.
              </p>
            </div>
            {analysisSubmissions.length === 0 ? (
              <p className="text-xs text-slate-500 py-8 text-center">
                Belum ada jawaban siswa untuk dianalisis pada paket {analysisPack.label}.
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-xs sm:text-sm border-collapse">
                  <thead>
                    <tr className="bg-slate-50 text-slate-600 border-b border-slate-200">
                      <th className="px-4 py-3 text-center">No</th>
                      <th className="px-4 py-3 text-left">Topik & Stimulus</th>
                      <th className="px-3 py-3 text-center">Level</th>
                      <th className="px-3 py-3 text-right">Benar Penuh</th>
                      <th className="px-3 py-3 text-right">Parsial</th>
                      <th className="px-3 py-3 text-right">Salah/Kosong</th>
                      <th className="px-5 py-3 text-right">Penguasaan Kelas</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {itemAnalysis.questions.map((item) => (
                      <tr key={item.number} className="hover:bg-slate-50/70">
                        <td className="px-4 py-2.5 text-center font-mono font-bold text-[#0F2A56]">
                          {item.number}
                        </td>
                        <td className="px-4 py-2.5">
                          <p className="font-medium text-slate-900">{item.topic}</p>
                          <p className="text-xs text-slate-500">Stimulus {item.stimulusId}</p>
                        </td>
                        <td className="px-3 py-2.5 text-center font-mono text-xs">{item.level}</td>
                        <td className="px-3 py-2.5 text-right font-mono tabular-nums text-emerald-700">
                          {item.fullCount}
                        </td>
                        <td className="px-3 py-2.5 text-right font-mono tabular-nums text-amber-700">
                          {item.partialCount}
                        </td>
                        <td className="px-3 py-2.5 text-right font-mono tabular-nums text-red-700">
                          {item.wrongCount}
                        </td>
                        <td className="px-5 py-2.5 text-right font-mono tabular-nums font-bold">
                          {item.masteryPct}%
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </div>
      ) : adminTab === 'question_bank' ? (
        <QuestionBankManager
          adminToken={adminToken}
          packsRevision={packsRevision}
          onPacksUpdated={onPacksUpdated ?? (async () => {})}
        />
      ) : (
        <TokenManager adminToken={adminToken} onPolicyUpdated={onTokenPolicyUpdated} />
      )}

      {/* Kick Participant Modal */}
      {kickTarget && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="kick-modal-title"
        >
          <div className="bg-white border border-slate-200 rounded-lg max-w-md w-full p-6 space-y-4 shadow-xl">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-red-50 text-red-700 rounded-md shrink-0">
                <UserX className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h3 id="kick-modal-title" className="text-base font-display font-bold text-slate-900">
                  Keluarkan Peserta dari Ujian?
                </h3>
                <p className="text-xs sm:text-sm text-slate-600">
                  Sesi milik <strong>{kickTarget.profile.name}</strong> (Kelas{' '}
                  {kickTarget.profile.className}) akan langsung dihentikan di perangkatnya.
                </p>
              </div>
            </div>

            <div>
              <label htmlFor="kick-reason" className="block text-xs font-semibold text-slate-700 mb-1.5">
                Alasan Pengeluaran (tampil di layar peserta)
              </label>
              <input
                id="kick-reason"
                type="text"
                value={kickReasonInput}
                onChange={(e) => setKickReasonInput(e.target.value)}
                className="w-full px-3 py-2 text-xs sm:text-sm border border-slate-300 rounded-md focus:outline-none focus:border-[#0F2A56]"
              />
            </div>

            <div className="flex items-center justify-end gap-2.5 pt-2">
              <button
                type="button"
                disabled={kickingSession}
                onClick={() => setKickTarget(null)}
                className="px-3.5 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-300 rounded-md hover:bg-slate-50 cursor-pointer"
              >
                Batal
              </button>
              <button
                type="button"
                disabled={kickingSession}
                onClick={handleConfirmKick}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-red-700 hover:bg-red-800 rounded-md cursor-pointer disabled:opacity-60"
              >
                {kickingSession && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                <span>Ya, Keluarkan Peserta</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Vercel Deployment Guide Modal */}
      {showVercelGuide && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="vercel-guide-title"
        >
          <div className="bg-white border border-slate-200 rounded-lg max-w-lg w-full p-6 space-y-4 shadow-xl">
            <h3 id="vercel-guide-title" className="text-lg font-display font-bold text-slate-900">
              Panduan Deploy ke Vercel untuk 40 Siswa
            </h3>
            <ol className="space-y-2.5 text-xs sm:text-sm text-slate-700 list-decimal pl-5 leading-relaxed">
              <li>
                Unggah kode proyek ini ke repositori GitHub Anda lalu hubungkan ke{' '}
                <strong>Vercel</strong> (konfigurasi <code className="font-mono">vercel.json</code> dan folder{' '}
                <code className="font-mono">/api</code> sudah siap otomatis).
              </li>
              <li>
                Pada menu <strong>Project Settings → Environment Variables</strong> di Vercel, tambahkan:
                <ul className="list-disc pl-4 mt-1 space-y-1 font-mono text-xs text-slate-800">
                  <li>GEMINI_API_KEY (untuk penilaian otomatis AI soal uraian)</li>
                  <li>TEACHER_ADMIN_PASSWORD (kata sandi khusus login Menu Admin Guru)</li>
                </ul>
              </li>
              <li>
                Pada tab <strong>Storage</strong> di Vercel, hubungkan <strong>Upstash Redis / Vercel KV</strong> (gratis) agar{' '}
                <code className="font-mono">KV_REST_API_URL</code> &amp;{' '}
                <code className="font-mono">KV_REST_API_TOKEN</code> terisi otomatis dan seluruh jawaban 40 siswa tersimpan permanen di cloud.
              </li>
            </ol>
            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={() => setShowVercelGuide(false)}
                className="px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#0F2A56] rounded-md cursor-pointer"
              >
                Mengerti
              </button>
            </div>
          </div>
        </div>
      )}
      {/* Excel Export Modal (Per Kelas sesuai Mapel / Per Siswa) */}
      {showExcelModal && (
        <ExcelExportModal
          submissions={submissions}
          initialSubject={subjectFilter}
          initialGrade={gradeFilter}
          initialClassKey={classFilter}
          onClose={() => setShowExcelModal(false)}
          onExported={(msg) => setImportNotice(msg)}
        />
      )}
    </main>
  );
};
