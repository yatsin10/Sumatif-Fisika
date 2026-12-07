import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Download,
  FileSpreadsheet,
  Loader2,
  Search,
  User,
  Users,
  X,
} from 'lucide-react';
import { PASSING_GRADE_SCORE } from '../data/examData';
import {
  SUBJECT_LIST,
  getExamPack,
  getSubjectMeta,
  normalizeExamGrade,
  normalizeExamSubject,
} from '../data/examPacks';
import { ExamAttempt, ExamGrade, ExamSubject } from '../types/exam';
import {
  exportClassSubjectExcel,
  exportStudentExcel,
} from '../utils/excelExport';
import {
  formatClassLabel,
  getPackDisplayMaxScore,
  normalizeClassKey,
} from '../utils/scoring';

interface ExcelExportModalProps {
  submissions: ExamAttempt[];
  initialSubject?: 'all' | ExamSubject;
  initialGrade?: 'all' | ExamGrade;
  initialClassKey?: string;
  onClose: () => void;
  onExported?: (notice: string) => void;
}

type ExportMode = 'class' | 'student';
const GRADES: ExamGrade[] = ['X', 'XI', 'XII'];

export const ExcelExportModal: React.FC<ExcelExportModalProps> = ({
  submissions,
  initialSubject = 'all',
  initialGrade = 'all',
  initialClassKey = 'all',
  onClose,
  onExported,
}) => {
  const [mode, setMode] = useState<ExportMode>('class');
  const [exportingKey, setExportingKey] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Counts by subject across all submissions
  const subjectCounts = useMemo(() => {
    const map = new Map<ExamSubject, number>();
    for (const s of submissions) {
      const subj = normalizeExamSubject(s.examSubject);
      map.set(subj, (map.get(subj) ?? 0) + 1);
    }
    return map;
  }, [submissions]);

  // Initial subject/grade selection prefers active Admin filter, else first subject with data
  const defaultSubject = useMemo<ExamSubject>(() => {
    if (initialSubject !== 'all') return initialSubject;
    const withData = SUBJECT_LIST.find((s) => (subjectCounts.get(s.id) ?? 0) > 0);
    return withData ? withData.id : 'fisika';
  }, [initialSubject, subjectCounts]);

  const [selectedSubject, setSelectedSubject] = useState<ExamSubject>(defaultSubject);

  const gradeCountsForSubject = useMemo(() => {
    const counts: Record<ExamGrade, number> = { X: 0, XI: 0, XII: 0 };
    for (const s of submissions) {
      if (normalizeExamSubject(s.examSubject) === selectedSubject) {
        counts[normalizeExamGrade(s.examGrade)] += 1;
      }
    }
    return counts;
  }, [submissions, selectedSubject]);

  const [selectedGrade, setSelectedGrade] = useState<ExamGrade>(() => {
    if (initialGrade !== 'all') return initialGrade;
    const match = submissions.find(
      (s) => normalizeExamSubject(s.examSubject) === defaultSubject
    );
    return match ? normalizeExamGrade(match.examGrade) : 'X';
  });

  // Auto-switch grade when subject changes if current grade has 0 submissions but another grade has data
  useEffect(() => {
    if (gradeCountsForSubject[selectedGrade] > 0) return;
    const availableGrade = GRADES.find((g) => gradeCountsForSubject[g] > 0);
    if (availableGrade) {
      setSelectedGrade(availableGrade);
    }
  }, [selectedSubject, gradeCountsForSubject, selectedGrade]);

  const [selectedClassKey, setSelectedClassKey] = useState<string>(initialClassKey || 'all');
  const [splitByClass, setSplitByClass] = useState<boolean>(true);

  const classOptionsForPack = useMemo(() => {
    const map = new Map<string, { key: string; label: string; count: number }>();
    for (const s of submissions) {
      if (
        normalizeExamSubject(s.examSubject) !== selectedSubject ||
        normalizeExamGrade(s.examGrade) !== selectedGrade
      ) {
        continue;
      }
      const key = normalizeClassKey(s.profile.className);
      const existing = map.get(key);
      if (existing) {
        existing.count += 1;
      } else {
        map.set(key, { key, label: formatClassLabel(s.profile.className), count: 1 });
      }
    }
    return Array.from(map.values()).sort((a, b) => a.label.localeCompare(b.label, 'id'));
  }, [submissions, selectedSubject, selectedGrade]);

  // Reset selectedClassKey to 'all' if it doesn't exist in the current subject+grade pack
  useEffect(() => {
    if (
      selectedClassKey !== 'all' &&
      !classOptionsForPack.some((opt) => opt.key === selectedClassKey)
    ) {
      setSelectedClassKey('all');
    }
  }, [classOptionsForPack, selectedClassKey]);

  const matchingClassAttempts = useMemo(() => {
    return submissions.filter((s) => {
      if (normalizeExamSubject(s.examSubject) !== selectedSubject) return false;
      if (normalizeExamGrade(s.examGrade) !== selectedGrade) return false;
      if (selectedClassKey !== 'all' && normalizeClassKey(s.profile.className) !== selectedClassKey) {
        return false;
      }
      return true;
    });
  }, [submissions, selectedSubject, selectedGrade, selectedClassKey]);

  const selectedClassLabel = useMemo(() => {
    if (selectedClassKey === 'all') return 'Semua Kelas';
    return (
      classOptionsForPack.find((c) => c.key === selectedClassKey)?.label || selectedClassKey
    );
  }, [selectedClassKey, classOptionsForPack]);

  // ── Per-Student mode state ────────────────────────────────────────────────
  const [studentSubjectFilter, setStudentSubjectFilter] = useState<'all' | ExamSubject>(
    initialSubject
  );
  const [studentClassFilter, setStudentClassFilter] = useState<string>(initialClassKey || 'all');
  const [studentQuery, setStudentQuery] = useState<string>('');
  const [selectedAttemptId, setSelectedAttemptId] = useState<string>('');

  const studentClassOptions = useMemo(() => {
    const map = new Map<string, { key: string; label: string; count: number }>();
    for (const s of submissions) {
      if (
        studentSubjectFilter !== 'all' &&
        normalizeExamSubject(s.examSubject) !== studentSubjectFilter
      ) {
        continue;
      }
      const key = normalizeClassKey(s.profile.className);
      const ex = map.get(key);
      if (ex) ex.count += 1;
      else map.set(key, { key, label: formatClassLabel(s.profile.className), count: 1 });
    }
    return Array.from(map.values()).sort((a, b) => a.label.localeCompare(b.label, 'id'));
  }, [submissions, studentSubjectFilter]);

  useEffect(() => {
    if (
      studentClassFilter !== 'all' &&
      !studentClassOptions.some((c) => c.key === studentClassFilter)
    ) {
      setStudentClassFilter('all');
    }
  }, [studentClassOptions, studentClassFilter]);

  const filteredStudents = useMemo(() => {
    const q = studentQuery.trim().toLowerCase();
    return submissions
      .filter((s) => {
        if (
          studentSubjectFilter !== 'all' &&
          normalizeExamSubject(s.examSubject) !== studentSubjectFilter
        ) {
          return false;
        }
        if (
          studentClassFilter !== 'all' &&
          normalizeClassKey(s.profile.className) !== studentClassFilter
        ) {
          return false;
        }
        if (q) {
          const hay = `${s.profile.name} ${s.profile.studentNumber} ${s.profile.className} ${
            getSubjectMeta(s.examSubject).name
          }`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      })
      .sort((a, b) => {
        const cmpClass = formatClassLabel(a.profile.className).localeCompare(
          formatClassLabel(b.profile.className),
          'id'
        );
        if (cmpClass !== 0) return cmpClass;
        return a.profile.name.localeCompare(b.profile.name, 'id');
      });
  }, [submissions, studentSubjectFilter, studentClassFilter, studentQuery]);

  const activeStudentAttempt = useMemo(() => {
    if (filteredStudents.length === 0) return null;
    return (
      filteredStudents.find((s) => s.attemptId === selectedAttemptId) ?? filteredStudents[0]
    );
  }, [filteredStudents, selectedAttemptId]);

  const activePack = useMemo(
    () => getExamPack(selectedGrade, selectedSubject),
    [selectedGrade, selectedSubject]
  );
  const activeDisplayMax = getPackDisplayMaxScore(selectedGrade, selectedSubject);
  const subjectMeta = getSubjectMeta(selectedSubject);

  const sortedSubjects = useMemo(() => {
    return [...SUBJECT_LIST].sort((a, b) => {
      const ca = subjectCounts.get(a.id) ?? 0;
      const cb = subjectCounts.get(b.id) ?? 0;
      if (ca > 0 && cb === 0) return -1;
      if (ca === 0 && cb > 0) return 1;
      return a.name.localeCompare(b.name, 'id');
    });
  }, [subjectCounts]);

  const handleDownloadClass = async () => {
    if (matchingClassAttempts.length === 0) return;
    setErrorMsg(null);
    setExportingKey('class');
    try {
      const filename = await exportClassSubjectExcel({
        attempts: submissions,
        subjectId: selectedSubject,
        grade: selectedGrade,
        classKey: selectedClassKey,
        classLabel:
          selectedClassKey === 'all' ? 'Semua Kelas' : `Kelas ${selectedClassLabel}`,
        splitByClass: selectedClassKey === 'all' && splitByClass,
      });
      onExported?.(
        `Berhasil mengunduh ${filename} (${matchingClassAttempts.length} siswa).`
      );
      onClose();
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Gagal membuat berkas Excel (.xlsx).'
      );
    } finally {
      setExportingKey(null);
    }
  };

  const handleDownloadStudent = async (attempt: ExamAttempt) => {
    setErrorMsg(null);
    setExportingKey(attempt.attemptId);
    try {
      const filename = await exportStudentExcel(attempt);
      onExported?.(`Berhasil mengunduh laporan Excel milik ${attempt.profile.name} (${filename}).`);
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Gagal membuat berkas Excel siswa.'
      );
    } finally {
      setExportingKey(null);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="excel-export-modal-title"
    >
      <div className="bg-white border border-slate-200 rounded-lg max-w-2xl w-full shadow-xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="px-5 py-4 border-b border-slate-200 flex items-start justify-between gap-3 bg-slate-50/70">
          <div className="flex items-start gap-3">
            <div className="p-2 bg-emerald-100 text-emerald-800 rounded-md shrink-0">
              <FileSpreadsheet className="w-5 h-5" />
            </div>
            <div>
              <h3
                id="excel-export-modal-title"
                className="text-base sm:text-lg font-display font-bold text-slate-900"
              >
                Unduh Hasil Siswa (Format Excel .xlsx)
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Pilih ekspor rekap per kelas sesuai mata pelajaran atau laporan lengkap per siswa.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup jendela unduh Excel"
            className="p-1.5 text-slate-400 hover:text-slate-700 rounded cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Mode Switcher Tabs */}
        <div className="px-5 pt-4">
          <div className="grid grid-cols-2 gap-2 p-1 bg-slate-100 rounded-md">
            <button
              type="button"
              onClick={() => {
                setMode('class');
                setErrorMsg(null);
              }}
              className={`inline-flex items-center justify-center gap-2 px-3 py-2 text-xs sm:text-sm font-semibold rounded transition-colors cursor-pointer ${
                mode === 'class'
                  ? 'bg-white text-[#0F2A56] shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Users className="w-4 h-4" />
              <span>Per Kelas (Sesuai Mapel)</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('student');
                setErrorMsg(null);
              }}
              className={`inline-flex items-center justify-center gap-2 px-3 py-2 text-xs sm:text-sm font-semibold rounded transition-colors cursor-pointer ${
                mode === 'student'
                  ? 'bg-white text-[#0F2A56] shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <User className="w-4 h-4" />
              <span>Per Siswa</span>
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="p-5 space-y-4 overflow-y-auto flex-1">
          {errorMsg && (
            <div
              role="alert"
              className="flex items-start gap-2 text-xs text-red-800 bg-red-50 border border-red-200 rounded-md px-3 py-2.5"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}

          {mode === 'class' ? (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label
                    htmlFor="excel-subject-select"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Mata Pelajaran
                  </label>
                  <select
                    id="excel-subject-select"
                    value={selectedSubject}
                    onChange={(e) => setSelectedSubject(e.target.value as ExamSubject)}
                    className="w-full px-3 py-2 text-xs sm:text-sm bg-white border border-slate-300 rounded-md text-slate-800 focus:outline-none focus:border-[#0F2A56]"
                  >
                    {sortedSubjects.map((s) => {
                      const cnt = subjectCounts.get(s.id) ?? 0;
                      return (
                        <option key={s.id} value={s.id}>
                          {s.name} ({cnt} hasil)
                        </option>
                      );
                    })}
                  </select>
                </div>

                <div>
                  <span className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Paket Tingkat Kelas
                  </span>
                  <div className="grid grid-cols-3 gap-1.5">
                    {GRADES.map((g) => {
                      const cnt = gradeCountsForSubject[g];
                      const active = selectedGrade === g;
                      return (
                        <button
                          key={g}
                          type="button"
                          onClick={() => setSelectedGrade(g)}
                          className={`px-2 py-2 text-xs font-semibold rounded-md border transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#0F2A56] border-[#0F2A56] text-white'
                              : cnt > 0
                                ? 'bg-white border-slate-300 text-slate-800 hover:bg-slate-50'
                                : 'bg-slate-50 border-slate-200 text-slate-400 hover:text-slate-600'
                          }`}
                        >
                          <div>Kelas {g}</div>
                          <div
                            className={`text-[10px] font-mono ${
                              active ? 'text-blue-200' : 'text-slate-500'
                            }`}
                          >
                            {cnt} siswa
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div>
                <label
                  htmlFor="excel-class-select"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  Pilih Kelas Siswa
                </label>
                <select
                  id="excel-class-select"
                  value={selectedClassKey}
                  onChange={(e) => setSelectedClassKey(e.target.value)}
                  className="w-full px-3 py-2 text-xs sm:text-sm bg-white border border-slate-300 rounded-md text-slate-800 focus:outline-none focus:border-[#0F2A56]"
                >
                  <option value="all">
                    Semua Kelas pada {subjectMeta.shortName} Kelas {selectedGrade} (
                    {gradeCountsForSubject[selectedGrade]} siswa)
                  </option>
                  {classOptionsForPack.map((opt) => (
                    <option key={opt.key} value={opt.key}>
                      Kelas {opt.label} ({opt.count} siswa)
                    </option>
                  ))}
                </select>
              </div>

              {selectedClassKey === 'all' && classOptionsForPack.length > 1 && (
                <label className="flex items-start gap-2.5 p-3 bg-slate-50 border border-slate-200 rounded-md cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={splitByClass}
                    onChange={(e) => setSplitByClass(e.target.checked)}
                    className="mt-0.5 h-4 w-4 rounded border-slate-300 text-emerald-700 focus:ring-emerald-700"
                  />
                  <span className="text-xs text-slate-700 leading-relaxed">
                    <strong className="text-slate-900">
                      Pisahkan sheet untuk setiap kelas ({classOptionsForPack.length} kelas)
                    </strong>
                    <br />
                    Selain sheet gabungan <em>Rekap Nilai</em>, buat tab sheet tersendiri untuk
                    masing-masing kelas ({classOptionsForPack.map((c) => c.label).join(', ')}).
                  </span>
                </label>
              )}

              {/* Preview Box */}
              <div className="bg-emerald-50/70 border border-emerald-200 rounded-md p-4 space-y-2 text-xs text-emerald-950">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-emerald-900">Ringkasan Berkas Excel</span>
                  <span className="font-mono font-bold text-emerald-800">
                    {matchingClassAttempts.length} siswa siap diunduh
                  </span>
                </div>
                <p className="text-emerald-900/90 leading-relaxed">
                  <strong>{subjectMeta.name}</strong> · Paket <strong>Kelas {selectedGrade}</strong>{' '}
                  · <strong>{selectedClassKey === 'all' ? 'Semua Kelas' : `Kelas ${selectedClassLabel}`}</strong>
                </p>
                <p className="text-[11px] text-emerald-900/80 leading-relaxed">
                  Isi sheet: <strong>Rekap Nilai</strong>
                  {selectedClassKey === 'all' && splitByClass && classOptionsForPack.length > 1
                    ? ` + ${classOptionsForPack.length} Sheet Kelas`
                    : ''}
                  , <strong>Skor Per Nomor ({activePack.questions.length} butir)</strong>
                  {activePack.essayNumbers.length > 0 ? ', dan Jawaban Uraian' : ''}.{' '}
                  {activeDisplayMax !== 100
                    ? `Skor akhir menggunakan pedoman skor maks. ${activeDisplayMax} (disertai kolom konversi Skala 100).`
                    : 'Skor maksimal 100 dengan statistik rata-rata, tertinggi, terendah, & ketuntasan KKM.'}
                </p>
                {matchingClassAttempts.length === 0 && (
                  <p className="text-[11px] font-semibold text-amber-800 bg-amber-50 border border-amber-200 rounded px-2.5 py-1.5">
                    Belum ada hasil ujian siswa untuk kombinasi mapel, paket, dan kelas ini.
                  </p>
                )}
              </div>
            </div>
          ) : (
            <div className="space-y-3.5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <select
                  aria-label="Filter mapel siswa"
                  value={studentSubjectFilter}
                  onChange={(e) =>
                    setStudentSubjectFilter(e.target.value as 'all' | ExamSubject)
                  }
                  className="px-3 py-2 text-xs bg-white border border-slate-300 rounded-md text-slate-800"
                >
                  <option value="all">Semua Mata Pelajaran ({submissions.length})</option>
                  {sortedSubjects
                    .filter((s) => (subjectCounts.get(s.id) ?? 0) > 0)
                    .map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name} ({subjectCounts.get(s.id) ?? 0})
                      </option>
                    ))}
                </select>

                <select
                  aria-label="Filter kelas siswa"
                  value={studentClassFilter}
                  onChange={(e) => setStudentClassFilter(e.target.value)}
                  className="px-3 py-2 text-xs bg-white border border-slate-300 rounded-md text-slate-800"
                >
                  <option value="all">Semua Kelas</option>
                  {studentClassOptions.map((c) => (
                    <option key={c.key} value={c.key}>
                      Kelas {c.label} ({c.count})
                    </option>
                  ))}
                </select>
              </div>

              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={studentQuery}
                  onChange={(e) => setStudentQuery(e.target.value)}
                  placeholder="Cari nama siswa atau nomor absen..."
                  className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#0F2A56]"
                />
              </div>

              <div className="border border-slate-200 rounded-md divide-y divide-slate-200 max-h-64 overflow-y-auto">
                {filteredStudents.length === 0 ? (
                  <p className="p-6 text-center text-xs text-slate-500">
                    Tidak ada siswa yang sesuai dengan filter.
                  </p>
                ) : (
                  filteredStudents.map((att) => {
                    const isSelected = activeStudentAttempt?.attemptId === att.attemptId;
                    const maxDisplay = getPackDisplayMaxScore(att.examGrade, att.examSubject);
                    const passed = att.totalScore >= PASSING_GRADE_SCORE;
                    const isBusy = exportingKey === att.attemptId;
                    return (
                      <div
                        key={att.attemptId}
                        onClick={() => setSelectedAttemptId(att.attemptId)}
                        className={`px-3.5 py-2.5 flex items-center justify-between gap-3 cursor-pointer transition-colors ${
                          isSelected ? 'bg-emerald-50/70' : 'hover:bg-slate-50'
                        }`}
                      >
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2">
                            <span className="text-xs sm:text-sm font-semibold text-slate-900 truncate">
                              {att.profile.name}
                            </span>
                            <span className="text-[11px] font-mono text-slate-500 shrink-0">
                              No. {att.profile.studentNumber}
                            </span>
                          </div>
                          <div className="text-[11px] text-slate-500 flex flex-wrap items-center gap-x-2 gap-y-0.5 mt-0.5">
                            <span>Kelas {formatClassLabel(att.profile.className)}</span>
                            <span>·</span>
                            <span className="font-medium text-[#0F2A56]">
                              {getSubjectMeta(att.examSubject).shortName} Kls{' '}
                              {normalizeExamGrade(att.examGrade)}
                            </span>
                            <span>·</span>
                            <span
                              className={`inline-flex items-center gap-0.5 font-mono font-semibold ${
                                passed ? 'text-emerald-700' : 'text-red-700'
                              }`}
                            >
                              {passed && <CheckCircle2 className="w-3 h-3" />}
                              Skor {att.totalScore}/{maxDisplay}
                            </span>
                          </div>
                        </div>

                        <button
                          type="button"
                          disabled={exportingKey !== null}
                          onClick={(e) => {
                            e.stopPropagation();
                            void handleDownloadStudent(att);
                          }}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 text-[11px] font-semibold text-emerald-800 bg-emerald-100 hover:bg-emerald-200 rounded cursor-pointer shrink-0 disabled:opacity-50"
                        >
                          {isBusy ? (
                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          ) : (
                            <Download className="w-3.5 h-3.5" />
                          )}
                          <span>.xlsx</span>
                        </button>
                      </div>
                    );
                  })
                )}
              </div>

              <p className="text-[11px] text-slate-500">
                File Excel per siswa berisi 3 sheet: <strong>Ringkasan Siswa</strong> (identitas,
                rekap per tipe, level, & domain), <strong>Detail Jawaban</strong> (jawaban vs
                kunci), dan <strong>Penilaian Uraian</strong> (rincian aspek rubrik & umpan balik
                AI).
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-5 py-3.5 border-t border-slate-200 bg-slate-50/70 flex items-center justify-end gap-2.5">
          <button
            type="button"
            disabled={exportingKey !== null}
            onClick={onClose}
            className="px-3.5 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-300 rounded-md hover:bg-slate-50 cursor-pointer"
          >
            Tutup
          </button>

          {mode === 'class' ? (
            <button
              type="button"
              disabled={matchingClassAttempts.length === 0 || exportingKey !== null}
              onClick={handleDownloadClass}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-md cursor-pointer disabled:opacity-45"
            >
              {exportingKey === 'class' ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <FileSpreadsheet className="w-3.5 h-3.5" />
              )}
              <span>
                {exportingKey === 'class'
                  ? 'Membuat Excel...'
                  : `Unduh Excel Kelas (${matchingClassAttempts.length} Siswa)`}
              </span>
            </button>
          ) : (
            <button
              type="button"
              disabled={!activeStudentAttempt || exportingKey !== null}
              onClick={() => {
                if (activeStudentAttempt) void handleDownloadStudent(activeStudentAttempt);
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-md cursor-pointer disabled:opacity-45"
            >
              {exportingKey && exportingKey === activeStudentAttempt?.attemptId ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <FileSpreadsheet className="w-3.5 h-3.5" />
              )}
              <span>
                {activeStudentAttempt
                  ? `Unduh Excel: ${activeStudentAttempt.profile.name}`
                  : 'Pilih Siswa'}
              </span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
