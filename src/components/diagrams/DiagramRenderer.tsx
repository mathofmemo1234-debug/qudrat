import React, { useRef, useState } from 'react';
import { Download, Maximize2, X } from 'lucide-react';
import { DiagramId } from '../../types/qudrat';
import { toArabicDigits } from '../../utils/arabicNumbers';
import {
  Q25PentagonAngles,
  Q28QuadAngles,
  Q30ThreePentagons,
  Q39SquareDiagonal,
  Q41ShadedCircle,
  Q42InscribedCircle,
  Q48CircleChord,
  Q99_14SteppedPerimeter,
  Q99_18RectAngle,
  Q99_20CoordTriangle,
  Q99_37RectTwoQuarterCircles,
  Q99_44FiveRectangles,
  Q99_46StackedCubes,
  Q99_48Cuboid,
} from './GeometryDiagrams';
import {
  Q02SavingsBar,
  Q07MajorsPie,
  Q10PlantLine,
  Q13VitaminTable,
  Q17RegionsBar,
  Q19StudentsScatter,
  Q21ExpensesPie,
  Q24MessagesLine,
  Q37WeatherPie,
  Q46SportsPie,
  Q47ProfitPie,
  Q99_01SeasonsPie,
  Q99_19SmokingTable,
} from './ChartDiagrams';

export interface DiagramEntry {
  id: DiagramId;
  title: string;
  kind: 'geometry' | 'chart' | 'table';
  questionNumbers: number[];
  component: React.FC;
}

export const DIAGRAM_REGISTRY: Record<string, DiagramEntry> = {
  q02_savings_bar: {
    id: 'q02_savings_bar',
    title: 'الأعمدة البيانية لمدخرات الطلاب',
    kind: 'chart',
    questionNumbers: [2, 3],
    component: Q02SavingsBar,
  },
  q07_majors_pie: {
    id: 'q07_majors_pie',
    title: 'القطاعات الدائرية لرغبات التخصص',
    kind: 'chart',
    questionNumbers: [7],
    component: Q07MajorsPie,
  },
  q10_plant_line: {
    id: 'q10_plant_line',
    title: 'منحنى نمو النبتة خلال ٧ أيام',
    kind: 'chart',
    questionNumbers: [10],
    component: Q10PlantLine,
  },
  q13_vitamin_table: {
    id: 'q13_vitamin_table',
    title: 'جدول نسبة فيتامين ج في الفواكه',
    kind: 'table',
    questionNumbers: [13, 14],
    component: Q13VitaminTable,
  },
  q17_regions_bar: {
    id: 'q17_regions_bar',
    title: 'أعمدة المناطق السعودية (مكة - نجران)',
    kind: 'chart',
    questionNumbers: [17, 18],
    component: Q17RegionsBar,
  },
  q19_students_scatter: {
    id: 'q19_students_scatter',
    title: 'التمثيل بالنقاط لدرجات الطلاب في الاختبارين',
    kind: 'chart',
    questionNumbers: [19, 20],
    component: Q19StudentsScatter,
  },
  q21_expenses_pie: {
    id: 'q21_expenses_pie',
    title: 'القطاعات الدائرية لمصاريف أحمد الشهرية',
    kind: 'chart',
    questionNumbers: [21],
    component: Q21ExpensesPie,
  },
  q24_messages_line: {
    id: 'q24_messages_line',
    title: 'منحنى عدد الرسائل المرسلة (١٤٢٦ - ١٤٣٠)',
    kind: 'chart',
    questionNumbers: [24],
    component: Q24MessagesLine,
  },
  q25_pentagon_angles: {
    id: 'q25_pentagon_angles',
    title: 'زوايا الشكل الخماسي المقسّم',
    kind: 'geometry',
    questionNumbers: [25],
    component: Q25PentagonAngles,
  },
  q28_quad_angles: {
    id: 'q28_quad_angles',
    title: 'زوايا الشكل الرباعي (٩٧°، ٩٨°، س، ص)',
    kind: 'geometry',
    questionNumbers: [28],
    component: Q28QuadAngles,
  },
  q30_three_pentagons: {
    id: 'q30_three_pentagons',
    title: 'ثلاثة أشكال خماسية منتظمة متلاصقة',
    kind: 'geometry',
    questionNumbers: [30],
    component: Q30ThreePentagons,
  },
  q37_weather_pie: {
    id: 'q37_weather_pie',
    title: 'القطاعات الدائرية لحالات الطقس في فبراير',
    kind: 'chart',
    questionNumbers: [37, 38],
    component: Q37WeatherPie,
  },
  q39_square_diagonal: {
    id: 'q39_square_diagonal',
    title: 'مربع قطره √٨',
    kind: 'geometry',
    questionNumbers: [39],
    component: Q39SquareDiagonal,
  },
  q41_shaded_circle: {
    id: 'q41_shaded_circle',
    title: 'الدائرة المظللة ومثلثها القائم المتطابق الضلعين',
    kind: 'geometry',
    questionNumbers: [41],
    component: Q41ShadedCircle,
  },
  q42_inscribed_circle: {
    id: 'q42_inscribed_circle',
    title: 'مثلث متطابق الأضلاع بداخله دائرة نصف قطرها ٤ سم',
    kind: 'geometry',
    questionNumbers: [42],
    component: Q42InscribedCircle,
  },
  q46_sports_pie: {
    id: 'q46_sports_pie',
    title: 'القطاعات الدائرية لأنواع الرياضة',
    kind: 'chart',
    questionNumbers: [46],
    component: Q46SportsPie,
  },
  q47_profit_pie: {
    id: 'q47_profit_pie',
    title: 'القطاعات الدائرية لربح متجر خلال الأسبوع',
    kind: 'chart',
    questionNumbers: [47],
    component: Q47ProfitPie,
  },
  q48_circle_chord: {
    id: 'q48_circle_chord',
    title: 'دائرة قطرها أ ب ونصف قطرها العمودي م ج',
    kind: 'geometry',
    questionNumbers: [48],
    component: Q48CircleChord,
  },
  q99_01_seasons_pie: {
    id: 'q99_01_seasons_pie',
    title: 'القطاعات الدائرية لفصول السنة',
    kind: 'chart',
    questionNumbers: [1],
    component: Q99_01SeasonsPie,
  },
  q99_14_stepped_perimeter: {
    id: 'q99_14_stepped_perimeter',
    title: 'المضلع المدرج (١٢ سم × ٩ سم)',
    kind: 'geometry',
    questionNumbers: [14],
    component: Q99_14SteppedPerimeter,
  },
  q99_18_rect_angle: {
    id: 'q99_18_rect_angle',
    title: 'زوايا داخل مستطيل (٧٠°، ٧٥°، س)',
    kind: 'geometry',
    questionNumbers: [18],
    component: Q99_18RectAngle,
  },
  q99_19_smoking_table: {
    id: 'q99_19_smoking_table',
    title: 'جدول المقلعين عن التدخين الشهري',
    kind: 'table',
    questionNumbers: [19],
    component: Q99_19SmokingTable,
  },
  q99_20_coord_triangle: {
    id: 'q99_20_coord_triangle',
    title: 'مثلث أ و ن على المحاور الإحداثية',
    kind: 'geometry',
    questionNumbers: [20],
    component: Q99_20CoordTriangle,
  },
  q99_37_rect_two_quarter_circles: {
    id: 'q99_37_rect_two_quarter_circles',
    title: 'ربعا دائرتين متماسّين داخل مستطيل',
    kind: 'geometry',
    questionNumbers: [37],
    component: Q99_37RectTwoQuarterCircles,
  },
  q99_44_five_rectangles: {
    id: 'q99_44_five_rectangles',
    title: 'شريط مقسّم إلى ٥ مستطيلات متجاورة',
    kind: 'geometry',
    questionNumbers: [44],
    component: Q99_44FiveRectangles,
  },
  q99_46_stacked_cubes: {
    id: 'q99_46_stacked_cubes',
    title: 'مجسم مكعبات متراصّة في ٣ طبقات',
    kind: 'geometry',
    questionNumbers: [46],
    component: Q99_46StackedCubes,
  },
  q99_48_cuboid: {
    id: 'q99_48_cuboid',
    title: 'متوازي مستطيلات أبعاده (س+٢ ، س ، ٣)',
    kind: 'geometry',
    questionNumbers: [48],
    component: Q99_48Cuboid,
  },
};

