import React, { useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  CheckCircle2,
  Download,
  Loader2,
  Save,
  Trash2,
  Upload,
} from 'lucide-react';
import {
  EXAM_PACK_ORDER,
  SUBJECT_LIST,
  buildPackKey,
  getExamPack,
  getSubjectMeta,
} from '../data/examPacks';
import { ExamGrade, ExamQuestion, ExamSubject, Stimulus } from '../types/exam';

interface QuestionBankManagerProps {
  adminToken: string;
  packsRevision?: number;
  onPacksUpdated: () => Promise<void>;
}

function buildTemplatePayload(subjectId: ExamSubject, grade: ExamGrade) {
  const meta = getSubjectMeta(subjectId);
  const stimuli: Stimulus[] = [
    {
      id: 1,
      title: `Stimulus 1 — Konteks Materi ${meta.name} Kelas ${grade}`,
      questionRange: 'Untuk soal nomor 1–4',
      paragraphs: [
        `Tuliskan wacana, data tabel, atau kutipan kasus untuk mata pelajaran ${meta.name} Kelas ${grade} di sini.`,
      ],
      note: 'Sesuaikan stimulus, soal, kunci jawaban, dan rubrik uraian sebelum diunggah.',
    },
  ];

  const questions: ExamQuestion[] = [
    {
      number: 1,
      type: 'pg',
      stimulusId: 1,
      level: 'L1',
      domain: 'literasi',
      topic: `Konsep Dasar ${meta.shortName}`,
      maxScore: 2,
      prompt: `Contoh soal Pilihan Ganda ${meta.name} Kelas ${grade}: tuliskan pertanyaan di sini.`,
      options: [
        { letter: 'A', text: 'Pilihan jawaban A' },
        { letter: 'B', text: 'Pilihan jawaban B' },
        { letter: 'C', text: 'Pilihan jawaban C' },
        { letter: 'D', text: 'Pilihan jawaban D' },
        { letter: 'E', text: 'Pilihan jawaban E' },
      ],
      correctAnswer: 'A',
      explanation: 'Tuliskan pembahasan singkat mengapa A benar.',
    },
    {
      number: 2,
      type: 'pg_kompleks',
      stimulusId: 1,
      level: 'L2',
      domain: 'literasi',
      topic: `Analisis Pernyataan ${meta.shortName}`,
      maxScore: 3,
      instruction: 'Pilihlah tepat 3 pernyataan yang benar.',
      prompt: 'Manakah tiga pernyataan yang sesuai dengan stimulus di atas?',
      options: [
        { letter: 'A', text: 'Pernyataan benar 1' },
        { letter: 'B', text: 'Pernyataan benar 2' },
        { letter: 'C', text: 'Pernyataan pengecoh 1' },
        { letter: 'D', text: 'Pernyataan benar 3' },
        { letter: 'E', text: 'Pernyataan pengecoh 2' },
      ],
      correctAnswers: ['A', 'B', 'D'],
      explanation: 'Pernyataan A, B, dan D sesuai dengan konsep pada stimulus.',
    },
    {
      number: 3,
      type: 'benar_salah',
      stimulusId: 1,
      level: 'L2',
      domain: 'numerasi',
      topic: `Evaluasi Kasus ${meta.shortName}`,
      maxScore: 2,
      prompt: 'Tentukan Benar atau Salah untuk setiap pernyataan berikut.',
      statements: [
        { index: 1, text: 'Pernyataan pertama yang bernilai benar.', correct: 'B' },
        { index: 2, text: 'Pernyataan kedua yang bernilai salah.', correct: 'S' },
        { index: 3, text: 'Pernyataan ketiga yang bernilai benar.', correct: 'B' },
      ],
      explanation: 'Pernyataan 1 dan 3 tepat, sedangkan pernyataan 2 keliru.',
    },
    {
      number: 4,
      type: 'uraian',
      stimulusId: 1,
      level: 'L3',
      domain: 'numerasi',
      topic: `Pemecahan Masalah ${meta.shortName}`,
      maxScore: 8,
      prompt: `Tuliskan analisis dan kesimpulan Anda terkait permasalahan ${meta.name} pada stimulus di atas.`,
      idealAnswer: [
        '1) Identifikasi konsep utama dan fakta pada stimulus.',
        '2) Uraikan langkah analisis atau pembuktian secara runtut.',
        '3) Berikan kesimpulan akhir yang tepat.',
      ],
      alternativeAnswers: ['Penjelasan dengan redaksi berbeda tetap diterima selama konsep tepat.'],
      rubric: [
        {
          id: 'a1',
          aspectName: 'Identifikasi konsep dan fakta utama',
          maxScore: 2,
          score2Desc: 'Lengkap dan tepat',
          score1Desc: 'Sebagian tepat',
          score0Desc: 'Tidak ada/keliru',
        },
        {
          id: 'a2',
          aspectName: 'Ketepatan langkah analisis/argumen',
          maxScore: 2,
          score2Desc: 'Runtut dan logis',
          score1Desc: 'Kurang runtut',
          score0Desc: 'Tidak ada/keliru',
        },
        {
          id: 'a3',
          aspectName: 'Penerapan konsep mata pelajaran',
          maxScore: 2,
          score2Desc: 'Konsep diterapkan akurat',
          score1Desc: 'Ada kekeliruan kecil',
          score0Desc: 'Tidak sesuai konsep',
        },
        {
          id: 'a4',
          aspectName: 'Kesimpulan akhir',
          maxScore: 2,
          score2Desc: 'Jelas dan sesuai konteks',
          score1Desc: 'Kurang lengkap',
          score0Desc: 'Tidak ada kesimpulan',
        },
      ],
      explanation: 'Penilaian mengacu pada 4 aspek rubrik dengan skor maksimal 8.',
    },
  ];

  return {
    subjectId,
    grade,
    subtitle: meta.description,
    stimuli,
    questions,
  };
}

