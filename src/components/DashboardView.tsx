import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  CheckCircle2,
  Clock,
  Download,
  History,
  KeyRound,
  Loader2,
  Lock,
  Play,
  RefreshCw,
  ShieldAlert,
  Trash2,
  Unlock,
  UserCheck,
  X,
} from 'lucide-react';
import {
  EXAM_METADATA,
  PASSING_GRADE_SCORE,
  getExamDurationMinutes,
  getExamDurationSeconds,
} from '../data/examData';
import {
  EXAM_PACK_ORDER,
  SUBJECT_LIST,
  getExamPack,
  getSubjectAvailableGrades,
  getSubjectMeta,
} from '../data/examPacks';
import {
  ActiveExamSession,
  ExamAttempt,
  ExamGrade,
  ExamSubject,
  ParticipantProfile,
} from '../types/exam';
import { formatDurationHMS, formatDurationReadable, getAnswerCompleteness } from '../utils/scoring';

interface DashboardViewProps {
  profile: ParticipantProfile;
  onUpdateProfile: (profile: ParticipantProfile) => void;
  selectedSubject: ExamSubject;
  onSelectSubject: (subject: ExamSubject) => void;
  selectedGrade: ExamGrade;
  onSelectGrade: (grade: ExamGrade) => void;
  packsRevision?: number;
  activeSession: ActiveExamSession | null;
  attempts: ExamAttempt[];
  onStartExam: (profile: ParticipantProfile, grade: ExamGrade, subject: ExamSubject) => void;
  onResumeExam: () => void;
  onRestoreServerSession: (session: ActiveExamSession) => void;
  onDiscardSession: () => void;
  onResendToServer: (attemptId: string) => Promise<void>;
  onDeleteAttempt: (attemptId: string) => void;
  kickedNotice: string | null;
  onDismissKickedNotice: () => void;
  submissionNotice: { studentName: string; serverSynced: boolean; syncError?: string } | null;
  onDismissSubmissionNotice: () => void;
  tokenPolicy: {
    requireToken: boolean;
    protectedSubjects: ExamSubject[];
  };
  deviceId: string;
  unlockedPackKeys: string[];
  onSubjectUnlocked: (subject: ExamSubject, grade: ExamGrade) => void;
}

