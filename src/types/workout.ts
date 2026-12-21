export type DayKey = 'seg' | 'ter' | 'qua' | 'qui' | 'sex';

export type SplitItem = [label: string, color: string, pct: number];

export interface Exercise {
  name: string;
  scheme: string;
  target: string;
  advanced?: string;
  anchor?: boolean;
  alts?: string[];
  how: string;
}

export interface ExerciseGroup {
  name: string;
  total?: string;
  split?: SplitItem[];
  exercises: Exercise[];
}

export interface DayPlan {
  label: string;
  color: DayKey;
  title: string;
  note?: string;
  groups: ExerciseGroup[];
  division?: string;
  muscles?: string;
}

export interface WorkoutPlanMeta {
  foco: string;
  frequencia: string;
  estilo: string;
  fase: string;
  [key: string]: string;
}

export interface WorkoutPlan {
  label: string;
  desc: string;
  category: string;
  tags: string[];
  meta?: WorkoutPlanMeta;
  division?: string;
  divisionMuscles?: string;
  divisionDescription?: string;
  days: Partial<Record<DayKey, DayPlan>>;
}

export interface ExerciseKnowledgeItem {
  target: string;
  how: string;
  alts: string[];
}

export interface DivisionInfoItem {
  division?: string;
  muscles?: string;
  description: string;
  days?: Partial<Record<DayKey, [string, string]>>;
}

export interface SetCheckEntry {
  date: string;
  sets: boolean[];
}

export interface SetLogEntry {
  weight: string;
  reps: string;
}

export interface HistorySetEntry {
  set: number;
  weight: string;
  reps: string;
  done: boolean;
}

export interface ExerciseHistoryEntry {
  date: string;
  exercise: string;
  sets: HistorySetEntry[];
}

export interface ExperimentAnswers {
  [questionId: string]: boolean | string | undefined;
  updatedAt?: string;
}

export type WeekSlotKey = 'seg' | 'ter' | 'qua' | 'qui' | 'sex' | 'sab' | 'dom';

export interface WorkoutProgress {
  version: number;
  checks: Record<string, SetCheckEntry>;
  selectedVariant: Record<string, number>;
  experiment: Record<string, ExperimentAnswers>;
  logs: Record<string, SetLogEntry>;
  history: Record<string, ExerciseHistoryEntry[]>;
  lastPlan: string | null;
  lastDay: DayKey | null;
  flexibleDayMode?: boolean;
  weekdayMap?: Partial<Record<DayKey, WeekSlotKey>>;
}

export type DietMode = 'deficit' | 'maintenance';

export interface DietState {
  weight: number;
  targetWeight: number;
  height: number;
  age: number;
  activity: number;
  mode: DietMode;
  customDeficit: number;
  useManualTargets?: boolean;
  manualCalories?: number;
  manualProtein?: number;
  manualTdee?: number | null;
}

export interface WeightLogEntry {
  date: string; // YYYY-MM-DD
  weight: number;
}

export interface AdvancedTechInfo {
  badge: string;
  title: string;
  what: string;
  steps: string[];
  why: string;
  note: string;
}

export type MindMapView = 'top' | 'front' | 'back' | 'side';

export interface MindMap {
  id: string;
  name: string;
  defaultDays: DayKey[];
  days: DayKey[];
  altDays: DayKey[];
  group: string;
  pattern: string;
  primary: string[];
  secondary: string[];
  stabilizers: string[];
  joint: string;
  plane: string;
  steps: string[];
  errors: string[];
  tip: string;
  change: string;
  aliases: string[];
}

export interface PatternMeta {
  views: MindMapView[];
  amp: string;
  bad: string;
}
