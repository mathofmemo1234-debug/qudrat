import React from 'react';
import { toArabicDigits } from '../../utils/arabicNumbers';

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number): [number, number] {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return [cx + r * Math.cos(rad), cy + r * Math.sin(rad)];
}

function sectorPath(cx: number, cy: number, r: number, startDeg: number, endDeg: number): string {
  const [sx, sy] = polarToCartesian(cx, cy, r, startDeg);
  const [ex, ey] = polarToCartesian(cx, cy, r, endDeg);
  const largeArc = endDeg - startDeg > 180 ? 1 : 0;
  return `M ${cx} ${cy} L ${sx.toFixed(2)} ${sy.toFixed(2)} A ${r} ${r} 0 ${largeArc} 1 ${ex.toFixed(2)} ${ey.toFixed(2)} Z`;
}

export const Q02SavingsBar: React.FC = () => {
  const bars = [
    { label: '٢٠٠ - ٤٠٠', val: 3 },
    { label: '٤٠١ - ٦٠٠', val: 5 },
    { label: '٦٠١ - ٨٠٠', val: 9 },
    { label: '٨٠١ - ١٠٠٠', val: 1 },
  ];
  const chartLeft = 48;
  const chartBottom = 185;
  const chartTop = 26;
  const stepY = (chartBottom - chartTop) / 9;

  return (
    <svg viewBox="0 0 360 225" className="w-full max-w-[360px] h-auto text-slate-800 dark:text-slate-100">
      <text x="48" y="17" textAnchor="middle" className="fill-current text-[12px] font-bold">
        عدد الطلاب
      </text>
      {/* Grid & Y labels */}
      {Array.from({ length: 10 }, (_, v) => {
        const y = chartBottom - v * stepY;
        return (
          <g key={v}>
            <line
              x1={chartLeft}
              y1={y}
              x2="316"
              y2={y}
              stroke="currentColor"
              strokeOpacity={v === 0 ? 0.65 : 0.16}
              strokeWidth={v === 0 ? 1.8 : 1}
            />
            <text x="38" y={y + 4} textAnchor="end" className="fill-current text-[11px] font-medium">
              {v === 0 ? '٠' : '٠١٢٣٤٥٦٧٨٩'[v]}
            </text>
          </g>
        );
      })}
      {/* Y axis line */}
      <line x1={chartLeft} y1={chartTop} x2={chartLeft} y2={chartBottom} stroke="currentColor" strokeOpacity="0.65" strokeWidth="1.8" />
      {/* Bars */}
      {bars.map((b, i) => {
        const x = 68 + i * 62;
        const h = b.val * stepY;
        const y = chartBottom - h;
        return (
          <g key={b.label}>
            <rect x={x} y={y} width="32" height={h} rx="3" fill="#2563eb" fillOpacity="0.88" />
            <text x={x + 16} y="204" textAnchor="middle" className="fill-current text-[11px] font-semibold">
              {b.label}
            </text>
          </g>
        );
      })}
      <text x="336" y="190" textAnchor="middle" className="fill-current text-[12px] font-bold">
        المبلغ
      </text>
    </svg>
  );
};

export const Q07MajorsPie: React.FC = () => {
  // 20% طبية (0..72), 25% هندسية (72..162), 10% أدبية (162..198), 20% إدارة أعمال (198..270), 25% عسكرية (270..360)
  const sectors = [
    { start: 0, end: 72, color: 'rgba(6,182,212,0.16)', title: 'طبية', pct: '٢٠ ٪', rLabel: 52 },
    { start: 72, end: 162, color: 'rgba(139,92,246,0.16)', title: 'هندسية', pct: '٢٥ ٪', rLabel: 54 },
    { start: 162, end: 198, color: 'rgba(16,185,129,0.16)', title: 'أدبية', pct: '١٠ ٪', rLabel: 62 },
    { start: 198, end: 270, color: 'rgba(245,158,11,0.16)', title: 'إدارة أعمال', pct: '٢٠ ٪', rLabel: 54 },
    { start: 270, end: 360, color: 'rgba(244,63,94,0.16)', title: 'عسكرية', pct: '٢٥ ٪', rLabel: 54 },
  ];

  return (
    <svg viewBox="0 0 230 220" className="w-full max-w-[230px] h-auto text-slate-800 dark:text-slate-100">
      {sectors.map((s) => {
        const mid = (s.start + s.end) / 2;
        const [lx, ly] = polarToCartesian(115, 110, s.rLabel, mid);
        return (
          <g key={s.title}>
            <path d={sectorPath(115, 110, 92, s.start, s.end)} fill={s.color} stroke="currentColor" strokeWidth="2.1" />
            <text x={lx} y={ly - 6} textAnchor="middle" className="fill-current text-[12px] font-bold">
              {s.title}
            </text>
            <text x={lx} y={ly + 11} textAnchor="middle" className="fill-current text-[12px] font-bold">
              {s.pct}
            </text>
          </g>
        );
      })}
    </svg>
  );
};

export const Q10PlantLine: React.FC = () => {
  const pts: [number, number][] = [
    [1, 1],
    [2, 2],
    [3, 4],
    [4, 5],
    [5, 7],
    [6, 12],
    [7, 14],
  ];
  const left = 46;
  const bottom = 200;
  const top = 22;
  const stepY = (bottom - top) / 15;
  const xForDay = (d: number) => 68 + (d - 1) * 44;
  const yForCm = (cm: number) => bottom - cm * stepY;

  const polyPoints = pts.map(([d, c]) => `${xForDay(d)},${yForCm(c).toFixed(1)}`).join(' ');
  const arabicDays = ['', '١', '٢', '٣', '٤', '٥', '٦', '٧'];

  return (
    <svg viewBox="0 0 385 235" className="w-full max-w-[380px] h-auto text-slate-800 dark:text-slate-100">
      <text x="58" y="15" textAnchor="middle" className="fill-current text-[12px] font-bold">
        سنتيمتر
      </text>
      {Array.from({ length: 16 }, (_, v) => {
        const y = yForCm(v);
        return (
          <g key={v}>
            <line
              x1={left}
              y1={y}
              x2="352"
              y2={y}
              stroke="currentColor"
              strokeOpacity={v === 0 ? 0.65 : 0.16}
              strokeWidth={v === 0 ? 1.8 : 1}
            />
            <text x="38" y={y + 4} textAnchor="end" className="fill-current text-[10px]">
              {String(v).replace(/[0-9]/g, (d) => '٠١٢٣٤٥٦٧٨٩'[Number(d)])}
            </text>
          </g>
        );
      })}
      <polyline fill="none" stroke="#0284c7" strokeWidth="2.6" points={polyPoints} />
      {pts.map(([d, c]) => (
        <g key={d}>
          <circle cx={xForDay(d)} cy={yForCm(c)} r="4.2" fill="#0ea5e9" stroke="white" strokeWidth="1.2" />
          <text x={xForDay(d)} y="218" textAnchor="middle" className="fill-current text-[12px] font-semibold">
            {arabicDays[d]}
          </text>
        </g>
      ))}
      <text x="366" y="204" textAnchor="middle" className="fill-current text-[12px] font-bold">
        اليوم
      </text>
    </svg>
  );
};

