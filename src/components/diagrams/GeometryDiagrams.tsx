import React from 'react';

function regularPolygonFromEdge(
  p1: [number, number],
  p2: [number, number],
  sides: number,
  turnSign: 1 | -1
): [number, number][] {
  const pts: [number, number][] = [p1, p2];
  const extAngle = (2 * Math.PI) / sides;
  let dx = p2[0] - p1[0];
  let dy = p2[1] - p1[1];
  for (let i = 2; i < sides; i++) {
    const cos = Math.cos(turnSign * extAngle);
    const sin = Math.sin(turnSign * extAngle);
    const ndx = dx * cos - dy * sin;
    const ndy = dx * sin + dy * cos;
    const prev = pts[pts.length - 1];
    pts.push([prev[0] + ndx, prev[1] + ndy]);
    dx = ndx;
    dy = ndy;
  }
  return pts;
}

function ptsToAttr(pts: [number, number][]): string {
  return pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
}

export const Q25PentagonAngles: React.FC = () => (
  <svg viewBox="0 0 260 220" className="w-full max-w-[270px] h-auto text-slate-800 dark:text-slate-100">
    <polygon
      points="130,22 226,86 192,194 68,194 34,86"
      fill="rgba(6,182,212,0.06)"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
    <line x1="34" y1="86" x2="226" y2="86" stroke="currentColor" strokeWidth="2.3" />
    <g className="fill-current text-[16px] font-bold" textAnchor="middle">
      <text x="130" y="49">أ</text>
      <text x="193" y="78">ب</text>
      <text x="67" y="78">ج</text>
      <text x="199" y="109">د</text>
      <text x="61" y="109">هـ</text>
      <text x="174" y="182">و</text>
      <text x="93" y="182">١٢٠°</text>
    </g>
  </svg>
);

export const Q28QuadAngles: React.FC = () => (
  <svg viewBox="0 0 270 205" className="w-full max-w-[270px] h-auto text-slate-800 dark:text-slate-100">
    <polygon
      points="72,36 198,36 234,174 36,174"
      fill="rgba(139,92,246,0.06)"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
    <g className="fill-current text-[16px] font-bold" textAnchor="middle">
      <text x="95" y="61">٩٧°</text>
      <text x="175" y="61">٩٨°</text>
      <text x="206" y="160">س</text>
      <text x="65" y="160">ص</text>
    </g>
  </svg>
);

export const Q30ThreePentagons: React.FC = () => {
  const vx = 155;
  const vy = 126;
  const s = 68;
  const deg = (d: number) => (d * Math.PI) / 180;

  // Rays from central vertex V
  const pTopLeft: [number, number] = [vx + s * Math.cos(deg(-144)), vy + s * Math.sin(deg(-144))];
  const pTopRight: [number, number] = [vx + s * Math.cos(deg(-36)), vy + s * Math.sin(deg(-36))];

  // Top pentagon (counter-clockwise in SVG y-down turns interior upward)
  const topPoly = regularPolygonFromEdge([vx, vy], pTopRight, 5, -1);
  // Left pentagon sharing V -> pTopLeft, turning counter-clockwise (downward-left)
  const leftPoly = regularPolygonFromEdge([vx, vy], pTopLeft, 5, -1);
  // Right pentagon sharing V -> pTopRight, turning clockwise (downward-right)
  const rightPoly = regularPolygonFromEdge([vx, vy], pTopRight, 5, 1);

  return (
    <svg viewBox="0 0 310 250" className="w-full max-w-[300px] h-auto text-slate-800 dark:text-slate-100">
      <polygon
        points={ptsToAttr(topPoly)}
        fill="rgba(6,182,212,0.08)"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <polygon
        points={ptsToAttr(leftPoly)}
        fill="rgba(16,185,129,0.08)"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <polygon
        points={ptsToAttr(rightPoly)}
        fill="rgba(245,158,11,0.08)"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Highlight angle أ arc */}
      <path
        d={`M ${(vx + 22 * Math.cos(deg(72))).toFixed(1)} ${(vy + 22 * Math.sin(deg(72))).toFixed(1)} A 22 22 0 0 1 ${(vx + 22 * Math.cos(deg(108))).toFixed(1)} ${(vy + 22 * Math.sin(deg(108))).toFixed(1)}`}
        fill="none"
        stroke="#06b6d4"
        strokeWidth="2.2"
      />
      <text
        x={vx}
        y={vy + 46}
        textAnchor="middle"
        className="fill-cyan-600 dark:fill-cyan-300 text-[18px] font-bold"
      >
        أ
      </text>
    </svg>
  );
};

export const Q39SquareDiagonal: React.FC = () => (
  <svg viewBox="0 0 240 210" className="w-full max-w-[240px] h-auto text-slate-800 dark:text-slate-100">
    {/* Square */}
    <rect
      x="50"
      y="25"
      width="140"
      height="140"
      fill="rgba(6,182,212,0.05)"
      stroke="currentColor"
      strokeWidth="2.5"
    />
    {/* Diagonal */}
    <line x1="50" y1="165" x2="190" y2="25" stroke="currentColor" strokeWidth="2.4" />
    {/* Four right-angle markers */}
    <polyline points="50,41 66,41 66,25" fill="none" stroke="currentColor" strokeWidth="1.8" />
    <polyline points="174,25 174,41 190,41" fill="none" stroke="currentColor" strokeWidth="1.8" />
    <polyline points="50,149 66,149 66,165" fill="none" stroke="currentColor" strokeWidth="1.8" />
    <polyline points="174,165 174,149 190,149" fill="none" stroke="currentColor" strokeWidth="1.8" />
    {/* Four equal-side tick marks */}
    <line x1="120" y1="18" x2="120" y2="32" stroke="currentColor" strokeWidth="2.2" />
    <line x1="120" y1="158" x2="120" y2="172" stroke="currentColor" strokeWidth="2.2" />
    <line x1="43" y1="95" x2="57" y2="95" stroke="currentColor" strokeWidth="2.2" />
    <line x1="183" y1="95" x2="197" y2="95" stroke="currentColor" strokeWidth="2.2" />
    {/* Rotated RTL radical √٨ along diagonal */}
    <g transform="translate(106, 86) rotate(-45)">
      <path
        d="M 18 -6 L 14 -8 L 9 6 L 2 -14 L -16 -14"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <text x="-7" y="4" textAnchor="middle" className="fill-current text-[18px] font-bold">
        ٨
      </text>
    </g>
  </svg>
);

export const Q41ShadedCircle: React.FC = () => (
  <svg viewBox="0 0 260 220" className="w-full max-w-[250px] h-auto text-slate-800 dark:text-slate-100">
    {/* Shaded crimson circle */}
    <circle cx="130" cy="110" r="82" fill="#dc2626" fillOpacity="0.88" stroke="currentColor" strokeWidth="2.5" />
    {/* Unshaded right triangle in upper semicircle */}
    <polygon
      points="48,110 212,110 130,28"
      className="fill-white dark:fill-slate-900"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinejoin="round"
    />
    {/* Equal-side tick marks on legs */}
    <line x1="84" y1="63" x2="94" y2="74" stroke="currentColor" strokeWidth="2.2" />
    <line x1="176" y1="63" x2="166" y2="74" stroke="currentColor" strokeWidth="2.2" />
    {/* Center dot */}
    <circle cx="130" cy="110" r="4.5" className="fill-current" />
    {/* Radius label */}
    <text x="171" y="102" textAnchor="middle" className="fill-current text-[15px] font-bold">
      ١٠ سم
    </text>
  </svg>
);

export const Q42InscribedCircle: React.FC = () => (
  <svg viewBox="0 0 270 220" className="w-full max-w-[260px] h-auto text-slate-800 dark:text-slate-100">
    {/* Exact equilateral triangle for r=46 around (135, 142): height=138, top=(135,50), base y=188, halfBase=79.67 */}
    <polygon
      points="135,50 214.7,188 55.3,188"
      fill="rgba(16,185,129,0.06)"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
    {/* Inscribed circle tangent to all 3 sides */}
    <circle
      cx="135"
      cy="142"
      r="46"
      fill="rgba(6,182,212,0.08)"
      stroke="currentColor"
      strokeWidth="2.3"
    />
    {/* Center dot & vertical radius */}
    <circle cx="135" cy="142" r="4.5" className="fill-current" />
    <line x1="135" y1="142" x2="135" y2="188" stroke="currentColor" strokeWidth="2.2" />
    <text x="115" y="171" textAnchor="middle" className="fill-current text-[15px] font-bold">
      ٤ سم
    </text>
  </svg>
);

export const Q48CircleChord: React.FC = () => (
  <svg viewBox="0 0 260 215" className="w-full max-w-[250px] h-auto text-slate-800 dark:text-slate-100">
    {/* Circle */}
    <circle
      cx="130"
      cy="106"
      r="74"
      fill="rgba(6,182,212,0.06)"
      stroke="currentColor"
      strokeWidth="2.4"
    />
    {/* Horizontal diameter أ ب */}
    <line x1="56" y1="106" x2="204" y2="106" stroke="currentColor" strokeWidth="2.3" />
    {/* Vertical radius م ج */}
    <line x1="130" y1="106" x2="130" y2="180" stroke="currentColor" strokeWidth="2.3" />
    {/* Chords ب ج & أ ج */}
    <line x1="56" y1="106" x2="130" y2="180" stroke="currentColor" strokeWidth="2.3" />
    <line x1="204" y1="106" x2="130" y2="180" stroke="currentColor" strokeWidth="2.3" />
    {/* Right-angle marker at م */}
    <rect x="130" y="106" width="14" height="14" className="fill-current" />
    {/* Center dot */}
    <circle cx="130" cy="106" r="4.5" className="fill-current" />
    {/* Vertex labels */}
    <g className="fill-current text-[16px] font-bold" textAnchor="middle">
      <text x="217" y="111">أ</text>
      <text x="43" y="111">ب</text>
      <text x="130" y="201">ج</text>
      <text x="130" y="96">م</text>
    </g>
  </svg>
);

