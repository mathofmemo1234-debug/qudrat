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
  Q98_16ParallelBowtie,
  Q98_23RectangleHeight,
  Q98_24RectShadedQuad,
  Q98_27CircleTangentAngle,
  Q98_33TriangleExterior,
  Q98_40TwoRightTriangles,
  Q98_43SquareFourQuarters,
  Q97_06TrapezoidTriangleAngles,
  Q97_09SupplementaryRay,
  Q97_10SquareTriangleArea,
  Q97_11IntersectingLines,
  Q97_16EquilateralParallelLines,
  Q97_17CircleInscribedSquare,
  Q97_22StackedRightTriangles,
  Q97_23QuadExteriorAngles,
  Q97_30HexagonSymmetry,
  Q97_31SquareFourQuarters,
  Q97_44CircleRectangleRadius,
  Q97_47CircleChordsAngle,
  Q97_48ParallelInteriorAngles,
  Q96_08NestedRightTriangles,
  Q96_17CircleTangentInscribed,
  Q96_22SquareCircleSquare,
  Q96_23RectShadedTriangle,
  Q96_24IsoscelesParallelAngles,
  Q96_25FourSemicirclesPerimeter,
  Q96_26SquareShadedRightTriangle,
  Q96_39CircleSectorShaded,
  Q96_44ParallelogramPerimeter,
  Q96_48ParallelAnglesSum,
  Q95_03CoordRectangle,
  Q95_10ParallelIsoscelesBowtie,
  Q95_11CircleRightTriangleShaded,
  Q95_13RectTwoRightTriangles,
  Q95_20IsoscelesSplitAngle,
  Q95_21NestedRightTriangleArea,
  Q95_27SimilarTrianglesSide,
  Q95_33SixCirclesInRectangle,
  Q95_48HexagonCircleSquare,
  Q94_06TwoPetalsRect,
  Q94_12CircleThreeQuartersShaded,
  Q94_16SquareShadedQuad,
  Q94_17TopViewCubes,
  Q94_37RightTriangleDoubleSum,
  Q94_44TwoPathsRightTriangle,
  Q94_45ShadedGridChoices,
  Q94_46SquareTriangleAngle,
  Q94_47ParallelogramAltitudesAngle,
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
  Q98_05AppsGroupedBar,
  Q98_13YearsBar,
  Q98_14CarsFlowBar,
  Q98_15PeriodsPie,
  Q98_20AwardsTable,
  Q98_22UnknownSectorPie,
  Q98_26SectorsDiffPie,
  Q98_28DatesSugarTable,
  Q98_31IoTable,
  Q98_39GrowthBar,
  Q98_44DaysBar,
  Q97_05CarsSpeedBar,
  Q97_07MonthsVisitorsBar,
  Q97_15FruitsSurveyBar,
  Q97_20CamelsTable,
  Q97_25DevicesLine,
  Q97_41DonorsTable,
  Q96_01ReadingPagesBar,
  Q96_07RestaurantVisitorsTable,
  Q96_10GraduatesTable,
  Q96_11LitersHourlyLine,
  Q96_13CompanyProfitsBar,
  Q96_29FuelPricesTable,
  Q95_08WalkingMinutesTable,
  Q95_29StudentGradesBar,
  Q95_42SectorThirdPie,
  Q94_03BloodDonorsBar,
  Q94_13EmployeeSalariesTable,
  Q94_24CollegeStudentsPie,
  Q94_33CumulativeGradesTable,
  Q94_36CountriesTable,
  Q94_41StudentsStagesPie,
} from './ChartDiagrams';
import {
  FdWordComparisonDiagram,
  FdNumberPatternShapes,
  FdTreesIntervals,
  FdFractionCrossCompare,
  FdTripleCrossProp,
  FdMotionTriangle,
  FdAnglesBasics,
  FdCyclicInscribedAngles,
  FdClockAngle,
  FdParallelTransversalM,
  FdPythagorasSpecialTriangles,
  FdRectSquareProps,
  FdRhombusParallelogramTrapezoid,
  FdMidpointShadedAreas,
  FdShapesInCircle,
  FdTangentCirclesRosette,
  FdSolidsPrismCubeCylinder,
  FdProbabilitySampleSpace,
} from './FoundationDiagrams';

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
  q98_05_apps_grouped_bar: {
    id: 'q98_05_apps_grouped_bar',
    title: 'أعمدة استخدام التطبيقات (إناث وذكور)',
    kind: 'chart',
    questionNumbers: [5],
    component: Q98_05AppsGroupedBar,
  },
  q98_13_years_bar: {
    id: 'q98_13_years_bar',
    title: 'أعمدة التغير السنوي (٢٠١١ - ٢٠١٤)',
    kind: 'chart',
    questionNumbers: [13],
    component: Q98_13YearsBar,
  },
  q98_14_cars_flow_bar: {
    id: 'q98_14_cars_flow_bar',
    title: 'معدل انسياب السيارات خلال الأسبوع',
    kind: 'chart',
    questionNumbers: [14],
    component: Q98_14CarsFlowBar,
  },
  q98_15_periods_pie: {
    id: 'q98_15_periods_pie',
    title: 'القطاعات الدائرية للفترات الثلاث',
    kind: 'chart',
    questionNumbers: [15],
    component: Q98_15PeriodsPie,
  },
  q98_16_parallel_bowtie: {
    id: 'q98_16_parallel_bowtie',
    title: 'مستقيمان متوازيان وتقاطع قطري (٤٠°، ٨٠°، س)',
    kind: 'geometry',
    questionNumbers: [16],
    component: Q98_16ParallelBowtie,
  },
  q98_20_awards_table: {
    id: 'q98_20_awards_table',
    title: 'جدول عدد الجوائز السنوي (١٣٢٩ - ١٣٣٥)',
    kind: 'table',
    questionNumbers: [20, 21],
    component: Q98_20AwardsTable,
  },
  q98_22_unknown_sector_pie: {
    id: 'q98_22_unknown_sector_pie',
    title: 'القطاعات الدائرية بالزوايا (٦٠°، ٤٥°، ٣٠°، ؟؟)',
    kind: 'chart',
    questionNumbers: [22],
    component: Q98_22UnknownSectorPie,
  },
  q98_23_rectangle_height: {
    id: 'q98_23_rectangle_height',
    title: 'مستطيل أحد أبعاده ١٠ سم',
    kind: 'geometry',
    questionNumbers: [23],
    component: Q98_23RectangleHeight,
  },
  q98_24_rect_shaded_quad: {
    id: 'q98_24_rect_shaded_quad',
    title: 'مستطيل (٦ سم × ١٠ سم) ومثلث مقطوع ٤ سم',
    kind: 'geometry',
    questionNumbers: [24],
    component: Q98_24RectShadedQuad,
  },
  q98_26_sectors_diff_pie: {
    id: 'q98_26_sectors_diff_pie',
    title: 'القطاعات الدائرية: القطاع (١) ١٤٪ والقطاع (٢) ٣٠٪',
    kind: 'chart',
    questionNumbers: [26],
    component: Q98_26SectorsDiffPie,
  },
  q98_27_circle_tangent_angle: {
    id: 'q98_27_circle_tangent_angle',
    title: 'المماس أ ب للدائرة والزاوية س',
    kind: 'geometry',
    questionNumbers: [27],
    component: Q98_27CircleTangentAngle,
  },
  q98_28_dates_sugar_table: {
    id: 'q98_28_dates_sugar_table',
    title: 'جدول نسبة السكر في أنواع التمور',
    kind: 'table',
    questionNumbers: [28, 29],
    component: Q98_28DatesSugarTable,
  },
  q98_31_io_table: {
    id: 'q98_31_io_table',
    title: 'جدول المدخلات والمخرجات',
    kind: 'table',
    questionNumbers: [31],
    component: Q98_31IoTable,
  },
  q98_33_triangle_exterior: {
    id: 'q98_33_triangle_exterior',
    title: 'مثلث (٦٠°، ٥٨°، ع) وإيجاد الزاوية ك',
    kind: 'geometry',
    questionNumbers: [33],
    component: Q98_33TriangleExterior,
  },
  q98_39_growth_bar: {
    id: 'q98_39_growth_bar',
    title: 'أعمدة النمو السنوي (٢٠٠٩ - ٢٠١٢)',
    kind: 'chart',
    questionNumbers: [39],
    component: Q98_39GrowthBar,
  },
  q98_40_two_right_triangles: {
    id: 'q98_40_two_right_triangles',
    title: 'مثلثان قائمان أ ب د و ب ج د',
    kind: 'geometry',
    questionNumbers: [40],
    component: Q98_40TwoRightTriangles,
  },
  q98_43_square_four_quarters: {
    id: 'q98_43_square_four_quarters',
    title: 'مربع ضلعه ٤ وبداخله ٤ أرباع دوائر',
    kind: 'geometry',
    questionNumbers: [43],
    component: Q98_43SquareFourQuarters,
  },
  q98_44_days_bar: {
    id: 'q98_44_days_bar',
    title: 'أعمدة الأيام (السبت - الخميس)',
    kind: 'chart',
    questionNumbers: [44],
    component: Q98_44DaysBar,
  },
  q97_05_cars_speed_bar: {
    id: 'q97_05_cars_speed_bar',
    title: 'أعمدة سرعة السيارات وعددها',
    kind: 'chart',
    questionNumbers: [5],
    component: Q97_05CarsSpeedBar,
  },
  q97_06_trapezoid_triangle_angles: {
    id: 'q97_06_trapezoid_triangle_angles',
    title: 'مثلث متقاطع مع شبه منحرف (٨٠°، ٦٠°، س)',
    kind: 'geometry',
    questionNumbers: [6],
    component: Q97_06TrapezoidTriangleAngles,
  },
  q97_07_months_visitors_bar: {
    id: 'q97_07_months_visitors_bar',
    title: 'أعمدة أعداد الرجال والنساء والأطفال خلال ٥ أشهر',
    kind: 'chart',
    questionNumbers: [7],
    component: Q97_07MonthsVisitorsBar,
  },
  q97_09_supplementary_ray: {
    id: 'q97_09_supplementary_ray',
    title: 'زاويتان متكاملتان على خط مستقيم (س، ص)',
    kind: 'geometry',
    questionNumbers: [9],
    component: Q97_09SupplementaryRay,
  },
  q97_10_square_triangle_area: {
    id: 'q97_10_square_triangle_area',
    title: 'مربع ضلعه ١٠ سم وبداخله المثلث القائم ق ب ع',
    kind: 'geometry',
    questionNumbers: [10],
    component: Q97_10SquareTriangleArea,
  },
  q97_11_intersecting_lines: {
    id: 'q97_11_intersecting_lines',
    title: 'مستقيمان متقاطعان (٣٠°، ١٥س+٧٥، ٣ص)',
    kind: 'geometry',
    questionNumbers: [11],
    component: Q97_11IntersectingLines,
  },
  q97_15_fruits_survey_bar: {
    id: 'q97_15_fruits_survey_bar',
    title: 'أعمدة استطلاع الفاكهة المفضلة لـ ٢٠٠ طالب',
    kind: 'chart',
    questionNumbers: [15],
    component: Q97_15FruitsSurveyBar,
  },
  q97_16_equilateral_parallel_lines: {
    id: 'q97_16_equilateral_parallel_lines',
    title: 'مثلث متطابق الأضلاع ومستقيمان متوازيان',
    kind: 'geometry',
    questionNumbers: [16],
    component: Q97_16EquilateralParallelLines,
  },
  q97_17_circle_inscribed_square: {
    id: 'q97_17_circle_inscribed_square',
    title: 'مربع وبداخله دائرة نصف قطرها ٥ سم',
    kind: 'geometry',
    questionNumbers: [17],
    component: Q97_17CircleInscribedSquare,
  },
  q97_20_camels_table: {
    id: 'q97_20_camels_table',
    title: 'جدول أعداد الإبل بالملايين في ٤ دول عربية',
    kind: 'table',
    questionNumbers: [20, 21],
    component: Q97_20CamelsTable,
  },
  q97_22_stacked_right_triangles: {
    id: 'q97_22_stacked_right_triangles',
    title: 'زاوية ٦٠° وقائمة و ٣س على خط رأسي',
    kind: 'geometry',
    questionNumbers: [22],
    component: Q97_22StackedRightTriangles,
  },
  q97_23_quad_exterior_angles: {
    id: 'q97_23_quad_exterior_angles',
    title: 'شكل رباعي (١٠٠°، ٩٥°) وزاويتان خارجتان (س، ص)',
    kind: 'geometry',
    questionNumbers: [23],
    component: Q97_23QuadExteriorAngles,
  },
  q97_25_devices_line: {
    id: 'q97_25_devices_line',
    title: 'منحنى الجوالات وأجهزة الكمبيوتر خلال ١٠ سنوات',
    kind: 'chart',
    questionNumbers: [25],
    component: Q97_25DevicesLine,
  },
  q97_30_hexagon_symmetry: {
    id: 'q97_30_hexagon_symmetry',
    title: 'شكل سداسي متماثل حول المستقيم ل',
    kind: 'geometry',
    questionNumbers: [30],
    component: Q97_30HexagonSymmetry,
  },
  q97_31_square_four_quarters: {
    id: 'q97_31_square_four_quarters',
    title: 'مربع ضلعه ٦ وبداخله ٤ أرباع دوائر',
    kind: 'geometry',
    questionNumbers: [31],
    component: Q97_31SquareFourQuarters,
  },
  q97_41_donors_table: {
    id: 'q97_41_donors_table',
    title: 'جدول المبالغ وعدد المتبرعين',
    kind: 'table',
    questionNumbers: [41, 42],
    component: Q97_41DonorsTable,
  },
  q97_44_circle_rectangle_radius: {
    id: 'q97_44_circle_rectangle_radius',
    title: 'دائرة ومستطيل عرضه يساوي نصف القطر',
    kind: 'geometry',
    questionNumbers: [44],
    component: Q97_44CircleRectangleRadius,
  },
  q97_47_circle_chords_angle: {
    id: 'q97_47_circle_chords_angle',
    title: 'دائرة مركزها م وقطراها أ ب و د ج',
    kind: 'geometry',
    questionNumbers: [47],
    component: Q97_47CircleChordsAngle,
  },
  q97_48_parallel_interior_angles: {
    id: 'q97_48_parallel_interior_angles',
    title: 'متوازيات وإيجاد الزاوية أ',
    kind: 'geometry',
    questionNumbers: [48],
    component: Q97_48ParallelInteriorAngles,
  },
  q96_01_reading_pages_bar: {
    id: 'q96_01_reading_pages_bar',
    title: 'أعمدة عدد صفحات القراءة خلال ٥ أيام',
    kind: 'chart',
    questionNumbers: [1],
    component: Q96_01ReadingPagesBar,
  },
  q96_07_restaurant_visitors_table: {
    id: 'q96_07_restaurant_visitors_table',
    title: 'جدول زوار المطعم خلال أسبوع',
    kind: 'table',
    questionNumbers: [7],
    component: Q96_07RestaurantVisitorsTable,
  },
  q96_08_nested_right_triangles: {
    id: 'q96_08_nested_right_triangles',
    title: 'مثلث قائم ومثلثان متداخلان لإيجاد س',
    kind: 'geometry',
    questionNumbers: [8],
    component: Q96_08NestedRightTriangles,
  },
  q96_10_graduates_table: {
    id: 'q96_10_graduates_table',
    title: 'جدول عدد الخريجين والسكان حسب العام',
    kind: 'table',
    questionNumbers: [10],
    component: Q96_10GraduatesTable,
  },
  q96_11_liters_hourly_line: {
    id: 'q96_11_liters_hourly_line',
    title: 'منحنى الكمية المضافة باللتر كل ساعة',
    kind: 'chart',
    questionNumbers: [11, 12],
    component: Q96_11LitersHourlyLine,
  },
  q96_13_company_profits_bar: {
    id: 'q96_13_company_profits_bar',
    title: 'أعمدة أرباح وخسائر الشركة بملايين الريالات',
    kind: 'chart',
    questionNumbers: [13, 14],
    component: Q96_13CompanyProfitsBar,
  },
  q96_17_circle_tangent_inscribed: {
    id: 'q96_17_circle_tangent_inscribed',
    title: 'دائرة ومثلث محيطي ومماس',
    kind: 'geometry',
    questionNumbers: [17],
    component: Q96_17CircleTangentInscribed,
  },
  q96_22_square_circle_square: {
    id: 'q96_22_square_circle_square',
    title: 'مربع بداخله دائرة وبداخلها مربع',
    kind: 'geometry',
    questionNumbers: [22],
    component: Q96_22SquareCircleSquare,
  },
  q96_23_rect_shaded_triangle: {
    id: 'q96_23_rect_shaded_triangle',
    title: 'مستطيل مقسم أثلاثاً ومثلث مظلل',
    kind: 'geometry',
    questionNumbers: [23],
    component: Q96_23RectShadedTriangle,
  },
  q96_24_isosceles_parallel_angles: {
    id: 'q96_24_isosceles_parallel_angles',
    title: 'مثلث متطابق الضلعين وخط موازٍ للقاعدة',
    kind: 'geometry',
    questionNumbers: [24],
    component: Q96_24IsoscelesParallelAngles,
  },
  q96_25_four_semicircles_perimeter: {
    id: 'q96_25_four_semicircles_perimeter',
    title: 'شكل بأربعة أنصاف دوائر مقعّرة',
    kind: 'geometry',
    questionNumbers: [25],
    component: Q96_25FourSemicirclesPerimeter,
  },
  q96_26_square_shaded_right_triangle: {
    id: 'q96_26_square_shaded_right_triangle',
    title: 'مربع ضلعه ٨ وبداخله مثلث قائم مظلل وتره ١٠',
    kind: 'geometry',
    questionNumbers: [26],
    component: Q96_26SquareShadedRightTriangle,
  },
  q96_29_fuel_prices_table: {
    id: 'q96_29_fuel_prices_table',
    title: 'جدول أسعار بنزين ٩١ وبنزين ٩٥',
    kind: 'table',
    questionNumbers: [29, 30],
    component: Q96_29FuelPricesTable,
  },
  q96_39_circle_sector_shaded: {
    id: 'q96_39_circle_sector_shaded',
    title: 'دائرة مظللة وقطاع ٣٠° ومماس بزاوية ٦٠°',
    kind: 'geometry',
    questionNumbers: [39],
    component: Q96_39CircleSectorShaded,
  },
  q96_44_parallelogram_perimeter: {
    id: 'q96_44_parallelogram_perimeter',
    title: 'متوازي أضلاع محيطه ٢٠ سم وقاعدته ٦',
    kind: 'geometry',
    questionNumbers: [44],
    component: Q96_44ParallelogramPerimeter,
  },
  q96_48_parallel_angles_sum: {
    id: 'q96_48_parallel_angles_sum',
    title: 'مستقيمان متوازيان وقاطع وإيجاد س + ص',
    kind: 'geometry',
    questionNumbers: [48],
    component: Q96_48ParallelAnglesSum,
  },
  q95_03_coord_rectangle: {
    id: 'q95_03_coord_rectangle',
    title: 'مستطيل في المستوى الإحداثي مركزه (٥، ٣)',
    kind: 'geometry',
    questionNumbers: [3],
    component: Q95_03CoordRectangle,
  },
  q95_08_walking_minutes_table: {
    id: 'q95_08_walking_minutes_table',
    title: 'جدول دقائق المشي حسب الفئة العمرية',
    kind: 'table',
    questionNumbers: [8],
    component: Q95_08WalkingMinutesTable,
  },
  q95_10_parallel_isosceles_bowtie: {
    id: 'q95_10_parallel_isosceles_bowtie',
    title: 'مستقيمان متوازيان ومثلث متطابق الساقين',
    kind: 'geometry',
    questionNumbers: [10],
    component: Q95_10ParallelIsoscelesBowtie,
  },
  q95_11_circle_right_triangle_shaded: {
    id: 'q95_11_circle_right_triangle_shaded',
    title: 'دائرة ومثلث قائم رأسه عند المركز',
    kind: 'geometry',
    questionNumbers: [11],
    component: Q95_11CircleRightTriangleShaded,
  },
  q95_13_rect_two_right_triangles: {
    id: 'q95_13_rect_two_right_triangles',
    title: 'مستطيل متصل بمثلثين قائمين (٣٠° ووتر ٥)',
    kind: 'geometry',
    questionNumbers: [13],
    component: Q95_13RectTwoRightTriangles,
  },
  q95_20_isosceles_split_angle: {
    id: 'q95_20_isosceles_split_angle',
    title: 'مثلث متطابق الساقين مقسم لجزأين',
    kind: 'geometry',
    questionNumbers: [20],
    component: Q95_20IsoscelesSplitAngle,
  },
  q95_21_nested_right_triangle_area: {
    id: 'q95_21_nested_right_triangle_area',
    title: 'مثلثان قائمان متداخلان أ ب ج و أ د ب',
    kind: 'geometry',
    questionNumbers: [21],
    component: Q95_21NestedRightTriangleArea,
  },
  q95_27_similar_triangles_side: {
    id: 'q95_27_similar_triangles_side',
    title: 'مثلثان متشابهان يشتركان في ضلع',
    kind: 'geometry',
    questionNumbers: [27],
    component: Q95_27SimilarTrianglesSide,
  },
  q95_29_student_grades_bar: {
    id: 'q95_29_student_grades_bar',
    title: 'الأعمدة البيانية لدرجات الطالب في المواد',
    kind: 'chart',
    questionNumbers: [29, 30],
    component: Q95_29StudentGradesBar,
  },
  q95_33_six_circles_in_rectangle: {
    id: 'q95_33_six_circles_in_rectangle',
    title: '٦ دوائر متطابقة متماسة داخل مستطيل',
    kind: 'geometry',
    questionNumbers: [33],
    component: Q95_33SixCirclesInRectangle,
  },
  q95_42_sector_third_pie: {
    id: 'q95_42_sector_third_pie',
    title: 'القطاعات الدائرية (س، ص، ك، ي)',
    kind: 'chart',
    questionNumbers: [42],
    component: Q95_42SectorThirdPie,
  },
  q95_48_hexagon_circle_square: {
    id: 'q95_48_hexagon_circle_square',
    title: 'سداسي منتظم بداخله دائرة وبداخلها مربع',
    kind: 'geometry',
    questionNumbers: [48],
    component: Q95_48HexagonCircleSquare,
  },
  q94_03_blood_donors_bar: {
    id: 'q94_03_blood_donors_bar',
    title: 'أعمدة مزدوجة لفصائل الدم الموجب والسالب',
    kind: 'chart',
    questionNumbers: [3],
    component: Q94_03BloodDonorsBar,
  },
  q94_06_two_petals_rect: {
    id: 'q94_06_two_petals_rect',
    title: 'مستطيل من مربعين بداخله بتلتان مظللتان',
    kind: 'geometry',
    questionNumbers: [6],
    component: Q94_06TwoPetalsRect,
  },
  q94_12_circle_three_quarters_shaded: {
    id: 'q94_12_circle_three_quarters_shaded',
    title: 'دائرة مظللة ثلاثة أرباعها وغير مظلل ربعها',
    kind: 'geometry',
    questionNumbers: [12],
    component: Q94_12CircleThreeQuartersShaded,
  },
  q94_13_employee_salaries_table: {
    id: 'q94_13_employee_salaries_table',
    title: 'جدول فئات وعدد الموظفين والرواتب',
    kind: 'table',
    questionNumbers: [13],
    component: Q94_13EmployeeSalariesTable,
  },
  q94_16_square_shaded_quad: {
    id: 'q94_16_square_shaded_quad',
    title: 'مربع ضلعه ٢ مقسم أضلاعه لجزأين ومظلل رباعي',
    kind: 'geometry',
    questionNumbers: [16],
    component: Q94_16SquareShadedQuad,
  },
  q94_17_top_view_cubes: {
    id: 'q94_17_top_view_cubes',
    title: 'مجسم مكعبات على شكل L وخيارات المنظر العلوي',
    kind: 'geometry',
    questionNumbers: [17],
    component: Q94_17TopViewCubes,
  },
  q94_24_college_students_pie: {
    id: 'q94_24_college_students_pie',
    title: 'دائرة زوايا الطلاب وتحديد زاوية الكلية',
    kind: 'chart',
    questionNumbers: [24],
    component: Q94_24CollegeStudentsPie,
  },
  q94_33_cumulative_grades_table: {
    id: 'q94_33_cumulative_grades_table',
    title: 'جدول تكراري تراكمي لدرجات ٩٠ طالباً',
    kind: 'table',
    questionNumbers: [33],
    component: Q94_33CumulativeGradesTable,
  },
  q94_36_countries_table: {
    id: 'q94_36_countries_table',
    title: 'جدول نسب الدول (السودان والسعودية وغيرها)',
    kind: 'table',
    questionNumbers: [36],
    component: Q94_36CountriesTable,
  },
  q94_37_right_triangle_double_sum: {
    id: 'q94_37_right_triangle_double_sum',
    title: 'مثلث قائم الزاوية لإيجاد مثلي س + ص',
    kind: 'geometry',
    questionNumbers: [37],
    component: Q94_37RightTriangleDoubleSum,
  },
  q94_41_students_stages_pie: {
    id: 'q94_41_students_stages_pie',
    title: 'قطاعات دائرية لنسب الطلبة حسب المرحلة',
    kind: 'chart',
    questionNumbers: [41],
    component: Q94_41StudentsStagesPie,
  },
  q94_44_two_paths_right_triangle: {
    id: 'q94_44_two_paths_right_triangle',
    title: 'مثلث قائم ٦-٨-١٠ ومسارا الأول والثاني',
    kind: 'geometry',
    questionNumbers: [44],
    component: Q94_44TwoPathsRightTriangle,
  },
  q94_45_shaded_grid_choices: {
    id: 'q94_45_shaded_grid_choices',
    title: 'شبكات مربعات متطابقة لتمثيل الكسر ٢/٥',
    kind: 'geometry',
    questionNumbers: [45],
    component: Q94_45ShadedGridChoices,
  },
  q94_46_square_triangle_angle: {
    id: 'q94_46_square_triangle_angle',
    title: 'مثلث داخل مربع بزاويتي ٢٠° و٦٠°',
    kind: 'geometry',
    questionNumbers: [46],
    component: Q94_46SquareTriangleAngle,
  },
  q94_47_parallelogram_altitudes_angle: {
    id: 'q94_47_parallelogram_altitudes_angle',
    title: 'متوازي أضلاع بارتفاعين متعامدين وزاوية ٧٠°',
    kind: 'geometry',
    questionNumbers: [47],
    component: Q94_47ParallelogramAltitudesAngle,
  },
  fd_word_comparison_diagram: {
    id: 'fd_word_comparison_diagram',
    title: 'رسم تخطيطي لمسائل الكلمة وعكسها',
    kind: 'chart',
    questionNumbers: [],
    component: FdWordComparisonDiagram,
  },
  fd_number_pattern_shapes: {
    id: 'fd_number_pattern_shapes',
    title: 'أنماط المثلثات والدوائر العددية',
    kind: 'chart',
    questionNumbers: [],
    component: FdNumberPatternShapes,
  },
  fd_trees_intervals: {
    id: 'fd_trees_intervals',
    title: 'عدد الأعمدة والأشجار والمسافات البينية',
    kind: 'geometry',
    questionNumbers: [],
    component: FdTreesIntervals,
  },
  fd_fraction_cross_compare: {
    id: 'fd_fraction_cross_compare',
    title: 'مقارنة الكسور بالضرب التبادلي من أسفل لأعلى',
    kind: 'chart',
    questionNumbers: [],
    component: FdFractionCrossCompare,
  },
  fd_triple_cross_prop: {
    id: 'fd_triple_cross_prop',
    title: 'الضرب التبادلي الثلاثي بوضع المنتج في المنتصف',
    kind: 'chart',
    questionNumbers: [],
    component: FdTripleCrossProp,
  },
  fd_motion_triangle: {
    id: 'fd_motion_triangle',
    title: 'مثلث الحركة وقواعد اتجاهي الحركة',
    kind: 'geometry',
    questionNumbers: [],
    component: FdMotionTriangle,
  },
  fd_angles_basics: {
    id: 'fd_angles_basics',
    title: 'الزوايا الأساسية والزاوية الخارجة للمثلث',
    kind: 'geometry',
    questionNumbers: [],
    component: FdAnglesBasics,
  },
  fd_cyclic_inscribed_angles: {
    id: 'fd_cyclic_inscribed_angles',
    title: 'الرباعي الدائري والزاوية المركزية والمحيطية',
    kind: 'geometry',
    questionNumbers: [],
    component: FdCyclicInscribedAngles,
  },
  fd_clock_angle: {
    id: 'fd_clock_angle',
    title: 'الزاوية بين عقربي الساعة والدقائق',
    kind: 'geometry',
    questionNumbers: [],
    component: FdClockAngle,
  },
  fd_parallel_transversal_m: {
    id: 'fd_parallel_transversal_m',
    title: 'التوازي والقاطع وقاعدة حرف M',
    kind: 'geometry',
    questionNumbers: [],
    component: FdParallelTransversalM,
  },
  fd_pythagoras_special_triangles: {
    id: 'fd_pythagoras_special_triangles',
    title: 'فيثاغورس والمثلثات الخاصة (٣٠-٦٠-٩٠ و ٤٥-٤٥-٩٠)',
    kind: 'geometry',
    questionNumbers: [],
    component: FdPythagorasSpecialTriangles,
  },
  fd_rect_square_props: {
    id: 'fd_rect_square_props',
    title: 'خصائص أقطار المستطيل والمربع',
    kind: 'geometry',
    questionNumbers: [],
    component: FdRectSquareProps,
  },
  fd_rhombus_parallelogram_trapezoid: {
    id: 'fd_rhombus_parallelogram_trapezoid',
    title: 'المعين ومتوازي الأضلاع وشبه المنحرف',
    kind: 'geometry',
    questionNumbers: [],
    component: FdRhombusParallelogramTrapezoid,
  },
  fd_midpoint_shaded_areas: {
    id: 'fd_midpoint_shaded_areas',
    title: 'المساحات المظللة بالمنتصفات',
    kind: 'geometry',
    questionNumbers: [],
    component: FdMidpointShadedAreas,
  },
  fd_shapes_in_circle: {
    id: 'fd_shapes_in_circle',
    title: 'الأشكال الهندسية داخل الدائرة وخارجها',
    kind: 'geometry',
    questionNumbers: [],
    component: FdShapesInCircle,
  },
  fd_tangent_circles_rosette: {
    id: 'fd_tangent_circles_rosette',
    title: 'الدوائر المتماسة ومساحة الوردة',
    kind: 'geometry',
    questionNumbers: [],
    component: FdTangentCirclesRosette,
  },
  fd_solids_prism_cube_cylinder: {
    id: 'fd_solids_prism_cube_cylinder',
    title: 'المكعب ومتوازي المستطيلات والأسطوانة',
    kind: 'geometry',
    questionNumbers: [],
    component: FdSolidsPrismCubeCylinder,
  },
  fd_probability_sample_space: {
    id: 'fd_probability_sample_space',
    title: 'شبكة فضاء العينة للاحتمالات',
    kind: 'chart',
    questionNumbers: [],
    component: FdProbabilitySampleSpace,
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
                  {entry.questionNumbers.length > 0
                    ? `مرتبط بالأسئلة: ${entry.questionNumbers.map((n) => toArabicDigits(n)).join('، ')}`
                    : 'رسم تأسيسي توضيحي نقي (SVG)'}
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
