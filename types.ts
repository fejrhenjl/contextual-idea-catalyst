export interface IdeaMetric {
  subject: string;
  A: number;
  fullMark: number;
}

export interface Idea {
  id: string;
  title: string;
  description: string;
  materials: string[];
  timeEstimate: string;
  costEstimate: string;
  rationale: string;
  metrics: IdeaMetric[]; 
  color: string;
}

export interface CICResponse {
  environmentAnalysis: string;
  ideas: Idea[];
}

export enum AppState {
  IDLE = 'IDLE',
  ANALYZING = 'ANALYZING',
  RESULTS = 'RESULTS',
  ERROR = 'ERROR'
}