export const Q99_14SteppedPerimeter: React.FC = () => (
  <svg viewBox="0 0 280 215" className="w-full max-w-[270px] h-auto text-slate-800 dark:text-slate-100">
    <polygon
      points="48,172 48,139 94,139 94,106 140,106 140,73 186,73 186,40 232,40 232,172"
      fill="rgba(6,182,212,0.07)"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
    {/* Right-angle hints at steps */}
    <polyline points="232,158 218,158 218,172" fill="none" stroke="currentColor" strokeWidth="1.6" />
    <text x="140" y="196" textAnchor="middle" className="fill-current text-[15px] font-bold">
      ١٢ سم
    </text>
    <text x="255" y="112" textAnchor="middle" className="fill-current text-[15px] font-bold">
      ٩ سم
    </text>
  </svg>
);

export const Q99_18RectAngle: React.FC = () => (
  <svg viewBox="0 0 280 190" className="w-full max-w-[270px] h-auto text-slate-800 dark:text-slate-100">
    {/* Rectangle */}
    <rect
      x="40"
      y="28"
      width="200"
      height="130"
      fill="rgba(139,92,246,0.05)"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
    {/* Interior V lines from top-left and top-right corners */}
    <polyline
      points="40,28 136,120 240,28"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinejoin="round"
    />
    {/* Angle arcs */}
    <path d="M 40 58 A 30 30 0 0 0 62 49" fill="none" stroke="#06b6d4" strokeWidth="2" />
    <path d="M 240 58 A 30 30 0 0 1 218 48" fill="none" stroke="#06b6d4" strokeWidth="2" />
    <path d="M 114 99 A 30 30 0 0 1 159 100" fill="none" stroke="#f59e0b" strokeWidth="2.2" />
    <text x="64" y="80" textAnchor="middle" className="fill-current text-[14px] font-bold">
      ٧٠°
    </text>
    <text x="215" y="80" textAnchor="middle" className="fill-current text-[14px] font-bold">
      ٧٥°
    </text>
    <text x="136" y="88" textAnchor="middle" className="fill-amber-600 dark:fill-amber-300 text-[18px] font-bold">
      س
    </text>
  </svg>
);

export const Q99_20CoordTriangle: React.FC = () => (
  <svg viewBox="0 0 290 220" className="w-full max-w-[280px] h-auto text-slate-800 dark:text-slate-100">
    {/* Crimson shaded triangle أ و ن */}
    <polygon
      points="95,165 205,165 95,50"
      fill="#e11d48"
      fillOpacity="0.78"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    {/* Coordinate axes */}
    <line x1="35" y1="165" x2="262" y2="165" stroke="currentColor" strokeWidth="2.2" />
    <line x1="95" y1="22" x2="95" y2="202" stroke="currentColor" strokeWidth="2.2" />
    {/* Arrowheads */}
    <polyline points="254,160 263,165 254,170" fill="none" stroke="currentColor" strokeWidth="2" />
    <polyline points="90,30 95,21 100,30" fill="none" stroke="currentColor" strokeWidth="2" />
    {/* Right-angle marker at و */}
    <polyline points="95,151 109,151 109,165" fill="none" stroke="currentColor" strokeWidth="1.7" />
    {/* Point dots */}
    <circle cx="205" cy="165" r="4" className="fill-current" />
    <circle cx="95" cy="50" r="4" className="fill-current" />
    <g className="fill-current text-[14px] font-bold">
      <text x="268" y="170" textAnchor="start">س</text>
      <text x="95" y="15" textAnchor="middle">ص</text>
      <text x="80" y="182" textAnchor="middle">و</text>
      <text x="208" y="186" textAnchor="middle">أ (٤ ، ٠)</text>
      <text x="64" y="54" textAnchor="middle">ن (٠ ، ٥)</text>
    </g>
  </svg>
);

export const Q99_37RectTwoQuarterCircles: React.FC = () => (
  <svg viewBox="0 0 300 210" className="w-full max-w-[290px] h-auto text-slate-800 dark:text-slate-100">
    {/* Shaded rectangle (proportional 12x8 => 240x160) */}
    <rect
      x="30"
      y="24"
      width="240"
      height="160"
      fill="#e11d48"
      fillOpacity="0.78"
      stroke="currentColor"
      strokeWidth="2.4"
    />
    {/* Larger quarter-circle at top-right (r = 160, tangent at x=110, y=24) */}
    <path
      d="M 270 24 L 110 24 A 160 160 0 0 0 270 184 Z"
      className="fill-white dark:fill-slate-900"
      stroke="currentColor"
      strokeWidth="2.3"
    />
    {/* Smaller quarter-circle at top-left (r = 80, tangent at x=110, y=24) */}
    <path
      d="M 30 24 L 30 104 A 80 80 0 0 0 110 24 Z"
      className="fill-white dark:fill-slate-900"
      stroke="currentColor"
      strokeWidth="2.3"
    />
    {/* Tangent point indicator */}
    <circle cx="110" cy="24" r="3.5" className="fill-current" />
  </svg>
);

export const Q99_44FiveRectangles: React.FC = () => (
  <svg viewBox="0 0 300 130" className="w-full max-w-[290px] h-auto text-slate-800 dark:text-slate-100">
    <rect
      x="25"
      y="28"
      width="250"
      height="74"
      fill="rgba(6,182,212,0.08)"
      stroke="currentColor"
      strokeWidth="2.5"
    />
    {[75, 125, 175, 225].map((x) => (
      <line key={x} x1={x} y1="28" x2={x} y2="102" stroke="currentColor" strokeWidth="2.3" />
    ))}
  </svg>
);

export const Q99_46StackedCubes: React.FC = () => {
  // Bottom: 5x4 (x: 0..4, y: 0..3, z=0 => 20), Middle: 3x3 (x: 0..2, y: 0..2, z=1 => 9), Top: 2x1 (x: 0..1, y: 0..0, z=2 => 2)
  const cubes: Array<{ x: number; y: number; z: number }> = [];
  for (let x = 0; x < 5; x++) {
    for (let y = 0; y < 4; y++) cubes.push({ x, y, z: 0 });
  }
  for (let x = 0; x < 3; x++) {
    for (let y = 0; y < 3; y++) cubes.push({ x, y, z: 1 });
  }
  for (let x = 0; x < 2; x++) {
    cubes.push({ x, y: 0, z: 2 });
  }

  cubes.sort((a, b) => a.x + a.y + a.z - (b.x + b.y + b.z) || a.z - b.z);

  const dx = 22;
  const dy = 12;
  const dz = 25;
  const ox = 138;
  const oy = 112;

  const proj = (x: number, y: number, z: number): string => {
    const sx = ox + (x - y) * dx;
    const sy = oy + (x + y) * dy - z * dz;
    return `${sx.toFixed(1)},${sy.toFixed(1)}`;
  };

  return (
    <svg viewBox="0 0 290 240" className="w-full max-w-[280px] h-auto text-slate-800 dark:text-slate-100">
      {cubes.map(({ x, y, z }) => {
        const topPts = [proj(x, y, z + 1), proj(x + 1, y, z + 1), proj(x + 1, y + 1, z + 1), proj(x, y + 1, z + 1)].join(' ');
        const leftPts = [proj(x, y + 1, z + 1), proj(x + 1, y + 1, z + 1), proj(x + 1, y + 1, z), proj(x, y + 1, z)].join(' ');
        const rightPts = [proj(x + 1, y, z + 1), proj(x + 1, y + 1, z + 1), proj(x + 1, y + 1, z), proj(x + 1, y, z)].join(' ');
        return (
          <g key={`${x}-${y}-${z}`} stroke="currentColor" strokeWidth="1.25" strokeLinejoin="round">
            <polygon points={topPts} fill="#e0f2fe" className="dark:fill-slate-600" />
            <polygon points={leftPts} fill="#bae6fd" className="dark:fill-slate-700" />
            <polygon points={rightPts} fill="#7dd3fc" className="dark:fill-slate-800" />
          </g>
        );
      })}
    </svg>
  );
};

export const Q99_48Cuboid: React.FC = () => (
  <svg viewBox="0 0 280 200" className="w-full max-w-[270px] h-auto text-slate-800 dark:text-slate-100">
    {/* Hidden back edges */}
    <line x1="92" y1="36" x2="92" y2="122" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 4" strokeOpacity="0.45" />
    <line x1="48" y1="156" x2="92" y2="122" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 4" strokeOpacity="0.45" />
    <line x1="92" y1="122" x2="232" y2="122" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 4" strokeOpacity="0.45" />
    {/* Visible faces */}
    <polygon
      points="48,70 188,70 188,156 48,156"
      fill="rgba(6,182,212,0.08)"
      stroke="currentColor"
      strokeWidth="2.3"
      strokeLinejoin="round"
    />
    <polygon
      points="48,70 92,36 232,36 188,70"
      fill="rgba(6,182,212,0.14)"
      stroke="currentColor"
      strokeWidth="2.3"
      strokeLinejoin="round"
    />
    <polygon
      points="188,70 232,36 232,122 188,156"
      fill="rgba(6,182,212,0.05)"
      stroke="currentColor"
      strokeWidth="2.3"
      strokeLinejoin="round"
    />
    {/* Dimension labels */}
    <text x="118" y="178" textAnchor="middle" className="fill-current text-[15px] font-bold">
      س + ٢
    </text>
    <text x="223" y="152" textAnchor="middle" className="fill-current text-[15px] font-bold">
      س
    </text>
    <text x="246" y="84" textAnchor="middle" className="fill-current text-[15px] font-bold">
      ٣
    </text>
  </svg>
);