export const QuestionBankManager: React.FC<QuestionBankManagerProps> = ({
  adminToken,
  packsRevision,
  onPacksUpdated,
}) => {
  const [targetSubject, setTargetSubject] = useState<ExamSubject>('pai');
  const [targetGrade, setTargetGrade] = useState<ExamGrade>('XI');
  const [subtitle, setSubtitle] = useState('');
  const [jsonText, setJsonText] = useState('');
  const [saving, setSaving] = useState(false);
  const [deletingKey, setDeletingKey] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ type: 'ok' | 'err'; msg: string } | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const parsedPreview = useMemo(() => {
    if (!jsonText.trim()) return null;
    try {
      const parsed = JSON.parse(jsonText) as {
        subtitle?: string;
        stimuli?: Stimulus[];
        questions?: ExamQuestion[];
      };
      if (!parsed || !Array.isArray(parsed.questions)) {
        return { error: 'JSON harus memiliki array "questions".' };
      }
      const stimuliCount = Array.isArray(parsed.stimuli) ? parsed.stimuli.length : 0;
      const totalScore = parsed.questions.reduce((s, q) => s + (Number(q?.maxScore) || 0), 0);
      return {
        stimuliCount,
        questionCount: parsed.questions.length,
        pgCount: parsed.questions.filter((q) => q.type === 'pg').length,
        pgkCount: parsed.questions.filter((q) => q.type === 'pg_kompleks').length,
        bsCount: parsed.questions.filter((q) => q.type === 'benar_salah').length,
        uraianCount: parsed.questions.filter((q) => q.type === 'uraian').length,
        totalScore,
        stimuli: Array.isArray(parsed.stimuli) ? parsed.stimuli : [],
        questions: parsed.questions,
        subtitle: typeof parsed.subtitle === 'string' ? parsed.subtitle : undefined,
      };
    } catch (err) {
      return {
        error: err instanceof Error ? `Format JSON tidak valid: ${err.message}` : 'JSON tidak valid.',
      };
    }
  }, [jsonText]);

  const handleLoadTemplateToEditor = () => {
    const tpl = buildTemplatePayload(targetSubject, targetGrade);
    setSubtitle(tpl.subtitle);
    setJsonText(JSON.stringify({ stimuli: tpl.stimuli, questions: tpl.questions }, null, 2));
    setFeedback(null);
  };

  const handleDownloadTemplate = () => {
    const tpl = buildTemplatePayload(targetSubject, targetGrade);
    const blob = new Blob([JSON.stringify(tpl, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Template_Soal_${targetSubject}_Kelas_${targetGrade}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleFilePick = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as {
        subjectId?: ExamSubject;
        grade?: ExamGrade;
        subtitle?: string;
        stimuli?: Stimulus[];
        questions?: ExamQuestion[];
      };
      if (parsed.subjectId && SUBJECT_LIST.some((s) => s.id === parsed.subjectId)) {
        setTargetSubject(parsed.subjectId);
      }
      if (parsed.grade && EXAM_PACK_ORDER.includes(parsed.grade)) {
        setTargetGrade(parsed.grade);
      }
      if (typeof parsed.subtitle === 'string') {
        setSubtitle(parsed.subtitle);
      }
      setJsonText(
        JSON.stringify(
          {
            stimuli: Array.isArray(parsed.stimuli) ? parsed.stimuli : [],
            questions: Array.isArray(parsed.questions) ? parsed.questions : [],
          },
          null,
          2
        )
      );
      setFeedback(null);
    } catch {
      setFeedback({ type: 'err', msg: 'Berkas yang dipilih bukan JSON yang valid.' });
    } finally {
      if (fileRef.current) fileRef.current.value = '';
    }
  };

  const handleSavePack = async () => {
    if (!parsedPreview || 'error' in parsedPreview) {
      setFeedback({
        type: 'err',
        msg: parsedPreview?.error || 'Masukkan data JSON soal yang valid terlebih dahulu.',
      });
      return;
    }

    setSaving(true);
    setFeedback(null);
    try {
      const res = await fetch('/api/packs', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify({
          subjectId: targetSubject,
          grade: targetGrade,
          subtitle: subtitle.trim() || parsedPreview.subtitle || getSubjectMeta(targetSubject).description,
          stimuli: parsedPreview.stimuli,
          questions: parsedPreview.questions,
        }),
      });
      const data = (await res.json()) as { saved?: boolean; error?: string };
      if (!res.ok || !data.saved) {
        setFeedback({ type: 'err', msg: data.error || `Gagal menyimpan paket soal (HTTP ${res.status}).` });
        return;
      }
      await onPacksUpdated();
      setFeedback({
        type: 'ok',
        msg: `Paket soal ${getSubjectMeta(targetSubject).name} Kelas ${targetGrade} (${parsedPreview.questionCount} soal) berhasil diaktifkan untuk siswa.`,
      });
    } catch {
      setFeedback({ type: 'err', msg: 'Gagal menghubungi server saat menyimpan paket soal.' });
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteCustomPack = async (subjectId: ExamSubject, grade: ExamGrade) => {
    const packKey = buildPackKey(subjectId, grade);
    setDeletingKey(packKey);
    setFeedback(null);
    try {
      const res = await fetch(`/api/packs?packKey=${encodeURIComponent(packKey)}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${adminToken}` },
      });
      const data = (await res.json()) as { deleted?: boolean; error?: string };
      if (!res.ok || !data.deleted) {
        setFeedback({ type: 'err', msg: data.error || 'Gagal menghapus paket soal kustom.' });
        return;
      }
      await onPacksUpdated();
      setFeedback({
        type: 'ok',
        msg: `Paket kustom ${getSubjectMeta(subjectId).name} Kelas ${grade} telah dihapus.`,
      });
    } catch {
      setFeedback({ type: 'err', msg: 'Gagal menghubungi server saat menghapus paket.' });
    } finally {
      setDeletingKey(null);
    }
  };

  // Reference packsRevision so TS doesn't warn and grid reflects updates cleanly
  void packsRevision;

  return (
    <div className="space-y-6">
      {/* Status Matrix for All 10 Subjects */}
      <section className="bg-white border border-slate-200 rounded-lg overflow-hidden">
        <div className="p-5 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-display font-bold text-slate-900 flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-[#0F2A56]" />
              <span>Status Ketersediaan Bank Soal ({SUBJECT_LIST.length} Mata Pelajaran × Kelas X, XI, XII)</span>
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Klik salah satu kotak kelas di bawah untuk mengisi atau memperbarui naskah soal melalui formulir unggah JSON di bagian bawah.
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs sm:text-sm border-collapse">
            <thead>
              <tr className="bg-slate-50 text-slate-600 border-b border-slate-200">
                <th className="text-left px-5 py-3 w-12">No</th>
                <th className="text-left px-4 py-3">Mata Pelajaran</th>
                {EXAM_PACK_ORDER.map((g) => (
                  <th key={g} className="text-center px-4 py-3">
                    Kelas {g}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {SUBJECT_LIST.map((subj, idx) => (
                <tr key={subj.id} className="hover:bg-slate-50/70">
                  <td className="px-5 py-3 font-mono text-slate-500">{idx + 1}</td>
                  <td className="px-4 py-3">
                    <p className="font-semibold text-slate-900">{subj.name}</p>
                    <p className="text-[11px] text-slate-500 line-clamp-1">{subj.description}</p>
                  </td>
                  {EXAM_PACK_ORDER.map((grade) => {
                    const pack = getExamPack(grade, subj.id);
                    const isEditingThis = targetSubject === subj.id && targetGrade === grade;
                    const packKey = buildPackKey(subj.id, grade);
                    return (
                      <td key={grade} className="px-3 py-3 text-center whitespace-nowrap">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => {
                              setTargetSubject(subj.id);
                              setTargetGrade(grade);
                              setSubtitle(pack.subtitle);
                              setFeedback(null);
                              if (pack.available && pack.questions.length > 0) {
                                setJsonText(
                                  JSON.stringify(
                                    { stimuli: pack.stimuli, questions: pack.questions },
                                    null,
                                    2
                                  )
                                );
                              }
                            }}
                            className={`px-2.5 py-1.5 rounded border text-xs font-semibold transition-colors cursor-pointer ${
                              isEditingThis
                                ? 'bg-[#0F2A56] border-[#0F2A56] text-white'
                                : pack.available
                                  ? 'bg-emerald-50 border-emerald-200 text-emerald-800 hover:bg-emerald-100'
                                  : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                            }`}
                          >
                            {pack.available
                              ? `${pack.questions.length} Soal · ${pack.isCustom ? 'Kustom' : 'Siap'}`
                              : 'Belum Diunggah'}
                          </button>

                          {pack.isCustom && (
                            <button
                              type="button"
                              disabled={deletingKey === packKey}
                              onClick={() => handleDeleteCustomPack(subj.id, grade)}
                              title={`Hapus paket kustom ${subj.shortName} Kelas ${grade}`}
                              className="p-1.5 text-slate-400 hover:text-red-700 rounded cursor-pointer disabled:opacity-40"
                            >
                              {deletingKey === packKey ? (
                                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                              ) : (
                                <Trash2 className="w-3.5 h-3.5" />
                              )}
                            </button>
                          )}
                        </div>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* JSON Upload / Activation Form */}
      <section className="bg-white border border-slate-200 rounded-lg p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
          <div>
            <h3 className="text-base font-display font-bold text-slate-900">
              Unggah / Edit Paket Soal JSON Mata Pelajaran
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Anda dapat mengunduh template JSON terlebih dahulu, mengisi soal dari naskah PDF/Word Anda, lalu mengunggahnya untuk langsung mengaktifkan ujian bagi siswa.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleLoadTemplateToEditor}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-[#0F2A56] bg-blue-50 hover:bg-blue-100 rounded-md cursor-pointer"
            >
              Isi Contoh Template ke Editor
            </button>
            <button
              type="button"
              onClick={handleDownloadTemplate}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-md cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              Unduh Template JSON
            </button>
            <input
              ref={fileRef}
              type="file"
              accept=".json,application/json"
              onChange={handleFilePick}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-md cursor-pointer"
            >
              <Upload className="w-3.5 h-3.5" />
              Pilih File JSON
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label htmlFor="qb-subject" className="block text-xs font-semibold text-slate-700 mb-1.5">
              Mata Pelajaran Target
            </label>
            <select
              id="qb-subject"
              value={targetSubject}
              onChange={(e) => setTargetSubject(e.target.value as ExamSubject)}
              className="w-full px-3 py-2 text-xs sm:text-sm bg-white border border-slate-300 rounded-md"
            >
              {SUBJECT_LIST.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="qb-grade" className="block text-xs font-semibold text-slate-700 mb-1.5">
              Tingkat Kelas
            </label>
            <select
              id="qb-grade"
              value={targetGrade}
              onChange={(e) => setTargetGrade(e.target.value as ExamGrade)}
              className="w-full px-3 py-2 text-xs sm:text-sm bg-white border border-slate-300 rounded-md"
            >
              {EXAM_PACK_ORDER.map((g) => (
                <option key={g} value={g}>
                  Kelas {g}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="qb-subtitle" className="block text-xs font-semibold text-slate-700 mb-1.5">
              Ringkasan Materi (Opsional)
            </label>
            <input
              id="qb-subtitle"
              type="text"
              value={subtitle}
              onChange={(e) => setSubtitle(e.target.value)}
              placeholder={getSubjectMeta(targetSubject).description}
              className="w-full px-3 py-2 text-xs sm:text-sm bg-white border border-slate-300 rounded-md"
            />
          </div>
        </div>

        <div>
          <label htmlFor="qb-json" className="block text-xs font-semibold text-slate-700 mb-1.5">
            Data JSON Paket Soal (<code className="font-mono">{`{ "stimuli": [...], "questions": [...] }`}</code>)
          </label>
          <textarea
            id="qb-json"
            rows={12}
            value={jsonText}
            onChange={(e) => {
              setJsonText(e.target.value);
              setFeedback(null);
            }}
            placeholder='Tempel JSON paket soal di sini atau klik "Isi Contoh Template ke Editor"...'
            className="w-full p-3.5 font-mono text-xs bg-slate-50 border border-slate-300 rounded-md focus:outline-none focus:border-[#0F2A56]"
          />
        </div>

        {parsedPreview && (
          <div
            className={`rounded-md border px-4 py-3 text-xs ${
              'error' in parsedPreview
                ? 'bg-red-50 border-red-200 text-red-800'
                : 'bg-blue-50/70 border-blue-200 text-slate-800'
            }`}
          >
            {'error' in parsedPreview ? (
              <p className="font-semibold">{parsedPreview.error}</p>
            ) : (
              <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
                <span>
                  <strong>Stimulus:</strong> {parsedPreview.stimuliCount}
                </span>
                <span>
                  <strong>Total Soal:</strong> {parsedPreview.questionCount}
                </span>
                <span>
                  <strong>PG:</strong> {parsedPreview.pgCount} · <strong>PGK:</strong>{' '}
                  {parsedPreview.pgkCount} · <strong>B–S:</strong> {parsedPreview.bsCount} ·{' '}
                  <strong>Uraian:</strong> {parsedPreview.uraianCount}
                </span>
                <span>
                  <strong>Total Skor Maks:</strong> {parsedPreview.totalScore}
                </span>
              </div>
            )}
          </div>
        )}

        {feedback && (
          <div
            role="status"
            className={`flex items-center gap-2 rounded-md border px-4 py-3 text-xs sm:text-sm ${
              feedback.type === 'ok'
                ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                : 'bg-red-50 border-red-200 text-red-800'
            }`}
          >
            {feedback.type === 'ok' ? (
              <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-700" />
            ) : (
              <AlertCircle className="w-4 h-4 shrink-0 text-red-700" />
            )}
            <span>{feedback.msg}</span>
          </div>
        )}

        <div className="flex justify-end">
          <button
            type="button"
            disabled={saving || !parsedPreview || 'error' in parsedPreview}
            onClick={handleSavePack}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#0F2A56] hover:bg-blue-900 rounded-md disabled:opacity-40 cursor-pointer"
          >
            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            <span>
              Simpan & Aktifkan {getSubjectMeta(targetSubject).shortName} Kelas {targetGrade}
            </span>
          </button>
        </div>
      </section>
    </div>
  );
};
