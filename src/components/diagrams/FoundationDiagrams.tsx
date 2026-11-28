import React from 'react';

export const FdWordComparisonDiagram: React.FC = () => (
  <svg viewBox="0 0 380 210" className="w-full max-w-[420px] h-auto text-slate-800 dark:text-slate-100">
    <defs>
      <marker id="fd-arrow-up" viewBox="0 0 10 10" refX="5" refY="2" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 1 9 L 5 1 L 9 9 z" fill="currentColor" />
      </marker>
    </defs>

    {/* Reference base box: محمد */}
    <rect x="135" y="148" width="110" height="36" rx="10" fill="rgba(6,182,212,0.14)" stroke="#06b6d4" strokeWidth="2" />
    <text x="190" y="171" textAnchor="middle" className="fill-current text-[14px] font-extrabold">
      محمد (المرجع)
    </text>

    {/* Right column: خالد */}
    <rect x="242" y="24" width="108" height="36" rx="10" fill="rgba(16,185,129,0.14)" stroke="#10b981" strokeWidth="2" />
    <text x="296" y="47" textAnchor="middle" className="fill-current text-[14px] font-extrabold">
      خالد
    </text>
    <line x1="296" y1="148" x2="296" y2="66" stroke="currentColor" strokeWidth="2" markerEnd="url(#fd-arrow-up)" />
    <line x1="245" y1="166" x2="296" y2="166" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 3" />
    <rect x="256" y="92" width="80" height="24" rx="6" fill="rgba(16,185,129,0.12)" />
    <text x="296" y="109" textAnchor="middle" fill="#059669" className="text-[12px] font-extrabold">
      + ٧٠٠
    </text>

    {/* Left column: سليمان */}
    <rect x="30" y="54" width="108" height="36" rx="10" fill="rgba(139,92,246,0.14)" stroke="#8b5cf6" strokeWidth="2" />
    <text x="84" y="77" textAnchor="middle" className="fill-current text-[14px] font-extrabold">
      سليمان
    </text>
    <line x1="84" y1="148" x2="84" y2="96" stroke="currentColor" strokeWidth="2" markerEnd="url(#fd-arrow-up)" />
    <line x1="84" y1="166" x2="135" y2="166" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 3" />
    <rect x="44" y="108" width="80" height="24" rx="6" fill="rgba(139,92,246,0.12)" />
    <text x="84" y="125" textAnchor="middle" fill="#7c3aed" className="text-[12px] font-extrabold">
      + ٥٠٠
    </text>

    {/* Difference bracket */}
    <line x1="138" y1="42" x2="236" y2="42" stroke="#f59e0b" strokeWidth="2" strokeDasharray="4 3" />
    <line x1="138" y1="42" x2="138" y2="72" stroke="#f59e0b" strokeWidth="2" />
    <rect x="148" y="14" width="84" height="22" rx="6" fill="rgba(245,158,11,0.16)" stroke="#f59e0b" strokeWidth="1.2" />
    <text x="190" y="29" textAnchor="middle" fill="#d97706" className="text-[11px] font-extrabold">
      الفرق = ٢٠٠
    </text>
  </svg>
);

export const FdNumberPatternShapes: React.FC = () => (
  <svg viewBox="0 0 420 190" className="w-full max-w-[440px] h-auto text-slate-800 dark:text-slate-100">
    {/* Panel 1: Triangle pattern */}
    <g transform="translate(215, 0)">
      <text x="95" y="20" textAnchor="middle" className="fill-current text-[12px] font-extrabold">
        نمط المثلثات: (القاعدة<tspan dy="3" fontSize="8">١</tspan><tspan dy="-3"> + القاعدة</tspan><tspan dy="3" fontSize="8">٢</tspan><tspan dy="-3">) ÷ الرأس = الوسط</tspan>
      </text>
      {/* Left triangle */}
      <polygon points="48,42 12,118 84,118" fill="rgba(6,182,212,0.08)" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <text x="48" y="65" textAnchor="middle" className="fill-current text-[13px] font-bold">٢</text>
      <text x="48" y="96" textAnchor="middle" fill="#0891b2" className="text-[14px] font-extrabold">٥</text>
      <text x="27" y="112" textAnchor="middle" className="fill-current text-[13px] font-bold">٦</text>
      <text x="69" y="112" textAnchor="middle" className="fill-current text-[13px] font-bold">٤</text>

      {/* Right triangle */}
      <polygon points="145,42 109,118 181,118" fill="rgba(16,185,129,0.08)" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <text x="145" y="65" textAnchor="middle" className="fill-current text-[13px] font-bold">٢</text>
      <text x="145" y="96" textAnchor="middle" fill="#059669" className="text-[14px] font-extrabold">س</text>
      <text x="124" y="112" textAnchor="middle" className="fill-current text-[13px] font-bold">٧</text>
      <text x="166" y="112" textAnchor="middle" className="fill-current text-[13px] font-bold">٧</text>

      <text x="95" y="148" textAnchor="middle" className="fill-current text-[11px] font-bold">
        (٦ + ٤) ÷ ٢ = ٥  ←  س = (٧ + ٧) ÷ ٢ = ٧
      </text>
    </g>

    <line x1="205" y1="16" x2="205" y2="170" stroke="currentColor" strokeOpacity="0.2" strokeWidth="1.5" strokeDasharray="4 4" />

    {/* Panel 2: Split circle pattern */}
    <g transform="translate(8, 0)">
      <text x="95" y="20" textAnchor="middle" className="fill-current text-[12px] font-extrabold">
        نمط الدائرة: (السفلي<tspan dy="3" fontSize="8">١</tspan><tspan dy="-3"> × السفلي</tspan><tspan dy="3" fontSize="8">٢</tspan><tspan dy="-3">) ÷ ٢ = العلوي</tspan>
      </text>
      {/* Circle 1 */}
      <g transform="translate(50, 82)">
        <circle cx="0" cy="0" r="36" fill="rgba(139,92,246,0.08)" stroke="currentColor" strokeWidth="2" />
        <line x1="-36" y1="0" x2="36" y2="0" stroke="currentColor" strokeWidth="1.6" />
        <line x1="0" y1="0" x2="0" y2="36" stroke="currentColor" strokeWidth="1.6" />
        <text x="0" y="-12" textAnchor="middle" fill="#7c3aed" className="text-[14px] font-extrabold">٤</text>
        <text x="16" y="20" textAnchor="middle" className="fill-current text-[13px] font-bold">٤</text>
        <text x="-16" y="20" textAnchor="middle" className="fill-current text-[13px] font-bold">٢</text>
      </g>
      {/* Circle 2 */}
      <g transform="translate(142, 82)">
        <circle cx="0" cy="0" r="36" fill="rgba(245,158,11,0.08)" stroke="currentColor" strokeWidth="2" />
        <line x1="-36" y1="0" x2="36" y2="0" stroke="currentColor" strokeWidth="1.6" />
        <line x1="0" y1="0" x2="0" y2="36" stroke="currentColor" strokeWidth="1.6" />
        <text x="0" y="-12" textAnchor="middle" fill="#d97706" className="text-[14px] font-extrabold">١٦</text>
        <text x="16" y="20" textAnchor="middle" className="fill-current text-[13px] font-bold">٨</text>
        <text x="-16" y="20" textAnchor="middle" className="fill-current text-[13px] font-bold">٤</text>
      </g>
      <text x="95" y="148" textAnchor="middle" className="fill-current text-[11px] font-bold">
        (٤ × ٢) ÷ ٢ = ٤  ←  (٨ × ٤) ÷ ٢ = ١٦
      </text>
    </g>
  </svg>
);