export const Q98_16ParallelBowtie: React.FC = () => (
  <svg viewBox="0 0 280 190" className="w-full max-w-[270px] h-auto text-slate-800 dark:text-slate-100">
    {/* Parallel vertical lines with arrows */}
    <line x1="65" y1="24" x2="65" y2="164" stroke="currentColor" strokeWidth="2.5" />
    <line x1="215" y1="24" x2="215" y2="164" stroke="currentColor" strokeWidth="2.5" />
    <polyline points="59,34 65,23 71,34" fill="none" stroke="currentColor" strokeWidth="2.1" />
    <polyline points="209,34 215,23 221,34" fill="none" stroke="currentColor" strokeWidth="2.1" />
    {/* Bowtie crossed diagonals */}
    <line x1="65" y1="36" x2="215" y2="152" stroke="currentColor" strokeWidth="2.3" />
    <line x1="65" y1="152" x2="215" y2="36" stroke="currentColor" strokeWidth="2.3" />
    {/* Angle labels */}
    <text x="82" y="72" textAnchor="middle" className="fill-current text-[14px] font-bold">
      ٤٠°
    </text>
    <text x="112" y="99" textAnchor="middle" className="fill-current text-[14px] font-bold">
      ٨٠°
    </text>
    <text x="196" y="130" textAnchor="middle" className="fill-amber-600 dark:fill-amber-300 text-[16px] font-bold">
      س
    </text>
  </svg>
);

export const Q98_23RectangleHeight: React.FC = () => (
  <svg viewBox="0 0 220 190" className="w-full max-w-[210px] h-auto text-slate-800 dark:text-slate-100">
    <rect
      x="55"
      y="24"
      width="95"
      height="140"
      fill="rgba(6,182,212,0.07)"
      stroke="currentColor"
      strokeWidth="2.5"
    />
    <text x="176" y="98" textAnchor="middle" className="fill-current text-[15px] font-bold">
      ١٠ سم
    </text>
  </svg>
);

export const Q98_24RectShadedQuad: React.FC = () => (
  <svg viewBox="0 0 250 220" className="w-full max-w-[240px] h-auto text-slate-800 dark:text-slate-100">
    {/* Shaded crimson quad: from rect (75,35)-(183,185), diagonal (75,185)->(183,35), cut corner triangle (119,185)-(183,185)-(183,125) */}
    <polygon
      points="75,185 183,35 183,125 119,185"
      fill="#e11d48"
      fillOpacity="0.82"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    {/* Outer rectangle (width ~108 for 6, height ~150 for 10 => scale 18px? no 18*6=108, 15*10=150) */}
    <rect x="75" y="35" width="108" height="150" fill="none" stroke="currentColor" strokeWidth="2.5" />
    {/* Diagonal */}
    <line x1="75" y1="185" x2="183" y2="35" stroke="currentColor" strokeWidth="2.3" />
    {/* Corner cut segment (119,185)-(183,125) */}
    <line x1="119" y1="185" x2="183" y2="125" stroke="currentColor" strokeWidth="2.3" />
    {/* Equal tick marks on corner legs */}
    <line x1="151" y1="179" x2="151" y2="191" stroke="currentColor" strokeWidth="2" />
    <line x1="177" y1="155" x2="189" y2="155" stroke="currentColor" strokeWidth="2" />
    <g className="fill-current text-[14px] font-bold" textAnchor="middle">
      <text x="129" y="24">٦ سم</text>
      <text x="48" y="114">١٠ سم</text>
      <text x="205" y="160">٤ سم</text>
    </g>
  </svg>
);

export const Q98_27CircleTangentAngle: React.FC = () => (
  <svg viewBox="0 0 300 185" className="w-full max-w-[290px] h-auto text-slate-800 dark:text-slate-100">
    {/* Semicircle center م=(115, 140), radius=76 => x from 39 to 191 */}
    <path
      d="M 39 140 A 76 76 0 0 1 191 140"
      fill="rgba(6,182,212,0.06)"
      stroke="currentColor"
      strokeWidth="2.5"
    />
    {/* Baseline ج م ب */}
    <line x1="35" y1="140" x2="268" y2="140" stroke="currentColor" strokeWidth="2.4" />
    {/* Tangent point أ on arc at angle -50 deg from center => (115+76*cos(-50), 140+76*sin(-50)) = (163.8, 81.8); tangent meets baseline at x = 115 + 76/cos(50) = 233.2? Wait let's use exact: θ=20° at ب means central angle ∠أ م ب = 70°, so أ = (115 + 76*cos(-70), 140 + 76*sin(-70)) = (141.0, 68.6), tangent intersects y=140 at x = 115 + 76/cos(70) = 337; for visual clarity let's set أ=(146, 70.6) and ب=(262, 140) */}
    <line x1="39" y1="140" x2="146" y2="70.6" stroke="currentColor" strokeWidth="2.3" />
    <line x1="146" y1="70.6" x2="262" y2="140" stroke="currentColor" strokeWidth="2.3" />
    <circle cx="115" cy="140" r="4" className="fill-current" />
    <g className="fill-current text-[14px] font-bold" textAnchor="middle">
      <text x="146" y="56">أ</text>
      <text x="30" y="156">ج</text>
      <text x="115" y="158">م</text>
      <text x="268" y="156">ب</text>
      <text x="72" y="133" className="fill-amber-600 dark:fill-amber-300 text-[15px] font-bold">س</text>
      <text x="220" y="133">٢٠°</text>
    </g>
  </svg>
);

export const Q98_33TriangleExterior: React.FC = () => (
  <svg viewBox="0 0 260 205" className="w-full max-w-[250px] h-auto text-slate-800 dark:text-slate-100">
    {/* Main triangle */}
    <polygon
      points="130,24 220,176 40,176"
      fill="rgba(139,92,246,0.05)"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
    {/* Interior secant creating angle ب at left and ك at lower right */}
    <line x1="88" y1="95" x2="162" y2="78" stroke="currentColor" strokeWidth="2.3" />
    <g className="fill-current text-[14px] font-bold" textAnchor="middle">
      <text x="130" y="53">٦٠°</text>
      <text x="64" y="168">٥٨°</text>
      <text x="198" y="168">ع</text>
      <text x="103" y="88">ب</text>
      <text x="150" y="99" className="fill-amber-600 dark:fill-amber-300 text-[15px] font-bold">ك</text>
    </g>
  </svg>
);

export const Q98_40TwoRightTriangles: React.FC = () => (
  <svg viewBox="0 0 290 190" className="w-full max-w-[280px] h-auto text-slate-800 dark:text-slate-100">
    {/* Triangle أ ب د right-angled at أ (195,38): ب=(105,38), د=(195,128), ج=(40,145) */}
    <polygon
      points="195,38 105,38 195,128"
      fill="rgba(6,182,212,0.08)"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinejoin="round"
    />
    <polygon
      points="105,38 40,145 195,128"
      fill="rgba(245,158,11,0.06)"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinejoin="round"
    />
    {/* Right-angle markers */}
    <polyline points="181,38 181,52 195,52" fill="none" stroke="currentColor" strokeWidth="1.8" />
    <polyline points="116,49 107,60 96,53" fill="none" stroke="currentColor" strokeWidth="1.8" />
    <g className="fill-current text-[14px] font-bold" textAnchor="middle">
      <text x="206" y="34">أ</text>
      <text x="100" y="28">ب</text>
      <text x="30" y="156">ج</text>
      <text x="202" y="144">د</text>
      <text x="150" y="28">٤ سم</text>
      <text x="216" y="86">٣ سم</text>
      <text x="64" y="138">٣٠°</text>
    </g>
  </svg>
);

export const Q98_43SquareFourQuarters: React.FC = () => (
  <svg viewBox="0 0 220 215" className="w-full max-w-[210px] h-auto text-slate-800 dark:text-slate-100">
    {/* Square (45,42) width 130 => r=65 */}
    <rect
      x="45"
      y="42"
      width="130"
      height="130"
      fill="#0284c7"
      fillOpacity="0.88"
      stroke="currentColor"
      strokeWidth="2.5"
    />
    {/* 4 unshaded corner quarter circles of radius 65 */}
    <path d="M 45 42 L 110 42 A 65 65 0 0 1 45 107 Z" className="fill-white dark:fill-slate-900" stroke="currentColor" strokeWidth="2.2" />
    <path d="M 175 42 L 175 107 A 65 65 0 0 1 110 42 Z" className="fill-white dark:fill-slate-900" stroke="currentColor" strokeWidth="2.2" />
    <path d="M 175 172 L 110 172 A 65 65 0 0 1 175 107 Z" className="fill-white dark:fill-slate-900" stroke="currentColor" strokeWidth="2.2" />
    <path d="M 45 172 L 45 107 A 65 65 0 0 1 110 172 Z" className="fill-white dark:fill-slate-900" stroke="currentColor" strokeWidth="2.2" />
    <text x="110" y="31" textAnchor="middle" className="fill-current text-[15px] font-bold">
      ٤
    </text>
    <text x="192" y="112" textAnchor="middle" className="fill-current text-[15px] font-bold">
      ٤
    </text>
  </svg>
);

export const Q97_06TrapezoidTriangleAngles: React.FC = () => (
  <svg viewBox="0 0 260 190" className="w-full max-w-[250px] h-auto text-slate-800 dark:text-slate-100">
    {/* Main upper triangle apex (130, 30) extending down through horizontal bar y=86 to bottom corners */}
    <polygon
      points="130,30 35,160 225,160"
      fill="rgba(6,182,212,0.06)"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinejoin="round"
    />
    {/* Outer trapezoid shoulders and horizontal crossbar */}
    <polyline points="35,160 66,86 194,86 225,160" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" />
    <g className="fill-current text-[14px] font-bold" textAnchor="middle">
      <text x="130" y="21">س</text>
      <text x="72" y="106">٨٠°</text>
      <text x="188" y="106">٦٠°</text>
    </g>
  </svg>
);

