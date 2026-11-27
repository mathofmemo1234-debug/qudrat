import React, { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Download,
  FileJson,
  GitBranch,
  Layers,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { NormalizedQuestion, Question, TestPack, UnifiedBankState } from '../../types/qudrat';
import { toArabicDigits } from '../../utils/arabicNumbers';
import { BankAuditReport, IncomingMergeResult, mergeIncomingPack } from '../../utils/dedup';

interface DedupAndImportViewProps {
  packs: TestPack[];
  allQuestions: NormalizedQuestion[];
  unifiedBank: UnifiedBankState;
  audit: BankAuditReport;
  onAddPack: (pack: TestPack) => void;
  onResetCustomPacks: () => void;
}

const DEMO_INCOMING_101: Question[] = [
  {
    id: 'p101-q01-dup',
    packId: 'pack-101',
    originalNumber: 1,
    section: 'quantitative',
    category: 'arithmetic',
    subSkill: 'الساعة والزمن',
    difficulty: 'easy',
    prompt: 'إذا خرج فهد من منزله الساعة ٩ مساءً وعاد بعد ١٦ ساعة ، متى عاد فهد إلى منزله؟',
    choices: {
      أ: '١ مساءً',
      ب: '١١ مساءً',
      ج: '١ صباحاً',
      د: '١١ صباحاً',
    },
    correctAnswer: 'أ',
    solutionSteps: ['نضيف ١٢ ساعة لتصبح ٩ صباحاً، ثم ٤ ساعات فتكون ١ مساءً.'],
    solutionSummary: 'يعود الساعة ١ مساءً (أ).',
    keywords: ['ساعة', 'زمن'],
  },
  {
    id: 'p101-q02-similar-nums',
    packId: 'pack-101',
    originalNumber: 2,
    section: 'quantitative',
    category: 'arithmetic',
    subSkill: 'السرعة والمسافة والزمن',
    difficulty: 'easy',
    prompt: 'سيارة تسير بسرعة ٢٤ كم / س كم كيلومتراً تسير في ساعة و ٢٠ دقيقة؟',
    choices: {
      أ: '[[28]]',
      ب: '[[32]]',
      ج: '[[36]]',
      د: '[[40]]',
    },
    correctAnswer: 'ب',
    solutionSteps: [
      'الزمن = [[1 + frac{20}{60} = frac{4}{3}]] ساعة.',
      'المسافة = [[24 × frac{4}{3} = 32]] كم.',
    ],
    solutionSummary: '٢٤ × ٤/٣ = ٣٢ كم (ب).',
    keywords: ['سرعة', 'مسافة', 'زمن'],
  },
  {
    id: 'p101-q03-new',
    packId: 'pack-101',
    originalNumber: 3,
    section: 'quantitative',
    category: 'algebra',
    subSkill: 'الجذور والأسس',
    difficulty: 'medium',
    prompt: 'إذا كان [[sqrt{س + 9} = 5]] ، فما قيمة [[pow{س}{2}]] ؟',
    choices: {
      أ: '[[16]]',
      ب: '[[64]]',
      ج: '[[256]]',
      د: '[[400]]',
    },
    correctAnswer: 'ج',
    solutionSteps: [
      'بتربيع الطرفين: [[س + 9 = 25]] ← [[س = 16]].',
      'إذن [[pow{س}{2} = pow{16}{2} = 256]].',
    ],
    solutionSummary: 'س = ١٦ ← س² = ٢٥٦ (ج).',
    keywords: ['جذر', 'تربيع'],
  },
];

export const DedupAndImportView: React.FC<DedupAndImportViewProps> = ({
  packs,
  allQuestions,
  unifiedBank,
  audit,
  onAddPack,
  onResetCustomPacks,
}) => {
  const [packCode, setPackCode] = useState('101');
  const [packTitle, setPackTitle] = useState('نموذج ١٠١ — حزمة إضافية');
  const [jsonInput, setJsonInput] = useState('');
  const [lastResult, setLastResult] = useState<IncomingMergeResult | null>(null);
  const [parseError, setParseError] = useState<string | null>(null);

  const processIncoming = (incoming: Question[], code: string, title: string) => {
    const result = mergeIncomingPack(allQuestions, incoming);
    setLastResult(result);

    // Keep full pack slot list (so unifiedBank records reused appearances on the new pack too!)
    onAddPack({
      id: `pack-${code}-${Date.now()}`,
      code,
      title,
      description: `حزمة مفحوصة آلياً (${toArabicDigits(result.accepted.length)} سؤال جديد، ${toArabicDigits(result.blockedDuplicates.length)} مكرر مربوط بأصله)`,
      sourceLabel: `استيراد (${code})`,
      createdAt: new Date().toISOString().slice(0, 10),
      status: 'published',
      storageSource: 'local',
      questions: incoming.map((q, idx) => ({
        ...q,
        packId: `pack-${code}`,
        originalNumber: q.originalNumber || idx + 1,
      })),
    });
  };

  const handleImportJson = () => {
    setParseError(null);
    try {
      const parsed = JSON.parse(jsonInput);
      const list: Question[] = Array.isArray(parsed) ? parsed : parsed.questions;
      if (!Array.isArray(list) || list.length === 0) {
        setParseError('يجب أن يحتوي ملف JSON على مصفوفة أسئلة غير فارغة.');
        return;
      }
      processIncoming(list, packCode.trim() || 'custom', packTitle.trim() || 'حزمة مخصصة');
    } catch (e) {
      setParseError(e instanceof Error ? e.message : 'صيغة JSON غير صالحة.');
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setJsonInput(reader.result);
      }
    };
    reader.readAsText(file, 'utf-8');
  };

  const handleExportUnifiedJson = () => {
    const payload = {
      platform: 'mihwar-qudrat',
      exportedAt: new Date().toISOString(),
      stats: unifiedBank.stats,
      packs: unifiedBank.packs,
      questions: unifiedBank.questions,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'qudrat-unified-bank.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <ShieldCheck className="w-6 h-6 text-emerald-500" />
            مركز التصنيف ومنع الازدواجية والتوسع المفتوح
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            يحدد كل سؤال مكرر مع ذكر النموذج المأخوذ منه، ويكتشف المسائل المتشابهة بتغيير الأرقام أو نفس الرسم تلقائياً بدون حد أقصى لعدد النماذج
          </p>
        </div>

        <button
          type="button"
          onClick={handleExportUnifiedJson}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-extrabold shadow-sm hover:opacity-90"
        >
          <Download className="w-4 h-4" />
          تصدير البنك الموحّد (JSON)
        </button>
      </div>

      {/* Audit Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/5 p-5">
          <div className="text-xs font-bold text-emerald-700 dark:text-emerald-300 mb-1">
            الأسئلة الفريدة في البنك
          </div>
          <div className="text-2xl font-extrabold text-slate-900 dark:text-white">
            {toArabicDigits(unifiedBank.stats.uniqueQuestions)}
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            من أصل {toArabicDigits(unifiedBank.stats.totalPackSlots)} خانة في النماذج
          </p>
        </div>

        <div className="rounded-2xl border border-indigo-500/30 bg-indigo-500/5 p-5">
          <div className="text-xs font-bold text-indigo-700 dark:text-indigo-300 mb-1">
            الازدواجية الممنوعة والمربوطة بأصلها
          </div>
          <div className="text-2xl font-extrabold text-slate-900 dark:text-white">
            {toArabicDigits(unifiedBank.stats.totalReusedOccurrences)}
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            لم تُكرر تخزينياً ورُبطت بنموذجها الأصلي
          </p>
        </div>

        <div className="rounded-2xl border border-amber-500/30 bg-amber-500/5 p-5">
          <div className="text-xs font-bold text-amber-700 dark:text-amber-300 mb-1">
            روابط المسائل المتشابهة
          </div>
          <div className="text-2xl font-extrabold text-slate-900 dark:text-white">
            {toArabicDigits(unifiedBank.stats.similarPairsCount)}
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            نفس الرسم / تغيير أرقام / فكرة مشابهة
          </p>
        </div>

        <div className="rounded-2xl border border-cyan-500/30 bg-cyan-500/5 p-5">
          <div className="text-xs font-bold text-cyan-700 dark:text-cyan-300 mb-1">
            النماذج المحملة (توسع مفتوح)
          </div>
          <div className="text-2xl font-extrabold text-slate-900 dark:text-white">
            {toArabicDigits(packs.length)} نموذج
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            يدعم ١٣٠+ نموذجاً ومئات الحزم بلا حد
          </p>
          {packs.length > 1 && (
            <button
              type="button"
              onClick={onResetCustomPacks}
              className="mt-1 inline-flex items-center gap-1 text-xs font-bold text-rose-500 hover:underline"
            >
              <Trash2 className="w-3.5 h-3.5" />
              حذف الحزم المستوردة
            </button>
          )}
        </div>
      </div>

      {/* Stimulus Groups Detail */}
      <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/80 p-5 space-y-3">
        <h3 className="text-sm font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
          <Layers className="w-4 h-4 text-cyan-500" />
          مجموعات الشكل الواحد المصنفة ذكياً ({toArabicDigits(audit.stimulusGroups.length)})
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {audit.stimulusGroups.map((g) => (
            <div
              key={g.groupId}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 p-3 text-xs"
            >
              <div className="font-mono font-bold text-cyan-600 dark:text-cyan-400 mb-1">
                {g.groupId}
              </div>
              <div className="text-slate-700 dark:text-slate-300 font-semibold">
                الأسئلة المرتبطة: {g.questionNumbers.map((n) => `س${toArabicDigits(n)}`).join(' ، ')}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Future Pack Importer */}
      <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/85 p-6 space-y-4 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-lg font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
              <GitBranch className="w-5 h-5 text-violet-500" />
              استيراد وفحص نموذج جديد (١٠١، ١٠٢، ...)
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              يمنع تكرار الأسئلة مع تحديد النموذج المأخوذ منه السؤال، ويربط المسائل المتشابهة بتغيير الأرقام آلياً
            </p>
          </div>

          <button
            type="button"
            onClick={() =>
              processIncoming(DEMO_INCOMING_101, '101', 'محاكاة نموذج ١٠١ التجريبي')
            }
            className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-gradient-to-l from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white text-xs font-extrabold shadow-md"
          >
            <Sparkles className="w-4 h-4" />
            محاكاة نموذج ١٠١ (١ مكرر + ١ تغيير أرقام + ١ جديد)
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <input
            type="text"
            value={packCode}
            onChange={(e) => setPackCode(e.target.value)}
            placeholder="رمز النموذج (مثلاً 101)"
            className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2 text-sm"
          />
          <input
            type="text"
            value={packTitle}
            onChange={(e) => setPackTitle(e.target.value)}
            placeholder="عنوان النموذج"
            className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2 text-sm"
          />
        </div>

        <div className="flex items-center gap-3">
          <label className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-bold cursor-pointer hover:border-cyan-500">
            <FileJson className="w-4 h-4 text-cyan-500" />
            اختر ملف JSON
            <input type="file" accept=".json" onChange={handleFileUpload} className="hidden" />
          </label>
          <span className="text-xs text-slate-400">أو الصق مصفوفة الأسئلة مباشرة أدناه:</span>
        </div>

        <textarea
          rows={5}
          dir="ltr"
          value={jsonInput}
          onChange={(e) => setJsonInput(e.target.value)}
          placeholder='[{"id": "p101-q01", "originalNumber": 1, "section": "quantitative", "category": "algebra", ...}]'
          className="w-full rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 p-3 font-mono text-xs"
        />

        {parseError && (
          <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-600 dark:text-rose-300 text-xs font-bold">
            {parseError}
          </div>
        )}

        <button
          type="button"
          onClick={handleImportJson}
          disabled={!jsonInput.trim()}
          className="px-5 py-2.5 rounded-2xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-extrabold disabled:opacity-40"
        >
          فحص ومنع التكرار ودمج النموذج
        </button>

        {/* Merge Report */}
        {lastResult && (
          <div className="mt-4 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950/60 p-4 space-y-3">
            <h4 className="text-sm font-extrabold text-slate-900 dark:text-white">
              تقرير الفحص والدمج الآلي:
            </h4>
            <div className="flex flex-wrap gap-3 text-xs font-bold">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300">
                <CheckCircle2 className="w-4 h-4" />
                أسئلة جديدة مضافة: {toArabicDigits(lastResult.accepted.length)}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-500/15 text-rose-700 dark:text-rose-300">
                <ShieldAlert className="w-4 h-4" />
                مكررة مربوطة بأصلها: {toArabicDigits(lastResult.blockedDuplicates.length)}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/15 text-amber-700 dark:text-amber-300">
                <AlertTriangle className="w-4 h-4" />
                مسائل مشابهة مكتشفة: {toArabicDigits(lastResult.similarWarnings.length)}
              </span>
            </div>

            {lastResult.blockedDuplicates.length > 0 && (
              <div className="space-y-1.5 pt-2">
                <div className="text-xs font-bold text-rose-600 dark:text-rose-400">
                  الأسئلة المكررة وتحديد النموذج المأخوذ منه:
                </div>
                {lastResult.blockedDuplicates.map((b) => (
                  <div
                    key={b.incoming.id}
                    className="text-xs p-2.5 rounded-xl bg-rose-500/10 border border-rose-500/20 text-slate-700 dark:text-slate-200"
                  >
                    <strong>سؤال وارد س{toArabicDigits(b.incoming.originalNumber)}:</strong> مأخوذ مسبقاً من{' '}
                    <span className="font-extrabold text-rose-700 dark:text-rose-300">
                      نموذج {toArabicDigits(b.originPackCode)} — سؤال {toArabicDigits(b.originNumber)}
                    </span>{' '}
                    (تطابق {toArabicDigits(Math.round(b.similarity * 100))}٪) — تم ربط النموذج به دون تكرار في البنك.
                  </div>
                ))}
              </div>
            )}

            {lastResult.similarWarnings.length > 0 && (
              <div className="space-y-1.5 pt-2">
                <div className="text-xs font-bold text-amber-600 dark:text-amber-400">
                  المسائل المتشابهة المكتشفة:
                </div>
                {lastResult.similarWarnings.map((w) => (
                  <div
                    key={w.incoming.id}
                    className="text-xs p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-slate-700 dark:text-slate-200"
                  >
                    <strong>سؤال وارد س{toArabicDigits(w.incoming.originalNumber)}:</strong> {w.reasonAr} مع{' '}
                    <span className="font-extrabold text-amber-700 dark:text-amber-300">
                      نموذج {toArabicDigits(w.matchedOriginCode)} — سؤال {toArabicDigits(w.matchedOriginNumber)}
                    </span>{' '}
                    (تشابه {toArabicDigits(Math.round(w.similarity * 100))}٪).
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
