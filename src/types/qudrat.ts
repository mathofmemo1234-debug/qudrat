export type QuestionCategory =
  | 'geometry'
  | 'algebra'
  | 'arithmetic'
  | 'comparisons'
  | 'statistics';

export type DifficultyLevel = 'easy' | 'medium' | 'hard';

export type ChoiceKey = 'أ' | 'ب' | 'ج' | 'د';

export const CHOICE_KEYS: ChoiceKey[] = ['أ', 'ب', 'ج', 'د'];

export type MathFontId = 'amiri' | 'scheherazade' | 'naskh' | 'tajawal';

export type DiagramId =
  | 'q02_savings_bar'
  | 'q07_majors_pie'
  | 'q10_plant_line'
  | 'q13_vitamin_table'
  | 'q17_regions_bar'
  | 'q19_students_scatter'
  | 'q21_expenses_pie'
  | 'q24_messages_line'
  | 'q25_pentagon_angles'
  | 'q28_quad_angles'
  | 'q30_three_pentagons'
  | 'q37_weather_pie'
  | 'q39_square_diagonal'
  | 'q41_shaded_circle'
  | 'q42_inscribed_circle'
  | 'q46_sports_pie'
  | 'q47_profit_pie'
  | 'q48_circle_chord'
  | 'q99_01_seasons_pie'
  | 'q99_14_stepped_perimeter'
  | 'q99_18_rect_angle'
  | 'q99_19_smoking_table'
  | 'q99_20_coord_triangle'
  | 'q99_37_rect_two_quarter_circles'
  | 'q99_44_five_rectangles'
  | 'q99_46_stacked_cubes'
  | 'q99_48_cuboid'
  | 'q98_05_apps_grouped_bar'
  | 'q98_13_years_bar'
  | 'q98_14_cars_flow_bar'
  | 'q98_15_periods_pie'
  | 'q98_16_parallel_bowtie'
  | 'q98_20_awards_table'
  | 'q98_22_unknown_sector_pie'
  | 'q98_23_rectangle_height'
  | 'q98_24_rect_shaded_quad'
  | 'q98_26_sectors_diff_pie'
  | 'q98_27_circle_tangent_angle'
  | 'q98_28_dates_sugar_table'
  | 'q98_31_io_table'
  | 'q98_33_triangle_exterior'
  | 'q98_39_growth_bar'
  | 'q98_40_two_right_triangles'
  | 'q98_43_square_four_quarters'
  | 'q98_44_days_bar'
  | 'q97_05_cars_speed_bar'
  | 'q97_06_trapezoid_triangle_angles'
  | 'q97_07_months_visitors_bar'
  | 'q97_09_supplementary_ray'
  | 'q97_10_square_triangle_area'
  | 'q97_11_intersecting_lines'
  | 'q97_15_fruits_survey_bar'
  | 'q97_16_equilateral_parallel_lines'
  | 'q97_17_circle_inscribed_square'
  | 'q97_20_camels_table'
  | 'q97_22_stacked_right_triangles'
  | 'q97_23_quad_exterior_angles'
  | 'q97_25_devices_line'
  | 'q97_30_hexagon_symmetry'
  | 'q97_31_square_four_quarters'
  | 'q97_41_donors_table'
  | 'q97_44_circle_rectangle_radius'
  | 'q97_47_circle_chords_angle'
  | 'q97_48_parallel_interior_angles'
  | 'q96_01_reading_pages_bar'
  | 'q96_07_restaurant_visitors_table'
  | 'q96_08_nested_right_triangles'
  | 'q96_10_graduates_table'
  | 'q96_11_liters_hourly_line'
  | 'q96_13_company_profits_bar'
  | 'q96_17_circle_tangent_inscribed'
  | 'q96_22_square_circle_square'
  | 'q96_23_rect_shaded_triangle'
  | 'q96_24_isosceles_parallel_angles'
  | 'q96_25_four_semicircles_perimeter'
  | 'q96_26_square_shaded_right_triangle'
  | 'q96_29_fuel_prices_table'
  | 'q96_39_circle_sector_shaded'
  | 'q96_44_parallelogram_perimeter'
  | 'q96_48_parallel_angles_sum'
  | 'q95_03_coord_rectangle'
  | 'q95_08_walking_minutes_table'
  | 'q95_10_parallel_isosceles_bowtie'
  | 'q95_11_circle_right_triangle_shaded'
  | 'q95_13_rect_two_right_triangles'
  | 'q95_20_isosceles_split_angle'
  | 'q95_21_nested_right_triangle_area'
  | 'q95_27_similar_triangles_side'
  | 'q95_29_student_grades_bar'
  | 'q95_33_six_circles_in_rectangle'
  | 'q95_42_sector_third_pie'
  | 'q95_48_hexagon_circle_square'
  | 'q94_03_blood_donors_bar'
  | 'q94_06_two_petals_rect'
  | 'q94_12_circle_three_quarters_shaded'
  | 'q94_13_employee_salaries_table'
  | 'q94_16_square_shaded_quad'
  | 'q94_17_top_view_cubes'
  | 'q94_24_college_students_pie'
  | 'q94_33_cumulative_grades_table'
  | 'q94_36_countries_table'
  | 'q94_37_right_triangle_double_sum'
  | 'q94_41_students_stages_pie'
  | 'q94_44_two_paths_right_triangle'
  | 'q94_45_shaded_grid_choices'
  | 'q94_46_square_triangle_angle'
  | 'q94_47_parallelogram_altitudes_angle'
  | 'fd_word_comparison_diagram'
  | 'fd_number_pattern_shapes'
  | 'fd_trees_intervals'
  | 'fd_fraction_cross_compare'
  | 'fd_triple_cross_prop'
  | 'fd_motion_triangle'
  | 'fd_angles_basics'
  | 'fd_cyclic_inscribed_angles'
  | 'fd_clock_angle'
  | 'fd_parallel_transversal_m'
  | 'fd_pythagoras_special_triangles'
  | 'fd_rect_square_props'
  | 'fd_rhombus_parallelogram_trapezoid'
  | 'fd_midpoint_shaded_areas'
  | 'fd_shapes_in_circle'
  | 'fd_tangent_circles_rosette'
  | 'fd_solids_prism_cube_cylinder'
  | 'fd_probability_sample_space'
  | (string & {});