export const Q97_09SupplementaryRay: React.FC = () => (
  <svg viewBox="0 0 260 140" className="w-full max-w-[240px] h-auto text-slate-800 dark:text-slate-100">
    {/* Straight horizontal line with arrows at both ends */}
    <line x1="25" y1="100" x2="235" y2="100" stroke="currentColor" strokeWidth="2.5" />
    <polyline points="34,94 24,100 34,106" fill="none" stroke="currentColor" strokeWidth="2.2" />
    <polyline points="226,94 236,100 226,106" fill="none" stroke="currentColor" strokeWidth="2.2" />
    {/* Ray going up-right */}
    <line x1="125" y1="100" x2="188" y2="28" stroke="currentColor" strokeWidth="2.5" />
    <polyline points="178,30 189,27 187,38" fill="none" stroke="currentColor" strokeWidth="2.2" />
    {/* Angle arcs */}
    <path d="M 103 100 A 22 22 0 0 1 139 84" fill="none" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.6" />
    <path d="M 139 84 A 22 22 0 0 1 147 100" fill="none" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.6" />
    <g className="fill-current text-[16px] font-bold" textAnchor="middle">
      <text x="108" y="80">ص</text>
      <text x="155" y="86">س</text>
    </g>
  </svg>
);

export const Q97_10SquareTriangleArea: React.FC = () => (
  <svg viewBox="0 0 240 205" className="w-full max-w-[230px] h-auto text-slate-800 dark:text-slate-100">
    {/* Square top-left (60,28) width 130 => bottom-left ع=(60,158) */}
    <rect x="60" y="28" width="130" height="130" fill="none" stroke="currentColor" strokeWidth="2.5" />
    {/* Shaded internal right triangle ق ب ع */}
    <polygon
      points="155,70 108,49 60,158"
      fill="rgba(6,182,212,0.1)"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinejoin="round"
    />
    {/* Segment from top-left (60,28) to ب=(108,49) */}
    <line x1="60" y1="28" x2="108" y2="49" stroke="currentColor" strokeWidth="2.4" />
    {/* Right-angle marker at ب between ب ق and ب ع */}
    <polygon points="108,49 120,54 114,67 102,62" fill="currentColor" />
    {/* Single tick marks on segments from top-left to ب and ب to ق */}
    <line x1="87" y1="33" x2="81" y2="45" stroke="currentColor" strokeWidth="2" />
    <line x1="135" y1="54" x2="129" y2="66" stroke="currentColor" strokeWidth="2" />
    {/* Double tick marks on left side and ب ع */}
    <line x1="53" y1="90" x2="67" y2="90" stroke="currentColor" strokeWidth="2" />
    <line x1="53" y1="96" x2="67" y2="96" stroke="currentColor" strokeWidth="2" />
    <line x1="77" y1="101" x2="89" y2="106" stroke="currentColor" strokeWidth="2" />
    <line x1="80" y1="95" x2="92" y2="100" stroke="currentColor" strokeWidth="2" />
    <g className="fill-current text-[14px] font-bold" textAnchor="middle">
      <text x="112" y="34">ب</text>
      <text x="166" y="75">ق</text>
      <text x="54" y="176">ع</text>
      <text x="136" y="45" className="text-[12px]">٥ سم</text>
      <text x="28" y="97" className="text-[12px]">١٠ سم</text>
    </g>
  </svg>
);

export const Q97_11IntersectingLines: React.FC = () => (
  <svg viewBox="0 0 260 175" className="w-full max-w-[250px] h-auto text-slate-800 dark:text-slate-100">
    {/* Line 1 and Line 2 crossing at (120, 88) */}
    <line x1="35" y1="70" x2="215" y2="108" stroke="currentColor" strokeWidth="2.5" />
    <line x1="48" y1="145" x2="200" y2="26" stroke="currentColor" strokeWidth="2.5" />
    <g className="fill-current text-[14px] font-bold" textAnchor="middle">
      <text x="108" y="54">١٥ س + ٧٥</text>
      <text x="155" y="84">٣٠°</text>
      <text x="112" y="128">٣ ص</text>
    </g>
  </svg>
);

export const Q97_16EquilateralParallelLines: React.FC = () => (
  <svg viewBox="0 0 260 185" className="w-full max-w-[250px] h-auto text-slate-800 dark:text-slate-100">
    {/* Upper and lower parallel horizontal lines */}
    <line x1="35" y1="78" x2="230" y2="78" stroke="currentColor" strokeWidth="2.5" />
    <line x1="35" y1="132" x2="230" y2="132" stroke="currentColor" strokeWidth="2.5" />
    {/* Parallel arrows pointing right */}
    <polyline points="175,72 184,78 175,84" fill="none" stroke="currentColor" strokeWidth="2.2" />
    <polyline points="175,126 184,132 175,138" fill="none" stroke="currentColor" strokeWidth="2.2" />
    {/* Equilateral triangle standing on upper parallel line: (75,78)-(135,78)-(105,26) */}
    <polygon
      points="105,26 75,78 135,78"
      fill="rgba(6,182,212,0.08)"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
    {/* Left side extended downward crossing bottom parallel line */}
    <line x1="75" y1="78" x2="28" y2="160" stroke="currentColor" strokeWidth="2.5" />
    {/* Equal side ticks */}
    <line x1="84" y1="48" x2="94" y2="54" stroke="currentColor" strokeWidth="2" />
    <line x1="126" y1="48" x2="116" y2="54" stroke="currentColor" strokeWidth="2" />
    <line x1="105" y1="72" x2="105" y2="84" stroke="currentColor" strokeWidth="2" />
    <text x="35" y="124" textAnchor="middle" className="fill-current text-[15px] font-bold">
      س
    </text>
  </svg>
);

export const Q97_17CircleInscribedSquare: React.FC = () => (
  <svg viewBox="0 0 210 190" className="w-full max-w-[200px] h-auto text-slate-800 dark:text-slate-100">
    {/* Square (45, 30) width 120, inscribed circle center (105, 90) r=60 */}
    <rect x="45" y="30" width="120" height="120" fill="rgba(6,182,212,0.05)" stroke="currentColor" strokeWidth="2.5" />
    <circle cx="105" cy="90" r="60" fill="none" stroke="currentColor" strokeWidth="2.4" />
    <line x1="105" y1="90" x2="165" y2="90" stroke="currentColor" strokeWidth="2.2" />
    <circle cx="105" cy="90" r="3.4" fill="currentColor" />
    <text x="135" y="81" textAnchor="middle" className="fill-current text-[13px] font-bold">
      ٥ سم
    </text>
  </svg>
);

export const Q97_22StackedRightTriangles: React.FC = () => (
  <svg viewBox="0 0 230 205" className="w-full max-w-[220px] h-auto text-slate-800 dark:text-slate-100">
    {/* Left vertical line from (55, 28) to (55, 178) */}
    <line x1="55" y1="28" x2="55" y2="178" stroke="currentColor" strokeWidth="2.5" />
    {/* Top horizontal cap & right-angle marker */}
    <line x1="55" y1="28" x2="155" y2="28" stroke="currentColor" strokeWidth="2.2" />
    <polyline points="55,40 67,40 67,28" fill="none" stroke="currentColor" strokeWidth="1.8" />
    {/* Bottom right triangle right-angled at (55, 178) */}
    <polygon
      points="55,102 55,178 182,178"
      fill="rgba(6,182,212,0.07)"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
    <rect x="55" y="164" width="14" height="14" fill="currentColor" />
    {/* Upper slanted ray from (55, 102) perpendicular to bottom hypotenuse */}
    <line x1="55" y1="102" x2="148" y2="42" stroke="currentColor" strokeWidth="2.5" />
    {/* Right-angle square between the two slanted rays at (55, 102) */}
    <polygon points="55,102 68,94 76,105 63,113" fill="currentColor" />
    <g className="fill-current text-[14px] font-bold" textAnchor="middle">
      <text x="72" y="72">٣ س</text>
      <text x="72" y="135">٦٠°</text>
    </g>
  </svg>
);

export const Q97_23QuadExteriorAngles: React.FC = () => (
  <svg viewBox="0 0 250 185" className="w-full max-w-[240px] h-auto text-slate-800 dark:text-slate-100">
    {/* Extended top horizontal line */}
    <line x1="25" y1="42" x2="225" y2="42" stroke="currentColor" strokeWidth="2.5" />
    {/* Quad walls & slightly tilted bottom edge */}
    <polygon
      points="65,42 185,42 195,152 55,134"
      fill="rgba(6,182,212,0.06)"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
    <g className="fill-current text-[14px] font-bold" textAnchor="middle">
      <text x="44" y="64">ص</text>
      <text x="206" y="64">س</text>
      <text x="78" y="122">١٠٠°</text>
      <text x="172" y="136">٩٥°</text>
    </g>
  </svg>
);

export const Q97_30HexagonSymmetry: React.FC = () => (
  <svg viewBox="0 0 230 220" className="w-full max-w-[220px] h-auto text-slate-800 dark:text-slate-100">
    {/* Symmetric vertical hexagon */}
    <polygon
      points="115,44 175,78 175,146 115,180 55,146 55,78"
      fill="rgba(6,182,212,0.07)"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
    {/* Symmetry vertical axis ل extending top and bottom */}
    <line x1="115" y1="20" x2="115" y2="205" stroke="currentColor" strokeWidth="2.2" />
    <polyline points="110,29 115,19 120,29" fill="none" stroke="currentColor" strokeWidth="2" />
    <polyline points="110,196 115,206 120,196" fill="none" stroke="currentColor" strokeWidth="2" />
    <g className="fill-current text-[14px] font-bold" textAnchor="middle">
      <text x="103" y="25">ل</text>
      <text x="100" y="158">٦٠°</text>
      <text x="132" y="196">ص</text>
    </g>
  </svg>
);

export const Q97_31SquareFourQuarters: React.FC = () => (
  <svg viewBox="0 0 220 215" className="w-full max-w-[210px] h-auto text-slate-800 dark:text-slate-100">
    <rect
      x="45"
      y="42"
      width="130"
      height="130"
      fill="#0284c7"
      fillOpacity="0.88"
      stroke="currentColor"
      strokeWidth="2.5"
    />
    <path d="M 45 42 L 110 42 A 65 65 0 0 1 45 107 Z" className="fill-white dark:fill-slate-900" stroke="currentColor" strokeWidth="2.2" />
    <path d="M 175 42 L 175 107 A 65 65 0 0 1 110 42 Z" className="fill-white dark:fill-slate-900" stroke="currentColor" strokeWidth="2.2" />
    <path d="M 175 172 L 110 172 A 65 65 0 0 1 175 107 Z" className="fill-white dark:fill-slate-900" stroke="currentColor" strokeWidth="2.2" />
    <path d="M 45 172 L 45 107 A 65 65 0 0 1 110 172 Z" className="fill-white dark:fill-slate-900" stroke="currentColor" strokeWidth="2.2" />
    <text x="110" y="31" textAnchor="middle" className="fill-current text-[15px] font-bold">
      ٦
    </text>
  </svg>
);

