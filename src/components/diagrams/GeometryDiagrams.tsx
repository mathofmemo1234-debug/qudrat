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