export interface FastSolveGuide {
  strategyName: string;
  estimatedSeconds: number;
  shortcut: string;
  answerAnalysis: string;
}

export interface Question {
  id: string;
  packId: string;
  originalNumber: number;
  section: 'quantitative' | 'verbal';
  category: QuestionCategory;
  subSkill: string;
  difficulty: DifficultyLevel;
  sourceTag?: 'صيغة مشابهة' | '١٠٠٪' | 'تدريب';
  stimulusGroupId?: string;
  prompt: string;
  comparisonValues?: {
    first: string;
    second: string;
  };
  diagramId?: DiagramId;
  choices: Record<ChoiceKey, string>;
  correctAnswer: ChoiceKey;
  solutionSteps: string[];
  solutionSummary: string;
  fastSolve?: FastSolveGuide;
  keywords: string[];
}

export interface TestPack {
  id: string;
  code: string;
  title: string;
  description: string;
  sourceLabel: string;
  createdAt: string;
  questions: Question[];
  status?: 'published' | 'draft';
  storageSource?: 'builtin' | 'local' | 'firestore';
}

export interface QuestionAppearance {
  packId: string;
  packCode: string;
  originalNumber: number;
}

export type SimilarityRelationType = 'same_diagram' | 'changed_numbers' | 'similar_concept';

export interface SimilarQuestionLink {
  questionId: string;
  targetOriginCode: string;
  targetOriginNumber: number;
  similarity: number;
  relation: SimilarityRelationType;
  reasonAr: string;
}

export interface NormalizedQuestion extends Question {
  fingerprint: string;
  origin: QuestionAppearance;
  appearances: QuestionAppearance[];
  similarLinks: SimilarQuestionLink[];
}

export interface PackSlotRef {
  slotNumber: number;
  questionId: string;
  isDuplicateOfOrigin: boolean;
  originCode: string;
  originNumber: number;
}

export interface NormalizedPackManifest {
  id: string;
  code: string;
  title: string;
  description: string;
  sourceLabel: string;
  createdAt: string;
  status: 'published' | 'draft';
  storageSource: 'builtin' | 'local' | 'firestore';
  questionRefs: PackSlotRef[];
  stats: {
    totalSlots: number;
    uniqueToThisPack: number;
    reusedFromEarlierPacks: number;
  };
}

