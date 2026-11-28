import { DiagramId, QuestionCategory } from './qudrat';

export type FoundationTrackId =
  | 'strategies'
  | 'arithmetic'
  | 'algebra'
  | 'geometry'
  | 'statistics'
  | 'comparisons';

export interface FoundationTrackMeta {
  id: FoundationTrackId;
  label: string;
  subtitle: string;
  badgeClass: string;
  accentColor: string;
}

export interface FoundationRule {
  title: string;
  formula?: string;
  diagramId?: DiagramId;
  explanation: string;
  quickTip?: string;
  workedExample?: {
    problem: string;
    solution: string;
  };
}

export interface FoundationLesson {
  id: string;
  trackId: FoundationTrackId;
  title: string;
  subtitle: string;
  level: 'essential' | 'intermediate' | 'advanced';
  estimatedMinutes: number;
  originType: 'from_models' | 'core_curriculum' | 'hybrid';
  summary: string;
  rules: FoundationRule[];
  linkedQuestionIds: string[];
  autoMatch?: {
    categories?: QuestionCategory[];
    keywords?: string[];
  };
}

export interface QuestionFocusSelection {
  questionIds: string[];
  title: string;
  fromFoundations?: boolean;
  lessonId?: string;
}