export const Q97_44CircleRectangleRadius: React.FC = () => (
  <svg viewBox="0 0 250 175" className="w-full max-w-[240px] h-auto text-slate-800 dark:text-slate-100">
    {/* Circle center (90, 92) radius 54 => top (90, 38) */}
    <circle cx="90" cy="92" r="54" fill="rgba(6,182,212,0.06)" stroke="currentColor" strokeWidth="2.5" />
    <rect
      x="90"
      y="38"
      width="115"
      height="54"
      fill="rgba(245,158,11,0.08)"
      stroke="currentColor"
      strokeWidth="2.5"
    />
    <circle cx="90" cy="92" r="3.4" fill="currentColor" />
  </svg>
);

export const Q97_47CircleChordsAngle: React.FC = () => (
  <svg viewBox="0 0 260 205" className="w-full max-w-[240px] h-auto text-slate-800 dark:text-slate-100">
    {/* Circle center م=(140, 106) r=68 */}
    <circle cx="140" cy="106" r="68" fill="none" stroke="currentColor" strokeWidth="2.5" />
    <circle cx="140" cy="106" r="3.2" fill="currentColor" />
    {/* Top chord أ د extended left to هـ */}
    {/* د=(-43, -52 from center)= (97, 54), أ=(+43, -52)= (183, 54), هـ=(24, 54) */}
    <line x1="24" y1="54" x2="183" y2="54" stroke="currentColor" strokeWidth="2.3" />
    <line x1="40" y1="44" x2="40" y2="64" stroke="currentColor" strokeWidth="2" />
    {/* Bottom chord ب ج: ب=(97, 158), ج=(183, 158) */}
    <line x1="97" y1="158" x2="183" y2="158" stroke="currentColor" strokeWidth="2.3" />
    {/* Two diameters crossing at م */}
    <line x1="97" y1="54" x2="183" y2="158" stroke="currentColor" strokeWidth="2.3" />
    <line x1="183" y1="54" x2="97" y2="158" stroke="currentColor" strokeWidth="2.3" />
    <g className="fill-current text-[14px] font-bold" textAnchor="middle">
      <text x="190" y="42">أ</text>
      <text x="95" y="42">د</text>
      <text x="36" y="40">هـ</text>
      <text x="150" y="109">م</text>
      <text x="92" y="176">ب</text>
      <text x="188" y="176">ج</text>
    </g>
  </svg>
);

export const Q97_48ParallelInteriorAngles: React.FC = () => (
  <svg viewBox="0 0 260 185" className="w-full max-w-[240px] h-auto text-slate-800 dark:text-slate-100">
    {/* Z-like open zigzag with parallel horizontal lines and parallel slanted lines */}
    <polyline
      points="40,38 118,38 56,144 134,144 196,38"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
    {/* Single arrows pointing left on top and bottom horizontal segments */}
    <polyline points="78,33 70,38 78,43" fill="none" stroke="currentColor" strokeWidth="2" />
    <polyline points="98,139 90,144 98,149" fill="none" stroke="currentColor" strokeWidth="2" />
    {/* Double chevrons on slanted parallel segments */}
    <polyline points="82,84 90,88 89,96" fill="none" stroke="currentColor" strokeWidth="1.9" />
    <polyline points="77,92 85,96 84,104" fill="none" stroke="currentColor" strokeWidth="1.9" />
    <polyline points="160,84 168,88 167,96" fill="none" stroke="currentColor" strokeWidth="1.9" />
    <polyline points="155,92 163,96 162,104" fill="none" stroke="currentColor" strokeWidth="1.9" />
    <g className="fill-current text-[14px] font-bold" textAnchor="middle">
      <text x="88" y="59">٧٣°</text>
      <text x="136" y="164">أ</text>
    </g>
  </svg>
);

export const Q96_08NestedRightTriangles: React.FC = () => (
  <svg viewBox="0 0 280 185" className="w-full max-w-[270px] h-auto text-slate-800 dark:text-slate-100">
    {/* Outer triangle: bottom-left (30, 152), top (128, 34), bottom-right (248, 152) */}
    <polygon
      points="30,152 128,34 248,152"
      fill="rgba(6,182,212,0.06)"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinejoin="round"
    />
    {/* Vertical altitude from top (128, 34) to (128, 152) */}
    <line x1="128" y1="34" x2="128" y2="152" stroke="currentColor" strokeWidth="2.2" />
    {/* Right-angle square on right side of altitude */}
    <polyline points="128,139 141,139 141,152" fill="none" stroke="currentColor" strokeWidth="1.8" />
    {/* Ray from bottom-left (30, 152) to (128, 102) */}
    <line x1="30" y1="152" x2="128" y2="102" stroke="currentColor" strokeWidth="2.2" />
    <g className="fill-current text-[13px] font-bold" textAnchor="middle">
      <text x="116" y="76">س</text>
      <text x="72" y="144">٢٠°</text>
      <text x="68" y="122">٢٠°</text>
    </g>
  </svg>
);

export const Q96_17CircleTangentInscribed: React.FC = () => (
  <svg viewBox="0 0 260 195" className="w-full max-w-[250px] h-auto text-slate-800 dark:text-slate-100">
    {/* Circle center (130, 88) r=68 -> top (130, 20), bottom (130, 156) */}
    <circle cx="130" cy="88" r="68" fill="rgba(6,182,212,0.05)" stroke="currentColor" strokeWidth="2.4" />
    <circle cx="130" cy="88" r="3.4" fill="currentColor" />
    {/* Vertical diameter */}
    <line x1="130" y1="20" x2="130" y2="156" stroke="currentColor" strokeWidth="2.2" />
    {/* Inscribed right triangle on left side: vertex (62, 88) */}
    <polyline points="130,20 62,88 130,156" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
    {/* Horizontal tangent at bottom (130, 156) */}
    <line x1="42" y1="156" x2="218" y2="156" stroke="currentColor" strokeWidth="2.3" />
    <g className="fill-current text-[13px] font-bold" textAnchor="middle">
      <text x="119" y="55">٣٠°</text>
      <text x="108" y="150">؟</text>
    </g>
  </svg>
);

export const Q96_22SquareCircleSquare: React.FC = () => (
  <svg viewBox="0 0 210 210" className="w-full max-w-[200px] h-auto text-slate-800 dark:text-slate-100">
    <rect x="30" y="30" width="150" height="150" fill="rgba(6,182,212,0.05)" stroke="currentColor" strokeWidth="2.4" />
    <circle cx="105" cy="105" r="75" fill="none" stroke="currentColor" strokeWidth="2.2" />
    <polygon
      points="105,30 180,105 105,180 30,105"
      fill="rgba(16,185,129,0.08)"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinejoin="round"
    />
  </svg>
);

export const Q96_23RectShadedTriangle: React.FC = () => (
  <svg viewBox="0 0 280 140" className="w-full max-w-[260px] h-auto text-slate-800 dark:text-slate-100">
    {/* Rectangle (30, 26) w=220 h=84 */}
    <rect x="30" y="26" width="220" height="84" fill="none" stroke="currentColor" strokeWidth="2.4" />
    {/* Shaded triangle on rightmost third: (176.7, 110) -> (250, 110) -> (250, 26) */}
    <polygon
      points="176.7,110 250,110 250,26"
      fill="rgba(2,132,199,0.85)"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinejoin="round"
    />
    {/* Equal third tick marks on bottom edge */}
    <line x1="103.3" y1="103" x2="103.3" y2="117" stroke="#e11d48" strokeWidth="2" />
    <line x1="176.7" y1="103" x2="176.7" y2="117" stroke="#e11d48" strokeWidth="2" />
    <line x1="66" y1="105" x2="66" y2="115" stroke="#e11d48" strokeWidth="1.8" />
    <line x1="140" y1="105" x2="140" y2="115" stroke="#e11d48" strokeWidth="1.8" />
    <line x1="213" y1="105" x2="213" y2="115" stroke="#e11d48" strokeWidth="1.8" />
  </svg>
);

export const Q96_24IsoscelesParallelAngles: React.FC = () => (
  <svg viewBox="0 0 260 190" className="w-full max-w-[250px] h-auto text-slate-800 dark:text-slate-100">
    {/* Outer triangle: top (130, 26), bottom-left (42, 160), bottom-right (218, 160) */}
    <polygon
      points="130,26 42,160 218,160"
      fill="rgba(6,182,212,0.05)"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinejoin="round"
    />
    {/* Midline parallel at y=93: x from 86 to 174 */}
    <line x1="86" y1="93" x2="174" y2="93" stroke="currentColor" strokeWidth="2.2" />
    {/* Equal leg tick marks on upper triangle */}
    <line x1="102" y1="56" x2="114" y2="63" stroke="currentColor" strokeWidth="2" />
    <line x1="158" y1="56" x2="146" y2="63" stroke="currentColor" strokeWidth="2" />
    {/* Parallel arrows on midline and base */}
    <polyline points="126,88 134,93 126,98" fill="none" stroke="currentColor" strokeWidth="2" />
    <polyline points="126,155 134,160 126,165" fill="none" stroke="currentColor" strokeWidth="2" />
    <g className="fill-current text-[14px] font-bold" textAnchor="middle">
      <text x="103" y="85">س</text>
      <text x="64" y="151">ص</text>
    </g>
  </svg>
);

