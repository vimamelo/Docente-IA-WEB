
export interface LessonContext {
  gradeLevel: string;
  subject: string;
  topic: string;
  duration: string;
  previousKnowledge: string;
}

export interface AbcdPart {
  audience: string;
  behavior: string;
  condition: string;
  degree: string;
}

export interface LessonObjective {
  general: string;
  specifics: string[];
}

export interface Activity {
  title: string;
  description: string;
  materials: string[];
  timing: string;
}

export interface RubricCriterion {
  aspect: string;
  excellent: string;
  good: string;
  needsImprovement: string;
}

export interface FullLessonPlan {
  abcd: AbcdPart;
  objectives: LessonObjective;
  activities: Activity[];
  rubric: RubricCriterion[];
}

export enum GenerationStatus {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}
