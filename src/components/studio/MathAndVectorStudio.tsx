import React, { useState } from 'react';
import { Compass, Sparkles, Type } from 'lucide-react';
import { MATH_FONTS, MathFontId } from '../../types/qudrat';
import { toArabicDigits } from '../../utils/arabicNumbers';
import { DIAGRAM_REGISTRY, DiagramRenderer } from '../diagrams/DiagramRenderer';
import { ArabicMath } from '../math/ArabicMath';
import { validateMathSyntax } from '../math/mathParser';

interface MathAndVectorStudioProps {
  mathFont: MathFontId;
  onChangeMathFont: (f: MathFontId) => void;
}

const MATH_SHOWCASE = [
  {
    title: 'جذر تربيعي موجه من اليمين لليسار مع كسر وأس أعلى اليسار',
    expr: 'pow{paren{frac{1}{sqrt{3}}}}{2} > pow{paren{frac{1}{sqrt{2}}}}{4}',
  },
  {
    title: 'معادلة جبرية مع أس وإشارة سالبة على يمين المعامل',
    expr: '6 ص - 2 ص ÷ 2 = -20 pow{ص}{2} ÷ ص + 50',
  },
  {
    title: 'جذر تكعيبي وأسس عربية',
    expr: 'س - 1 = root{3}{125} = 5',
  },
  {
    title: 'مساحة مثلث متطابق الأضلاع ووتر هندسي',
    expr: 'bar{أ ج} = 3 sqrt{5} × sqrt{2} = 3 sqrt{10}',
  },
];

export const MathAndVectorStudio: React.FC<MathAndVectorStudioProps> = ({
  mathFont,
  onChangeMathFont,
}) => {
  const [kindFilter, setKindFilter] = useState<'all' | 'geometry' | 'chart' | 'table'>('all');
  const [liveExpr, setLiveExpr] = useState<string>(
    'pow{paren{frac{sqrt{8}}{2}}}{2} + root{3}{27} = 5'
  );

  const syntaxStatus = validateMathSyntax(liveExpr);
  const diagrams = Object.values(DIAGRAM_REGISTRY).filter(
    (d) => kindFilter === 'all' || d.kind === kindFilter
  );

  return (
    <div className="space-y-8">
      {/* Section 1: Arabic RTL Math Lab */}
      <section className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/85 p-6 space-y-5 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-cyan-500" />
              مختبر الرياضيات العربية الموجهة (RTL Math Engine)
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              جذور عربية تبدأ بخطاف على اليمين ويمتد سقفها لليسار، مع وضع الأس في أعلى يسار الأساس ودعم تبديل الخطوط الرياضية
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Type className="w-4 h-4 text-cyan-500" />
            <select
              value={mathFont}
              onChange={(e) => onChangeMathFont(e.target.value as MathFontId)}
              className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-1.5 text-xs font-bold"
            >
              {Object.values(MATH_FONTS).map((f) => (
                <option key={f.id} value={f.id}>
                  {f.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Showcase Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {MATH_SHOWCASE.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 p-4 space-y-2"
            >
              <div className="text-xs font-bold text-slate-500 dark:text-slate-400">{item.title}</div>
              <div className="text-xl font-bold text-slate-900 dark:text-white py-2 text-center">
                <ArabicMath expr={item.expr} />
              </div>
              <div className="text-[11px] font-mono text-slate-400 text-left truncate" dir="ltr">
                {item.expr}
              </div>
            </div>
          ))}
        </div>

        {/* Interactive Math Sandbox */}
        <div className="rounded-2xl border border-cyan-500/30 bg-cyan-500/5 p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-extrabold text-cyan-700 dark:text-cyan-300">
              محرر المعادلات الفوري (جرّب تعديل الصيغة):
            </span>
            <span className="text-[11px] text-slate-500 dark:text-slate-400 font-mono" dir="ltr">
              sqrt{'{...}'} • root{'{n}{...}'} • pow{'{base}{exp}'} • sub{'{أ}{1}'} / أ_1 • frac{'{a}{b}'} • paren{'{...}'} • bar{'{أ ج}'}
            </span>
          </div>
          <input
            type="text"
            dir="ltr"
            value={liveExpr}
            onChange={(e) => setLiveExpr(e.target.value)}
            className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2 font-mono text-sm"
          />
          <div className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 text-center text-2xl font-bold min-h-[72px] flex items-center justify-center">
            {syntaxStatus.valid ? (
              <ArabicMath expr={liveExpr} />
            ) : (
              <span className="text-xs text-rose-500 font-mono" dir="ltr">
                {syntaxStatus.error}
              </span>
            )}
          </div>
        </div>
      </section>

      {/* Section 2: Reconstructed Pure Vector Gallery */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
              <Compass className="w-5 h-5 text-emerald-500" />
              معرض الرسومات الهندسية والبيانية المنقاة ({toArabicDigits(diagrams.length)})
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              أعيد بناؤها برمجياً بمتجهات SVG دقيقة خالية تماماً من العلامات المائية وقابلة للتنزيل والتكبير
            </p>
          </div>

          <div className="flex items-center gap-1.5 bg-white dark:bg-slate-900 p-1 rounded-2xl border border-slate-200 dark:border-slate-800">
            {[
              { id: 'all', label: 'الكل' },
              { id: 'geometry', label: 'هندسية' },
              { id: 'chart', label: 'بيانية' },
              { id: 'table', label: 'جداول' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setKindFilter(tab.id as typeof kindFilter)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
                  kindFilter === tab.id
                    ? 'bg-cyan-500 text-white'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {diagrams.map((entry) => (
            <div
              key={entry.id}
              className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/80 p-4 flex flex-col justify-between gap-3 shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">{entry.title}</h3>
                  <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-600 dark:text-cyan-300 shrink-0">
                    {entry.questionNumbers.length > 0
                      ? `س ${entry.questionNumbers.map((n) => toArabicDigits(n)).join('، ')}`
                      : 'تأسيس'}
                  </span>
                </div>
                <DiagramRenderer diagramId={entry.id} compact />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
