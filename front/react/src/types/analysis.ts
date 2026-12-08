export interface Feedback {
  match_summary: string;
  improvement_suggestions: string[];
}

export interface AnalysisResponse {
  match_score: number;
  similarity_score: number;
  strong_skills: string[];
  missing_skills: string[];
  feedback: Feedback;
}