export const FdTreesIntervals: React.FC = () => {
  const xs = [340, 265, 190, 115, 40];
  return (
    <svg viewBox="0 0 380 155" className="w-full max-w-[420px] h-auto text-slate-800 dark:text-slate-100">
      {/* Main road */}
      <line x1="25" y1="88" x2="355" y2="88" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      {/* Interval arcs */}
      {[0, 1, 2, 3].map((i) => {
        const x1 = xs[i];
        const x2 = xs[i + 1];
        const mx = (x1 + x2) / 2;
        return (
          <g key={i}>
            <path
              d={`M ${x1 - 4} 94 Q ${mx} 116 ${x2 + 4} 94`}
              fill="none"
              stroke="#06b6d4"
              strokeWidth="2"
            />
            <text x={mx} y="122" textAnchor="middle" fill="#0891b2" className="text-[11px] font-bold">
              مسافة {i === 0 ? '١' : i === 1 ? '٢' : i === 2 ? '٣' : '٤'}
            </text>
          </g>
        );
      })}
      {/* Tree markers */}
      {xs.map((x, idx) => (
        <g key={x}>
          <line x1={x} y1="54" x2={x} y2="88" stroke="currentColor" strokeWidth="2.4" />
          <circle cx={x} cy="44" r="13" fill="rgba(16,185,129,0.2)" stroke="#10b981" strokeWidth="2" />
          <text x={x} y="49" textAnchor="middle" className="fill-current text-[12px] font-extrabold">
            {idx === 0 ? '١' : idx === 1 ? '٢' : idx === 2 ? '٣' : idx === 3 ? '٤' : '٥'}
          </text>
        </g>
      ))}
      <rect x="60" y="132" width="260" height="20" rx="6" fill="rgba(6,182,212,0.12)" />
      <text x="190" y="146" textAnchor="middle" className="fill-current text-[11px] font-extrabold">
        عدد المسافات البينية (٤) = عدد العلامات (٥) − ١
      </text>
    </svg>
  );
};

export const FdFractionCrossCompare: React.FC = () => (
  <svg viewBox="0 0 340 165" className="w-full max-w-[360px] h-auto text-slate-800 dark:text-slate-100">
    <defs>
      <marker id="fd-cross-arr" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#06b6d4" />
      </marker>
    </defs>

    {/* Top product circles */}
    <circle cx="235" cy="30" r="18" fill="rgba(16,185,129,0.16)" stroke="#10b981" strokeWidth="2" />
    <text x="235" y="35" textAnchor="middle" fill="#059669" className="text-[15px] font-extrabold">١٢</text>

    <circle cx="105" cy="30" r="18" fill="rgba(244,63,94,0.14)" stroke="#f43f5e" strokeWidth="2" />
    <text x="105" y="35" textAnchor="middle" fill="#e11d48" className="text-[15px] font-extrabold">١٠</text>

    {/* Right fraction: 4/5 */}
    <text x="235" y="76" textAnchor="middle" className="fill-current text-[18px] font-extrabold">٤</text>
    <line x1="215" y1="84" x2="255" y2="84" stroke="currentColor" strokeWidth="2.2" />
    <text x="235" y="108" textAnchor="middle" className="fill-current text-[18px] font-extrabold">٥</text>

    {/* Left fraction: 2/3 */}
    <text x="105" y="76" textAnchor="middle" className="fill-current text-[18px] font-extrabold">٢</text>
    <line x1="85" y1="84" x2="125" y2="84" stroke="currentColor" strokeWidth="2.2" />
    <text x="105" y="108" textAnchor="middle" className="fill-current text-[18px] font-extrabold">٣</text>

    {/* Upward cross arrows from denominators to opposite numerators */}
    <line x1="125" y1="102" x2="212" y2="68" stroke="#06b6d4" strokeWidth="2.2" markerEnd="url(#fd-cross-arr)" />
    <line x1="215" y1="102" x2="128" y2="68" stroke="#06b6d4" strokeWidth="2.2" markerEnd="url(#fd-cross-arr)" />

    <text x="170" y="35" textAnchor="middle" className="fill-current text-[16px] font-extrabold">&lt;</text>
    <text x="170" y="144" textAnchor="middle" className="fill-current text-[12px] font-extrabold">
      الضرب من المقام إلى البسط المقابل: ١٢ &gt; ١٠ ⇐ ٤/٥ أكبر من ٢/٣
    </text>
  </svg>
);

