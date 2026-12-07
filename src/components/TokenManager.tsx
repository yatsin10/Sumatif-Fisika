import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  Check,
  Clock,
  Copy,
  KeyRound,
  Loader2,
  Lock,
  RefreshCw,
  ShieldCheck,
  Unlock,
} from 'lucide-react';
import { SUBJECT_LIST, getSubjectAvailableGrades } from '../data/examPacks';
import { ExamSubject } from '../types/exam';
import { formatDurationHMS } from '../utils/scoring';

interface TokenHistoryItem {
  token: string;
  issuedAt: number;
  trigger: string;
}

interface TokenState {
  currentToken: string;
  issuedAt: number;
  expiresAt: number;
  refreshIntervalMinutes: number;
  requireToken: boolean;
  protectedSubjects: ExamSubject[];
  history: TokenHistoryItem[];
  serverTime: number;
}

interface TokenManagerProps {
  adminToken: string;
  onPolicyUpdated?: () => Promise<void> | void;
}

export const TokenManager: React.FC<TokenManagerProps> = ({ adminToken, onPolicyUpdated }) => {
  const [tokenState, setTokenState] = useState<TokenState | null>(null);
  const [clockOffsetMs, setClockOffsetMs] = useState(0);
  const [remainingSec, setRemainingSec] = useState(900);
  const [loading, setLoading] = useState(true);
  const [mutating, setMutating] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const autoRotatingRef = useRef(false);

  const applyServerState = useCallback((data: TokenState) => {
    const offset = (data.serverTime || Date.now()) - Date.now();
    setClockOffsetMs(offset);
    setTokenState(data);
    setRemainingSec(Math.max(0, Math.ceil((data.expiresAt - (Date.now() + offset)) / 1000)));
  }, []);

  const fetchTokenState = useCallback(
    async (silent = false) => {
      if (!silent) setLoading(true);
      try {
        const res = await fetch('/api/tokens', {
          headers: { Authorization: `Bearer ${adminToken}` },
          cache: 'no-store',
        });
        const data = (await res.json()) as TokenState & { error?: string };
        if (!res.ok || !data.currentToken) {
          if (!silent) setError(data.error || `Gagal memuat token ujian (HTTP ${res.status}).`);
          return;
        }
        setError(null);
        applyServerState(data);
      } catch {
        if (!silent) setError('Gagal menghubungi server untuk memuat token ujian.');
      } finally {
        if (!silent) setLoading(false);
        autoRotatingRef.current = false;
      }
    },
    [adminToken, applyServerState]
  );

  useEffect(() => {
    fetchTokenState(false);
  }, [fetchTokenState]);

  // 1-second countdown + automatic refresh when 15-minute window expires
  useEffect(() => {
    if (!tokenState) return;
    const tick = () => {
      const serverNow = Date.now() + clockOffsetMs;
      const rem = Math.max(0, Math.ceil((tokenState.expiresAt - serverNow) / 1000));
      setRemainingSec(rem);
      if (rem === 0 && !autoRotatingRef.current) {
        autoRotatingRef.current = true;
        fetchTokenState(true);
      }
    };
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, [tokenState, clockOffsetMs, fetchTokenState]);

  // Background sync every 60s while tab is visible in case another admin device rotated the token
  useEffect(() => {
    const timer = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        fetchTokenState(true);
      }
    }, 60000);
    return () => window.clearInterval(timer);
  }, [fetchTokenState]);

  const handleManualRefresh = async () => {
    setMutating(true);
    setError(null);
    try {
      const res = await fetch('/api/tokens', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify({ action: 'refresh' }),
      });
      const data = (await res.json()) as TokenState & { error?: string };
      if (!res.ok || !data.currentToken) {
        setError(data.error || 'Gagal memperbarui token ujian.');
        return;
      }
      applyServerState(data);
    } catch {
      setError('Gagal menghubungi server saat refresh token.');
    } finally {
      setMutating(false);
    }
  };

  const handleUpdatePolicy = async (
    nextRequireToken: boolean,
    nextProtectedSubjects: ExamSubject[]
  ) => {
    setMutating(true);
    setError(null);
    try {
      const res = await fetch('/api/tokens', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify({
          action: 'update_policy',
          requireToken: nextRequireToken,
          protectedSubjects: nextProtectedSubjects,
        }),
      });
      const data = (await res.json()) as TokenState & { error?: string };
      if (!res.ok || !data.currentToken) {
        setError(data.error || 'Gagal memperbarui pengaturan token mata pelajaran.');
        return;
      }
      applyServerState(data);
      await onPolicyUpdated?.();
    } catch {
      setError('Gagal menghubungi server saat memperbarui pengaturan.');
    } finally {
      setMutating(false);
    }
  };

  const toggleSubjectLock = (subjectId: ExamSubject) => {
    if (!tokenState) return;
    const exists = tokenState.protectedSubjects.includes(subjectId);
    const nextList = exists
      ? tokenState.protectedSubjects.filter((s) => s !== subjectId)
      : [...tokenState.protectedSubjects, subjectId];
    handleUpdatePolicy(tokenState.requireToken, nextList);
  };

  const handleCopyToken = async () => {
    if (!tokenState?.currentToken) return;
    try {
      await navigator.clipboard.writeText(tokenState.currentToken);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored if clipboard denied
    }
  };

  if (loading && !tokenState) {
    return (
      <section className="bg-white border border-slate-200 rounded-lg p-12 text-center space-y-3">
        <Loader2 className="w-7 h-7 text-[#0F2A56] animate-spin mx-auto" />
        <p className="text-sm text-slate-600">Memuat token ujian aktif dari server...</p>
      </section>
    );
  }

  const pctRemaining = Math.min(100, Math.max(0, Math.round((remainingSec / 900) * 100)));

  return (
    <div className="space-y-6">
      {error && (
        <div
          role="alert"
          className="bg-red-50 border border-red-200 rounded-lg px-4 py-3 text-xs sm:text-sm text-red-800 flex items-center gap-2"
        >
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Active 15-Minute Auto-Refreshing Token Banner */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 bg-[#0F2A56] text-white rounded-lg p-6 sm:p-8 flex flex-col justify-between space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-blue-200 uppercase tracking-wider">
                <KeyRound className="w-4 h-4" />
                <span>Token Ujian Aktif (Auto-Refresh Tiap 15 Menit)</span>
              </div>
              <p className="text-xs text-blue-100/90 max-w-md leading-relaxed">
                Berikan kode token ini kepada peserta didik saat membuka soal maupun saat selesai mengerjakan ujian untuk mengirim jawaban. Token otomatis diperbarui setiap 15 menit.
              </p>
            </div>

            <div className="flex items-center gap-2 px-3 py-1.5 rounded-md bg-blue-950/80 border border-blue-700 font-mono tabular-nums text-xs sm:text-sm font-bold">
              <Clock className="w-4 h-4 text-blue-300" />
              <span>{formatDurationHMS(remainingSec)}</span>
            </div>
          </div>

          <div className="bg-blue-950/60 border border-blue-800 rounded-lg px-5 py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-[11px] uppercase tracking-wider text-blue-300 font-semibold">
                Kode Token Saat Ini
              </span>
              <p
                data-testid="active-exam-token"
                className="text-4xl sm:text-5xl font-mono font-extrabold tracking-[0.25em] text-white mt-1 select-all"
              >
                {tokenState?.currentToken ?? '------'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handleCopyToken}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold bg-white text-[#0F2A56] hover:bg-blue-50 rounded-md transition-colors cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-700" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Tersalin!' : 'Salin Token'}</span>
              </button>
              <button
                type="button"
                disabled={mutating}
                onClick={handleManualRefresh}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold bg-emerald-600 hover:bg-emerald-700 text-white rounded-md transition-colors disabled:opacity-50 cursor-pointer"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${mutating ? 'animate-spin' : ''}`} />
                <span>Refresh Sekarang</span>
              </button>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs text-blue-200">
              <span>
                Berlaku sejak{' '}
                {tokenState
                  ? new Date(tokenState.issuedAt).toLocaleTimeString('id-ID', {
                      hour: '2-digit',
                      minute: '2-digit',
                      second: '2-digit',
                    })
                  : '–'}
              </span>
              <span>
                Refresh otomatis pukul{' '}
                {tokenState
                  ? new Date(tokenState.expiresAt).toLocaleTimeString('id-ID', {
                      hour: '2-digit',
                      minute: '2-digit',
                      second: '2-digit',
                    })
                  : '–'}
              </span>
            </div>
            <div className="h-2 bg-blue-950 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  remainingSec <= 60 ? 'bg-amber-400' : 'bg-emerald-400'
                }`}
                style={{ width: `${pctRemaining}%` }}
              />
            </div>
          </div>
        </div>

        {/* Master Toggle & Rotation History */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-lg p-6 flex flex-col justify-between space-y-5">
          <div className="space-y-3">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h3 className="text-sm sm:text-base font-display font-bold text-slate-900 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#0F2A56]" />
                <span>Status Proteksi Token</span>
              </h3>
              <span
                className={`text-xs font-semibold px-2.5 py-1 rounded ${
                  tokenState?.requireToken
                    ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                    : 'bg-slate-100 text-slate-600 border border-slate-200'
                }`}
              >
                {tokenState?.requireToken ? 'Wajib Token Aktif' : 'Nonaktif (Terbuka)'}
              </span>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              Saat aktif, setiap perangkat dan setiap peserta wajib memasukkan token 6 karakter di atas saat membuka soal maupun saat menyelesaikan ujian pada mata pelajaran yang ditandai <strong>Terkunci</strong>.
            </p>

            <button
              type="button"
              disabled={mutating || !tokenState}
              onClick={() =>
                tokenState &&
                handleUpdatePolicy(!tokenState.requireToken, tokenState.protectedSubjects)
              }
              className={`w-full py-2.5 px-4 text-xs sm:text-sm font-semibold rounded-md border transition-colors cursor-pointer disabled:opacity-50 ${
                tokenState?.requireToken
                  ? 'bg-red-50 border-red-200 text-red-800 hover:bg-red-100'
                  : 'bg-[#0F2A56] border-[#0F2A56] text-white hover:bg-blue-900'
              }`}
            >
              {tokenState?.requireToken
                ? 'Nonaktifkan Kewajiban Token Sementara'
                : 'Aktifkan Kewajiban Token Ujian'}
            </button>
          </div>

          <div className="space-y-2 border-t border-slate-200 pt-4">
            <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Riwayat Pembaruan Token Terakhir
            </h4>
            {!tokenState?.history?.length ? (
              <p className="text-xs text-slate-400">Belum ada riwayat rotasi.</p>
            ) : (
              <ul className="divide-y divide-slate-100 text-xs">
                {tokenState.history.slice(0, 5).map((item, idx) => (
                  <li key={`${item.token}-${item.issuedAt}-${idx}`} className="py-1.5 flex items-center justify-between">
                    <span className="font-mono font-bold text-[#0F2A56] tracking-wider">
                      {item.token}
                    </span>
                    <span className="text-slate-500">
                      {item.trigger === 'manual_admin'
                        ? 'Refresh Manual'
                        : item.trigger === 'auto_15m'
                          ? 'Otomatis 15 Menit'
                          : 'Token Awal'}{' '}
                      ·{' '}
                      {new Date(item.issuedAt).toLocaleTimeString('id-ID', {
                        hour: '2-digit',
                        minute: '2-digit',
                        second: '2-digit',
                      })}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>

      {/* Per-Subject Lock / Unlock Table */}
      <section className="bg-white border border-slate-200 rounded-lg overflow-hidden">
        <div className="p-5 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-base font-display font-bold text-slate-900">
              Daftar Mata Pelajaran yang Memerlukan Token Pembuka
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Pilih mata pelajaran mana saja yang harus dibuka menggunakan token 15 menit di atas sebelum siswa dapat mengerjakan ujian.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={mutating || !tokenState}
              onClick={() =>
                tokenState &&
                handleUpdatePolicy(
                  true,
                  SUBJECT_LIST.map((s) => s.id)
                )
              }
              className="px-3 py-1.5 text-xs font-semibold text-[#0F2A56] bg-blue-50 hover:bg-blue-100 rounded-md cursor-pointer disabled:opacity-50"
            >
              Kunci Semua ({SUBJECT_LIST.length} Mapel)
            </button>
            <button
              type="button"
              disabled={mutating || !tokenState}
              onClick={() => tokenState && handleUpdatePolicy(tokenState.requireToken, [])}
              className="px-3 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md cursor-pointer disabled:opacity-50"
            >
              Bebaskan Semua Mapel
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:gap-px bg-slate-200">
          {SUBJECT_LIST.map((subj) => {
            const availGrades = getSubjectAvailableGrades(subj.id);
            const isProtected = Boolean(
              tokenState?.requireToken && tokenState.protectedSubjects.includes(subj.id)
            );
            const inProtectedList = Boolean(tokenState?.protectedSubjects.includes(subj.id));

            return (
              <div
                key={subj.id}
                className="bg-white p-4 flex items-center justify-between gap-4 hover:bg-slate-50/70"
              >
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-slate-900 truncate">{subj.name}</p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {availGrades.length > 0
                      ? `Paket Siap: Kelas ${availGrades.join(', ')}`
                      : 'Naskah soal belum diunggah'}
                  </p>
                </div>

                <button
                  type="button"
                  disabled={mutating || !tokenState}
                  onClick={() => toggleSubjectLock(subj.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border text-xs font-semibold shrink-0 transition-colors cursor-pointer disabled:opacity-50 ${
                    isProtected
                      ? 'bg-[#0F2A56] border-[#0F2A56] text-white hover:bg-blue-900'
                      : inProtectedList
                        ? 'bg-amber-50 border-amber-200 text-amber-800 hover:bg-amber-100'
                        : 'bg-emerald-50 border-emerald-200 text-emerald-800 hover:bg-emerald-100'
                  }`}
                >
                  {isProtected ? (
                    <>
                      <Lock className="w-3.5 h-3.5" />
                      <span>Wajib Token</span>
                    </>
                  ) : inProtectedList ? (
                    <>
                      <Unlock className="w-3.5 h-3.5" />
                      <span>Siap Dikunci (Global Off)</span>
                    </>
                  ) : (
                    <>
                      <Unlock className="w-3.5 h-3.5" />
                      <span>Terbuka Bebas</span>
                    </>
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