export const Q96_25FourSemicirclesPerimeter: React.FC = () => (
  <svg viewBox="0 0 280 185" className="w-full max-w-[270px] h-auto text-slate-800 dark:text-slate-100">
    {/* Left vertical at x=45, right vertical at x=215 (width = 170 => 2 semicircles of r=42.5) */}
    {/* Top y=32, bottom y=132 */}
    <path
      d="M 45 32 A 42.5 34 0 0 0 130 32 A 42.5 34 0 0 0 215 32 L 215 132 A 42.5 34 0 0 0 130 132 A 42.5 34 0 0 0 45 132 Z"
      fill="rgba(6,182,212,0.08)"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinejoin="round"
    />
    {/* Dimension 4 cm under right bottom semicircle (130 to 215) */}
    <line x1="130" y1="152" x2="215" y2="152" stroke="currentColor" strokeWidth="1.5" />
    <line x1="130" y1="146" x2="130" y2="158" stroke="currentColor" strokeWidth="1.5" />
    <line x1="215" y1="146" x2="215" y2="158" stroke="currentColor" strokeWidth="1.5" />
    <text x="172.5" y="170" textAnchor="middle" className="fill-current text-[12px] font-bold">
      ٤ سم
    </text>
    <text x="242" y="86" textAnchor="middle" className="fill-current text-[12px] font-bold">
      ٩ سم
    </text>
  </svg>
);

export const Q96_26SquareShadedRightTriangle: React.FC = () => (
  <svg viewBox="0 0 220 190" className="w-full max-w-[210px] h-auto text-slate-800 dark:text-slate-100">
    <rect x="46" y="28" width="136" height="136" fill="none" stroke="currentColor" strokeWidth="2.5" />
    {/* Shaded right triangle: (46,28) -> (46,164) -> (148,164) */}
    <polygon
      points="46,28 46,164 148,164"
      fill="rgba(2,132,199,0.85)"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinejoin="round"
    />
    <polyline points="46,150 60,150 60,164" fill="none" stroke="white" strokeWidth="1.8" />
    <text x="26" y="98" textAnchor="middle" className="fill-current text-[13px] font-bold">
      ٨ سم
    </text>
    <text x="118" y="88" textAnchor="middle" className="fill-current text-[13px] font-bold">
      ١٠ سم
    </text>
  </svg>
);

export const Q96_39CircleSectorShaded: React.FC = () => (
  <svg viewBox="0 0 265 190" className="w-full max-w-[260px] h-auto text-slate-800 dark:text-slate-100">
    {/* Circle center م=(95, 102), r=68; top tangent point (95, 34); external right point (212.8, 102) => angle at center = 60? Wait:
        angle at external vertex = 60°? If radius to tangent is vertical (angle -90), and tangent goes to external point at (212.8, 34)?
        No, in Q39 image: shaded red circle except 30° unshaded sector at top-right!
        Center م=(95, 102), top radius vertical to (95, 34), tangent goes down-right from (95, 34) to meet extended horizontal radius at (212.8, 102) where angle at external vertex is 30°? Wait: image shows ٦٠° at external vertex! Wait: if central angle of unshaded sector is 30°, external angle is 60°, so right triangle has 30° at center م and 60° at external vertex, meaning vertical chord? Let's match image faithfully:
        Unshaded white wedge from vertical-up (0,-1) tilted 30° clockwise to (sin30,-cos30), tangent perpendicular to tilted radius! */}
    <circle cx="95" cy="102" r="68" fill="#dc2626" fillOpacity="0.88" stroke="currentColor" strokeWidth="2.4" />
    {/* Unshaded 30° sector from -90° to -60° (from vertical up to 30° right of vertical) */}
    <path
      d="M 95 102 L 95 34 A 68 68 0 0 1 129 43.1 Z"
      className="fill-white dark:fill-slate-900"
      stroke="currentColor"
      strokeWidth="2"
    />
    {/* Tangent segment from (129, 43.1) perpendicular to radius (slope -1/sqrt(3) -> goes down-right to y=102 at x=95 + 68/cos30? Wait: x=129+102, y=102) */}
    <line x1="95" y1="102" x2="231" y2="102" stroke="currentColor" strokeWidth="2" />
    <line x1="129" y1="43.1" x2="231" y2="102" stroke="currentColor" strokeWidth="2.2" />
    {/* Right-angle mark at (129, 43.1) */}
    <polyline points="122,55 133,61 139,50" fill="none" stroke="currentColor" strokeWidth="1.6" />
    <circle cx="95" cy="102" r="3" fill="currentColor" />
    <text x="84" y="106" textAnchor="middle" className="fill-current text-[12px] font-bold">م</text>
    <text x="195" y="96" textAnchor="middle" className="fill-current text-[12px] font-bold">٦٠°</text>
  </svg>
);

export const Q96_44ParallelogramPerimeter: React.FC = () => (
  <svg viewBox="0 0 250 155" className="w-full max-w-[240px] h-auto text-slate-800 dark:text-slate-100">
    <polygon
      points="62,36 208,36 184,118 38,118"
      fill="rgba(6,182,212,0.06)"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinejoin="round"
    />
    <text x="26" y="82" textAnchor="middle" className="fill-current text-[14px] font-bold">
      س
    </text>
    <text x="111" y="138" textAnchor="middle" className="fill-current text-[14px] font-bold">
      ٦
    </text>
  </svg>
);

export const Q96_48ParallelAnglesSum: React.FC = () => (
  <svg viewBox="0 0 260 175" className="w-full max-w-[250px] h-auto text-slate-800 dark:text-slate-100">
    {/* Two parallel slanted lines rising to the right */}
    <line x1="36" y1="126" x2="146" y2="26" stroke="currentColor" strokeWidth="2.4" />
    <line x1="88" y1="148" x2="198" y2="48" stroke="currentColor" strokeWidth="2.4" />
    {/* Parallel arrows */}
    <polyline points="116,44 126,44 126,54" fill="none" stroke="currentColor" strokeWidth="2" />
    <polyline points="168,66 178,66 178,76" fill="none" stroke="currentColor" strokeWidth="2" />
    {/* Transversal going down-right */}
    <line x1="30" y1="74" x2="218" y2="108" stroke="currentColor" strokeWidth="2.3" />
    <g className="fill-current text-[13px] font-bold" textAnchor="middle">
      <text x="68" y="72">١٦٠°</text>
      <text x="103" y="83">ص</text>
      <text x="132" y="106">س</text>
    </g>
  </svg>
);

export const Q95_03CoordRectangle: React.FC = () => (
  <svg viewBox="0 0 280 205" className="w-full max-w-[270px] h-auto text-slate-800 dark:text-slate-100">
    {/* Y axis with top and bottom arrows */}
    <line x1="56" y1="18" x2="56" y2="188" stroke="currentColor" strokeWidth="2.1" />
    <polygon points="56,12 51,22 61,22" fill="currentColor" />
    <polygon points="56,194 51,184 61,184" fill="currentColor" />
    {/* X axis with left and right arrows */}
    <line x1="20" y1="164" x2="260" y2="164" stroke="currentColor" strokeWidth="2.1" />
    <polygon points="14,164 24,159 24,169" fill="currentColor" />
    <polygon points="266,164 256,159 256,169" fill="currentColor" />
    {/* Rectangle أ ب ج د resting on X axis */}
    <rect
      x="92"
      y="74"
      width="128"
      height="90"
      fill="rgba(6,182,212,0.06)"
      stroke="currentColor"
      strokeWidth="2.3"
      strokeLinejoin="round"
    />
    {/* Diagonals */}
    <line x1="92" y1="74" x2="220" y2="164" stroke="currentColor" strokeWidth="2" />
    <line x1="92" y1="164" x2="220" y2="74" stroke="currentColor" strokeWidth="2" />
    <circle cx="156" cy="119" r="3" fill="currentColor" />
    <g className="fill-current text-[13px] font-bold" textAnchor="middle">
      <text x="92" y="64">د</text>
      <text x="220" y="64">أ</text>
      <text x="92" y="182">ج</text>
      <text x="220" y="182">ب</text>
      <text x="156" y="102">(٥ ، ٣)</text>
    </g>
  </svg>
);

export const Q95_10ParallelIsoscelesBowtie: React.FC = () => (
  <svg viewBox="0 0 260 195" className="w-full max-w-[250px] h-auto text-slate-800 dark:text-slate-100">
    {/* Left vertical segment */}
    <line x1="48" y1="28" x2="48" y2="166" stroke="currentColor" strokeWidth="2.4" />
    <polyline points="43,104 48,95 53,104" fill="none" stroke="currentColor" strokeWidth="2" />
    {/* Right parallel vertical segment */}
    <line x1="208" y1="58" x2="208" y2="136" stroke="currentColor" strokeWidth="2.4" />
    <polyline points="203,104 208,95 213,104" fill="none" stroke="currentColor" strokeWidth="2" />
    {/* Crossing lines intersecting at (150.9, 97) */}
    <line x1="48" y1="28" x2="208" y2="136" stroke="currentColor" strokeWidth="2.3" />
    <line x1="48" y1="166" x2="208" y2="58" stroke="currentColor" strokeWidth="2.3" />
    {/* Double tick marks on both legs of right isosceles triangle */}
    <line x1="175" y1="72" x2="181" y2="83" stroke="currentColor" strokeWidth="1.9" />
    <line x1="181" y1="68" x2="187" y2="79" stroke="currentColor" strokeWidth="1.9" />
    <line x1="175" y1="122" x2="181" y2="111" stroke="currentColor" strokeWidth="1.9" />
    <line x1="181" y1="126" x2="187" y2="115" stroke="currentColor" strokeWidth="1.9" />
    <g className="fill-current text-[13px] font-bold" textAnchor="middle">
      <text x="64" y="68">س</text>
      <text x="148" y="80">١٠٠°</text>
    </g>
  </svg>
);