export const Q13VitaminTable: React.FC = () => {
  const rows = [
    { fruit: 'كيوي', vit: '٩٠' },
    { fruit: 'يوسفي', vit: '٢٥' },
    { fruit: 'جوافة', vit: '١٦٥' },
    { fruit: 'مانجا', vit: '٦٠' },
  ];
  return (
    <div className="w-full max-w-[300px] overflow-hidden rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-sm">
      <table className="w-full text-center text-sm border-collapse" dir="rtl">
        <thead>
          <tr className="bg-slate-100 dark:bg-slate-800/90 text-slate-900 dark:text-slate-100 font-bold">
            <th className="py-2.5 px-4 border-b border-l border-slate-300 dark:border-slate-700">الفاكهة</th>
            <th className="py-2.5 px-4 border-b border-slate-300 dark:border-slate-700">فيتامين ج</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.fruit} className="border-b last:border-b-0 border-slate-200 dark:border-slate-800">
              <td className="py-2 px-4 border-l border-slate-200 dark:border-slate-800 font-semibold text-slate-800 dark:text-slate-100">
                {r.fruit}
              </td>
              <td className="py-2 px-4 font-bold text-cyan-600 dark:text-cyan-300">{r.vit}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export const Q17RegionsBar: React.FC = () => {
  const items = [
    { name: 'مكة', val: 169, label: '١٦٩' },
    { name: 'الرياض', val: 103, label: '١٠٣' },
    { name: 'الحدود\nالشمالية', val: 4, label: '٤' },
    { name: 'عسير', val: 3, label: '٣' },
    { name: 'نجران', val: 12, label: '١٢' },
  ];
  const bottom = 165;
  const maxH = 122;

  return (
    <svg viewBox="0 0 360 215" className="w-full max-w-[360px] h-auto text-slate-800 dark:text-slate-100">
      <line x1="25" y1="22" x2="25" y2={bottom} stroke="currentColor" strokeWidth="1.6" strokeOpacity="0.65" />
      <line x1="25" y1={bottom} x2="342" y2={bottom} stroke="currentColor" strokeWidth="1.6" strokeOpacity="0.65" />
      {items.map((item, idx) => {
        const x = 44 + idx * 60;
        const h = Math.max(4, (item.val / 169) * maxH);
        const y = bottom - h;
        const lines = item.name.split('\n');
        return (
          <g key={item.name}>
            <rect x={x} y={y} width="30" height={h} rx="3" fill="#2563eb" fillOpacity="0.9" />
            <text x={x + 15} y={y - 6} textAnchor="middle" className="fill-current text-[12px] font-bold">
              {item.label}
            </text>
            {lines.map((ln, li) => (
              <text
                key={ln}
                x={x + 15}
                y={bottom + 17 + li * 14}
                textAnchor="middle"
                className="fill-current text-[12px] font-semibold"
              >
                {ln}
              </text>
            ))}
          </g>
        );
      })}
    </svg>
  );
};

export const Q19StudentsScatter: React.FC = () => {
  const left = 44;
  const right = 278;
  const bottom = 185;
  const top = 28;
  const stepX = (right - left) / 9;
  const stepY = (bottom - top) / 9;

  const toX = (v: number) => left + (v / 10) * stepX;
  const toY = (v: number) => bottom - (v / 10) * stepY;

  const points = [
    { label: 'أ', x: 40, y: 70, dy: -8, dx: -10 },
    { label: 'ب', x: 40, y: 60, dy: 4, dx: -12 },
    { label: 'ج', x: 60, y: 80, dy: -10, dx: 0 },
    { label: 'هـ', x: 70, y: 60, dy: -10, dx: 0 },
    { label: 'د', x: 80, y: 80, dy: -10, dx: 4 },
  ];
  const arabicTens = ['٠', '١٠', '٢٠', '٣٠', '٤٠', '٥٠', '٦٠', '٧٠', '٨٠', '٩٠'];

  return (
    <svg viewBox="0 0 385 225" className="w-full max-w-[390px] h-auto text-slate-800 dark:text-slate-100">
      <text x="42" y="16" textAnchor="middle" className="fill-current text-[12px] font-bold">
        الاختبار الثاني
      </text>
      {/* Grid */}
      {arabicTens.map((lbl, i) => {
        const y = toY(i * 10);
        const x = toX(i * 10);
        return (
          <g key={lbl}>
            <line x1={left} y1={y} x2={right} y2={y} stroke="currentColor" strokeOpacity={i === 0 ? 0.65 : 0.16} strokeWidth={i === 0 ? 1.6 : 1} />
            <text x={left - 6} y={y + 4} textAnchor="end" className="fill-current text-[10px]">
              {lbl}
            </text>
            {i > 0 && (
              <>
                <line x1={x} y1={top} x2={x} y2={bottom} stroke="currentColor" strokeOpacity="0.18" strokeDasharray="2 2" />
                <text x={x} y={bottom + 16} textAnchor="middle" className="fill-current text-[10px]">
                  {lbl}
                </text>
              </>
            )}
          </g>
        );
      })}
      <line x1={left} y1={top} x2={left} y2={bottom} stroke="currentColor" strokeOpacity="0.65" strokeWidth="1.6" />
      {/* Points */}
      {points.map((p) => (
        <g key={p.label}>
          <circle cx={toX(p.x)} cy={toY(p.y)} r="4.5" fill="#06b6d4" stroke="currentColor" strokeWidth="1.3" />
          <text
            x={toX(p.x) + p.dx}
            y={toY(p.y) + p.dy}
            textAnchor="middle"
            className="fill-current text-[13px] font-bold"
          >
            {p.label}
          </text>
        </g>
      ))}
      <text x="330" y={bottom + 16} textAnchor="middle" className="fill-current text-[12px] font-bold">
        الاختبار الأول
      </text>
      {/* Legend */}
      <g className="fill-current text-[12px] font-semibold" textAnchor="start">
        <text x="294" y="46">ب = بندر</text>
        <text x="294" y="72">أ = أحمد</text>
        <text x="294" y="98">ج = جمال</text>
        <text x="294" y="124">هـ = هشام</text>
        <text x="294" y="150">د = داود</text>
      </g>
    </svg>
  );
};

export const Q21ExpensesPie: React.FC = () => {
  // Angles clockwise from 12 o'clock:
  // 270..360 (25%) + 0..36 (10%) = 270..396 (35% أخرى)
  // 36..90 (15% طعام)
  // 90..126 (10% ماء)
  // 126..158.4 (9% خدمات)
  // 158.4..270 (31% الإيجار - unlabeled %)
  const sectors = [
    { start: -90, end: 36, color: 'rgba(6,182,212,0.14)', t1: 'أخرى', t2: '٣٥ ٪', r: 52 },
    { start: 36, end: 90, color: 'rgba(139,92,246,0.14)', t1: 'طعام', t2: '١٥ ٪', r: 56 },
    { start: 90, end: 126, color: 'rgba(16,185,129,0.14)', t1: 'ماء', t2: '١٠ ٪', r: 58 },
    { start: 126, end: 158.4, color: 'rgba(245,158,11,0.18)', t1: 'خدمات', t2: '٩ ٪', r: 58 },
    { start: 158.4, end: 270, color: 'rgba(148,163,184,0.14)', t1: 'الإيجار', t2: '', r: 50 },
  ];

  return (
    <svg viewBox="0 0 230 220" className="w-full max-w-[230px] h-auto text-slate-800 dark:text-slate-100">
      {sectors.map((s) => {
        const mid = (s.start + s.end) / 2;
        const [lx, ly] = polarToCartesian(115, 110, s.r, mid);
        return (
          <g key={s.t1}>
            <path d={sectorPath(115, 110, 92, s.start, s.end)} fill={s.color} stroke="currentColor" strokeWidth="2.1" />
            <text x={lx} y={s.t2 ? ly - 5 : ly + 4} textAnchor="middle" className="fill-current text-[12px] font-bold">
              {s.t1}
            </text>
            {s.t2 && (
              <text x={lx} y={ly + 11} textAnchor="middle" className="fill-current text-[12px] font-bold">
                {s.t2}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
};

export const Q24MessagesLine: React.FC = () => {
  const data = [
    { year: '١٤٢٦', val: 8 },
    { year: '١٤٢٧', val: 10 },
    { year: '١٤٢٨', val: 12 },
    { year: '١٤٣٠', val: 14 },
  ];
  const left = 46;
  const bottom = 185;
  const top = 30;
  const stepY = (bottom - top) / 16;
  const xAt = (i: number) => 84 + i * 66;
  const yAt = (v: number) => bottom - v * stepY;

  const poly = data.map((d, i) => `${xAt(i)},${yAt(d.val).toFixed(1)}`).join(' ');
  const yLabels = [0, 2, 4, 6, 8, 10, 12, 14, 16];
  const toAr = (n: number) => String(n).replace(/[0-9]/g, (d) => '٠١٢٣٤٥٦٧٨٩'[Number(d)]);

  return (
    <svg viewBox="0 0 340 220" className="w-full max-w-[340px] h-auto text-slate-800 dark:text-slate-100">
      <text x="108" y="16" textAnchor="middle" className="fill-current text-[12px] font-bold">
        عدد الرسائل بالمئات
      </text>
      {yLabels.map((v) => {
        const y = yAt(v);
        return (
          <g key={v}>
            <line x1={left} y1={y} x2="316" y2={y} stroke="currentColor" strokeOpacity={v === 0 ? 0.65 : 0.16} strokeWidth={v === 0 ? 1.6 : 1} />
            <text x="38" y={y + 4} textAnchor="end" className="fill-current text-[11px]">
              {toAr(v)}
            </text>
          </g>
        );
      })}
      <line x1={left} y1={top} x2={left} y2={bottom} stroke="currentColor" strokeOpacity="0.65" strokeWidth="1.6" />
      <polyline fill="none" stroke="#06b6d4" strokeWidth="2.6" points={poly} />
      {data.map((d, i) => (
        <g key={d.year}>
          <rect x={xAt(i) - 3.5} y={yAt(d.val) - 3.5} width="7" height="7" fill="#0ea5e9" stroke="currentColor" strokeWidth="1" />
          <line x1={xAt(i)} y1={bottom - 4} x2={xAt(i)} y2={bottom + 6} stroke="currentColor" strokeWidth="1.5" />
          <text x={xAt(i)} y={bottom + 22} textAnchor="middle" className="fill-current text-[12px] font-semibold">
            {d.year}
          </text>
        </g>
      ))}
    </svg>
  );
};

export const Q37WeatherPie: React.FC = () => (
  <svg viewBox="0 0 230 220" className="w-full max-w-[230px] h-auto text-slate-800 dark:text-slate-100">
    {/* ممطر = top 50% (-90 to 90) */}
    <path d={sectorPath(115, 110, 90, -90, 90)} fill="rgba(6,182,212,0.14)" stroke="currentColor" strokeWidth="2.2" />
    {/* غائم = bottom-right 25% (90 to 180) */}
    <path d={sectorPath(115, 110, 90, 90, 180)} fill="rgba(148,163,184,0.16)" stroke="currentColor" strokeWidth="2.2" />
    {/* معتدل = 180 to 225 */}
    <path d={sectorPath(115, 110, 90, 180, 225)} fill="rgba(16,185,129,0.14)" stroke="currentColor" strokeWidth="2.2" />
    {/* مشمس = 225 to 270 */}
    <path d={sectorPath(115, 110, 90, 225, 270)} fill="rgba(245,158,11,0.16)" stroke="currentColor" strokeWidth="2.2" />
    {/* Right-angle marker in غائم (90° sector) */}
    <rect x="115" y="110" width="14" height="14" className="fill-current" />
    <g className="fill-current text-[13px] font-bold" textAnchor="middle">
      <text x="115" y="72">ممطر</text>
      <text x="155" y="150">غائم</text>
      <text x="93" y="162" transform="rotate(-58 93 162)">معتدل</text>
      <text x="64" y="128">مشمس</text>
    </g>
  </svg>
);

export const Q46SportsPie: React.FC = () => {
  // المرونة 60° (145..205), رفع الأثقال (35..145), الجري (-50..35), المشي (-105..-50), unlabeled (-155..-105)
  const sectors = [
    { start: -45, end: 40, color: 'rgba(6,182,212,0.14)', label: 'الجري', r: 58 },
    { start: 40, end: 140, color: 'rgba(139,92,246,0.14)', label: 'رفع الأثقال', r: 52 },
    { start: 140, end: 200, color: 'rgba(16,185,129,0.18)', label: 'المرونة', sub: '٦٠°', r: 54 },
    { start: 200, end: 260, color: 'rgba(148,163,184,0.12)', label: '', r: 50 },
    { start: 260, end: 315, color: 'rgba(245,158,11,0.14)', label: 'المشي', r: 56 },
  ];

  return (
    <svg viewBox="0 0 230 220" className="w-full max-w-[230px] h-auto text-slate-800 dark:text-slate-100">
      {sectors.map((s, idx) => {
        const mid = (s.start + s.end) / 2;
        const [lx, ly] = polarToCartesian(115, 110, s.r, mid);
        return (
          <g key={idx}>
            <path d={sectorPath(115, 110, 90, s.start, s.end)} fill={s.color} stroke="currentColor" strokeWidth="2.1" />
            {s.label && (
              <text x={lx} y={s.sub ? ly + 10 : ly + 4} textAnchor="middle" className="fill-current text-[12px] font-bold">
                {s.label}
              </text>
            )}
            {s.sub && (
              <text x={lx} y={ly - 10} textAnchor="middle" className="fill-current text-[13px] font-bold">
                {s.sub}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
};

export const Q47ProfitPie: React.FC = () => {
  // Total = 120+100+60+50+40+30 = 400
  const items = [
    { day: 'السبت', val: 120, lbl: '١٢٠', color: 'rgba(6,182,212,0.15)' },
    { day: 'الأحد', val: 100, lbl: '١٠٠', color: 'rgba(16,185,129,0.15)' },
    { day: 'الاثنين', val: 60, lbl: '٦٠', color: 'rgba(139,92,246,0.15)' },
    { day: 'الثلاثاء', val: 50, lbl: '٥٠', color: 'rgba(245,158,11,0.15)' },
    { day: 'الأربعاء', val: 40, lbl: '٤٠', color: 'rgba(244,63,94,0.15)' },
    { day: 'الخميس', val: 30, lbl: '٣٠', color: 'rgba(148,163,184,0.15)' },
  ];
  let acc = 30;
  return (
    <svg viewBox="0 0 240 225" className="w-full max-w-[240px] h-auto text-slate-800 dark:text-slate-100">
      {items.map((it) => {
        const deg = (it.val / 400) * 360;
        const start = acc;
        const end = acc + deg;
        acc = end;
        const mid = (start + end) / 2;
        const [lx, ly] = polarToCartesian(120, 112, 58, mid);
        return (
          <g key={it.day}>
            <path d={sectorPath(120, 112, 92, start, end)} fill={it.color} stroke="currentColor" strokeWidth="2.1" />
            <text x={lx} y={ly - 4} textAnchor="middle" className="fill-current text-[11px] font-bold">
              {it.day}
            </text>
            <text x={lx} y={ly + 11} textAnchor="middle" className="fill-current text-[11px] font-bold">
              {it.lbl}
            </text>
          </g>
        );
      })}
    </svg>
  );
};

export const Q99_01SeasonsPie: React.FC = () => {
  // 80° Winter; remaining 280° split by 15 : 12 : 6 => Spring ~127.3°, Summer ~101.8°, Autumn ~50.9°
  const sectors = [
    { start: 0, end: 127.3, color: 'rgba(16,185,129,0.16)', title: 'الربيع', val: '١٥', rLabel: 54 },
    { start: 127.3, end: 229.1, color: 'rgba(245,158,11,0.16)', title: 'الصيف', val: '١٢', rLabel: 54 },
    { start: 229.1, end: 280, color: 'rgba(244,63,94,0.16)', title: 'الخريف', val: '٦', rLabel: 60 },
    { start: 280, end: 360, color: 'rgba(6,182,212,0.16)', title: 'الشتاء', val: '٨٠°', rLabel: 56 },
  ];

  return (
    <svg viewBox="0 0 240 225" className="w-full max-w-[240px] h-auto text-slate-800 dark:text-slate-100">
      {sectors.map((s) => {
        const mid = (s.start + s.end) / 2;
        const [lx, ly] = polarToCartesian(120, 112, s.rLabel, mid);
        return (
          <g key={s.title}>
            <path d={sectorPath(120, 112, 92, s.start, s.end)} fill={s.color} stroke="currentColor" strokeWidth="2.1" />
            <text x={lx} y={ly - 5} textAnchor="middle" className="fill-current text-[12px] font-bold">
              {s.title}
            </text>
            <text x={lx} y={ly + 11} textAnchor="middle" className="fill-current text-[12px] font-bold">
              {s.val}
            </text>
          </g>
        );
      })}
    </svg>
  );
};

export const Q99_19SmokingTable: React.FC = () => {
  const rows = [
    { month: 'محرم', sessions: '١٢٠', registered: '١١٠', quitters: '٢٢٠', pct: '—' },
    { month: 'صفر', sessions: '١٤', registered: '١٢٠', quitters: '١٢٥', pct: '—' },
    { month: 'ربيع الأول', sessions: '١٧٥', registered: '١٣٠', quitters: '١٩٠', pct: '—' },
    { month: 'ربيع الآخر', sessions: '١٧٦', registered: '١٣٧', quitters: '٧٥', pct: '—' },
    { month: 'جمادى الأولى', sessions: '١٤٦', registered: '١٣٥', quitters: '١٢٥', pct: '٧٠٪' },
    { month: 'جمادى الآخرة', sessions: '١٨٥', registered: '١٩٠', quitters: '١٦٠', pct: '٦٩٪' },
    { month: 'رجب', sessions: '١٧٧', registered: '١٣٥', quitters: '٢٢٥', pct: '—' },
    { month: 'شعبان', sessions: '١٢٥', registered: '٩٥', quitters: '٢٣٠', pct: '—' },
    { month: 'رمضان', sessions: '١١٠', registered: '١٤', quitters: '٧٤', pct: '—' },
    { month: 'شوال', sessions: '١٠٠', registered: '٢٨٠', quitters: 'س', pct: '٦٩٪', highlight: true },
    { month: 'ذو القعدة', sessions: '١٧٠', registered: '١٤٠', quitters: '٢٢٠', pct: '—' },
    { month: 'ذو الحجة', sessions: '١٨٠', registered: '١٥٠', quitters: '٢٠٠', pct: '—' },
    { month: 'المجموع', sessions: '١٦٧٨', registered: '١٤٤٦', quitters: '٢٢٤٨', pct: '—', total: true },
  ];

  return (
    <div className="w-full overflow-x-auto" dir="rtl">
      <table className="w-full border-collapse text-center text-xs font-semibold text-slate-800 dark:text-slate-100">
        <thead>
          <tr className="bg-slate-200/80 dark:bg-slate-800">
            <th className="border border-slate-300 dark:border-slate-600 px-2 py-1.5 font-bold">الشهر</th>
            <th className="border border-slate-300 dark:border-slate-600 px-2 py-1.5 font-bold">الجلسات</th>
            <th className="border border-slate-300 dark:border-slate-600 px-2 py-1.5 font-bold">المسجلين الجدد</th>
            <th className="border border-slate-300 dark:border-slate-600 px-2 py-1.5 font-bold">المقلعين</th>
            <th className="border border-slate-300 dark:border-slate-600 px-2 py-1.5 font-bold">نسبة المقلعين للمسجلين</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr
              key={r.month}
              className={
                r.total
                  ? 'bg-cyan-500/10 font-extrabold'
                  : r.highlight
                  ? 'bg-amber-500/10 font-bold'
                  : 'odd:bg-white/60 even:bg-slate-50/70 dark:odd:bg-slate-900/40 dark:even:bg-slate-800/30'
              }
            >
              <td className="border border-slate-300 dark:border-slate-600 px-2 py-1">{r.month}</td>
              <td className="border border-slate-300 dark:border-slate-600 px-2 py-1">{r.sessions}</td>
              <td className="border border-slate-300 dark:border-slate-600 px-2 py-1">{r.registered}</td>
              <td
                className={`border border-slate-300 dark:border-slate-600 px-2 py-1 ${
                  r.highlight ? 'text-amber-700 dark:text-amber-300 font-extrabold' : ''
                }`}
              >
                {r.quitters}
              </td>
              <td className="border border-slate-300 dark:border-slate-600 px-2 py-1">{r.pct}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export const Q98_05AppsGroupedBar: React.FC = () => {
  const apps = [
    { label: 'فيسبوك', female: 32, male: 42 },
    { label: 'تويتر', female: 58, male: 46 },
    { label: 'انستجرام', female: 44, male: 30 },
    { label: 'سناب', female: 26, male: 40 },
  ];
  const base = 165;
  return (
    <svg viewBox="0 0 360 205" className="w-full max-w-[360px] h-auto text-slate-800 dark:text-slate-100">
      {/* Legend */}
      <rect x="275" y="18" width="12" height="12" rx="2" fill="#2563eb" />
      <text x="292" y="28" textAnchor="start" className="fill-current text-[12px] font-bold">إناث</text>
      <rect x="275" y="38" width="12" height="12" rx="2" fill="#f97316" />
      <text x="292" y="48" textAnchor="start" className="fill-current text-[12px] font-bold">ذكور</text>
      {/* Axes */}
      <line x1="28" y1="20" x2="28" y2={base} stroke="currentColor" strokeOpacity="0.6" strokeWidth="1.6" />
      <line x1="28" y1={base} x2="262" y2={base} stroke="currentColor" strokeOpacity="0.6" strokeWidth="1.6" />
      {apps.map((a, idx) => {
        const gx = 42 + idx * 54;
        const fh = a.female * 2.1;
        const mh = a.male * 2.1;
        return (
          <g key={a.label}>
            <rect x={gx} y={base - fh} width="16" height={fh} rx="2" fill="#2563eb" />
            <rect x={gx + 18} y={base - mh} width="16" height={mh} rx="2" fill="#f97316" />
            <text x={gx + 17} y={base + 18} textAnchor="middle" className="fill-current text-[11px] font-bold">
              {a.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
};

export const Q98_13YearsBar: React.FC = () => {
  const items = [
    { yr: '٢٠١١', val: 8, lbl: '٨' },
    { yr: '٢٠١٢', val: 10, lbl: '١٠' },
    { yr: '٢٠١٣', val: 12, lbl: '١٢' },
    { yr: '٢٠١٤', val: 15, lbl: '١٥' },
  ];
  const base = 165;
  return (
    <svg viewBox="0 0 320 200" className="w-full max-w-[310px] h-auto text-slate-800 dark:text-slate-100">
      <line x1="32" y1="22" x2="32" y2={base} stroke="currentColor" strokeOpacity="0.6" strokeWidth="1.6" />
      <line x1="32" y1={base} x2="292" y2={base} stroke="currentColor" strokeOpacity="0.6" strokeWidth="1.6" />
      {items.map((it, idx) => {
        const x = 52 + idx * 60;
        const h = it.val * 7.6;
        return (
          <g key={it.yr}>
            <rect x={x} y={base - h} width="32" height={h} rx="3" fill="#2563eb" fillOpacity="0.88" />
            <text x={x + 16} y={base - h - 7} textAnchor="middle" className="fill-current text-[12px] font-bold">
              {it.lbl}
            </text>
            <text x={x + 16} y={base + 19} textAnchor="middle" className="fill-current text-[12px] font-bold">
              {it.yr}
            </text>
          </g>
        );
      })}
    </svg>
  );
};

export const Q98_14CarsFlowBar: React.FC = () => {
  const days = [
    { day: 'السبت', val: 200, lbl: '٢٠٠' },
    { day: 'الأحد', val: 450, lbl: '٤٥٠' },
    { day: 'الاثنين', val: 400, lbl: '٤٠٠' },
    { day: 'الثلاثاء', val: 350, lbl: '٣٥٠' },
    { day: 'الأربعاء', val: 500, lbl: '٥٠٠' },
    { day: 'الخميس', val: 300, lbl: '٣٠٠' },
    { day: 'الجمعة', val: 100, lbl: '١٠٠' },
  ];
  const base = 175;
  return (
    <svg viewBox="0 0 380 212" className="w-full max-w-[370px] h-auto text-slate-800 dark:text-slate-100">
      <text x="190" y="18" textAnchor="middle" className="fill-current text-[12px] font-extrabold">
        معدل انسياب السيارات (عدد السيارات في الساعة)
      </text>
      <line x1="28" y1="30" x2="28" y2={base} stroke="currentColor" strokeOpacity="0.6" strokeWidth="1.6" />
      <line x1="28" y1={base} x2="364" y2={base} stroke="currentColor" strokeOpacity="0.6" strokeWidth="1.6" />
      {days.map((d, idx) => {
        const x = 40 + idx * 46;
        const h = (d.val / 500) * 116;
        return (
          <g key={d.day}>
            <rect x={x} y={base - h} width="26" height={h} rx="3" fill="#2563eb" fillOpacity="0.88" />
            <text x={x + 13} y={base - h - 6} textAnchor="middle" className="fill-current text-[11px] font-bold">
              {d.lbl}
            </text>
            <text x={x + 13} y={base + 17} textAnchor="middle" className="fill-current text-[10px] font-bold">
              {d.day}
            </text>
          </g>
        );
      })}
    </svg>
  );
};

export const Q98_15PeriodsPie: React.FC = () => {
  const sectors = [
    { start: 295, end: 360, color: 'rgba(6,182,212,0.16)', title: 'الفترة (١)', pct: '١٨٪', r: 58 },
    { start: 252, end: 295, color: 'rgba(245,158,11,0.18)', title: 'الفترة (٢)', pct: '١٢٪', r: 62 },
    { start: 0, end: 252, color: 'rgba(139,92,246,0.12)', title: 'الفترة (٣)', pct: '٧٠٪', r: 44 },
  ];
  return (
    <svg viewBox="0 0 240 225" className="w-full max-w-[235px] h-auto text-slate-800 dark:text-slate-100">
      {sectors.map((s) => {
        const mid = (s.start + s.end) / 2;
        const [lx, ly] = polarToCartesian(120, 112, s.r, mid);
        return (
          <g key={s.title}>
            <path d={sectorPath(120, 112, 92, s.start, s.end)} fill={s.color} stroke="currentColor" strokeWidth="2.1" />
            <text x={lx} y={ly - 5} textAnchor="middle" className="fill-current text-[11px] font-bold">{s.title}</text>
            <text x={lx} y={ly + 10} textAnchor="middle" className="fill-current text-[11px] font-bold">{s.pct}</text>
          </g>
        );
      })}
    </svg>
  );
};

export const Q98_20AwardsTable: React.FC = () => {
  const rows = [
    { year: '١٣٢٩', awards: '٢٠' },
    { year: '١٣٣٠', awards: '٢٤' },
    { year: '١٣٣١', awards: '٢٢' },
    { year: '١٣٣٢', awards: '٢٦' },
    { year: '١٣٣٣', awards: '٤٤' },
    { year: '١٣٣٤', awards: '٣٥' },
    { year: '١٣٣٥', awards: '٣٠' },
  ];
  return (
    <div className="w-full max-w-[260px] mx-auto" dir="rtl">
      <table className="w-full border-collapse text-center text-xs font-semibold text-slate-800 dark:text-slate-100">
        <thead>
          <tr className="bg-slate-200/80 dark:bg-slate-800">
            <th className="border border-slate-300 dark:border-slate-600 px-3 py-1.5 font-bold">السنة</th>
            <th className="border border-slate-300 dark:border-slate-600 px-3 py-1.5 font-bold">عدد الجوائز</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.year} className="odd:bg-white/70 even:bg-slate-50/80 dark:odd:bg-slate-900/40 dark:even:bg-slate-800/30">
              <td className="border border-slate-300 dark:border-slate-600 px-3 py-1">{r.year}</td>
              <td className="border border-slate-300 dark:border-slate-600 px-3 py-1 font-bold">{r.awards}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export const Q98_22UnknownSectorPie: React.FC = () => {
  const topSectors = [
    { start: 30, end: 90, color: 'rgba(6,182,212,0.16)', lbl: '٦٠°', r: 58 },
    { start: -15, end: 30, color: 'rgba(139,92,246,0.16)', lbl: '٤٥°', r: 60 },
    { start: -45, end: -15, color: 'rgba(16,185,129,0.16)', lbl: '٣٠°', r: 66 },
    { start: -90, end: -45, color: 'rgba(245,158,11,0.22)', lbl: '؟؟', r: 58 },
  ];
  return (
    <svg viewBox="0 0 240 225" className="w-full max-w-[235px] h-auto text-slate-800 dark:text-slate-100">
      <path d={sectorPath(120, 112, 92, 90, 270)} fill="rgba(148,163,184,0.08)" stroke="currentColor" strokeWidth="2.1" />
      {topSectors.map((s) => {
        const mid = (s.start + s.end) / 2;
        const [lx, ly] = polarToCartesian(120, 112, s.r, mid);
        return (
          <g key={s.lbl}>
            <path d={sectorPath(120, 112, 92, s.start, s.end)} fill={s.color} stroke="currentColor" strokeWidth="2.1" />
            <text x={lx} y={ly + 4} textAnchor="middle" className="fill-current text-[13px] font-bold">
              {s.lbl}
            </text>
          </g>
        );
      })}
    </svg>
  );
};

export const Q98_26SectorsDiffPie: React.FC = () => {
  const sectors = [
    { start: -25, end: 25, color: 'rgba(6,182,212,0.18)', t1: '(١)', t2: '١٤٪', r: 56 },
    { start: 25, end: 126, color: 'rgba(148,163,184,0.1)', t1: '', t2: '', r: 50 },
    { start: 126, end: 234, color: 'rgba(244,63,94,0.16)', t1: '(٢)', t2: '٣٠٪', r: 54 },
    { start: 234, end: 335, color: 'rgba(148,163,184,0.1)', t1: '', t2: '', r: 50 },
  ];
  return (
    <svg viewBox="0 0 240 225" className="w-full max-w-[235px] h-auto text-slate-800 dark:text-slate-100">
      {sectors.map((s, idx) => {
        const mid = (s.start + s.end) / 2;
        const [lx, ly] = polarToCartesian(120, 112, s.r, mid);
        return (
          <g key={idx}>
            <path d={sectorPath(120, 112, 92, s.start, s.end)} fill={s.color} stroke="currentColor" strokeWidth="2.1" />
            {s.t1 && (
              <>
                <text x={lx} y={ly - 5} textAnchor="middle" className="fill-current text-[12px] font-bold">{s.t1}</text>
                <text x={lx} y={ly + 11} textAnchor="middle" className="fill-current text-[12px] font-bold">{s.t2}</text>
              </>
            )}
          </g>
        );
      })}
    </svg>
  );
};

export const Q98_28DatesSugarTable: React.FC = () => {
  const rows = [
    { kind: 'بنبانه', pct: '٤٥٪' },
    { kind: 'مكتومي', pct: '٧٠٪' },
    { kind: 'صقعي', pct: '٥٠٪' },
    { kind: 'خلاص', pct: '٦٨٪' },
    { kind: 'دقل', pct: '٢٥٪' },
  ];
  return (
    <div className="w-full max-w-[260px] mx-auto" dir="rtl">
      <table className="w-full border-collapse text-center text-xs font-semibold text-slate-800 dark:text-slate-100">
        <thead>
          <tr className="bg-slate-200/80 dark:bg-slate-800">
            <th className="border border-slate-300 dark:border-slate-600 px-3 py-1.5 font-bold">نوع التمر</th>
            <th className="border border-slate-300 dark:border-slate-600 px-3 py-1.5 font-bold">نسبة السكر</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.kind} className="odd:bg-white/70 even:bg-slate-50/80 dark:odd:bg-slate-900/40 dark:even:bg-slate-800/30">
              <td className="border border-slate-300 dark:border-slate-600 px-3 py-1.5 font-bold">{r.kind}</td>
              <td className="border border-slate-300 dark:border-slate-600 px-3 py-1.5">{r.pct}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export const Q98_31IoTable: React.FC = () => (
  <div className="w-full overflow-x-auto" dir="rtl">
    <table className="w-full border-collapse text-center text-xs font-bold text-slate-800 dark:text-slate-100">
      <tbody>
        <tr className="bg-slate-200/75 dark:bg-slate-800">
          <th className="border border-slate-300 dark:border-slate-600 px-2.5 py-2">المدخلات</th>
          <td className="border border-slate-300 dark:border-slate-600 px-2.5 py-2">٢</td>
          <td className="border border-slate-300 dark:border-slate-600 px-2.5 py-2">٤</td>
          <td className="border border-slate-300 dark:border-slate-600 px-2.5 py-2">٦</td>
          <td className="border border-slate-300 dark:border-slate-600 px-2.5 py-2">٨</td>
          <td className="border border-slate-300 dark:border-slate-600 px-2.5 py-2">١٠</td>
        </tr>
        <tr className="bg-white/80 dark:bg-slate-900/50">
          <th className="border border-slate-300 dark:border-slate-600 px-2.5 py-2 bg-slate-100 dark:bg-slate-800/60">المخرجات</th>
          <td className="border border-slate-300 dark:border-slate-600 px-2.5 py-2">٥</td>
          <td className="border border-slate-300 dark:border-slate-600 px-2.5 py-2">١٧</td>
          <td className="border border-slate-300 dark:border-slate-600 px-2.5 py-2 text-amber-600 dark:text-amber-300">س</td>
          <td className="border border-slate-300 dark:border-slate-600 px-2.5 py-2">٦٥</td>
          <td className="border border-slate-300 dark:border-slate-600 px-2.5 py-2">١٠١</td>
        </tr>
      </tbody>
    </table>
  </div>
);

export const Q98_39GrowthBar: React.FC = () => {
  const items = [
    { yr: '٢٠٠٩', val: 8, lbl: '٨' },
    { yr: '٢٠١٠', val: 12, lbl: '١٢' },
    { yr: '٢٠١١', val: 10, lbl: '١٠' },
    { yr: '٢٠١٢', val: 16, lbl: '١٦' },
  ];
  const base = 170;
  const top = 26;
  const stepY = (base - top) / 18;
  return (
    <svg viewBox="0 0 340 205" className="w-full max-w-[330px] h-auto text-slate-800 dark:text-slate-100">
      {[0, 2, 4, 6, 8, 10, 12, 14, 16, 18].map((v) => {
        const y = base - v * stepY;
        return (
          <g key={v}>
            <line x1="42" y1={y} x2="312" y2={y} stroke="currentColor" strokeOpacity={v === 0 ? 0.65 : 0.16} strokeWidth={v === 0 ? 1.6 : 1} />
            <text x="34" y={y + 3.5} textAnchor="end" className="fill-current text-[10px]">
              {toArabicDigits(v)}
            </text>
          </g>
        );
      })}
      <line x1="42" y1={top} x2="42" y2={base} stroke="currentColor" strokeOpacity="0.65" strokeWidth="1.6" />
      {items.map((it, idx) => {
        const x = 66 + idx * 62;
        const h = it.val * stepY;
        return (
          <g key={it.yr}>
            <rect x={x} y={base - h} width="28" height={h} rx="3" fill="#2563eb" fillOpacity="0.88" />
            <text x={x + 14} y={base - h - 5} textAnchor="middle" className="fill-current text-[11px] font-bold">{it.lbl}</text>
            <text x={x + 14} y={base + 18} textAnchor="middle" className="fill-current text-[11px] font-bold">{it.yr}</text>
          </g>
        );
      })}
    </svg>
  );
};

export const Q98_44DaysBar: React.FC = () => {
  const days = [
    { day: 'السبت', val: 20, lbl: '٢٠' },
    { day: 'الأحد', val: 40, lbl: '٤٠' },
    { day: 'الاثنين', val: 50, lbl: '٥٠' },
    { day: 'الثلاثاء', val: 45, lbl: '٤٥' },
    { day: 'الأربعاء', val: 35, lbl: '٣٥' },
    { day: 'الخميس', val: 20, lbl: '٢٠' },
  ];
  const base = 165;
  return (
    <svg viewBox="0 0 360 202" className="w-full max-w-[350px] h-auto text-slate-800 dark:text-slate-100">
      <line x1="28" y1="22" x2="28" y2={base} stroke="currentColor" strokeOpacity="0.6" strokeWidth="1.6" />
      <line x1="28" y1={base} x2="344" y2={base} stroke="currentColor" strokeOpacity="0.6" strokeWidth="1.6" />
      {days.map((d, idx) => {
        const x = 40 + idx * 50;
        const h = (d.val / 50) * 112;
        return (
          <g key={d.day}>
            <rect x={x} y={base - h} width="28" height={h} rx="3" fill="#2563eb" fillOpacity="0.88" />
            <text x={x + 14} y={base - h - 6} textAnchor="middle" className="fill-current text-[11px] font-bold">{d.lbl}</text>
            <text x={x + 14} y={base + 18} textAnchor="middle" className="fill-current text-[10px] font-bold">{d.day}</text>
          </g>
        );
      })}
    </svg>
  );
};

export const Q97_05CarsSpeedBar: React.FC = () => {
  const speeds = [
    { speed: '٤٠', count: 21 },
    { speed: '٥٠', count: 22 },
    { speed: '٦٠', count: 19 },
    { speed: '٧٠', count: 21 },
    { speed: '٨٠', count: 20 },
    { speed: '٩٠', count: 25 },
    { speed: '١٠٠', count: 30 },
    { speed: '١١٠', count: 32 },
    { speed: '١٢٠', count: 40 },
  ];
  const base = 175;
  const top = 30;
  const scaleY = (base - top) / 45;
  return (
    <svg viewBox="0 0 380 212" className="w-full max-w-[360px] h-auto text-slate-800 dark:text-slate-100">
      <text x="20" y="16" textAnchor="start" className="fill-current text-[11px] font-bold">
        عدد السيارات
      </text>
      {[0, 5, 10, 15, 20, 25, 30, 35, 40, 45].map((v) => {
        const y = base - v * scaleY;
        return (
          <g key={v}>
            <line
              x1="44"
              y1={y}
              x2="345"
              y2={y}
              stroke="currentColor"
              strokeOpacity={v === 0 ? 0.65 : 0.16}
              strokeWidth={v === 0 ? 1.6 : 1}
            />
            <text x="37" y={y + 3.5} textAnchor="end" className="fill-current text-[9.5px]">
              {toArabicDigits(v)}
            </text>
          </g>
        );
      })}
      <line x1="44" y1={top} x2="44" y2={base} stroke="currentColor" strokeOpacity="0.65" strokeWidth="1.6" />
      {speeds.map((s, idx) => {
        const x = 56 + idx * 31;
        const h = s.count * scaleY;
        return (
          <g key={s.speed}>
            <rect x={x} y={base - h} width="16" height={h} rx="2" fill="#2563eb" fillOpacity="0.88" />
            <text x={x + 8} y={base - h - 5} textAnchor="middle" className="fill-current text-[9.5px] font-bold">
              {toArabicDigits(s.count)}
            </text>
            <text x={x + 8} y={base + 15} textAnchor="middle" className="fill-current text-[9.5px] font-bold">
              {s.speed}
            </text>
          </g>
        );
      })}
      <text x="362" y={base + 16} textAnchor="middle" className="fill-current text-[10px] font-bold">
        السرعة
      </text>
    </svg>
  );
};

export const Q97_07MonthsVisitorsBar: React.FC = () => {
  const months = [
    { name: 'رجب', men: 400, women: 700, kids: 1100 },
    { name: 'شعبان', men: 600, women: 800, kids: 800 },
    { name: 'رمضان', men: 700, women: 600, kids: 1200 },
    { name: 'شوال', men: 800, women: 500, kids: 1000 },
    { name: 'ذو القعدة', men: 900, women: 700, kids: 800 },
  ];
  const base = 172;
  const top = 24;
  const scaleY = (base - top) / 1400;
  return (
    <svg viewBox="0 0 430 225" className="w-full max-w-[400px] h-auto text-slate-800 dark:text-slate-100">
      {[0, 200, 400, 600, 800, 1000, 1200, 1400].map((v) => {
        const y = base - v * scaleY;
        return (
          <g key={v}>
            <line
              x1="46"
              y1={y}
              x2="412"
              y2={y}
              stroke="currentColor"
              strokeOpacity={v === 0 ? 0.65 : 0.16}
              strokeWidth={v === 0 ? 1.6 : 1}
            />
            <text x="39" y={y + 3.5} textAnchor="end" className="fill-current text-[9.5px]">
              {toArabicDigits(v)}
            </text>
          </g>
        );
      })}
      <line x1="46" y1={top} x2="46" y2={base} stroke="currentColor" strokeOpacity="0.65" strokeWidth="1.6" />
      {months.map((m, idx) => {
        const gx = 62 + idx * 71;
        const bars = [
          { val: m.men, color: '#2563eb', offset: 0 },
          { val: m.women, color: '#f97316', offset: 17 },
          { val: m.kids, color: '#64748b', offset: 34 },
        ];
        return (
          <g key={m.name}>
            {bars.map((b, bi) => {
              const h = b.val * scaleY;
              const bx = gx + b.offset;
              return (
                <g key={bi}>
                  <rect x={bx} y={base - h} width="13" height={h} rx="2" fill={b.color} fillOpacity="0.9" />
                  <text x={bx + 6.5} y={base - h - 4} textAnchor="middle" className="fill-current text-[7.8px] font-bold">
                    {toArabicDigits(b.val)}
                  </text>
                </g>
              );
            })}
            <text x={gx + 23} y={base + 16} textAnchor="middle" className="fill-current text-[10px] font-bold">
              {m.name}
            </text>
          </g>
        );
      })}
      {/* Legend */}
      <g transform="translate(155, 206)" className="fill-current text-[10px] font-bold">
        <rect x="0" y="-8" width="9" height="9" rx="2" fill="#2563eb" />
        <text x="14" y="0" textAnchor="start">رجال</text>
        <rect x="52" y="-8" width="9" height="9" rx="2" fill="#f97316" />
        <text x="66" y="0" textAnchor="start">نساء</text>
        <rect x="104" y="-8" width="9" height="9" rx="2" fill="#64748b" />
        <text x="118" y="0" textAnchor="start">أطفال</text>
      </g>
    </svg>
  );
};

export const Q97_15FruitsSurveyBar: React.FC = () => {
  const fruits = [
    { name: 'فراولة', pct: 55 },
    { name: 'برتقال', pct: 4 },
    { name: 'مانجو', pct: 15 },
    { name: 'تفاح', pct: 13 },
    { name: 'عنب', pct: 7 },
    { name: 'موز', pct: 6 },
  ];
  const base = 165;
  const top = 28;
  const scaleY = (base - top) / 60;
  return (
    <svg viewBox="0 0 360 202" className="w-full max-w-[340px] h-auto text-slate-800 dark:text-slate-100">
      {[0, 15, 30, 45, 60].map((v) => {
        const y = base - v * scaleY;
        return (
          <line
            key={v}
            x1="28"
            y1={y}
            x2="342"
            y2={y}
            stroke="currentColor"
            strokeOpacity={v === 0 ? 0.65 : 0.14}
            strokeWidth={v === 0 ? 1.6 : 1}
          />
        );
      })}
      <line x1="28" y1={top} x2="28" y2={base} stroke="currentColor" strokeOpacity="0.65" strokeWidth="1.6" />
      {fruits.map((f, idx) => {
        const x = 42 + idx * 50;
        const h = f.pct * scaleY;
        return (
          <g key={f.name}>
            <rect x={x} y={base - h} width="26" height={h} rx="3" fill="#2563eb" fillOpacity="0.88" />
            <text x={x + 13} y={base - h - 5} textAnchor="middle" className="fill-current text-[10px] font-bold">
              {toArabicDigits(f.pct)}٪
            </text>
            <text x={x + 13} y={base + 17} textAnchor="middle" className="fill-current text-[10px] font-bold">
              {f.name}
            </text>
          </g>
        );
      })}
    </svg>
  );
};

export const Q97_20CamelsTable: React.FC = () => (
  <div className="w-full max-w-sm overflow-x-auto">
    <table className="w-full border-collapse text-center text-sm text-slate-800 dark:text-slate-100 rounded-xl overflow-hidden border border-slate-300 dark:border-slate-700">
      <thead>
        <tr className="bg-slate-100 dark:bg-slate-800 font-extrabold">
          <th className="py-2 px-3 border border-slate-300 dark:border-slate-700">الدولة</th>
          <th className="py-2 px-3 border border-slate-300 dark:border-slate-700">عدد الإبل بالملايين</th>
        </tr>
      </thead>
      <tbody className="font-bold">
        {[
          { country: 'الصومال', count: '٧' },
          { country: 'السودان', count: '٣٫٥' },
          { country: 'الإمارات', count: '٠٫٥' },
          { country: 'موريتانيا', count: '١٫٥' },
        ].map((row) => (
          <tr key={row.country} className="bg-white dark:bg-slate-900">
            <td className="py-2 px-3 border border-slate-300 dark:border-slate-700">{row.country}</td>
            <td className="py-2 px-3 border border-slate-300 dark:border-slate-700">{row.count}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export const Q97_25DevicesLine: React.FC = () => {
  const phones = [1, 3, 2, 4, 5, 12, 9, 6, 5, 8];
  const pcs = [1, 2, 5, 6, 4, 8, 10, 5, 4, 2];
  const base = 175;
  const top = 22;
  const scaleY = (base - top) / 13;
  const xFor = (idx: number) => 56 + idx * 31;
  const yFor = (val: number) => base - val * scaleY;
  const phonePts = phones.map((v, i) => `${xFor(i)},${yFor(v)}`).join(' ');
  const pcPts = pcs.map((v, i) => `${xFor(i)},${yFor(v)}`).join(' ');

  return (
    <svg viewBox="0 0 390 222" className="w-full max-w-[370px] h-auto text-slate-800 dark:text-slate-100">
      <text x="16" y="16" textAnchor="start" className="fill-current text-[10px] font-bold">
        العدد
      </text>
      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13].map((v) => {
        const y = yFor(v);
        return (
          <g key={v}>
            <line
              x1="40"
              y1={y}
              x2="352"
              y2={y}
              stroke="currentColor"
              strokeOpacity={v === 0 ? 0.65 : 0.14}
              strokeWidth={v === 0 ? 1.6 : 1}
            />
            <text x="34" y={y + 3} textAnchor="end" className="fill-current text-[8.5px]">
              {toArabicDigits(v)}
            </text>
          </g>
        );
      })}
      <line x1="40" y1={top} x2="40" y2={base} stroke="currentColor" strokeOpacity="0.65" strokeWidth="1.6" />
      <polyline points={pcPts} fill="none" stroke="#16a34a" strokeWidth="2.2" />
      <polyline points={phonePts} fill="none" stroke="#2563eb" strokeWidth="2.4" />
      {pcs.map((v, i) => (
        <circle key={`pc-${i}`} cx={xFor(i)} cy={yFor(v)} r="3.2" fill="#16a34a" />
      ))}
      {phones.map((v, i) => (
        <circle key={`ph-${i}`} cx={xFor(i)} cy={yFor(v)} r="3.4" fill="#2563eb" />
      ))}
      {phones.map((_, i) => (
        <text key={`yr-${i}`} x={xFor(i)} y={base + 15} textAnchor="middle" className="fill-current text-[9.5px] font-bold">
          {toArabicDigits(i + 1)}
        </text>
      ))}
      <text x="368" y={base + 15} textAnchor="middle" className="fill-current text-[10px] font-bold">
        السنة
      </text>
      {/* Legend */}
      <g transform="translate(120, 208)" className="fill-current text-[10px] font-bold">
        <line x1="0" y1="-3" x2="16" y2="-3" stroke="#2563eb" strokeWidth="2.4" />
        <circle cx="8" cy="-3" r="3" fill="#2563eb" />
        <text x="22" y="0" textAnchor="start">جوالات</text>
        <line x1="78" y1="-3" x2="94" y2="-3" stroke="#16a34a" strokeWidth="2.4" />
        <circle cx="86" cy="-3" r="3" fill="#16a34a" />
        <text x="100" y="0" textAnchor="start">أجهزة الكمبيوتر</text>
      </g>
    </svg>
  );
};

export const Q97_41DonorsTable: React.FC = () => (
  <div className="w-full max-w-md overflow-x-auto">
    <table className="w-full border-collapse text-center text-sm text-slate-800 dark:text-slate-100 rounded-xl overflow-hidden border border-slate-300 dark:border-slate-700">
      <thead>
        <tr className="bg-slate-100 dark:bg-slate-800 font-extrabold">
          <th className="py-2 px-3 border border-slate-300 dark:border-slate-700">المبلغ</th>
          <th className="py-2 px-3 border border-slate-300 dark:border-slate-700">٦</th>
          <th className="py-2 px-3 border border-slate-300 dark:border-slate-700">٧</th>
          <th className="py-2 px-3 border border-slate-300 dark:border-slate-700">٨</th>
          <th className="py-2 px-3 border border-slate-300 dark:border-slate-700">١٠</th>
          <th className="py-2 px-3 border border-slate-300 dark:border-slate-700">المجموع</th>
        </tr>
      </thead>
      <tbody className="font-bold">
        <tr className="bg-white dark:bg-slate-900">
          <td className="py-2 px-3 border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60">
            عدد المتبرعين
          </td>
          <td className="py-2 px-3 border border-slate-300 dark:border-slate-700">٩</td>
          <td className="py-2 px-3 border border-slate-300 dark:border-slate-700">٦</td>
          <td className="py-2 px-3 border border-slate-300 dark:border-slate-700">١٤</td>
          <td className="py-2 px-3 border border-slate-300 dark:border-slate-700">٧</td>
          <td className="py-2 px-3 border border-slate-300 dark:border-slate-700">٣٦</td>
        </tr>
      </tbody>
    </table>
  </div>
);

export const Q96_01ReadingPagesBar: React.FC = () => {
  const data = [
    { day: '١', val: 55 },
    { day: '٢', val: 58 },
    { day: '٣', val: 60 },
    { day: '٤', val: 57 },
    { day: '٥', val: 70 },
  ];
  const base = 178;
  const top = 34;
  const scale = (base - top) / 80;
  return (
    <svg viewBox="0 0 360 218" className="w-full max-w-[360px] h-auto text-slate-800 dark:text-slate-100">
      <text x="54" y="20" textAnchor="middle" className="fill-current text-[11px] font-extrabold">
        عدد صفحات القراءة
      </text>
      {[0, 10, 20, 30, 40, 50, 60, 70, 80].map((v) => {
        const y = base - v * scale;
        return (
          <g key={v}>
            <line
              x1="46"
              y1={y}
              x2="310"
              y2={y}
              stroke="currentColor"
              strokeOpacity={v === 0 ? 0.65 : 0.14}
              strokeWidth={v === 0 ? 1.6 : 1}
            />
            <text x="40" y={y + 3} textAnchor="end" className="fill-current text-[9px] font-bold">
              {toArabicDigits(v)}
            </text>
          </g>
        );
      })}
      <line x1="46" y1={top} x2="46" y2={base} stroke="currentColor" strokeOpacity="0.65" strokeWidth="1.6" />
      {data.map((d, i) => {
        const x = 68 + i * 48;
        const h = d.val * scale;
        const y = base - h;
        return (
          <g key={d.day}>
            <rect x={x} y={y} width="22" height={h} rx="2" fill="#2563eb" />
            <text x={x + 11} y={y - 5} textAnchor="middle" className="fill-current text-[10px] font-extrabold">
              {toArabicDigits(d.val)}
            </text>
            <text x={x + 11} y={base + 15} textAnchor="middle" className="fill-current text-[10px] font-bold">
              {d.day}
            </text>
          </g>
        );
      })}
      <text x="330" y={base + 15} textAnchor="middle" className="fill-current text-[10.5px] font-extrabold">
        الأيام
      </text>
    </svg>
  );
};

export const Q96_07RestaurantVisitorsTable: React.FC = () => {
  const rows = [
    { day: 'السبت', m1: 10, m2: 12, m3: 5, f1: 8, f2: 9, f3: 7 },
    { day: 'الأحد', m1: 12, m2: 10, m3: 7, f1: 9, f2: 8, f3: 8 },
    { day: 'الاثنين', m1: 9, m2: 8, m3: 12, f1: 20, f2: 7, f3: 7 },
    { day: 'الثلاثاء', m1: 8, m2: 14, m3: 14, f1: 13, f2: 10, f3: 7 },
    { day: 'الأربعاء', m1: 10, m2: 15, m3: 17, f1: 40, f2: 10, f3: 6 },
    { day: 'الخميس', m1: 12, m2: 13, m3: 18, f1: 17, f2: 11, f3: 5 },
    { day: 'الجمعة', m1: 14, m2: 16, m3: 19, f1: 18, f2: 14, f3: 10 },
  ];
  return (
    <div className="w-full max-w-lg overflow-x-auto">
      <div className="text-center text-xs font-extrabold text-slate-700 dark:text-slate-200 mb-1.5">
        زوار المطعم خلال أسبوع
      </div>
      <table className="w-full border-collapse text-center text-xs sm:text-sm text-slate-800 dark:text-slate-100 rounded-xl overflow-hidden border border-slate-300 dark:border-slate-700">
        <thead>
          <tr className="bg-slate-100 dark:bg-slate-800 font-extrabold">
            <th rowSpan={2} className="py-1.5 px-2 border border-slate-300 dark:border-slate-700">
              اليوم
            </th>
            <th colSpan={3} className="py-1.5 px-2 border border-slate-300 dark:border-slate-700 bg-cyan-500/10">
              رجال
            </th>
            <th colSpan={3} className="py-1.5 px-2 border border-slate-300 dark:border-slate-700 bg-rose-500/10">
              نساء
            </th>
          </tr>
          <tr className="bg-slate-50 dark:bg-slate-800/80 font-bold text-[11px]">
            <th className="py-1 px-2 border border-slate-300 dark:border-slate-700">الفطار</th>
            <th className="py-1 px-2 border border-slate-300 dark:border-slate-700">الغداء</th>
            <th className="py-1 px-2 border border-slate-300 dark:border-slate-700">العشاء</th>
            <th className="py-1 px-2 border border-slate-300 dark:border-slate-700">الفطار</th>
            <th className="py-1 px-2 border border-slate-300 dark:border-slate-700">الغداء</th>
            <th className="py-1 px-2 border border-slate-300 dark:border-slate-700">العشاء</th>
          </tr>
        </thead>
        <tbody className="font-bold">
          {rows.map((r) => (
            <tr key={r.day} className="bg-white dark:bg-slate-900">
              <td className="py-1 px-2 border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
                {r.day}
              </td>
              <td className="py-1 px-2 border border-slate-300 dark:border-slate-700">{toArabicDigits(r.m1)}</td>
              <td className="py-1 px-2 border border-slate-300 dark:border-slate-700">{toArabicDigits(r.m2)}</td>
              <td className="py-1 px-2 border border-slate-300 dark:border-slate-700">{toArabicDigits(r.m3)}</td>
              <td className="py-1 px-2 border border-slate-300 dark:border-slate-700">{toArabicDigits(r.f1)}</td>
              <td className="py-1 px-2 border border-slate-300 dark:border-slate-700">{toArabicDigits(r.f2)}</td>
              <td className="py-1 px-2 border border-slate-300 dark:border-slate-700">{toArabicDigits(r.f3)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export const Q96_10GraduatesTable: React.FC = () => (
  <div className="w-full max-w-md overflow-x-auto">
    <table className="w-full border-collapse text-center text-sm text-slate-800 dark:text-slate-100 rounded-xl overflow-hidden border border-slate-300 dark:border-slate-700">
      <thead>
        <tr className="bg-slate-100 dark:bg-slate-800 font-extrabold">
          <th className="py-2 px-3 border border-slate-300 dark:border-slate-700">العام</th>
          <th className="py-2 px-3 border border-slate-300 dark:border-slate-700">عدد الخريجين</th>
          <th className="py-2 px-3 border border-slate-300 dark:border-slate-700">عدد السكان</th>
        </tr>
      </thead>
      <tbody className="font-bold">
        <tr className="bg-white dark:bg-slate-900">
          <td className="py-2 px-3 border border-slate-300 dark:border-slate-700">١٣٣٠</td>
          <td className="py-2 px-3 border border-slate-300 dark:border-slate-700">٦٦٦</td>
          <td className="py-2 px-3 border border-slate-300 dark:border-slate-700">٦٦٦٠</td>
        </tr>
        <tr className="bg-slate-50/60 dark:bg-slate-900/60">
          <td className="py-2 px-3 border border-slate-300 dark:border-slate-700">١٣٣١</td>
          <td className="py-2 px-3 border border-slate-300 dark:border-slate-700 text-slate-400">—</td>
          <td className="py-2 px-3 border border-slate-300 dark:border-slate-700 text-slate-400">—</td>
        </tr>
        <tr className="bg-white dark:bg-slate-900">
          <td className="py-2 px-3 border border-slate-300 dark:border-slate-700">١٣٣٢</td>
          <td className="py-2 px-3 border border-slate-300 dark:border-slate-700 text-slate-400">—</td>
          <td className="py-2 px-3 border border-slate-300 dark:border-slate-700 text-slate-400">—</td>
        </tr>
        <tr className="bg-slate-50/60 dark:bg-slate-900/60">
          <td className="py-2 px-3 border border-slate-300 dark:border-slate-700">١٣٣٣</td>
          <td className="py-2 px-3 border border-slate-300 dark:border-slate-700">١٧٠</td>
          <td className="py-2 px-3 border border-slate-300 dark:border-slate-700">٨٥٠٠</td>
        </tr>
      </tbody>
    </table>
  </div>
);

export const Q96_11LitersHourlyLine: React.FC = () => {
  const pts: Array<[number, number]> = [
    [1, 100],
    [2, 200],
    [3, 300],
    [4, 1100],
    [5, 1100],
    [6, 1100],
    [7, 700],
    [8, 600],
    [9, 500],
    [10, 700],
    [11, 900],
    [12, 1200],
    [13, 1300],
    [14, 1400],
  ];
  const base = 192;
  const top = 26;
  const x0 = 52;
  const xSpan = 278;
  const xFor = (h: number) => x0 + (h / 15) * xSpan;
  const yFor = (v: number) => base - (v / 1500) * (base - top);
  const poly = pts.map(([h, v]) => `${xFor(h).toFixed(1)},${yFor(v).toFixed(1)}`).join(' ');

  return (
    <svg viewBox="0 0 385 225" className="w-full max-w-[390px] h-auto text-slate-800 dark:text-slate-100">
      <text x="64" y="16" textAnchor="middle" className="fill-current text-[10.5px] font-extrabold">
        الكمية باللتر
      </text>
      {[0, 300, 600, 900, 1200, 1500].map((v) => {
        const y = yFor(v);
        return (
          <g key={v}>
            <line
              x1={x0}
              y1={y}
              x2={x0 + xSpan}
              y2={y}
              stroke="currentColor"
              strokeOpacity={v === 0 ? 0.65 : 0.14}
              strokeWidth={v === 0 ? 1.5 : 1}
            />
            <text x={x0 - 6} y={y + 3} textAnchor="end" className="fill-current text-[8.5px] font-bold">
              {toArabicDigits(v)}
            </text>
          </g>
        );
      })}
      <line x1={x0} y1={top} x2={x0} y2={base} stroke="currentColor" strokeOpacity="0.65" strokeWidth="1.5" />
      <polyline points={poly} fill="none" stroke="#2563eb" strokeWidth="2.3" strokeLinejoin="round" />
      {pts.map(([h, v]) => (
        <circle key={h} cx={xFor(h)} cy={yFor(v)} r="3.1" fill="#2563eb" />
      ))}
      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15].map((h) => (
        <text key={h} x={xFor(h)} y={base + 14} textAnchor="middle" className="fill-current text-[8px] font-bold">
          {toArabicDigits(h)}
        </text>
      ))}
      <text x="356" y={base + 14} textAnchor="middle" className="fill-current text-[10px] font-extrabold">
        عدد الساعات
      </text>
    </svg>
  );
};

export const Q96_13CompanyProfitsBar: React.FC = () => {
  const data = [
    { year: '١٤٢٨', val: 2.6, label: '٢٫٦' },
    { year: '١٤٢٩', val: 1.5, label: '١٫٥' },
    { year: '١٤٣٠', val: -1.7, label: '−١٫٧' },
    { year: '١٤٣١', val: 1.8, label: '١٫٨' },
    { year: '١٤٣٢', val: -0.6, label: '−٠٫٦' },
    { year: '١٤٣٣', val: -1.2, label: '−١٫٢' },
  ];
  const zeroY = 115;
  const halfSpan = 82; // 3 units -> 82px
  const yFor = (v: number) => zeroY - (v / 3) * halfSpan;

  return (
    <svg viewBox="0 0 360 220" className="w-full max-w-[360px] h-auto text-slate-800 dark:text-slate-100">
      <text x="64" y="18" textAnchor="middle" className="fill-current text-[10.5px] font-extrabold">
        ملايين الريالات
      </text>
      {[-3, -2, -1, 0, 1, 2, 3].map((v) => {
        const y = yFor(v);
        return (
          <g key={v}>
            <line
              x1="48"
              y1={y}
              x2="336"
              y2={y}
              stroke="currentColor"
              strokeOpacity={v === 0 ? 0.8 : 0.14}
              strokeWidth={v === 0 ? 1.8 : 1}
            />
            <text x="41" y={y + 3} textAnchor="end" className="fill-current text-[9px] font-bold">
              {v < 0 ? `−${toArabicDigits(Math.abs(v))}` : toArabicDigits(v)}
            </text>
          </g>
        );
      })}
      <line x1="48" y1={yFor(3)} x2="48" y2={yFor(-3)} stroke="currentColor" strokeOpacity="0.65" strokeWidth="1.5" />
      {data.map((d, i) => {
        const x = 66 + i * 44;
        const h = (Math.abs(d.val) / 3) * halfSpan;
        const y = d.val >= 0 ? zeroY - h : zeroY;
        const labelY = d.val >= 0 ? y - 5 : y + h + 11;
        return (
          <g key={d.year}>
            <rect x={x} y={y} width="22" height={h} rx="2" fill={d.val >= 0 ? '#0284c7' : '#64748b'} />
            <text x={x + 11} y={labelY} textAnchor="middle" className="fill-current text-[9.5px] font-extrabold">
              {d.label}
            </text>
            <text
              x={x + 11}
              y={d.val >= 0 ? zeroY + 13 : zeroY - 6}
              textAnchor="middle"
              className="fill-current text-[8.5px] font-bold"
            >
              {d.year}
            </text>
          </g>
        );
      })}
    </svg>
  );
};

export const Q96_29FuelPricesTable: React.FC = () => (
  <div className="w-full max-w-xs overflow-x-auto">
    <table className="w-full border-collapse text-center text-sm text-slate-800 dark:text-slate-100 rounded-xl overflow-hidden border border-slate-300 dark:border-slate-700">
      <thead>
        <tr className="bg-slate-100 dark:bg-slate-800 font-extrabold">
          <th className="py-2 px-3 border border-slate-300 dark:border-slate-700">نوع البنزين</th>
          <th className="py-2 px-3 border border-slate-300 dark:border-slate-700">ريال لكل لتر</th>
        </tr>
      </thead>
      <tbody className="font-bold">
        <tr className="bg-white dark:bg-slate-900">
          <td className="py-2 px-3 border border-slate-300 dark:border-slate-700">بنزين ٩١</td>
          <td className="py-2 px-3 border border-slate-300 dark:border-slate-700">١٫٨١</td>
        </tr>
        <tr className="bg-slate-50/60 dark:bg-slate-900/60">
          <td className="py-2 px-3 border border-slate-300 dark:border-slate-700">بنزين ٩٥</td>
          <td className="py-2 px-3 border border-slate-300 dark:border-slate-700">١٫٩٤</td>
        </tr>
      </tbody>
    </table>
  </div>
);

export const Q95_08WalkingMinutesTable: React.FC = () => (
  <div className="w-full max-w-sm overflow-x-auto">
    <table className="w-full border-collapse text-center text-sm text-slate-800 dark:text-slate-100 rounded-xl overflow-hidden border border-slate-300 dark:border-slate-700">
      <thead>
        <tr className="bg-slate-100 dark:bg-slate-800 font-extrabold">
          <th className="py-2 px-3 border border-slate-300 dark:border-slate-700">الفئة العمرية</th>
          <th className="py-2 px-3 border border-slate-300 dark:border-slate-700">الزمن بالدقائق</th>
        </tr>
      </thead>
      <tbody className="font-bold">
        <tr className="bg-white dark:bg-slate-900">
          <td className="py-2 px-3 border border-slate-300 dark:border-slate-700">٤٥</td>
          <td className="py-2 px-3 border border-slate-300 dark:border-slate-700">١٩٠</td>
        </tr>
        <tr className="bg-slate-50/60 dark:bg-slate-900/60">
          <td className="py-2 px-3 border border-slate-300 dark:border-slate-700">٥٥</td>
          <td className="py-2 px-3 border border-slate-300 dark:border-slate-700">٦٠</td>
        </tr>
        <tr className="bg-white dark:bg-slate-900">
          <td className="py-2 px-3 border border-slate-300 dark:border-slate-700">٦٥</td>
          <td className="py-2 px-3 border border-slate-300 dark:border-slate-700">٧٣</td>
        </tr>
      </tbody>
    </table>
  </div>
);

export const Q95_29StudentGradesBar: React.FC = () => {
  const bars = [
    { label: 'عربي', val: 6 },
    { label: 'علوم', val: 8 },
    { label: 'إنجليزي', val: 15 },
    { label: 'رياضيات', val: 12 },
    { label: 'دراسات', val: 7 },
  ];
  const chartLeft = 42;
  const chartBottom = 185;
  const chartTop = 32;
  const maxVal = 16;
  const yFor = (v: number) => chartBottom - (v / maxVal) * (chartBottom - chartTop);

  return (
    <svg viewBox="0 0 360 220" className="w-full max-w-[360px] h-auto text-slate-800 dark:text-slate-100">
      <text x="42" y="18" textAnchor="middle" className="fill-current text-[11px] font-extrabold">
        الدرجة
      </text>
      {[0, 4, 8, 12, 16].map((v) => {
        const y = yFor(v);
        return (
          <g key={v}>
            <line
              x1={chartLeft}
              y1={y}
              x2="318"
              y2={y}
              stroke="currentColor"
              strokeOpacity={v === 0 ? 0.65 : 0.16}
              strokeWidth={v === 0 ? 1.8 : 1}
            />
            <text x="34" y={y + 4} textAnchor="end" className="fill-current text-[10px] font-bold">
              {toArabicDigits(v)}
            </text>
          </g>
        );
      })}
      <line x1={chartLeft} y1={chartTop} x2={chartLeft} y2={chartBottom} stroke="currentColor" strokeOpacity="0.65" strokeWidth="1.8" />
      {bars.map((b, i) => {
        const x = 60 + i * 52;
        const y = yFor(b.val);
        const h = chartBottom - y;
        return (
          <g key={b.label}>
            <rect x={x} y={y} width="26" height={h} rx="2.5" fill="#2563eb" fillOpacity="0.88" />
            <text x={x + 13} y={y - 5} textAnchor="middle" className="fill-current text-[11px] font-extrabold">
              {toArabicDigits(b.val)}
            </text>
            <text x={x + 13} y={chartBottom + 17} textAnchor="middle" className="fill-current text-[11px] font-bold">
              {b.label}
            </text>
          </g>
        );
      })}
      <text x="336" y={chartBottom + 4} textAnchor="middle" className="fill-current text-[11px] font-extrabold">
        المادة
      </text>
    </svg>
  );
};

export const Q95_42SectorThirdPie: React.FC = () => {
  const sectors = [
    { start: 18, end: 54, color: 'rgba(6,182,212,0.14)', label: 'س', rLabel: 54 },
    { start: 54, end: 168, color: 'rgba(139,92,246,0.14)', label: 'ص', rLabel: 50 },
    { start: 168, end: 198, color: 'rgba(16,185,129,0.14)', label: 'ك', rLabel: 54 },
    { start: 198, end: 378, color: 'rgba(245,158,11,0.12)', label: 'ي', rLabel: 48 },
  ];

  return (
    <svg viewBox="0 0 220 220" className="w-full max-w-[220px] h-auto text-slate-800 dark:text-slate-100">
      {sectors.map((s) => {
        const mid = (s.start + s.end) / 2;
        const [lx, ly] = polarToCartesian(110, 110, s.rLabel, mid);
        return (
          <g key={s.label}>
            <path d={sectorPath(110, 110, 88, s.start, s.end)} fill={s.color} stroke="currentColor" strokeWidth="2.2" />
            <text x={lx} y={ly + 5} textAnchor="middle" className="fill-current text-[15px] font-extrabold">
              {s.label}
            </text>
          </g>
        );
      })}
      <circle cx="110" cy="110" r="3.4" fill="currentColor" />
    </svg>
  );
};

export const Q94_03BloodDonorsBar: React.FC = () => {
  const groups = [
    { label: 'A', pos: 18, neg: 7 },
    { label: 'B', pos: 22, neg: 11 },
    { label: 'AB', pos: 24, neg: 48 },
    { label: 'O', pos: 17, neg: 7 },
  ];
  const chartLeft = 42;
  const chartBottom = 186;
  const chartTop = 26;
  const yFor = (v: number) => chartBottom - (v / 50) * (chartBottom - chartTop);

  return (
    <svg viewBox="0 0 360 220" className="w-full max-w-[360px] h-auto text-slate-800 dark:text-slate-100">
      {[0, 10, 20, 30, 40, 50].map((v) => {
        const y = yFor(v);
        return (
          <g key={v}>
            <line
              x1={chartLeft}
              y1={y}
              x2="292"
              y2={y}
              stroke="currentColor"
              strokeOpacity={v === 0 ? 0.65 : 0.16}
              strokeWidth={v === 0 ? 1.8 : 1}
            />
            <text x="34" y={y + 4} textAnchor="end" className="fill-current text-[10px] font-bold">
              {toArabicDigits(v)}
            </text>
          </g>
        );
      })}
      <line x1={chartLeft} y1={chartTop} x2={chartLeft} y2={chartBottom} stroke="currentColor" strokeOpacity="0.65" strokeWidth="1.8" />
      {groups.map((g, i) => {
        const gx = 60 + i * 58;
        const py = yFor(g.pos);
        const ny = yFor(g.neg);
        return (
          <g key={g.label}>
            <rect x={gx} y={py} width="16" height={chartBottom - py} rx="2" fill="#2563eb" />
            <text x={gx + 8} y={py - 4} textAnchor="middle" className="fill-current text-[9.5px] font-extrabold">
              {toArabicDigits(g.pos)}
            </text>
            <rect x={gx + 19} y={ny} width="16" height={chartBottom - ny} rx="2" fill="#ea580c" />
            <text x={gx + 27} y={ny - 4} textAnchor="middle" className="fill-current text-[9.5px] font-extrabold">
              {toArabicDigits(g.neg)}
            </text>
            <text x={gx + 17.5} y={chartBottom + 16} textAnchor="middle" className="fill-current text-[11px] font-bold">
              {g.label}
            </text>
          </g>
        );
      })}
      {/* Legend */}
      <rect x="304" y="88" width="9" height="9" rx="1.5" fill="#2563eb" />
      <text x="318" y="96" className="fill-current text-[10.5px] font-bold">الموجب</text>
      <rect x="304" y="108" width="9" height="9" rx="1.5" fill="#ea580c" />
      <text x="318" y="116" className="fill-current text-[10.5px] font-bold">السالب</text>
    </svg>
  );
};

export const Q94_13EmployeeSalariesTable: React.FC = () => {
  const rows = [
    { cat: '(أ)', count: 3, salary: 8000 },
    { cat: '(ب)', count: 2, salary: 6000 },
    { cat: '(ج)', count: 5, salary: 5000 },
    { cat: '(د)', count: 4, salary: 6500 },
    { cat: '(هـ)', count: 3, salary: 7000 },
    { cat: '(و)', count: 2, salary: 4000 },
    { cat: '(ز)', count: 1, salary: 13000 },
  ];
  return (
    <div className="w-full max-w-sm overflow-x-auto">
      <table className="w-full border-collapse text-center text-xs sm:text-sm text-slate-800 dark:text-slate-100 rounded-xl overflow-hidden border border-slate-300 dark:border-slate-700">
        <thead>
          <tr className="bg-slate-100 dark:bg-slate-800 font-extrabold">
            <th className="py-1.5 px-3 border border-slate-300 dark:border-slate-700">الفئة</th>
            <th className="py-1.5 px-3 border border-slate-300 dark:border-slate-700">عدد الموظفين</th>
            <th className="py-1.5 px-3 border border-slate-300 dark:border-slate-700">الراتب</th>
          </tr>
        </thead>
        <tbody className="font-bold">
          {rows.map((r, idx) => (
            <tr key={r.cat} className={idx % 2 === 0 ? 'bg-white dark:bg-slate-900' : 'bg-slate-50/60 dark:bg-slate-900/60'}>
              <td className="py-1.5 px-3 border border-slate-300 dark:border-slate-700">{r.cat}</td>
              <td className="py-1.5 px-3 border border-slate-300 dark:border-slate-700">{toArabicDigits(r.count)}</td>
              <td className="py-1.5 px-3 border border-slate-300 dark:border-slate-700">{toArabicDigits(r.salary)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export const Q94_24CollegeStudentsPie: React.FC = () => (
  <svg viewBox="0 0 220 220" className="w-full max-w-[220px] h-auto text-slate-800 dark:text-slate-100">
    <circle cx="110" cy="100" r="76" fill="rgba(6,182,212,0.05)" stroke="currentColor" strokeWidth="2.4" />
    {/* Horizontal diameter */}
    <line x1="34" y1="100" x2="186" y2="100" stroke="currentColor" strokeWidth="2.1" />
    {/* Two crossed diameters */}
    <line x1="56.3" y1="46.3" x2="163.7" y2="153.7" stroke="currentColor" strokeWidth="2.1" />
    <line x1="163.7" y1="46.3" x2="56.3" y2="153.7" stroke="currentColor" strokeWidth="2.1" />
    <g className="fill-current text-[13px] font-bold" textAnchor="middle">
      <text x="110" y="62">الكلية</text>
      <text x="72" y="92">٧٠°</text>
      <text x="148" y="92">٦٠°</text>
      <text x="110" y="202" className="text-[11px] font-semibold">الرسم ليس على القياس</text>
    </g>
  </svg>
);

export const Q94_33CumulativeGradesTable: React.FC = () => (
  <div className="w-full max-w-md overflow-x-auto">
    <table className="w-full border-collapse text-center text-xs sm:text-sm text-slate-800 dark:text-slate-100 rounded-xl overflow-hidden border border-slate-300 dark:border-slate-700">
      <thead>
        <tr className="bg-sky-600 text-white font-extrabold">
          <th className="py-2 px-2.5 border border-sky-500">الدرجات</th>
          <th className="py-2 px-2.5 border border-sky-500">أقل من ٢٠</th>
          <th className="py-2 px-2.5 border border-sky-500">أقل من ٣٠</th>
          <th className="py-2 px-2.5 border border-sky-500">أقل من ٤٠</th>
          <th className="py-2 px-2.5 border border-sky-500">أقل من ٥٠</th>
        </tr>
      </thead>
      <tbody className="font-bold">
        <tr className="bg-sky-50/70 dark:bg-slate-900">
          <td className="py-2 px-2.5 border border-slate-300 dark:border-slate-700 font-extrabold">عدد الطلاب</td>
          <td className="py-2 px-2.5 border border-slate-300 dark:border-slate-700">١٨</td>
          <td className="py-2 px-2.5 border border-slate-300 dark:border-slate-700">٤٥</td>
          <td className="py-2 px-2.5 border border-slate-300 dark:border-slate-700">٦٨</td>
          <td className="py-2 px-2.5 border border-slate-300 dark:border-slate-700">٩٠</td>
        </tr>
      </tbody>
    </table>
  </div>
);

export const Q94_36CountriesTable: React.FC = () => {
  const rows = [
    { country: 'السودان', val: '٣٫٥' },
    { country: 'الصومال', val: '٧' },
    { country: 'العراق', val: '١٫٥' },
    { country: 'السعودية', val: '٢٫٤٥' },
    { country: 'المغرب', val: '٠٫٥' },
  ];
  return (
    <div className="w-full max-w-xs overflow-x-auto">
      <table className="w-full border-collapse text-center text-sm text-slate-800 dark:text-slate-100 rounded-xl overflow-hidden border border-slate-300 dark:border-slate-700">
        <thead>
          <tr className="bg-slate-100 dark:bg-slate-800 font-extrabold">
            <th className="py-2 px-3 border border-slate-300 dark:border-slate-700">الدولة</th>
            <th className="py-2 px-3 border border-slate-300 dark:border-slate-700">العدد</th>
          </tr>
        </thead>
        <tbody className="font-bold">
          {rows.map((r, idx) => (
            <tr key={r.country} className={idx % 2 === 0 ? 'bg-white dark:bg-slate-900' : 'bg-slate-50/60 dark:bg-slate-900/60'}>
              <td className="py-1.5 px-3 border border-slate-300 dark:border-slate-700">{r.country}</td>
              <td className="py-1.5 px-3 border border-slate-300 dark:border-slate-700">{r.val}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export const Q94_41StudentsStagesPie: React.FC = () => {
  // 35% رياض أطفال (0..126), 27% ابتدائي (126..223.2), 24% متوسط (223.2..309.6), 9% ثانوي (309.6..342), 5% جامعي (342..360)
  const sectors = [
    { start: 0, end: 126, color: '#3b82f6', label: 'رياض أطفال', pct: '٣٥٪', rLabel: 94 },
    { start: 126, end: 223.2, color: '#f97316', label: 'ابتدائي', pct: '٢٧٪', rLabel: 94 },
    { start: 223.2, end: 309.6, color: '#94a3b8', label: 'متوسط', pct: '٢٤٪', rLabel: 94 },
    { start: 309.6, end: 342, color: '#facc15', label: 'ثانوي', pct: '٩٪', rLabel: 92 },
    { start: 342, end: 360, color: '#38bdf8', label: 'جامعي', pct: '٥٪', rLabel: 92 },
  ];

  return (
    <svg viewBox="0 0 330 225" className="w-full max-w-[330px] h-auto text-slate-800 dark:text-slate-100">
      {sectors.map((s) => {
        const mid = (s.start + s.end) / 2;
        const [lx, ly] = polarToCartesian(110, 112, s.rLabel, mid);
        return (
          <g key={s.label}>
            <path d={sectorPath(110, 112, 74, s.start, s.end)} fill={s.color} stroke="white" strokeWidth="1.4" />
            <text x={lx} y={ly + 4} textAnchor="middle" className="fill-current text-[11px] font-extrabold">
              {s.pct}
            </text>
          </g>
        );
      })}
      {/* Legend on the right */}
      {sectors.map((s, idx) => {
        const y = 66 + idx * 24;
        return (
          <g key={`leg-${s.label}`}>
            <rect x="234" y={y} width="10" height="10" rx="2" fill={s.color} />
            <text x="250" y={y + 9} className="fill-current text-[11.5px] font-bold">
              {s.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
};
