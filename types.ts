
export enum EvaluationStatus {
  PENDING = 'PENDING',
  ANALYZING = 'ANALYZING',
  SCORING = 'SCORING',
  COMPLETED = 'COMPLETED',
  FAILED = 'FAILED'
}

export enum AppTab {
  DASHBOARD = 'DASHBOARD',
  ASSIGNMENTS = 'ASSIGNMENTS',
  PROMPT_MANAGEMENT = 'PROMPT_MANAGEMENT',
  ANALYTICS = 'ANALYTICS',
  SETTINGS = 'SETTINGS'
}

export interface RubricItem {
  criterion: string;
  weight: number;
  description: string;
}

export interface PromptTemplate {
  id: string;
  title: string;
  description: string;
  prompt: string;
  rubric: RubricItem[];
  createdAt: string;
}

export interface AssignmentTemplate {
  id: string;
  course: string;
  batch: string;
  title: string;
  description: string;
  marks: number;
  wordCount: number;
  lastDate: string;
  promptId: string;
}

export interface Assignment {
  id: string;
  assignmentId: string;
  enrollmentNo: string;
  studentName: string;
  submittedAt: string;
  content: string; // Base64 or Text representation
  fileName: string;
  status: EvaluationStatus;
  result?: EvaluationResult;
  topic?: string;
  courseBatch?: string;
  wordLimit?: number;
  maxMarks?: number;
}

export interface EvaluationResult {
  totalScore: number;
  maxScore: number;
  qualitativeFeedback: string;
  breakdown: {
    criterion: string;
    score: number;
    comment: string;
  }[];
  evaluatedAt: string;
}

export interface PortalConfig {
  callbackUrl: string;
  apiKey: string;
}