export const Q95_11CircleRightTriangleShaded: React.FC = () => (
  <svg viewBox="0 0 240 190" className="w-full max-w-[235px] h-auto text-slate-800 dark:text-slate-100">
    <defs>
      <mask id="q95-11-outside-circle">
        <rect x="0" y="0" width="240" height="190" fill="white" />
        <circle cx="116" cy="84" r="56" fill="black" />
      </mask>
    </defs>
    {/* Shaded triangle corners outside the circle */}
    <polygon
      points="116,84 32,154 176,156"
      fill="rgba(2,132,199,0.85)"
      mask="url(#q95-11-outside-circle)"
    />
    {/* Circle */}
    <circle cx="116" cy="84" r="56" fill="none" stroke="currentColor" strokeWidth="2.4" />
    {/* Right triangle with 90 deg at center (116, 84) */}
    <polygon
      points="116,84 32,154 176,156"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.3"
      strokeLinejoin="round"
    />
    {/* Filled right-angle square at center */}
    <polygon points="116,84 106,92.3 114.3,102.3 124.3,94" fill="currentColor" />
  </svg>
);

export const Q95_13RectTwoRightTriangles: React.FC = () => (
  <svg viewBox="0 0 250 205" className="w-full max-w-[245px] h-auto text-slate-800 dark:text-slate-100">
    {/* Rectangle د أ ب ج: د=(116, 78), أ=(190, 78), ب=(190, 174), ج=(116, 174) */}
    <rect
      x="116"
      y="78"
      width="74"
      height="96"
      fill="rgba(6,182,212,0.06)"
      stroke="currentColor"
      strokeWidth="2.3"
      strokeLinejoin="round"
    />
    {/* Top right triangle above د أ */}
    <polyline
      points="116,78 116,18 190,78"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.3"
      strokeLinejoin="round"
    />
    <polyline points="116,66 128,66 128,78" fill="none" stroke="currentColor" strokeWidth="1.8" />
    {/* Left right triangle sharing د ج */}
    <polyline
      points="116,78 42,174 116,174"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.3"
      strokeLinejoin="round"
    />
    {/* Equal tick marks on د أ and left triangle base */}
    <line x1="153" y1="71" x2="153" y2="85" stroke="currentColor" strokeWidth="2" />
    <line x1="79" y1="167" x2="79" y2="181" stroke="currentColor" strokeWidth="2" />
    <g className="fill-current text-[12px] font-bold" textAnchor="middle">
      <text x="129" y="45">٣٠°</text>
      <text x="167" y="42">٦ سم</text>
      <text x="64" y="122">٥ سم</text>
      <text x="106" y="76">د</text>
      <text x="200" y="76">أ</text>
      <text x="198" y="191">ب</text>
      <text x="116" y="191">ج</text>
    </g>
  </svg>
);

export const Q95_20IsoscelesSplitAngle: React.FC = () => (
  <svg viewBox="0 0 265 180" className="w-full max-w-[260px] h-auto text-slate-800 dark:text-slate-100">
    {/* Outer isosceles triangle */}
    <polygon
      points="132,30 30,148 234,148"
      fill="rgba(6,182,212,0.06)"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinejoin="round"
    />
    {/* Interior segment from apex (132, 30) to base (148, 148) */}
    <line x1="132" y1="30" x2="148" y2="148" stroke="currentColor" strokeWidth="2.3" />
    {/* Double tick marks on outer slanted sides */}
    <line x1="72" y1="84" x2="84" y2="95" stroke="currentColor" strokeWidth="1.9" />
    <line x1="78" y1="77" x2="90" y2="88" stroke="currentColor" strokeWidth="1.9" />
    <line x1="180" y1="95" x2="192" y2="84" stroke="currentColor" strokeWidth="1.9" />
    <line x1="174" y1="88" x2="186" y2="77" stroke="currentColor" strokeWidth="1.9" />
    {/* Single tick marks on interior segment and right base segment */}
    <line x1="132" y1="90" x2="148" y2="88" stroke="currentColor" strokeWidth="2" />
    <line x1="191" y1="140" x2="191" y2="156" stroke="currentColor" strokeWidth="2" />
    <g className="fill-current text-[13px] font-bold" textAnchor="middle">
      <text x="118" y="72">ع</text>
      <text x="198" y="139">٣٥°</text>
    </g>
  </svg>
);

export const Q95_21NestedRightTriangleArea: React.FC = () => (
  <svg viewBox="0 0 250 205" className="w-full max-w-[245px] h-auto text-slate-800 dark:text-slate-100">
    {/* Outer right triangle أ ب ج: أ=(196, 28), ب=(196, 168), ج=(36, 168) */}
    <polygon
      points="196,28 196,168 36,168"
      fill="rgba(6,182,212,0.05)"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinejoin="round"
    />
    {/* Inner right triangle أ د ب with د=(128.8, 117.6) */}
    <polyline
      points="196,28 128.8,117.6 196,168"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.3"
      strokeLinejoin="round"
    />
    {/* Filled right-angle square at ب */}
    <rect x="183" y="155" width="13" height="13" fill="currentColor" />
    {/* Filled right-angle square at د */}
    <polygon points="128.8,117.6 136.6,107.2 147,115 139.2,125.4" fill="currentColor" />
    <g className="fill-current text-[12px] font-bold" textAnchor="middle">
      <text x="196" y="19">أ</text>
      <text x="206" y="182">ب</text>
      <text x="24" y="173">ج</text>
      <text x="118" y="121">د</text>
      <text x="148" y="68">٤ سم</text>
      <text x="151" y="156">٣ سم</text>
      <text x="116" y="188">١٠ سم</text>
    </g>
  </svg>
);

export const Q95_27SimilarTrianglesSide: React.FC = () => (
  <svg viewBox="0 0 275 190" className="w-full max-w-[265px] h-auto text-slate-800 dark:text-slate-100">
    {/* Two adjacent triangles sharing أ ج: د=(46, 40), أ=(146, 52), ج=(66, 152), ب=(232, 152) */}
    <polygon
      points="46,40 146,52 232,152 66,152"
      fill="rgba(6,182,212,0.05)"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinejoin="round"
    />
    <line x1="146" y1="52" x2="66" y2="152" stroke="currentColor" strokeWidth="2.3" />
    <g className="fill-current text-[12px] font-bold" textAnchor="middle">
      <text x="38" y="32">د</text>
      <text x="148" y="42">أ</text>
      <text x="58" y="169">ج</text>
      <text x="242" y="160">ب</text>
      <text x="98" y="36">١٦ سم</text>
      <text x="121" y="108">٢٤ سم</text>
      <text x="205" y="96">٣٠ سم</text>
      <text x="150" y="171">٣٦ سم</text>
      <text x="61" y="62">س</text>
      <text x="146" y="75">س</text>
      <text x="206" y="143">ص</text>
    </g>
  </svg>
);

export const Q95_33SixCirclesInRectangle: React.FC = () => (
  <svg viewBox="0 0 260 180" className="w-full max-w-[250px] h-auto text-slate-800 dark:text-slate-100">
    <rect
      x="34"
      y="26"
      width="192"
      height="128"
      fill="rgba(6,182,212,0.05)"
      stroke="currentColor"
      strokeWidth="2.5"
    />
    {[58, 122].map((cy) =>
      [66, 130, 194].map((cx) => (
        <circle
          key={`${cx}-${cy}`}
          cx={cx}
          cy={cy}
          r="32"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
        />
      ))
    )}
  </svg>
);

export const Q95_48HexagonCircleSquare: React.FC = () => {
  const cx = 128;
  const cy = 100;
  const side = 82;
  const hexPts = Array.from({ length: 6 }, (_, i) => {
    const a = (i * Math.PI) / 3;
    return `${(cx + side * Math.cos(a)).toFixed(1)},${(cy + side * Math.sin(a)).toFixed(1)}`;
  }).join(' ');
  const r = (side * Math.sqrt(3)) / 2;
  const halfSq = r / Math.SQRT2;

  return (
    <svg viewBox="0 0 265 200" className="w-full max-w-[255px] h-auto text-slate-800 dark:text-slate-100">
      <polygon
        points={hexPts}
        fill="rgba(6,182,212,0.05)"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <circle cx={cx} cy={cy} r={r} fill="none" stroke="currentColor" strokeWidth="2.2" />
      <rect
        x={cx - halfSq}
        y={cy - halfSq}
        width={halfSq * 2}
        height={halfSq * 2}
        fill="rgba(16,185,129,0.06)"
        stroke="currentColor"
        strokeWidth="2.2"
      />
      <text x="210" y="148" textAnchor="middle" className="fill-current text-[13px] font-bold">
        ٤ سم
      </text>
    </svg>
  );
};

export const Q94_06TwoPetalsRect: React.FC = () => (
  <svg viewBox="0 0 280 155" className="w-full max-w-[270px] h-auto text-slate-800 dark:text-slate-100">
    <defs>
      <pattern id="q94-06-hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(14)">
        <line x1="0" y1="0" x2="0" y2="7" stroke="#dc2626" strokeWidth="1.6" strokeOpacity="0.72" />
      </pattern>
    </defs>
    {/* Left petal */}
    <path
      d="M 28 26 A 100 100 0 0 1 128 126 A 100 100 0 0 1 28 26 Z"
      fill="url(#q94-06-hatch)"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinejoin="round"
    />
    {/* Right petal */}
    <path
      d="M 128 126 A 100 100 0 0 1 228 26 A 100 100 0 0 1 128 126 Z"
      fill="url(#q94-06-hatch)"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinejoin="round"
    />
    {/* Outer rectangle */}
    <rect x="28" y="26" width="200" height="100" fill="none" stroke="currentColor" strokeWidth="2.5" />
    <text x="252" y="80" textAnchor="middle" className="fill-current text-[13px] font-bold">
      ٥ سم
    </text>
  </svg>
);

export const Q94_12CircleThreeQuartersShaded: React.FC = () => (
  <svg viewBox="0 0 220 200" className="w-full max-w-[215px] h-auto text-slate-800 dark:text-slate-100">
    {/* Shaded 270 deg sector (leaving top-right 90 deg unshaded) */}
    <path
      d="M 110 100 L 182 100 A 72 72 0 1 1 110 28 Z"
      fill="#dc2626"
      fillOpacity="0.88"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinejoin="round"
    />
    {/* Full circle outline */}
    <circle cx="110" cy="100" r="72" fill="none" stroke="currentColor" strokeWidth="2.4" />
    {/* Right-angle mark inside unshaded quadrant */}
    <polyline points="110,84 126,84 126,100" fill="none" stroke="currentColor" strokeWidth="1.9" />
  </svg>
);