export const FdTripleCrossProp: React.FC = () => (
  <svg viewBox="0 0 380 185" className="w-full max-w-[400px] h-auto text-slate-800 dark:text-slate-100">
    {/* Column headers (RTL: right=الفاعل, center=المنتج, left=الزمن) */}
    <rect x="258" y="14" width="98" height="28" rx="8" fill="rgba(6,182,212,0.14)" stroke="#06b6d4" strokeWidth="1.5" />
    <text x="307" y="32" textAnchor="middle" className="fill-current text-[12px] font-extrabold">الفاعل (رجل)</text>

    <rect x="136" y="14" width="108" height="28" rx="8" fill="rgba(245,158,11,0.16)" stroke="#f59e0b" strokeWidth="1.8" />
    <text x="190" y="32" textAnchor="middle" fill="#b45309" className="text-[12px] font-extrabold">المُنتَج (وسطاً)</text>

    <rect x="24" y="14" width="98" height="28" rx="8" fill="rgba(16,185,129,0.14)" stroke="#10b981" strokeWidth="1.5" />
    <text x="73" y="32" textAnchor="middle" className="fill-current text-[12px] font-extrabold">الزمن (يوم)</text>

    {/* Zig-zag paths */}
    {/* Path 1 (known): 20 -> 20 -> 60 */}
    <polyline
      points="307,72 190,124 73,72"
      fill="none"
      stroke="#10b981"
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
    {/* Path 2 (with unknown): 10 -> 40 -> س */}
    <polyline
      points="307,124 190,72 73,124"
      fill="none"
      stroke="#f43f5e"
      strokeWidth="2.5"
      strokeDasharray="6 3"
      strokeLinejoin="round"
    />

    {/* Row 1 values */}
    <circle cx="307" cy="72" r="16" fill="white" className="dark:fill-slate-900" stroke="#10b981" strokeWidth="2" />
    <text x="307" y="77" textAnchor="middle" className="fill-current text-[13px] font-extrabold">٢٠</text>

    <circle cx="190" cy="72" r="16" fill="white" className="dark:fill-slate-900" stroke="#f43f5e" strokeWidth="2" />
    <text x="190" y="77" textAnchor="middle" className="fill-current text-[13px] font-extrabold">٤٠</text>

    <circle cx="73" cy="72" r="16" fill="white" className="dark:fill-slate-900" stroke="#10b981" strokeWidth="2" />
    <text x="73" y="77" textAnchor="middle" className="fill-current text-[13px] font-extrabold">٦٠</text>

    {/* Row 2 values */}
    <circle cx="307" cy="124" r="16" fill="white" className="dark:fill-slate-900" stroke="#f43f5e" strokeWidth="2" />
    <text x="307" y="129" textAnchor="middle" className="fill-current text-[13px] font-extrabold">١٠</text>

    <circle cx="190" cy="124" r="16" fill="white" className="dark:fill-slate-900" stroke="#10b981" strokeWidth="2" />
    <text x="190" y="129" textAnchor="middle" className="fill-current text-[13px] font-extrabold">٢٠</text>

    <circle cx="73" cy="124" r="16" fill="white" className="dark:fill-slate-900" stroke="#f43f5e" strokeWidth="2" />
    <text x="73" y="129" textAnchor="middle" fill="#e11d48" className="text-[14px] font-extrabold">س</text>

    <text x="190" y="168" textAnchor="middle" className="fill-current text-[12px] font-extrabold">
      س = (٢٠ × ٢٠ × ٦٠) ÷ (١٠ × ٤٠) = ٦٠ يوماً
    </text>
  </svg>
);

export const FdMotionTriangle: React.FC = () => (
  <svg viewBox="0 0 380 175" className="w-full max-w-[400px] h-auto text-slate-800 dark:text-slate-100">
    {/* Triangle on right */}
    <g transform="translate(210, 12)">
      <polygon points="80,10 10,140 150,140" fill="rgba(6,182,212,0.09)" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
      <line x1="45" y1="75" x2="115" y2="75" stroke="currentColor" strokeWidth="2" />
      <line x1="80" y1="75" x2="80" y2="140" stroke="currentColor" strokeWidth="2" />
      <text x="80" y="56" textAnchor="middle" fill="#0891b2" className="text-[18px] font-extrabold">ف</text>
      <text x="103" y="114" textAnchor="middle" className="fill-current text-[16px] font-extrabold">ع</text>
      <text x="80" y="114" textAnchor="middle" className="fill-current text-[13px] font-bold">×</text>
      <text x="57" y="114" textAnchor="middle" className="fill-current text-[16px] font-extrabold">ز</text>
      <text x="80" y="158" textAnchor="middle" className="fill-current text-[11px] font-bold">ف = ع × ز</text>
    </g>

    {/* Direction rules on left */}
    <g transform="translate(16, 18)">
      <rect x="0" y="6" width="174" height="58" rx="10" fill="rgba(16,185,129,0.09)" stroke="#10b981" strokeWidth="1.5" />
      <text x="87" y="25" textAnchor="middle" fill="#059669" className="text-[12px] font-extrabold">
        اتجاهان متعاكسان (نجمع)
      </text>
      <line x1="150" y1="45" x2="96" y2="45" stroke="#10b981" strokeWidth="2.5" />
      <polygon points="96,45 104,40 104,50" fill="#10b981" />
      <line x1="24" y1="45" x2="78" y2="45" stroke="#10b981" strokeWidth="2.5" />
      <polygon points="78,45 70,40 70,50" fill="#10b981" />

      <rect x="0" y="78" width="174" height="58" rx="10" fill="rgba(244,63,94,0.09)" stroke="#f43f5e" strokeWidth="1.5" />
      <text x="87" y="97" textAnchor="middle" fill="#e11d48" className="text-[12px] font-extrabold">
        نفس الاتجاه (نطرح)
      </text>
      <line x1="150" y1="114" x2="96" y2="114" stroke="#f43f5e" strokeWidth="2.5" />
      <polygon points="96,114 104,109 104,119" fill="#f43f5e" />
      <line x1="78" y1="114" x2="24" y2="114" stroke="#f43f5e" strokeWidth="2.5" />
      <polygon points="24,114 32,109 32,119" fill="#f43f5e" />
    </g>
  </svg>
);