interface DiagramRendererProps {
  diagramId: DiagramId;
  compact?: boolean;
  showTools?: boolean;
}

export const DiagramRenderer: React.FC<DiagramRendererProps> = ({
  diagramId,
  compact = false,
  showTools = true,
}) => {
  const [zoomed, setZoomed] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const entry = DIAGRAM_REGISTRY[diagramId];

  if (!entry) {
    return (
      <div className="p-4 rounded-xl border border-dashed border-slate-500/40 text-xs text-slate-400">
        رسم غير معرّف: {diagramId}
      </div>
    );
  }

  const DiagramComp = entry.component;

  const handleDownloadSvg = () => {
    const svg = containerRef.current?.querySelector('svg');
    if (!svg) return;
    const clone = svg.cloneNode(true) as SVGSVGElement;
    clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
    // Set explicit neutral color for standalone SVG readability
    clone.style.color = '#0f172a';
    clone.style.background = '#ffffff';
    const blob = new Blob([clone.outerHTML], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${diagramId}.svg`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <>
      <div
        ref={containerRef}
        className={`relative flex flex-col items-center justify-center rounded-2xl border border-slate-200 dark:border-slate-700/70 bg-slate-50/90 dark:bg-slate-900/70 ${
          compact ? 'p-3' : 'p-4'
        }`}
      >
        <div className="w-full flex items-center justify-between gap-2 mb-2">
          <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
            {entry.title}
          </span>
          {showTools && (
            <div className="flex items-center gap-1">
              {entry.kind !== 'table' && (
                <button
                  type="button"
                  onClick={handleDownloadSvg}
                  title="تنزيل SVG نقي"
                  className="p-1.5 rounded-lg text-slate-500 hover:text-cyan-500 hover:bg-cyan-500/10 transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                </button>
              )}
              <button
                type="button"
                onClick={() => setZoomed(true)}
                title="تكبير الرسم"
                className="p-1.5 rounded-lg text-slate-500 hover:text-cyan-500 hover:bg-cyan-500/10 transition-colors"
              >
                <Maximize2 className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
        <div className="w-full flex items-center justify-center">
          <DiagramComp />
        </div>
      </div>

      {zoomed && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4"
          onClick={() => setZoomed(false)}
        >
          <div
            className="w-full max-w-xl rounded-3xl border border-slate-700 bg-white dark:bg-slate-900 p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <h4 className="font-bold text-slate-900 dark:text-white">{entry.title}</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  مرتبط بالأسئلة: {entry.questionNumbers.map((n) => toArabicDigits(n)).join('، ')}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setZoomed(false)}
                className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-rose-500/15 hover:text-rose-500"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex items-center justify-center py-4">
              <div className="w-full max-w-md flex justify-center">
                <DiagramComp />
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