export interface UnifiedBankState {
  packs: NormalizedPackManifest[];
  questions: NormalizedQuestion[];
  questionsById: Record<string, NormalizedQuestion>;
  fingerprintIndex: Record<string, string>;
  stats: {
    totalPacks: number;
    scalabilityMode: 'unlimited';
    totalPackSlots: number;
    uniqueQuestions: number;
    totalReusedOccurrences: number;
    duplicateSavingsPct: number;
    similarPairsCount: number;
  };
}

export interface CategoryMeta {
  id: QuestionCategory;
  label: string;
  description: string;
  badgeClass: string;
  accentColor: string;
}

export const CATEGORY_META: Record<QuestionCategory, CategoryMeta> = {
  geometry: {
    id: 'geometry',
    label: 'الهندسة والقياس',
    description: 'المضلعات، الدوائر، المساحات، الزوايا، ونظرية فيثاغورس',
    badgeClass: 'bg-cyan-500/15 text-cyan-600 dark:text-cyan-300 border-cyan-500/30',
    accentColor: '#06b6d4',
  },
  algebra: {
    id: 'algebra',
    label: 'الجبر والمعادلات',
    description: 'المعادلات الخطية والتربيعية، التعويض، والعبارات الجبرية',
    badgeClass: 'bg-violet-500/15 text-violet-600 dark:text-violet-300 border-violet-500/30',
    accentColor: '#8b5cf6',
  },
  arithmetic: {
    id: 'arithmetic',
    label: 'الحساب والأعداد',
    description: 'الكسور، النسب، السرعة والزمن، العوامل الأولية، ومبدأ العد',
    badgeClass: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 border-emerald-500/30',
    accentColor: '#10b981',
  },
  comparisons: {
    id: 'comparisons',
    label: 'المقارنات الكمية',
    description: 'مقارنة القيمة الأولى بالقيمة الثانية عبر الجبر والهندسة والأعداد',
    badgeClass: 'bg-amber-500/15 text-amber-600 dark:text-amber-300 border-amber-500/30',
    accentColor: '#f59e0b',
  },
  statistics: {
    id: 'statistics',
    label: 'الإحصاء والرسوم البيانية',
    description: 'الأعمدة، القطاعات الدائرية، الخطوط البيانية، النقاط، والجداول',
    badgeClass: 'bg-rose-500/15 text-rose-600 dark:text-rose-300 border-rose-500/30',
    accentColor: '#f43f5e',
  },
};

export const DIFFICULTY_META: Record<DifficultyLevel, { label: string; badgeClass: string }> = {
  easy: {
    label: 'أساسي',
    badgeClass: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-300 border-emerald-500/25',
  },
  medium: {
    label: 'متوسط',
    badgeClass: 'bg-sky-500/10 text-sky-600 dark:text-sky-300 border-sky-500/25',
  },
  hard: {
    label: 'متقدم',
    badgeClass: 'bg-rose-500/10 text-rose-600 dark:text-rose-300 border-rose-500/25',
  },
};

export const MATH_FONTS: Record<
  MathFontId,
  { id: MathFontId; name: string; sample: string; className: string }
> = {
  amiri: {
    id: 'amiri',
    name: 'الأميري الرياضي (Amiri + STIX)',
    sample: 'خط نسخي كلاسيكي فائق الوضوح للمعادلات والجذور',
    className: 'math-font-amiri',
  },
  scheherazade: {
    id: 'scheherazade',
    name: 'شهرزاد الرياضي (Scheherazade New)',
    sample: 'حروف عربية واسعة التباين للكسور والأسس',
    className: 'math-font-scheherazade',
  },
  naskh: {
    id: 'naskh',
    name: 'النسخ العربي (Noto Naskh Arabic)',
    sample: 'خط قياسي متوازن لمناهج الرياضيات العربية',
    className: 'math-font-naskh',
  },
  tajawal: {
    id: 'tajawal',
    name: 'تجوّل الهندسي (Tajawal)',
    sample: 'خط حديث نظيف متناسق مع الرسوم البيانية',
    className: 'math-font-tajawal',
  },
};