interface DetectedServerSession {
  examSubject: ExamSubject;
  examGrade: ExamGrade;
  profile: ParticipantProfile;
  answeredCount: number;
  savedAnswerCount: number;
  currentQuestionNumber: number;
  remainingSeconds: number;
  isExpired: boolean;
  lastSeenAt: number;
  serverTime: number;
  verifiedToken: string;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  profile,
  onUpdateProfile,
  selectedSubject,
  onSelectSubject,
  selectedGrade,
  onSelectGrade,
  packsRevision: _packsRevision,
  activeSession,
  attempts,
  onStartExam,
  onResumeExam,
  onRestoreServerSession,
  onDiscardSession,
  onResendToServer,
  onDeleteAttempt,
  kickedNotice,
  onDismissKickedNotice,
  submissionNotice,
  onDismissSubmissionNotice,
  tokenPolicy,
  deviceId,
  unlockedPackKeys,
  onSubjectUnlocked,
}) => {
  const [formError, setFormError] = useState<string | null>(null);
  const [confirmDiscard, setConfirmDiscard] = useState(false);
  const [resendingId, setResendingId] = useState<string | null>(null);
  const [tokenInput, setTokenInput] = useState('');
  const [verifyingToken, setVerifyingToken] = useState(false);
  // Simpan token terverifikasi sementara di memori React saja (tidak di localStorage)
  const [verifiedTokensByPack, setVerifiedTokensByPack] = useState<Record<string, string>>({});

  // Live ticker untuk banner sesi lokal aktif
  const [nowMs, setNowMs] = useState(() => Date.now());
  useEffect(() => {
    if (!activeSession) return;
    setNowMs(Date.now());
    const id = window.setInterval(() => setNowMs(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, [activeSession]);

  // Modal / panel pemulihan sesi terputus dari server
  const [showResumeModal, setShowResumeModal] = useState(false);
  const [resumeMode, setResumeMode] = useState<'code' | 'identity'>('code');
  const [resumeCodeInput, setResumeCodeInput] = useState('');
  const [resumeTokenInput, setResumeTokenInput] = useState('');
  const [resumeNameInput, setResumeNameInput] = useState('');
  const [resumeNumberInput, setResumeNumberInput] = useState('');
  const [resumeClassInput, setResumeClassInput] = useState('');
  const [resumeSubject, setResumeSubject] = useState<ExamSubject>(selectedSubject);
  const [resumeGrade, setResumeGrade] = useState<ExamGrade>(selectedGrade);
  const [resumingServer, setResumingServer] = useState(false);
  const [resumeError, setResumeError] = useState<string | null>(null);

  // Deteksi otomatis sesi terputus saat siswa klik Mulai Ujian
  const [checkingExisting, setCheckingExisting] = useState(false);
  const [detectedSession, setDetectedSession] = useState<DetectedServerSession | null>(null);

  const selectedPack = getExamPack(selectedGrade, selectedSubject);
  const selectedDurationMinutes = getExamDurationMinutes(selectedSubject);
  const selectedDurationSeconds = getExamDurationSeconds(selectedSubject);

  const isSubjectProtected = (subjectId: ExamSubject) =>
    tokenPolicy.requireToken && tokenPolicy.protectedSubjects.includes(subjectId);
  const isSelectedProtected = isSubjectProtected(selectedSubject);
  const selectedPackKey = `${selectedSubject}:${selectedGrade}`;
  const isSelectedUnlocked = !isSelectedProtected || unlockedPackKeys.includes(selectedPackKey);

  const handleSubjectChange = (subject: ExamSubject) => {
    setFormError(null);
    onSelectSubject(subject);
  };

  const handleGradeChange = (grade: ExamGrade) => {
    setFormError(null);
    onSelectGrade(grade);
    const trimmedClass = profile.className.trim().toUpperCase();
    if (!trimmedClass || trimmedClass === 'X' || trimmedClass === 'XI' || trimmedClass === 'XII') {
      onUpdateProfile({ ...profile, className: grade });
    }
  };

  const verifySubjectToken = async (
    subjectId: ExamSubject,
    grade: ExamGrade,
    rawToken: string
  ): Promise<{ ok: boolean; error?: string }> => {
    const cleanToken = rawToken.trim().toUpperCase();
    if (cleanToken.length !== 6) {
      return {
        ok: false,
        error: 'Token ujian terdiri dari 6 karakter huruf/angka. Minta token aktif dari Guru Pengawas.',
      };
    }

    setVerifyingToken(true);
    try {
      const res = await fetch('/api/tokens', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'verify',
          subjectId,
          grade,
          deviceId,
          token: cleanToken,
        }),
        cache: 'no-store',
      });
      const data = (await res.json().catch(() => ({}))) as { valid?: boolean; error?: string };
      if (!res.ok || !data.valid) {
        return {
          ok: false,
          error: data.error || `Token tidak valid atau sudah kedaluwarsa (HTTP ${res.status}).`,
        };
      }
      onSubjectUnlocked(subjectId, grade);
      setVerifiedTokensByPack((prev) => ({ ...prev, [`${subjectId}:${grade}`]: cleanToken }));
      setTokenInput('');
      return { ok: true };
    } catch {
      return {
        ok: false,
        error: 'Gagal terhubung ke server untuk memverifikasi token ujian.',
      };
    } finally {
      setVerifyingToken(false);
    }
  };

  const openResumeModal = (defaultMode: 'code' | 'identity' = 'code') => {
    setResumeMode(defaultMode);
    setResumeError(null);
    setResumeSubject(selectedSubject);
    setResumeGrade(selectedGrade);
    setResumeNameInput(profile.name);
    setResumeNumberInput(profile.studentNumber);
    setResumeClassInput(profile.className || selectedGrade);
    const existingTok =
      verifiedTokensByPack[`${selectedSubject}:${selectedGrade}`] || tokenInput.trim().toUpperCase();
    setResumeTokenInput(existingTok);
    setShowResumeModal(true);
  };

  const handleServerResumeSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setResumeError(null);

    const cleanToken = resumeTokenInput.trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
    const needsToken =
      resumeMode === 'code'
        ? tokenPolicy.requireToken && tokenPolicy.protectedSubjects.length > 0
        : isSubjectProtected(resumeSubject);

    if (resumeMode === 'code') {
      const cleanCode = resumeCodeInput.trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
      if (cleanCode.length !== 6) {
        setResumeError('Masukkan 6 karakter Kode Lanjut (lihat di layar ujian sebelumnya atau minta ke Guru Pengawas).');
        return;
      }
    } else {
      if (!resumeNameInput.trim() || !resumeClassInput.trim()) {
        setResumeError('Nama Lengkap dan Kelas wajib diisi sama persis seperti saat memulai ujian.');
        return;
      }
    }

    if (needsToken && cleanToken.length !== 6) {
      setResumeError('Masukkan 6 karakter Token Ujian aktif dari Guru Pengawas untuk membuka kembali sesi.');
      return;
    }

    setResumingServer(true);
    try {
      const res = await fetch('/api/sessions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(
          resumeMode === 'code'
            ? {
                action: 'resume',
                mode: 'code',
                resumeCode: resumeCodeInput.trim().toUpperCase().replace(/[^A-Z0-9]/g, ''),
                token: cleanToken,
                deviceId,
              }
            : {
                action: 'resume',
                mode: 'identity',
                examSubject: resumeSubject,
                examGrade: resumeGrade,
                name: resumeNameInput.trim(),
                studentNumber: resumeNumberInput.trim() || '-',
                className: resumeClassInput.trim(),
                token: cleanToken,
                deviceId,
              }
        ),
        cache: 'no-store',
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        session?: ActiveExamSession;
        error?: string;
      };
      if (!res.ok || !data.ok || !data.session) {
        setResumeError(data.error || `Gagal memulihkan sesi ujian (HTTP ${res.status}).`);
        return;
      }
      setShowResumeModal(false);
      setResumeCodeInput('');
      setResumeTokenInput('');
      setVerifiedTokensByPack({});
      onRestoreServerSession(data.session);
    } catch {
      setResumeError('Gagal terhubung ke server. Periksa koneksi internet Anda lalu coba lagi.');
    } finally {
      setResumingServer(false);
    }
  };

  const handleConfirmResumeDetected = async () => {
    if (!detectedSession) return;
    setResumingServer(true);
    setResumeError(null);
    try {
      const res = await fetch('/api/sessions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'resume',
          mode: 'identity',
          examSubject: detectedSession.examSubject,
          examGrade: detectedSession.examGrade,
          name: detectedSession.profile.name,
          studentNumber: detectedSession.profile.studentNumber,
          className: detectedSession.profile.className,
          token: detectedSession.verifiedToken,
          deviceId,
        }),
        cache: 'no-store',
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        session?: ActiveExamSession;
        error?: string;
      };
      if (!res.ok || !data.ok || !data.session) {
        setFormError(data.error || 'Gagal melanjutkan sesi sebelumnya. Coba pakai tombol Lanjutkan Sesi Terputus.');
        setDetectedSession(null);
        return;
      }
      setDetectedSession(null);
      setVerifiedTokensByPack({});
      onRestoreServerSession(data.session);
    } catch {
      setFormError('Gagal terhubung ke server saat memulihkan sesi.');
      setDetectedSession(null);
    } finally {
      setResumingServer(false);
    }
  };

  const handleForceStartNewFromDetected = () => {
    if (!detectedSession) return;
    const confirmed = {
      name: profile.name.trim(),
      studentNumber: profile.studentNumber.trim() || '-',
      className: profile.className.trim(),
    };
    const grade = detectedSession.examGrade;
    const subject = detectedSession.examSubject;
    setDetectedSession(null);
    setVerifiedTokensByPack({});
    onStartExam(confirmed, grade, subject);
  };

  const handleUnlockClick = async () => {
    setFormError(null);
    const res = await verifySubjectToken(selectedSubject, selectedGrade, tokenInput);
    if (!res.ok && res.error) {
      setFormError(res.error);
    }
  };

  const handleStartSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPack.available) {
      setFormError(
        selectedPack.unavailableReason ||
          `Naskah soal ${selectedPack.label} belum tersedia.`
      );
      return;
    }
    if (!profile.name.trim()) {
      setFormError('Mohon isi Nama Lengkap peserta terlebih dahulu.');
      return;
    }
    if (!profile.className.trim()) {
      setFormError('Mohon ketik Kelas Anda (contoh: XI-1 atau XII-2).');
      return;
    }

    let activeTokenForCheck = verifiedTokensByPack[selectedPackKey] || '';
    if (!isSelectedUnlocked) {
      const typed = tokenInput.trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
      const res = await verifySubjectToken(selectedSubject, selectedGrade, typed);
      if (!res.ok) {
        setFormError(res.error || 'Token ujian wajib diisi dan valid untuk membuka mata pelajaran.');
        return;
      }
      activeTokenForCheck = typed;
    }

    const confirmedProfile: ParticipantProfile = {
      name: profile.name.trim(),
      studentNumber: profile.studentNumber.trim() || '-',
      className: profile.className.trim(),
    };

    // Cek otomatis apakah siswa memiliki sesi terputus di server agar tidak tertimpa tanpa sengaja
    setFormError(null);
    setCheckingExisting(true);
    try {
      const checkRes = await fetch('/api/sessions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'check_resume',
          examSubject: selectedPack.subjectId,
          examGrade: selectedPack.grade,
          name: confirmedProfile.name,
          studentNumber: confirmedProfile.studentNumber,
          className: confirmedProfile.className,
          token: activeTokenForCheck,
          deviceId,
        }),
        cache: 'no-store',
      });
      if (checkRes.ok) {
        const checkData = (await checkRes.json().catch(() => ({}))) as {
          found?: boolean;
          summary?: Omit<DetectedServerSession, 'verifiedToken'>;
        };
        if (checkData.found && checkData.summary) {
          setDetectedSession({
            ...checkData.summary,
            verifiedToken: activeTokenForCheck,
          });
          return;
        }
      }
    } catch {
      // Lanjut mulai baru bila pemeriksaan jaringan gagal
    } finally {
      setCheckingExisting(false);
    }

    setVerifiedTokensByPack({});
    onStartExam(confirmedProfile, selectedPack.grade, selectedPack.subjectId);
  };

  const handleDownloadBackup = (attempt: ExamAttempt) => {
    const blob = new Blob([JSON.stringify(attempt, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    const safeName = attempt.profile.name.replace(/[^a-zA-Z0-9_-]/g, '_');
    link.download = `Cadangan_CATASN_${safeName}_${attempt.attemptId.slice(-6)}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleResend = async (attemptId: string) => {
    setResendingId(attemptId);
    try {
      await onResendToServer(attemptId);
    } finally {
      setResendingId(null);
    }
  };

  const completedAttempts = attempts.length;
  const syncedCount = attempts.filter((a) => a.serverSynced).length;
  const averageDuration =
    completedAttempts > 0
      ? Math.round(attempts.reduce((s, a) => s + a.durationSeconds, 0) / completedAttempts)
      : null;

  const activePack = activeSession
    ? getExamPack(activeSession.examGrade, activeSession.examSubject)
    : null;
  const activeAnsweredCount =
    activeSession && activePack
      ? activePack.questions.filter(
          (q) => getAnswerCompleteness(q, activeSession.answers[q.number]) === 'complete'
        ).length
      : 0;
  const activeRemainingSec = activeSession
    ? Math.max(0, Math.ceil((activeSession.deadlineAt - nowMs) / 1000))
    : 0;

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      {kickedNotice && (
        <section
          role="alert"
          className="bg-red-50 border border-red-300 rounded-lg p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <div className="flex items-start gap-3">
            <ShieldAlert className="w-5 h-5 text-red-700 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="text-sm font-bold text-red-900">
                Sesi Ujian Dihentikan oleh Pengawas / Admin Guru
              </p>
              <p className="text-xs sm:text-sm text-red-800">{kickedNotice}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onDismissKickedNotice}
            className="px-3.5 py-1.5 text-xs font-semibold text-red-900 bg-white border border-red-300 rounded-md hover:bg-red-100 shrink-0 cursor-pointer"
          >
            Tutup Pemberitahuan
          </button>
        </section>
      )}

      {submissionNotice && (
        <section
          role="status"
          className="bg-emerald-50 border border-emerald-300 rounded-lg p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="text-sm font-bold text-emerald-950">
                Ujian Selesai — Jawaban {submissionNotice.studentName} Berhasil Dikumpulkan
              </p>
              <p className="text-xs sm:text-sm text-emerald-900">
                {submissionNotice.serverSynced
                  ? 'Hasil jawaban Anda telah masuk ke server Guru Admin. Review jawaban dan analisis hasil hanya dapat dilihat oleh Guru Admin.'
                  : `Jawaban tersimpan di browser ini, namun pengiriman otomatis ke server belum berhasil${submissionNotice.syncError ? ` (${submissionNotice.syncError})` : ''}. Gunakan tombol Kirim Ulang atau Unduh JSON pada tabel di bawah.`}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onDismissSubmissionNotice}
            className="px-3.5 py-1.5 text-xs font-semibold text-emerald-900 bg-white border border-emerald-300 rounded-md hover:bg-emerald-100 shrink-0 cursor-pointer"
          >
            Tutup
          </button>
        </section>
      )}

      {activeSession && (
        <section
          aria-label="Sesi ujian aktif"
          className="bg-amber-50 border border-amber-300 rounded-lg p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-amber-900 font-semibold text-sm">
              <Clock className="w-4 h-4 shrink-0" />
              <span>Sesi Ujian Masih Berjalan</span>
            </div>
            <p className="text-sm text-amber-900/90">
              Peserta <strong className="font-semibold">{activeSession.profile.name}</strong> ({activePack?.label}) ·{' '}
              <span className="font-mono tabular-nums">
                {activeAnsweredCount}/{activePack?.questions.length || 35}
              </span>{' '}
              soal terjawab lengkap · Sisa waktu{' '}
              <span className="font-mono font-semibold tabular-nums">
                {activeRemainingSec > 0 ? formatDurationHMS(activeRemainingSec) : 'Waktu habis (siap kirim)'}
              </span>
              {activeSession.resumeCode && (
                <>
                  {' '}· Kode Lanjut:{' '}
                  <strong className="font-mono font-bold tracking-wider text-amber-950">
                    {activeSession.resumeCode}
                  </strong>
                </>
              )}
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            {!confirmDiscard ? (
              <button
                type="button"
                onClick={() => setConfirmDiscard(true)}
                className="px-3.5 py-2 text-xs font-medium text-amber-900 border border-amber-400 rounded-md hover:bg-amber-100 transition-colors whitespace-nowrap cursor-pointer"
              >
                Batalkan Sesi
              </button>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setConfirmDiscard(false);
                    onDiscardSession();
                  }}
                  className="px-3 py-2 text-xs font-semibold text-white bg-red-700 rounded-md hover:bg-red-800 transition-colors cursor-pointer"
                >
                  Ya, Hapus Sesi
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmDiscard(false)}
                  className="px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-300 rounded-md hover:bg-slate-50 cursor-pointer"
                >
                  Batal
                </button>
              </div>
            )}
            <button
              type="button"
              onClick={onResumeExam}
              className="px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#0F2A56] rounded-md hover:bg-blue-900 transition-colors whitespace-nowrap cursor-pointer"
            >
              Lanjutkan Ujian
            </button>
          </div>
        </section>
      )}

      {/* Hero + Participant Entry Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-6 space-y-6">
          <div className="bg-white border border-slate-200 rounded-lg p-6 sm:p-8 space-y-3">
            <p className="text-xs font-semibold text-blue-900 tracking-wide">
              {EXAM_METADATA.school} · Tahun Pelajaran {EXAM_METADATA.academicYear}
            </p>
            <h1 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 tracking-tight [text-wrap:balance]">
              {EXAM_METADATA.title}
            </h1>
            <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed max-w-2xl">
              {selectedPack.subtitle}
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-lg p-6 sm:p-7 space-y-4">
            <h2 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Alur Pelaksanaan Ujian CAT
            </h2>
            <ol className="space-y-3 text-xs sm:text-sm text-slate-700">
              <li className="flex items-start gap-3">
                <span className="w-6 h-6 rounded-md bg-[#0F2A56] text-white font-mono text-xs font-bold flex items-center justify-center shrink-0">
                  1
                </span>
                <div>
                  <p className="font-semibold text-slate-900">Pilih Mata Pelajaran & Tingkat Kelas</p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Pastikan mata pelajaran dan kelas (X, XI, atau XII) sesuai jadwal ujian saat ini.
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-6 h-6 rounded-md bg-[#0F2A56] text-white font-mono text-xs font-bold flex items-center justify-center shrink-0">
                  2
                </span>
                <div>
                  <p className="font-semibold text-slate-900">Masukkan Token Pembuka Soal (Per Perangkat & Peserta)</p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Setiap siswa pada setiap perangkat wajib memasukkan 6 karakter token aktif dari Guru Pengawas (diperbarui otomatis tiap 15 menit) sebelum soal terbuka.
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-6 h-6 rounded-md bg-[#0F2A56] text-white font-mono text-xs font-bold flex items-center justify-center shrink-0">
                  3
                </span>
                <div>
                  <p className="font-semibold text-slate-900">Lengkapi Identitas &amp; Mulai Ujian</p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Isi nama lengkap dan kelas Anda, lalu kerjakan dalam batas waktu {selectedDurationMinutes} menit (khusus Matematika 120 menit) hingga selesai dikumpulkan.
                  </p>
                </div>
              </li>
            </ol>
          </div>

          <div className="bg-blue-50/70 border border-blue-200 rounded-lg p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-[#0F2A56] font-bold text-sm">
                <History className="w-4 h-4 shrink-0" />
                <span>Terputus atau Keluar dari Website?</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Jawaban Anda dicadangkan otomatis ke server. Meski browser tertutup, cache terhapus, atau ganti HP/laptop, lanjutkan ujian dengan <strong>Kode Lanjut</strong> atau <strong>Identitas Peserta</strong> beserta token aktif.
              </p>
            </div>
            <button
              type="button"
              onClick={() => openResumeModal('code')}
              className="px-4 py-2.5 text-xs font-semibold text-[#0F2A56] bg-white hover:bg-blue-100/70 border border-blue-300 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Lanjutkan Sesi Terputus
            </button>
          </div>
        </div>

        <form
          onSubmit={handleStartSubmit}
          className="lg:col-span-6 bg-white border border-slate-200 rounded-lg p-6 sm:p-8 flex flex-col justify-between space-y-5"
        >
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
              <div className="flex items-center gap-2.5">
                <UserCheck className="w-5 h-5 text-[#0F2A56]" />
                <h2 className="text-lg font-display font-bold text-slate-900">Identitas Peserta Ujian</h2>
              </div>
              <button
                type="button"
                onClick={() => openResumeModal('identity')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F2A56] hover:text-blue-800 underline underline-offset-2 cursor-pointer"
              >
                <History className="w-3.5 h-3.5" />
                <span>Pulihkan Sesi</span>
              </button>
            </div>

            <div className="space-y-3.5">
              <div>
                <span className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Pilih Mata Pelajaran <span className="text-red-600">*</span>
                </span>
                <div
                  className="grid grid-cols-2 gap-1.5"
                  role="radiogroup"
                  aria-label="Pilih mata pelajaran ujian sumatif"
                >
                  {SUBJECT_LIST.map((subj) => {
                    const availGrades = getSubjectAvailableGrades(subj.id);
                    const isSelected = selectedSubject === subj.id;
                    const hasAny = availGrades.length > 0;
                    const protectedSubj = isSubjectProtected(subj.id);
                    const unlockedSubj =
                      !protectedSubj ||
                      unlockedPackKeys.some((k) => k.startsWith(`${subj.id}:`));
                    return (
                      <button
                        key={subj.id}
                        type="button"
                        onClick={() => handleSubjectChange(subj.id)}
                        aria-pressed={isSelected}
                        className={`px-2.5 py-2 rounded-md border text-left transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-[#0F2A56] border-[#0F2A56] text-white'
                            : hasAny
                              ? 'bg-white border-slate-300 text-slate-800 hover:bg-slate-50'
                              : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-1">
                          <p className="text-xs font-bold leading-snug line-clamp-1" title={subj.name}>
                            {subj.name}
                          </p>
                          {protectedSubj &&
                            (unlockedSubj ? (
                              <Unlock
                                className={`w-3 h-3 shrink-0 ${
                                  isSelected ? 'text-emerald-300' : 'text-emerald-600'
                                }`}
                                aria-label="Mapel terbuka"
                              />
                            ) : (
                              <Lock
                                className={`w-3 h-3 shrink-0 ${
                                  isSelected ? 'text-amber-300' : 'text-amber-600'
                                }`}
                                aria-label="Memerlukan token"
                              />
                            ))}
                        </div>
                        <p
                          className={`text-[10px] mt-0.5 font-medium ${
                            isSelected
                              ? 'text-blue-200'
                              : hasAny
                                ? 'text-emerald-700'
                                : 'text-amber-700'
                          }`}
                        >
                          {hasAny ? `Kelas ${availGrades.join(' · ')} Siap` : 'Belum Diunggah'}
                          {protectedSubj ? (unlockedSubj ? ' · Terbuka' : ' · Token') : ''}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <span className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Pilih Tingkat Kelas <span className="text-red-600">*</span>
                </span>
                <div className="grid grid-cols-3 gap-2" role="radiogroup" aria-label="Pilih paket soal kelas">
                  {EXAM_PACK_ORDER.map((grade) => {
                    const pack = getExamPack(grade, selectedSubject);
                    const isSelected = selectedGrade === grade;
                    return (
                      <button
                        key={grade}
                        type="button"
                        onClick={() => handleGradeChange(grade)}
                        aria-pressed={isSelected}
                        className={`px-2.5 py-2.5 rounded-md border text-left transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-[#0F2A56] border-[#0F2A56] text-white'
                            : pack.available
                              ? 'bg-white border-slate-300 text-slate-800 hover:bg-slate-50'
                              : 'bg-slate-50 border-slate-200 text-slate-500 hover:bg-slate-100'
                        }`}
                      >
                        <p className="text-xs sm:text-sm font-bold leading-tight">Kelas {grade}</p>
                        <p
                          className={`text-[11px] mt-0.5 ${
                            isSelected
                              ? 'text-blue-200'
                              : pack.available
                                ? 'text-emerald-700 font-medium'
                                : 'text-amber-700'
                          }`}
                        >
                          {pack.available ? `${pack.questions.length} Soal · Siap` : 'Belum Diunggah'}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {selectedPack.available && isSelectedProtected && !isSelectedUnlocked && (
                <div className="bg-blue-50/80 border border-blue-200 rounded-md p-3.5 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <label
                      htmlFor="exam-token-input"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F2A56]"
                    >
                      <KeyRound className="w-3.5 h-3.5" />
                      <span>Token Pembuka Mapel (Di-refresh Tiap 15 Menit)</span>
                    </label>
                    <span className="text-[10px] font-semibold text-amber-800 bg-amber-100 px-2 py-0.5 rounded">
                      Terkunci
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      id="exam-token-input"
                      type="text"
                      maxLength={6}
                      value={tokenInput}
                      onChange={(e) => {
                        setFormError(null);
                        setTokenInput(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, ''));
                      }}
                      placeholder="6 KARAKTER TOKEN"
                      autoComplete="off"
                      spellCheck={false}
                      className="flex-1 px-3 py-2 text-sm font-mono font-bold tracking-[0.22em] uppercase bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-900/20 focus:border-[#0F2A56]"
                    />
                    <button
                      type="button"
                      disabled={verifyingToken || tokenInput.trim().length < 6}
                      onClick={handleUnlockClick}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#0F2A56] hover:bg-blue-900 disabled:bg-slate-300 disabled:text-slate-600 rounded-md transition-colors cursor-pointer shrink-0"
                    >
                      {verifyingToken ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      ) : (
                        <Unlock className="w-3.5 h-3.5" />
                      )}
                      <span>Buka Mapel</span>
                    </button>
                  </div>
                  <p className="text-[11px] text-slate-600 leading-snug">
                    Token wajib dimasukkan pada setiap perangkat & setiap peserta untuk mengakses soal{' '}
                    <strong>{selectedPack.label}</strong>. Setelah ujian dimulai, rotasi token tidak mengganggu ujian yang sedang berjalan.
                  </p>
                </div>
              )}

              {selectedPack.available && isSelectedProtected && isSelectedUnlocked && (
                <div className="bg-emerald-50 border border-emerald-200 rounded-md px-3.5 py-2 flex items-center gap-2 text-xs text-emerald-900 font-medium">
                  <Unlock className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span>
                    Token perangkat terverifikasi untuk <strong>{selectedPack.label}</strong>. Lengkapi identitas dan klik Mulai Ujian.
                  </span>
                </div>
              )}

              {!selectedPack.available && (
                <div className="bg-amber-50 border border-amber-300 rounded-md px-3.5 py-2.5 text-xs text-amber-950 leading-relaxed">
                  {selectedPack.unavailableReason}
                </div>
              )}

              <div>
                <label htmlFor="participant-name" className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Nama Lengkap <span className="text-red-600">*</span>
                </label>
                <input
                  id="participant-name"
                  type="text"
                  value={profile.name}
                  onChange={(e) => {
                    setFormError(null);
                    onUpdateProfile({ ...profile, name: e.target.value });
                  }}
                  placeholder="Contoh: Siti Rahmawati"
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-900/20 focus:border-[#0F2A56]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="participant-number" className="block text-xs font-semibold text-slate-700 mb-1.5">
                    No. Absen / Peserta
                  </label>
                  <input
                    id="participant-number"
                    type="text"
                    value={profile.studentNumber}
                    onChange={(e) => onUpdateProfile({ ...profile, studentNumber: e.target.value })}
                    placeholder="Contoh: 14"
                    className="w-full px-3.5 py-2.5 text-sm font-mono bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-900/20 focus:border-[#0F2A56]"
                  />
                </div>
                <div>
                  <label htmlFor="participant-class" className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Kelas (Ketik Lengkap) <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="participant-class"
                    type="text"
                    value={profile.className}
                    onChange={(e) => {
                      setFormError(null);
                      onUpdateProfile({ ...profile, className: e.target.value });
                    }}
                    placeholder={selectedGrade === 'XII' ? 'Contoh: XII-1' : selectedGrade === 'X' ? 'Contoh: X-1' : 'Contoh: XI-1'}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-900/20 focus:border-[#0F2A56]"
                  />
                </div>
              </div>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-md p-3.5 space-y-1.5 text-xs text-slate-600">
              <p className="font-semibold text-slate-800">Ketentuan Mode Ujian Ketat:</p>
              <ul className="space-y-1 list-disc pl-4">
                <li>
                  Durasi waktu hitung mundur tepat <strong>{selectedDurationMinutes} menit</strong>
                  {selectedSubject === 'matematika' ? ' (khusus Matematika)' : ' (khusus Matematika 120 menit)'}{' '}
                  (otomatis dikumpulkan saat waktu habis).
                </li>
                <li>Hasil jawaban dipisahkan otomatis berdasarkan kelas yang Anda ketik.</li>
                <li>Ambang batas ketuntasan (KKM) ditetapkan pada skor <strong className="font-mono">{PASSING_GRADE_SCORE}</strong>.</li>
              </ul>
            </div>

            {formError && (
              <div role="alert" className="flex items-center gap-2 text-xs font-medium text-red-700 bg-red-50 border border-red-200 rounded-md px-3 py-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{formError}</span>
              </div>
            )}
          </div>

          <button
            type="submit"
            disabled={!selectedPack.available || verifyingToken || checkingExisting}
            className="w-full py-3 px-4 bg-[#0F2A56] hover:bg-blue-900 disabled:bg-slate-300 disabled:text-slate-600 disabled:cursor-not-allowed text-white text-sm font-semibold rounded-md flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            {verifyingToken || checkingExisting ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Play className="w-4 h-4" />
            )}
            <span>
              {!selectedPack.available
                ? `Soal ${selectedPack.label} Belum Tersedia`
                : verifyingToken
                  ? 'Memverifikasi Token...'
                  : checkingExisting
                    ? 'Memeriksa Sesi Terputus...'
                    : activeSession
                      ? `Mulai ${selectedPack.label} (Timpa Sesi Lama)`
                      : `Mulai Ujian ${selectedPack.label} (${selectedDurationMinutes} Menit)`}
            </span>
          </button>
        </form>
      </section>

      {/* 4-column KPI Strip (Non-Spoiler Summary Only) */}
      <section aria-label="Ringkasan status peserta" className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200 rounded-lg p-5">
          <p className="text-xs font-medium text-slate-500">Ujian Diselesaikan</p>
          <p className="text-2xl font-display font-bold text-slate-900 font-mono tabular-nums mt-1.5">
            {completedAttempts}
          </p>
          <p className="text-xs text-slate-500 mt-1">Riwayat di perangkat ini</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-lg p-5">
          <p className="text-xs font-medium text-slate-500">Terkirim ke Server Guru</p>
          <p className="text-2xl font-display font-bold text-[#0F2A56] font-mono tabular-nums mt-1.5">
            {completedAttempts > 0 ? `${syncedCount}/${completedAttempts}` : '–'}
          </p>
          <p className="text-xs text-slate-500 mt-1">Sinkronisasi rekap kelas</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-lg p-5">
          <p className="text-xs font-medium text-slate-500">Rata-Rata Durasi</p>
          <p className="text-2xl font-display font-bold text-slate-900 font-mono tabular-nums mt-1.5">
            {averageDuration !== null ? formatDurationHMS(averageDuration) : '–'}
          </p>
          <p className="text-xs text-slate-500 mt-1">Batas waktu {formatDurationHMS(selectedDurationSeconds)}</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-lg p-5">
          <p className="text-xs font-medium text-slate-500">Review & Analisis</p>
          <div className="flex items-center gap-1.5 text-sm font-semibold text-slate-800 mt-2">
            <Lock className="w-4 h-4 text-[#0F2A56]" />
            <span>Khusus Guru Admin</span>
          </div>
          <p className="text-xs text-slate-500 mt-1">Nilai diumumkan oleh guru</p>
        </div>
      </section>

      {/* Attempt Submission Log (No Answer Keys/Scores Exposed to Student) */}
      <section className="bg-white border border-slate-200 rounded-lg overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base sm:text-lg font-display font-bold text-slate-900">
              Status Pengumpulan Ujian
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Daftar ujian yang telah diselesaikan dari perangkat ini. Pembahasan dan hasil akhir dikelola oleh Guru Admin.
            </p>
          </div>
        </div>

        {attempts.length === 0 ? (
          <div className="p-10 text-center space-y-3">
            <BookOpen className="w-8 h-8 text-slate-400 mx-auto" />
            <div className="space-y-1">
              <p className="text-sm font-semibold text-slate-800">Belum ada ujian yang dikumpulkan</p>
              <p className="text-xs text-slate-500 max-w-md mx-auto">
                Lengkapi identitas peserta di atas dan tekan tombol Mulai Ujian untuk mengikuti ujian CATASN.
              </p>
            </div>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-slate-50 text-xs font-semibold text-slate-600 border-b border-slate-200">
                  <th className="text-left px-6 py-3">Waktu Selesai</th>
                  <th className="text-left px-4 py-3">Peserta</th>
                  <th className="text-right px-4 py-3">Durasi</th>
                  <th className="text-left px-4 py-3">Status Pengiriman</th>
                  <th className="text-right px-6 py-3">Cadangan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {attempts.map((attempt) => {
                  const dateLabel = new Date(attempt.submittedAt).toLocaleString('id-ID', {
                    day: '2-digit',
                    month: 'short',
                    year: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                  });

                  return (
                    <tr key={attempt.attemptId} className="hover:bg-slate-50/70 transition-colors">
                      <td className="px-6 py-3.5 text-xs text-slate-600 font-mono tabular-nums whitespace-nowrap">
                        {dateLabel}
                      </td>
                      <td className="px-4 py-3.5">
                        <p className="font-semibold text-slate-900">{attempt.profile.name}</p>
                        <p className="text-xs text-slate-500">
                          No. {attempt.profile.studentNumber} · Kelas {attempt.profile.className} ·{' '}
                          {getSubjectMeta(attempt.examSubject).shortName} Kelas {attempt.examGrade ?? 'XI'}
                        </p>
                      </td>
                      <td className="px-4 py-3.5 text-right text-xs text-slate-700 font-mono tabular-nums whitespace-nowrap">
                        {formatDurationReadable(attempt.durationSeconds)}
                      </td>
                      <td className="px-4 py-3.5 whitespace-nowrap">
                        {attempt.serverSynced ? (
                          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            Terkirim ke Server Guru
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700">
                            <AlertCircle className="w-3.5 h-3.5" />
                            Belum Terkirim Otomatis
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-3.5 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-2">
                          {!attempt.serverSynced && (
                            <button
                              type="button"
                              disabled={resendingId === attempt.attemptId}
                              onClick={() => handleResend(attempt.attemptId)}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-white bg-[#0F2A56] hover:bg-blue-900 rounded transition-colors cursor-pointer disabled:opacity-50"
                            >
                              <RefreshCw
                                className={`w-3.5 h-3.5 ${
                                  resendingId === attempt.attemptId ? 'animate-spin' : ''
                                }`}
                              />
                              Kirim Ulang
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => handleDownloadBackup(attempt)}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded transition-colors cursor-pointer"
                          >
                            <Download className="w-3.5 h-3.5" />
                            Unduh JSON
                          </button>
                          <button
                            type="button"
                            onClick={() => onDeleteAttempt(attempt.attemptId)}
                            aria-label="Hapus riwayat"
                            className="p-1.5 text-slate-400 hover:text-red-700 rounded transition-colors cursor-pointer"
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

      {/* Modal Pemulihan Sesi Terputus dari Server */}
      {showResumeModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          className="fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-4"
        >
          <div className="bg-white border border-slate-200 rounded-lg shadow-xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200">
              <div className="flex items-center gap-2">
                <History className="w-5 h-5 text-[#0F2A56]" />
                <h3 id="resume-modal-title" className="text-base font-display font-bold text-slate-900">
                  Lanjutkan Sesi Ujian Terputus
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowResumeModal(false)}
                aria-label="Tutup dialog"
                className="p-1 text-slate-400 hover:text-slate-700 rounded cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleServerResumeSubmit} className="p-5 space-y-4">
              <p className="text-xs text-slate-600 leading-relaxed">
                Pulihkan seluruh jawaban terakhir, nomor soal, tanda ragu-ragu, serta sisa waktu Anda meski browser tertutup atau pindah ke perangkat lain.
              </p>

              <div className="grid grid-cols-2 gap-2 p-1 bg-slate-100 rounded-md">
                <button
                  type="button"
                  onClick={() => {
                    setResumeError(null);
                    setResumeMode('code');
                  }}
                  className={`py-2 px-3 text-xs font-semibold rounded transition-colors cursor-pointer ${
                    resumeMode === 'code'
                      ? 'bg-[#0F2A56] text-white'
                      : 'text-slate-700 hover:bg-white'
                  }`}
                >
                  Pakai Kode Lanjut
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setResumeError(null);
                    setResumeMode('identity');
                  }}
                  className={`py-2 px-3 text-xs font-semibold rounded transition-colors cursor-pointer ${
                    resumeMode === 'identity'
                      ? 'bg-[#0F2A56] text-white'
                      : 'text-slate-700 hover:bg-white'
                  }`}
                >
                  Pakai Identitas
                </button>
              </div>

              {resumeMode === 'code' ? (
                <div>
                  <label
                    htmlFor="resume-code-input"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Kode Lanjut (6 Karakter) <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="resume-code-input"
                    type="text"
                    maxLength={6}
                    value={resumeCodeInput}
                    onChange={(e) => {
                      setResumeError(null);
                      setResumeCodeInput(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, ''));
                    }}
                    placeholder="CONTOH: K7M9P2"
                    autoComplete="off"
                    spellCheck={false}
                    className="w-full px-3.5 py-2.5 text-sm font-mono font-bold tracking-[0.22em] uppercase bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-900/20 focus:border-[#0F2A56]"
                  />
                  <p className="text-[11px] text-slate-500 mt-1">
                    Kode Lanjut tampil di bagian atas layar soal dan juga dapat diminta kepada Guru Pengawas.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="resume-subject"
                        className="block text-xs font-semibold text-slate-700 mb-1"
                      >
                        Mata Pelajaran <span className="text-red-600">*</span>
                      </label>
                      <select
                        id="resume-subject"
                        value={resumeSubject}
                        onChange={(e) => {
                          setResumeError(null);
                          setResumeSubject(e.target.value as ExamSubject);
                        }}
                        className="w-full px-3 py-2 text-xs sm:text-sm bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#0F2A56]"
                      >
                        {SUBJECT_LIST.map((s) => (
                          <option key={s.id} value={s.id}>
                            {s.name}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label
                        htmlFor="resume-grade"
                        className="block text-xs font-semibold text-slate-700 mb-1"
                      >
                        Tingkat <span className="text-red-600">*</span>
                      </label>
                      <select
                        id="resume-grade"
                        value={resumeGrade}
                        onChange={(e) => {
                          setResumeError(null);
                          setResumeGrade(e.target.value as ExamGrade);
                        }}
                        className="w-full px-3 py-2 text-xs sm:text-sm bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#0F2A56]"
                      >
                        {EXAM_PACK_ORDER.map((g) => (
                          <option key={g} value={g}>
                            Kelas {g}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="resume-name"
                      className="block text-xs font-semibold text-slate-700 mb-1"
                    >
                      Nama Lengkap (Sama seperti sebelumnya) <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="resume-name"
                      type="text"
                      value={resumeNameInput}
                      onChange={(e) => {
                        setResumeError(null);
                        setResumeNameInput(e.target.value);
                      }}
                      placeholder="Contoh: Siti Rahmawati"
                      className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#0F2A56]"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <div>
                      <label
                        htmlFor="resume-number"
                        className="block text-xs font-semibold text-slate-700 mb-1"
                      >
                        No. Absen / Peserta
                      </label>
                      <input
                        id="resume-number"
                        type="text"
                        value={resumeNumberInput}
                        onChange={(e) => {
                          setResumeError(null);
                          setResumeNumberInput(e.target.value);
                        }}
                        placeholder="Contoh: 14"
                        className="w-full px-3 py-2 text-sm font-mono bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#0F2A56]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="resume-class"
                        className="block text-xs font-semibold text-slate-700 mb-1"
                      >
                        Kelas Lengkap <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="resume-class"
                        type="text"
                        value={resumeClassInput}
                        onChange={(e) => {
                          setResumeError(null);
                          setResumeClassInput(e.target.value);
                        }}
                        placeholder="Contoh: XI-1"
                        className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#0F2A56]"
                      />
                    </div>
                  </div>
                </div>
              )}

              {tokenPolicy.requireToken && (
                <div className="bg-blue-50/80 border border-blue-200 rounded-md p-3 space-y-1.5">
                  <label
                    htmlFor="resume-token-input"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F2A56]"
                  >
                    <KeyRound className="w-3.5 h-3.5" />
                    <span>Token Ujian Aktif dari Guru Pengawas</span>
                  </label>
                  <input
                    id="resume-token-input"
                    type="text"
                    maxLength={6}
                    value={resumeTokenInput}
                    onChange={(e) => {
                      setResumeError(null);
                      setResumeTokenInput(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, ''));
                    }}
                    placeholder="6 KARAKTER TOKEN AKTIF"
                    autoComplete="off"
                    spellCheck={false}
                    className="w-full px-3 py-2 text-sm font-mono font-bold tracking-[0.22em] uppercase bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#0F2A56]"
                  />
                  <p className="text-[11px] text-slate-600">
                    Minta token terbaru dari Guru Pengawas untuk memverifikasi perangkat ini sebelum sesi dibuka kembali.
                  </p>
                </div>
              )}

              {resumeError && (
                <div
                  role="alert"
                  className="flex items-start gap-2 text-xs font-medium text-red-700 bg-red-50 border border-red-200 rounded-md px-3 py-2"
                >
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{resumeError}</span>
                </div>
              )}

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setShowResumeModal(false)}
                  className="px-3.5 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-300 rounded-md hover:bg-slate-50 cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={resumingServer}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#0F2A56] hover:bg-blue-900 disabled:opacity-60 rounded-md cursor-pointer"
                >
                  {resumingServer ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <History className="w-3.5 h-3.5" />
                  )}
                  <span>{resumingServer ? 'Memulihkan...' : 'Pulihkan & Lanjutkan'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal Konfirmasi Otomatis saat Terdeteksi Sesi Terputus di Server */}
      {detectedSession && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="detected-session-title"
          className="fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-4"
        >
          <div className="bg-white border border-slate-200 rounded-lg shadow-xl w-full max-w-md p-6 space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-md bg-amber-100 text-amber-800 flex items-center justify-center shrink-0">
                <History className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h3
                  id="detected-session-title"
                  className="text-base font-display font-bold text-slate-900"
                >
                  Sesi Ujian Sebelumnya Ditemukan
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Terdapat sesi ujian aktif yang tersimpan di server atas nama{' '}
                  <strong className="text-slate-900">{detectedSession.profile.name}</strong> (Kelas{' '}
                  {detectedSession.profile.className} ·{' '}
                  {getSubjectMeta(detectedSession.examSubject).shortName} Kelas{' '}
                  {detectedSession.examGrade}).
                </p>
              </div>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-md p-3.5 grid grid-cols-3 gap-2 text-center">
              <div>
                <p className="text-[11px] text-slate-500">Terjawab</p>
                <p className="text-sm font-mono font-bold text-slate-900">
                  {detectedSession.answeredCount}/
                  {getExamPack(detectedSession.examGrade, detectedSession.examSubject).questions.length || 35}
                </p>
              </div>
              <div>
                <p className="text-[11px] text-slate-500">Soal Terakhir</p>
                <p className="text-sm font-mono font-bold text-slate-900">
                  No. {detectedSession.currentQuestionNumber}
                </p>
              </div>
              <div>
                <p className="text-[11px] text-slate-500">Sisa Waktu</p>
                <p className="text-sm font-mono font-bold text-[#0F2A56]">
                  {detectedSession.isExpired
                    ? 'Habis'
                    : formatDurationHMS(detectedSession.remainingSeconds)}
                </p>
              </div>
            </div>

            {detectedSession.isExpired && (
              <p className="text-xs text-amber-900 bg-amber-50 border border-amber-200 rounded-md px-3 py-2">
                Waktu sesi sebelumnya sudah habis saat terputus. Pilih <strong>Lanjutkan Sesi</strong> agar seluruh jawaban yang sudah tersimpan langsung dikumpulkan ke server Guru.
              </p>
            )}

            <div className="flex flex-col gap-2 pt-1">
              <button
                type="button"
                disabled={resumingServer}
                onClick={handleConfirmResumeDetected}
                className="w-full py-2.5 px-4 text-xs sm:text-sm font-semibold text-white bg-[#0F2A56] hover:bg-blue-900 disabled:opacity-60 rounded-md inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                {resumingServer ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Play className="w-4 h-4" />
                )}
                <span>
                  {detectedSession.isExpired
                    ? 'Pulihkan & Kumpulkan Jawaban Tersimpan'
                    : 'Lanjutkan Sesi Sebelumnya'}
                </span>
              </button>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  disabled={resumingServer}
                  onClick={handleForceStartNewFromDetected}
                  className="py-2 px-3 text-xs font-semibold text-red-700 bg-red-50 hover:bg-red-100 border border-red-200 rounded-md cursor-pointer"
                >
                  Mulai Baru dari Awal
                </button>
                <button
                  type="button"
                  disabled={resumingServer}
                  onClick={() => setDetectedSession(null)}
                  className="py-2 px-3 text-xs font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-300 rounded-md cursor-pointer"
                >
                  Batal
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};