export const Q94_16SquareShadedQuad: React.FC = () => (
  <svg viewBox="0 0 230 195" className="w-full max-w-[220px] h-auto text-slate-800 dark:text-slate-100">
    <rect x="54" y="34" width="120" height="120" fill="none" stroke="currentColor" strokeWidth="2.5" />
    {/* Shaded red quad: top-left (54,34) -> top-mid (114,34) -> bottom-right (174,154) -> left-mid (54,94) */}
    <polygon
      points="54,34 114,34 174,154 54,94"
      fill="#dc2626"
      fillOpacity="0.86"
      stroke="currentColor"
      strokeWidth="2.3"
      strokeLinejoin="round"
    />
    <g className="fill-current text-[13px] font-bold" textAnchor="middle">
      <text x="84" y="24">١</text>
      <text x="144" y="24">١</text>
      <text x="41" y="68">١</text>
      <text x="41" y="128">١</text>
      <text x="114" y="176">٢</text>
      <text x="188" y="98">٢</text>
    </g>
  </svg>
);

export const Q94_17TopViewCubes: React.FC = () => {
  const cube = (ox: number, oy: number) => {
    const w = 24;
    const h = 24;
    const dx = 12;
    const dy = -10;
    return (
      <g key={`${ox}-${oy}`}>
        {/* Top face */}
        <polygon
          points={`${ox},${oy} ${ox + dx},${oy + dy} ${ox + w + dx},${oy + dy} ${ox + w},${oy}`}
          fill="rgba(226,232,240,0.9)"
          stroke="#0f172a"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        {/* Right face */}
        <polygon
          points={`${ox + w},${oy} ${ox + w + dx},${oy + dy} ${ox + w + dx},${oy + h + dy} ${ox + w},${oy + h}`}
          fill="rgba(148,163,184,0.65)"
          stroke="#0f172a"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        {/* Front face */}
        <rect
          x={ox}
          y={oy}
          width={w}
          height={h}
          fill="rgba(248,250,252,0.95)"
          stroke="#0f172a"
          strokeWidth="1.8"
        />
      </g>
    );
  };

  const renderGrid = (ox: number, oy: number, cells: Array<[number, number]>, label: string) => {
    const s = 14;
    return (
      <g key={label}>
        <text x={ox + 21} y={oy - 6} textAnchor="middle" className="fill-current text-[11px] font-extrabold">
          ({label})
        </text>
        {cells.map(([r, c]) => (
          <rect
            key={`${r}-${c}`}
            x={ox + c * s}
            y={oy + r * s}
            width={s}
            height={s}
            fill="rgba(248,250,252,0.9)"
            stroke="#0f172a"
            strokeWidth="1.7"
          />
        ))}
      </g>
    );
  };

  return (
    <svg viewBox="0 0 320 185" className="w-full max-w-[320px] h-auto text-slate-800 dark:text-slate-100">
      {/* 3D L-shaped 5 cubes (back-to-front painter order) */}
      {cube(126, 28)}
      {cube(150, 28)}
      {cube(174, 28)}
      {cube(114, 38)}
      {cube(102, 48)}
      {/* Divider */}
      <line x1="20" y1="92" x2="300" y2="92" stroke="currentColor" strokeOpacity="0.18" strokeWidth="1.2" />
      {/* 4 top-view choices in RTL order: أ (rightmost), ب, ج, د (leftmost) */}
      {renderGrid(248, 114, [[0, 0], [0, 1], [0, 2], [1, 0], [1, 1]], 'أ')}
      {renderGrid(174, 114, [[0, 0], [0, 1], [0, 2], [1, 0]], 'ب')}
      {renderGrid(100, 114, [[0, 0], [0, 1], [0, 2], [1, 0], [2, 0]], 'ج')}
      {renderGrid(26, 114, [[0, 2], [1, 2], [2, 0], [2, 1], [2, 2]], 'د')}
    </svg>
  );
};

export const Q94_37RightTriangleDoubleSum: React.FC = () => (
  <svg viewBox="0 0 245 185" className="w-full max-w-[235px] h-auto text-slate-800 dark:text-slate-100">
    <polygon
      points="48,30 48,154 204,154"
      fill="rgba(6,182,212,0.06)"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
    <rect x="48" y="140" width="14" height="14" fill="currentColor" />
    <g className="fill-current text-[14px] font-bold" textAnchor="middle">
      <text x="64" y="65">ص</text>
      <text x="168" y="146">س</text>
    </g>
  </svg>
);

export const Q94_44TwoPathsRightTriangle: React.FC = () => (
  <svg viewBox="0 0 250 195" className="w-full max-w-[245px] h-auto text-slate-800 dark:text-slate-100">
    <polygon
      points="56,30 56,140 198,140"
      fill="rgba(6,182,212,0.05)"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinejoin="round"
    />
    <polyline points="56,126 70,126 70,140" fill="none" stroke="currentColor" strokeWidth="1.9" />
    {/* Midpoint tick mark at ج=(127, 140) */}
    <line x1="127" y1="132" x2="127" y2="148" stroke="currentColor" strokeWidth="2.2" />
    {/* Leftward arrow (الأول) */}
    <line x1="120" y1="166" x2="58" y2="166" stroke="currentColor" strokeWidth="1.8" />
    <polygon points="54,166 63,161 63,171" fill="currentColor" />
    {/* Rightward arrow (الثاني) */}
    <line x1="134" y1="166" x2="196" y2="166" stroke="currentColor" strokeWidth="1.8" />
    <polygon points="200,166 191,161 191,171" fill="currentColor" />
    <g className="fill-current text-[12px] font-bold" textAnchor="middle">
      <text x="56" y="21">أ</text>
      <text x="42" y="144">ب</text>
      <text x="127" y="160">ج</text>
      <text x="208" y="144">د</text>
      <text x="38" y="90">٦</text>
      <text x="138" y="80">١٠</text>
      <text x="89" y="184">الأول</text>
      <text x="165" y="184">الثاني</text>
    </g>
  </svg>
);

export const Q94_45ShadedGridChoices: React.FC = () => {
  const renderChoiceGrid = (ox: number, oy: number, label: string, shaded: Array<[number, number]>) => {
    const shadedSet = new Set(shaded.map(([r, c]) => `${r}-${c}`));
    const s = 18;
    return (
      <g key={label}>
        <text x={ox + 110} y={oy + 23} textAnchor="middle" className="fill-current text-[13px] font-extrabold">
          ({label})
        </text>
        {[0, 1].map((r) =>
          [0, 1, 2, 3, 4].map((c) => (
            <rect
              key={`${r}-${c}`}
              x={ox + c * s}
              y={oy + r * s}
              width={s}
              height={s}
              fill={shadedSet.has(`${r}-${c}`) ? '#dc2626' : 'rgba(255,255,255,0.9)'}
              stroke="#0f172a"
              strokeWidth="1.8"
            />
          ))
        )}
      </g>
    );
  };

  return (
    <svg viewBox="0 0 320 132" className="w-full max-w-[320px] h-auto text-slate-800 dark:text-slate-100">
      {/* Top row: أ on right, ب on left */}
      {renderChoiceGrid(176, 16, 'أ', [[0, 4], [1, 0]])}
      {renderChoiceGrid(18, 16, 'ب', [[0, 2], [0, 4], [1, 1]])}
      {/* Bottom row: ج on right, د on left */}
      {renderChoiceGrid(176, 74, 'ج', [[0, 1], [0, 4], [1, 0], [1, 3]])}
      {renderChoiceGrid(18, 74, 'د', [[0, 0], [1, 0], [0, 3], [1, 3], [0, 4], [1, 4]])}
    </svg>
  );
};

export const Q94_46SquareTriangleAngle: React.FC = () => (
  <svg viewBox="0 0 230 195" className="w-full max-w-[220px] h-auto text-slate-800 dark:text-slate-100">
    <rect x="45" y="28" width="140" height="140" fill="rgba(6,182,212,0.05)" stroke="currentColor" strokeWidth="2.5" />
    {/* Triangle inside square from (45, 78) to (185, 28) and (185, 168) */}
    <polyline points="185,28 45,78 185,168" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinejoin="round" />
    <g className="fill-current text-[13px] font-bold" textAnchor="middle">
      <text x="134" y="43">٢٠°</text>
      <text x="168" y="138">٦٠°</text>
      <text x="72" y="83">س</text>
    </g>
  </svg>
);

export const Q94_47ParallelogramAltitudesAngle: React.FC = () => (
  <svg viewBox="0 0 245 185" className="w-full max-w-[235px] h-auto text-slate-800 dark:text-slate-100">
    {/* Parallelogram slanted right: TL=(66,32), TR=(206,32), BR=(176,152), BL=(36,152) */}
    <polygon
      points="66,32 206,32 176,152 36,152"
      fill="rgba(6,182,212,0.05)"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinejoin="round"
    />
    {/* Vertical altitude from TL (66,32) to bottom (66,152) */}
    <line x1="66" y1="32" x2="66" y2="152" stroke="currentColor" strokeWidth="2.2" />
    <rect x="55" y="141" width="11" height="11" fill="currentColor" />
    {/* Altitude from TL (66,32) perpendicular to right edge at (197.8, 64.9) */}
    <line x1="66" y1="32" x2="197.8" y2="64.9" stroke="currentColor" strokeWidth="2.2" />
    <polygon points="197.8,64.9 188,62.5 190.5,52.7 200.2,55.1" fill="currentColor" />
    <g className="fill-current text-[13px] font-bold" textAnchor="middle">
      <text x="80" y="54">س</text>
      <text x="184" y="48">٧٠°</text>
    </g>
  </svg>
);
