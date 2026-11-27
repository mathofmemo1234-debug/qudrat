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