export const FdAnglesBasics: React.FC = () => (
  <svg viewBox="0 0 400 220" className="w-full max-w-[420px] h-auto text-slate-800 dark:text-slate-100">
    {/* Top-right: Straight line */}
    <g transform="translate(205, 8)">
      <rect x="0" y="0" width="185" height="96" rx="12" fill="rgba(6,182,212,0.05)" stroke="currentColor" strokeOpacity="0.2" />
      <line x1="20" y1="68" x2="165" y2="68" stroke="currentColor" strokeWidth="2.2" />
      <line x1="92" y1="68" x2="132" y2="24" stroke="currentColor" strokeWidth="2" />
      <path d="M 74 68 A 18 18 0 0 1 104 54" fill="none" stroke="#06b6d4" strokeWidth="2" />
      <text x="115" y="60" className="fill-current text-[12px] font-bold">س</text>
      <text x="68" y="56" className="fill-current text-[12px] font-bold">ص</text>
      <text x="92" y="88" textAnchor="middle" className="fill-current text-[11px] font-extrabold">
        المستقيمة: س + ص = ١٨٠°
      </text>
    </g>

    {/* Top-left: Vertical opposite */}
    <g transform="translate(10, 8)">
      <rect x="0" y="0" width="185" height="96" rx="12" fill="rgba(16,185,129,0.05)" stroke="currentColor" strokeOpacity="0.2" />
      <line x1="32" y1="22" x2="152" y2="72" stroke="currentColor" strokeWidth="2" />
      <line x1="32" y1="72" x2="152" y2="22" stroke="currentColor" strokeWidth="2" />
      <text x="58" y="51" textAnchor="middle" fill="#059669" className="text-[13px] font-extrabold">س</text>
      <text x="126" y="51" textAnchor="middle" fill="#059669" className="text-[13px] font-extrabold">س</text>
      <text x="92" y="88" textAnchor="middle" className="fill-current text-[11px] font-extrabold">
        المتقابلتان بالرأس متساويتان
      </text>
    </g>

    {/* Bottom-right: Around a point */}
    <g transform="translate(205, 114)">
      <rect x="0" y="0" width="185" height="96" rx="12" fill="rgba(139,92,246,0.05)" stroke="currentColor" strokeOpacity="0.2" />
      <line x1="92" y1="48" x2="148" y2="48" stroke="currentColor" strokeWidth="2" />
      <line x1="92" y1="48" x2="62" y2="16" stroke="currentColor" strokeWidth="2" />
      <line x1="92" y1="48" x2="54" y2="70" stroke="currentColor" strokeWidth="2" />
      <line x1="92" y1="48" x2="112" y2="76" stroke="currentColor" strokeWidth="2" />
      <circle cx="92" cy="48" r="14" fill="none" stroke="#8b5cf6" strokeWidth="1.8" strokeDasharray="3 2" />
      <text x="92" y="90" textAnchor="middle" className="fill-current text-[11px] font-extrabold">
        الزوايا حول نقطة = ٣٦٠°
      </text>
    </g>

    {/* Bottom-left: Exterior angle */}
    <g transform="translate(10, 114)">
      <rect x="0" y="0" width="185" height="96" rx="12" fill="rgba(245,158,11,0.05)" stroke="currentColor" strokeOpacity="0.2" />
      <polygon points="75,20 35,70 120,70" fill="rgba(245,158,11,0.1)" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <line x1="120" y1="70" x2="168" y2="70" stroke="currentColor" strokeWidth="2" />
      <text x="75" y="42" textAnchor="middle" className="fill-current text-[11px] font-bold">س</text>
      <text x="53" y="64" textAnchor="middle" className="fill-current text-[11px] font-bold">ص</text>
      <text x="135" y="63" textAnchor="middle" fill="#d97706" className="text-[12px] font-extrabold">١</text>
      <text x="92" y="90" textAnchor="middle" className="fill-current text-[11px] font-extrabold">
        الخارجة (١) = س + ص
      </text>
    </g>
  </svg>
);

export const FdCyclicInscribedAngles: React.FC = () => (
  <svg viewBox="0 0 380 180" className="w-full max-w-[400px] h-auto text-slate-800 dark:text-slate-100">
    {/* Panel 1 (Right): Cyclic Quadrilateral */}
    <g transform="translate(275, 82)">
      <circle cx="0" cy="0" r="58" fill="rgba(6,182,212,0.06)" stroke="currentColor" strokeWidth="2.2" />
      <polygon points="-28,-50 48,-30 34,47 -46,35" fill="rgba(6,182,212,0.12)" stroke="#0891b2" strokeWidth="2" strokeLinejoin="round" />
      <text x="-20" y="-33" className="fill-current text-[13px] font-extrabold">س</text>
      <text x="24" y="37" className="fill-current text-[13px] font-extrabold">ص</text>
      <text x="0" y="82" textAnchor="middle" className="fill-current text-[11px] font-extrabold">
        الرباعي الدائري: س + ص = ١٨٠°
      </text>
    </g>

    {/* Panel 2 (Left): Central vs Inscribed vs Tangential */}
    <g transform="translate(105, 82)">
      <circle cx="0" cy="0" r="58" fill="rgba(139,92,246,0.06)" stroke="currentColor" strokeWidth="2.2" />
      <circle cx="0" cy="0" r="2.8" fill="currentColor" />
      <text x="-11" y="4" className="fill-current text-[11px] font-bold">م</text>
      {/* Chord A-B at bottom */}
      <line x1="-44" y1="38" x2="44" y2="38" stroke="currentColor" strokeWidth="1.6" strokeDasharray="3 3" />
      <text x="-53" y="44" className="fill-current text-[11px] font-bold">ب</text>
      <text x="51" y="44" className="fill-current text-[11px] font-bold">أ</text>
      {/* Central angle lines */}
      <line x1="0" y1="0" x2="-44" y2="38" stroke="#f59e0b" strokeWidth="2" />
      <line x1="0" y1="0" x2="44" y2="38" stroke="#f59e0b" strokeWidth="2" />
      <text x="0" y="25" textAnchor="middle" fill="#d97706" className="text-[11px] font-extrabold">٢س</text>
      {/* Inscribed vertex at top */}
      <line x1="-10" y1="-57" x2="-44" y2="38" stroke="#8b5cf6" strokeWidth="2" />
      <line x1="-10" y1="-57" x2="44" y2="38" stroke="#8b5cf6" strokeWidth="2" />
      <text x="-8" y="-36" textAnchor="middle" fill="#7c3aed" className="text-[11px] font-extrabold">س</text>
      <text x="0" y="82" textAnchor="middle" className="fill-current text-[11px] font-extrabold">
        المحيطية = ١/٢ المركزية المشتركة في القوس
      </text>
    </g>
  </svg>
);

export const FdClockAngle: React.FC = () => {
  const cx = 115;
  const cy = 96;
  const r = 74;
  const nums = ['١٢', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩', '١٠', '١١'];
  return (
    <svg viewBox="0 0 360 192" className="w-full max-w-[380px] h-auto text-slate-800 dark:text-slate-100">
      <circle cx={cx} cy={cy} r={r} fill="rgba(6,182,212,0.06)" stroke="currentColor" strokeWidth="2.5" />
      {nums.map((label, i) => {
        const ang = ((i * 30 - 90) * Math.PI) / 180;
        const tx = cx + (r - 14) * Math.cos(ang);
        const ty = cy + (r - 14) * Math.sin(ang) + 4;
        return (
          <text key={label} x={tx} y={ty} textAnchor="middle" className="fill-current text-[11px] font-bold">
            {label}
          </text>
        );
      })}
      {/* 9:20 hands: hour ~ 280 deg from 12 (-170 deg in SVG), minute = 120 deg from 12 (30 deg in SVG) */}
      <path d={`M ${cx} ${cy} L ${cx - 24} ${cy - 4} A 26 26 0 0 0 ${cx + 22} ${cy + 13} Z`} fill="rgba(245,158,11,0.22)" />
      {/* Hour hand */}
      <line x1={cx} y1={cy} x2={cx - 42} y2={cy - 8} stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
      {/* Minute hand */}
      <line x1={cx} y1={cy} x2={cx + 46} y2={cy + 27} stroke="#06b6d4" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx={cx} cy={cy} r="4" fill="currentColor" />

      {/* Callout notes on right */}
      <g transform="translate(215, 28)">
        <rect x="0" y="0" width="132" height="132" rx="12" fill="rgba(6,182,212,0.08)" stroke="#06b6d4" strokeWidth="1.5" />
        <text x="66" y="28" textAnchor="middle" className="fill-current text-[12px] font-extrabold">
          الساعة ٩ : ٢٠
        </text>
        <text x="66" y="54" textAnchor="middle" className="fill-current text-[11px] font-bold">
          كل ساعة = ٣٠°
        </text>
        <text x="66" y="76" textAnchor="middle" className="fill-current text-[11px] font-bold">
          كل دقيقة = ٦°
        </text>
        <text x="66" y="102" textAnchor="middle" fill="#0891b2" className="text-[11px] font-extrabold">
          |٩×٣٠ − ٢٠×٥٫٥| = ١٦٠°
        </text>
      </g>
    </svg>
  );
};

export const FdParallelTransversalM: React.FC = () => (
  <svg viewBox="0 0 400 185" className="w-full max-w-[420px] h-auto text-slate-800 dark:text-slate-100">
    {/* Panel 1 (Right): Parallel lines + transversal */}
    <g transform="translate(205, 8)">
      <line x1="20" y1="45" x2="175" y2="45" stroke="currentColor" strokeWidth="2.3" />
      <line x1="20" y1="115" x2="175" y2="115" stroke="currentColor" strokeWidth="2.3" />
      {/* Parallel arrows */}
      <polyline points="148,40 158,45 148,50" fill="none" stroke="#06b6d4" strokeWidth="2" />
      <polyline points="148,110 158,115 148,120" fill="none" stroke="#06b6d4" strokeWidth="2" />
      {/* Transversal */}
      <line x1="58" y1="16" x2="132" y2="146" stroke="currentColor" strokeWidth="2.2" />
      <text x="90" y="38" className="fill-current text-[11px] font-bold">١</text>
      <text x="58" y="38" className="fill-current text-[11px] font-bold">٢</text>
      <text x="66" y="63" fill="#0891b2" className="text-[11px] font-extrabold">٣</text>
      <text x="98" y="63" fill="#e11d48" className="text-[11px] font-extrabold">٤</text>
      <text x="124" y="108" fill="#e11d48" className="text-[11px] font-extrabold">٥</text>
      <text x="92" y="108" fill="#0891b2" className="text-[11px] font-extrabold">٦</text>
      <text x="132" y="135" className="fill-current text-[11px] font-bold">٧</text>
      <text x="102" y="135" className="fill-current text-[11px] font-bold">٨</text>
      <text x="96" y="166" textAnchor="middle" className="fill-current text-[11px] font-extrabold">
        تبادل (٣=٦) • تناظر (١=٥) • تحالف (٤+٥=١٨٠°)
      </text>
    </g>

    <line x1="196" y1="14" x2="196" y2="170" stroke="currentColor" strokeOpacity="0.2" strokeDasharray="4 4" />

    {/* Panel 2 (Left): M Rule */}
    <g transform="translate(10, 8)">
      <line x1="25" y1="35" x2="165" y2="35" stroke="currentColor" strokeWidth="2.3" />
      <line x1="25" y1="130" x2="165" y2="130" stroke="currentColor" strokeWidth="2.3" />
      <polyline points="145,30 155,35 145,40" fill="none" stroke="#10b981" strokeWidth="2" />
      <polyline points="145,125 155,130 145,135" fill="none" stroke="#10b981" strokeWidth="2" />
      <polyline points="130,35 68,82 130,130" fill="none" stroke="#10b981" strokeWidth="2.5" strokeLinejoin="round" />
      <text x="105" y="49" className="fill-current text-[12px] font-bold">١</text>
      <text x="105" y="123" className="fill-current text-[12px] font-bold">٢</text>
      <text x="88" y="87" fill="#059669" className="text-[14px] font-extrabold">س</text>
      <text x="92" y="166" textAnchor="middle" className="fill-current text-[11px] font-extrabold">
        قاعدة M: ق(س) = ق(١) + ق(٢)
      </text>
    </g>
  </svg>
);

export const FdPythagorasSpecialTriangles: React.FC = () => (
  <svg viewBox="0 0 420 170" className="w-full max-w-[440px] h-auto text-slate-800 dark:text-slate-100">
    {/* 3-4-5 */}
    <g transform="translate(285, 22)">
      <polygon points="10,100 100,100 100,25" fill="rgba(6,182,212,0.1)" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
      <polyline points="88,100 88,88 100,88" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <text x="55" y="117" textAnchor="middle" className="fill-current text-[12px] font-bold">٤</text>
      <text x="112" y="66" textAnchor="middle" className="fill-current text-[12px] font-bold">٣</text>
      <text x="45" y="55" textAnchor="middle" fill="#0891b2" className="text-[13px] font-extrabold">٥</text>
      <text x="55" y="138" textAnchor="middle" className="fill-current text-[11px] font-extrabold">فيثاغورس (٣-٤-٥)</text>
    </g>

    {/* 30-60-90 */}
    <g transform="translate(145, 22)">
      <polygon points="10,100 110,100 110,20" fill="rgba(16,185,129,0.1)" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
      <polyline points="98,100 98,88 110,88" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <text x="34" y="95" className="fill-current text-[10px] font-bold">٣٠°</text>
      <text x="97" y="45" className="fill-current text-[10px] font-bold">٦٠°</text>
      <text x="122" y="65" textAnchor="middle" fill="#059669" className="text-[12px] font-extrabold">ل</text>
      <text x="60" y="117" textAnchor="middle" className="fill-current text-[12px] font-bold">ل√٣</text>
      <text x="48" y="54" textAnchor="middle" className="fill-current text-[12px] font-bold">٢ل</text>
      <text x="60" y="138" textAnchor="middle" className="fill-current text-[11px] font-extrabold">مثلث ٣٠°-٦٠°-٩٠°</text>
    </g>

    {/* 45-45-90 */}
    <g transform="translate(12, 22)">
      <polygon points="15,100 100,100 100,15" fill="rgba(139,92,246,0.1)" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
      <polyline points="88,100 88,88 100,88" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <text x="36" y="95" className="fill-current text-[10px] font-bold">٤٥°</text>
      <text x="84" y="42" className="fill-current text-[10px] font-bold">٤٥°</text>
      <text x="112" y="62" textAnchor="middle" className="fill-current text-[12px] font-bold">ل</text>
      <text x="58" y="117" textAnchor="middle" className="fill-current text-[12px] font-bold">ل</text>
      <text x="46" y="52" textAnchor="middle" fill="#7c3aed" className="text-[12px] font-extrabold">ل√٢</text>
      <text x="58" y="138" textAnchor="middle" className="fill-current text-[11px] font-extrabold">مثلث ٤٥°-٤٥°-٩٠°</text>
    </g>
  </svg>
);

export const FdRectSquareProps: React.FC = () => (
  <svg viewBox="0 0 380 165" className="w-full max-w-[400px] h-auto text-slate-800 dark:text-slate-100">
    {/* Rectangle */}
    <g transform="translate(205, 16)">
      <rect x="10" y="16" width="145" height="84" fill="rgba(6,182,212,0.08)" stroke="currentColor" strokeWidth="2.2" />
      <line x1="10" y1="16" x2="155" y2="100" stroke="#06b6d4" strokeWidth="1.6" strokeDasharray="4 3" />
      <line x1="155" y1="16" x2="10" y2="100" stroke="#06b6d4" strokeWidth="1.6" strokeDasharray="4 3" />
      <polyline points="10,28 22,28 22,16" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <text x="82" y="116" textAnchor="middle" className="fill-current text-[11px] font-bold">الطول (ط)</text>
      <text x="167" y="62" textAnchor="middle" className="fill-current text-[11px] font-bold">ع</text>
      <text x="82" y="138" textAnchor="middle" className="fill-current text-[11px] font-extrabold">
        المستطيل: القطران متساويان وينصف كلٌ الآخر
      </text>
    </g>

    {/* Square */}
    <g transform="translate(20, 16)">
      <rect x="35" y="10" width="94" height="94" fill="rgba(16,185,129,0.08)" stroke="currentColor" strokeWidth="2.2" />
      <line x1="35" y1="10" x2="129" y2="104" stroke="#10b981" strokeWidth="1.8" />
      <line x1="129" y1="10" x2="35" y2="104" stroke="#10b981" strokeWidth="1.8" />
      <text x="52" y="25" className="fill-current text-[10px] font-bold">٤٥°</text>
      <text x="82" y="120" textAnchor="middle" className="fill-current text-[11px] font-bold">ل</text>
      <text x="142" y="62" textAnchor="middle" className="fill-current text-[11px] font-bold">ل</text>
      <text x="82" y="138" textAnchor="middle" className="fill-current text-[11px] font-extrabold">
        المربع: القطران متعامدان = ل√٢
      </text>
    </g>
  </svg>
);

export const FdRhombusParallelogramTrapezoid: React.FC = () => (
  <svg viewBox="0 0 420 165" className="w-full max-w-[440px] h-auto text-slate-800 dark:text-slate-100">
    {/* Rhombus */}
    <g transform="translate(285, 16)">
      <polygon points="65,12 115,58 65,104 15,58" fill="rgba(6,182,212,0.09)" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
      <line x1="65" y1="12" x2="65" y2="104" stroke="#06b6d4" strokeWidth="1.8" />
      <line x1="15" y1="58" x2="115" y2="58" stroke="#06b6d4" strokeWidth="1.8" />
      <polyline points="65,48 75,48 75,58" fill="none" stroke="currentColor" strokeWidth="1.3" />
      <text x="65" y="126" textAnchor="middle" className="fill-current text-[11px] font-extrabold">
        المعين: ١/٢ ق<tspan dy="3" fontSize="8">١</tspan><tspan dy="-3"> × ق</tspan><tspan dy="3" fontSize="8">٢</tspan>
      </text>
    </g>

    {/* Parallelogram */}
    <g transform="translate(145, 16)">
      <polygon points="32,22 122,22 100,98 10,98" fill="rgba(16,185,129,0.09)" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
      <line x1="32" y1="22" x2="32" y2="98" stroke="#10b981" strokeWidth="1.8" strokeDasharray="4 3" />
      <text x="41" y="64" fill="#059669" className="text-[11px] font-extrabold">ع</text>
      <text x="58" y="112" textAnchor="middle" className="fill-current text-[11px] font-bold">ق</text>
      <text x="66" y="126" textAnchor="middle" className="fill-current text-[11px] font-extrabold">المتوازي: ق × ع</text>
    </g>

    {/* Trapezoid */}
    <g transform="translate(12, 16)">
      <polygon points="34,22 94,22 118,98 10,98" fill="rgba(139,92,246,0.09)" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
      <line x1="34" y1="22" x2="34" y2="98" stroke="#8b5cf6" strokeWidth="1.8" strokeDasharray="4 3" />
      <text x="64" y="16" textAnchor="middle" className="fill-current text-[11px] font-bold">
        ق<tspan dy="3" fontSize="8">١</tspan>
      </text>
      <text x="64" y="112" textAnchor="middle" className="fill-current text-[11px] font-bold">
        ق<tspan dy="3" fontSize="8">٢</tspan>
      </text>
      <text x="43" y="64" fill="#7c3aed" className="text-[11px] font-extrabold">ع</text>
      <text x="64" y="126" textAnchor="middle" className="fill-current text-[11px] font-extrabold">
        شبه المنحرف: (ق<tspan dy="3" fontSize="8">١</tspan><tspan dy="-3">+ق</tspan><tspan dy="3" fontSize="8">٢</tspan><tspan dy="-3">)/٢ × ع</tspan>
      </text>
    </g>
  </svg>
);

export const FdMidpointShadedAreas: React.FC = () => (
  <svg viewBox="0 0 420 155" className="w-full max-w-[440px] h-auto text-slate-800 dark:text-slate-100">
    {/* Square inside Square = 1/2 */}
    <g transform="translate(290, 14)">
      <rect x="15" y="10" width="90" height="90" fill="none" stroke="currentColor" strokeWidth="2.2" />
      <polygon points="60,10 105,55 60,100 15,55" fill="rgba(6,182,212,0.28)" stroke="#0891b2" strokeWidth="2" />
      <text x="60" y="60" textAnchor="middle" className="fill-current text-[13px] font-extrabold">١/٢</text>
      <text x="60" y="122" textAnchor="middle" className="fill-current text-[11px] font-extrabold">مربع المنتصفات = ١/٢</text>
    </g>

    {/* Rhombus inside Rectangle = 1/2 */}
    <g transform="translate(142, 14)">
      <rect x="10" y="18" width="115" height="74" fill="none" stroke="currentColor" strokeWidth="2.2" />
      <polygon points="67.5,18 125,55 67.5,92 10,55" fill="rgba(16,185,129,0.28)" stroke="#059669" strokeWidth="2" />
      <text x="67.5" y="60" textAnchor="middle" className="fill-current text-[13px] font-extrabold">١/٢</text>
      <text x="67.5" y="122" textAnchor="middle" className="fill-current text-[11px] font-extrabold">معين المنتصفات = ١/٢</text>
    </g>

    {/* Triangle inside Triangle = 1/4 */}
    <g transform="translate(14, 14)">
      <polygon points="58,10 10,100 106,100" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
      <polygon points="34,55 82,55 58,100" fill="rgba(139,92,246,0.28)" stroke="#7c3aed" strokeWidth="2" strokeLinejoin="round" />
      <text x="58" y="75" textAnchor="middle" className="fill-current text-[12px] font-extrabold">١/٤</text>
      <text x="58" y="122" textAnchor="middle" className="fill-current text-[11px] font-extrabold">مثلث المنتصفات = ١/٤</text>
    </g>
  </svg>
);

export const FdShapesInCircle: React.FC = () => (
  <svg viewBox="0 0 400 220" className="w-full max-w-[420px] h-auto text-slate-800 dark:text-slate-100">
    {/* 1: Right triangle on diameter */}
    <g transform="translate(295, 56)">
      <circle cx="0" cy="0" r="40" fill="rgba(6,182,212,0.06)" stroke="currentColor" strokeWidth="2" />
      <polygon points="-40,0 40,0 -10,-38.7" fill="rgba(6,182,212,0.16)" stroke="#0891b2" strokeWidth="1.8" strokeLinejoin="round" />
      <text x="-8" y="-22" className="fill-current text-[10px] font-extrabold">٩٠°</text>
      <text x="0" y="55" textAnchor="middle" className="fill-current text-[10px] font-extrabold">المثلث على القطر قائم</text>
    </g>

    {/* 2: Square in circle */}
    <g transform="translate(105, 56)">
      <circle cx="0" cy="0" r="40" fill="rgba(16,185,129,0.06)" stroke="currentColor" strokeWidth="2" />
      <rect x="-28.3" y="-28.3" width="56.6" height="56.6" fill="rgba(16,185,129,0.14)" stroke="#059669" strokeWidth="1.8" />
      <line x1="-28.3" y1="-28.3" x2="28.3" y2="28.3" stroke="currentColor" strokeWidth="1.4" strokeDasharray="3 2" />
      <text x="0" y="55" textAnchor="middle" className="fill-current text-[10px] font-extrabold">قطر المربع = قطر الدائرة</text>
    </g>

    {/* 3: Hexagon in circle */}
    <g transform="translate(295, 162)">
      <circle cx="0" cy="0" r="40" fill="rgba(139,92,246,0.06)" stroke="currentColor" strokeWidth="2" />
      <polygon points="40,0 20,34.6 -20,34.6 -40,0 -20,-34.6 20,-34.6" fill="rgba(139,92,246,0.14)" stroke="#7c3aed" strokeWidth="1.8" />
      <line x1="0" y1="0" x2="40" y2="0" stroke="currentColor" strokeWidth="1.4" strokeDasharray="3 2" />
      <text x="20" y="-5" textAnchor="middle" className="fill-current text-[10px] font-bold">نق</text>
      <text x="0" y="55" textAnchor="middle" className="fill-current text-[10px] font-extrabold">ضلع السداسي = نق</text>
    </g>

    {/* 4: Circle in square */}
    <g transform="translate(105, 162)">
      <rect x="-38" y="-38" width="76" height="76" fill="rgba(245,158,11,0.08)" stroke="currentColor" strokeWidth="2" />
      <circle cx="0" cy="0" r="38" fill="rgba(245,158,11,0.16)" stroke="#d97706" strokeWidth="1.8" />
      <line x1="-38" y1="0" x2="38" y2="0" stroke="currentColor" strokeWidth="1.4" strokeDasharray="3 2" />
      <text x="0" y="55" textAnchor="middle" className="fill-current text-[10px] font-extrabold">قطر الدائرة = ضلع المربع</text>
    </g>
  </svg>
);

export const FdTangentCirclesRosette: React.FC = () => (
  <svg viewBox="0 0 420 175" className="w-full max-w-[440px] h-auto text-slate-800 dark:text-slate-100">
    {/* 3 tangent circles */}
    <g transform="translate(345, 72)">
      <path d="M 0 -22 L 22 16 L -22 16 Z" fill="rgba(6,182,212,0.28)" />
      <circle cx="0" cy="-22" r="22" fill="white" className="dark:fill-slate-900" fillOpacity="0.85" stroke="currentColor" strokeWidth="2" />
      <circle cx="-22" cy="16" r="22" fill="white" className="dark:fill-slate-900" fillOpacity="0.85" stroke="currentColor" strokeWidth="2" />
      <circle cx="22" cy="16" r="22" fill="white" className="dark:fill-slate-900" fillOpacity="0.85" stroke="currentColor" strokeWidth="2" />
      <text x="0" y="64" textAnchor="middle" className="fill-current text-[10px] font-extrabold">٣ دوائر: المحيط = ط نق</text>
    </g>

    {/* 4 tangent circles */}
    <g transform="translate(210, 72)">
      <rect x="-22" y="-22" width="44" height="44" fill="rgba(16,185,129,0.28)" />
      <circle cx="-22" cy="-22" r="22" fill="white" className="dark:fill-slate-900" fillOpacity="0.88" stroke="currentColor" strokeWidth="2" />
      <circle cx="22" cy="-22" r="22" fill="white" className="dark:fill-slate-900" fillOpacity="0.88" stroke="currentColor" strokeWidth="2" />
      <circle cx="-22" cy="22" r="22" fill="white" className="dark:fill-slate-900" fillOpacity="0.88" stroke="currentColor" strokeWidth="2" />
      <circle cx="22" cy="22" r="22" fill="white" className="dark:fill-slate-900" fillOpacity="0.88" stroke="currentColor" strokeWidth="2" />
      <text x="0" y="64" textAnchor="middle" className="fill-current text-[10px] font-extrabold">
        ٤ دوائر: م = نق<tspan dy="-4" fontSize="8">٢</tspan><tspan dy="4">(٤ − ط)</tspan>
      </text>
    </g>

    {/* 4-petal rosette */}
    <g transform="translate(75, 72)">
      <rect x="-36" y="-36" width="72" height="72" fill="rgba(139,92,246,0.06)" stroke="currentColor" strokeWidth="2" />
      <path d="M -36 0 A 36 36 0 0 1 36 0 A 36 36 0 0 1 -36 0" fill="none" />
      <path d="M 0 -36 A 36 36 0 0 1 0 36 A 36 36 0 0 1 0 -36" fill="rgba(244,63,94,0.25)" stroke="#e11d48" strokeWidth="1.8" />
      <path d="M -36 0 A 36 36 0 0 1 36 0 A 36 36 0 0 1 -36 0" fill="rgba(244,63,94,0.25)" stroke="#e11d48" strokeWidth="1.8" />
      <text x="0" y="64" textAnchor="middle" className="fill-current text-[10px] font-extrabold">الوردة = ٢ دائرة − مربع</text>
    </g>
  </svg>
);

export const FdSolidsPrismCubeCylinder: React.FC = () => (
  <svg viewBox="0 0 420 165" className="w-full max-w-[440px] h-auto text-slate-800 dark:text-slate-100">
    {/* Cube */}
    <g transform="translate(290, 22)">
      <rect x="20" y="34" width="60" height="60" fill="rgba(6,182,212,0.1)" stroke="currentColor" strokeWidth="2" />
      <polygon points="20,34 42,16 102,16 80,34" fill="rgba(6,182,212,0.16)" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <polygon points="80,34 102,16 102,76 80,94" fill="rgba(6,182,212,0.08)" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <text x="50" y="110" textAnchor="middle" className="fill-current text-[11px] font-bold">ل</text>
      <text x="60" y="128" textAnchor="middle" className="fill-current text-[11px] font-extrabold">
        المكعب: ح = ل<tspan dy="-4" fontSize="8">٣</tspan><tspan dy="4"> ، س = ٦ل</tspan><tspan dy="-4" fontSize="8">٢</tspan>
      </text>
    </g>

    {/* Cuboid */}
    <g transform="translate(145, 22)">
      <rect x="10" y="42" width="76" height="52" fill="rgba(16,185,129,0.1)" stroke="currentColor" strokeWidth="2" />
      <polygon points="10,42 32,24 108,24 86,42" fill="rgba(16,185,129,0.16)" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <polygon points="86,42 108,24 108,76 86,94" fill="rgba(16,185,129,0.08)" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <text x="48" y="110" textAnchor="middle" className="fill-current text-[11px] font-bold">ط × ع × ر</text>
      <text x="60" y="128" textAnchor="middle" className="fill-current text-[11px] font-extrabold">متوازي المستطيلات</text>
    </g>

    {/* Cylinder */}
    <g transform="translate(18, 22)">
      <ellipse cx="55" cy="26" rx="36" ry="12" fill="rgba(139,92,246,0.16)" stroke="currentColor" strokeWidth="2" />
      <line x1="19" y1="26" x2="19" y2="86" stroke="currentColor" strokeWidth="2" />
      <line x1="91" y1="26" x2="91" y2="86" stroke="currentColor" strokeWidth="2" />
      <path d="M 19 86 A 36 12 0 0 0 91 86" fill="rgba(139,92,246,0.1)" stroke="currentColor" strokeWidth="2" />
      <path d="M 19 86 A 36 12 0 0 1 91 86" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 3" />
      <line x1="55" y1="26" x2="91" y2="26" stroke="#8b5cf6" strokeWidth="1.8" />
      <text x="72" y="22" fill="#7c3aed" className="text-[10px] font-extrabold">نق</text>
      <text x="100" y="60" className="fill-current text-[11px] font-bold">ع</text>
      <text x="55" y="128" textAnchor="middle" className="fill-current text-[11px] font-extrabold">
        الأسطوانة: ط نق<tspan dy="-4" fontSize="8">٢</tspan><tspan dy="4"> ع</tspan>
      </text>
    </g>
  </svg>
);

export const FdProbabilitySampleSpace: React.FC = () => {
  const step = 18;
  return (
    <svg viewBox="0 0 400 180" className="w-full max-w-[420px] h-auto text-slate-800 dark:text-slate-100">
      {/* 6x6 Dice Grid */}
      <g transform="translate(230, 20)">
        <text x="55" y="-4" textAnchor="middle" className="fill-current text-[11px] font-extrabold">
          رمي حجر النرد مرتين (٣٦ ناتجاً)
        </text>
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <g key={i}>
            <line x1="10" y1={14 + i * step} x2={10 + 5 * step} y2={14 + i * step} stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.2" />
            <line x1={10 + i * step} y1="14" x2={10 + i * step} y2={14 + 5 * step} stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.2" />
            <circle cx={10 + i * step} cy={14 + (5 - i) * step} r="4" fill="#06b6d4" />
          </g>
        ))}
        <text x="55" y="132" textAnchor="middle" fill="#0891b2" className="text-[11px] font-extrabold">
          نفس العدد = ٦ ÷ ٣٦ = ١/٦
        </text>
      </g>

      {/* 2x6 Coin x Die Grid */}
      <g transform="translate(24, 28)">
        <text x="72" y="-12" textAnchor="middle" className="fill-current text-[11px] font-extrabold">
          قطعة نقدية × حجر نرد (١٢ ناتجاً)
        </text>
        {[0, 1, 2, 3, 4, 5].map((c) => (
          <g key={c}>
            <line x1={24 + c * 20} y1="18" x2={24 + c * 20} y2="68" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.2" />
            <circle cx={24 + c * 20} cy="18" r="3.5" fill="currentColor" />
            <circle cx={24 + c * 20} cy="68" r="3.5" fill="currentColor" />
            <text x={24 + c * 20} y="88" textAnchor="middle" className="fill-current text-[10px] font-bold">
              {c === 0 ? '١' : c === 1 ? '٢' : c === 2 ? '٣' : c === 3 ? '٤' : c === 4 ? '٥' : '٦'}
            </text>
          </g>
        ))}
        <line x1="24" y1="18" x2="124" y2="18" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.2" />
        <line x1="24" y1="68" x2="124" y2="68" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.2" />
        <circle cx="24" cy="18" r="5" fill="#10b981" />
        <text x="10" y="22" className="fill-current text-[11px] font-bold">ش</text>
        <text x="10" y="72" className="fill-current text-[11px] font-bold">ك</text>
        <text x="72" y="114" textAnchor="middle" fill="#059669" className="text-[11px] font-extrabold">
          احتمال (شعار و ١) = ١/١٢
        </text>
      </g>
    </svg>
  );
};
