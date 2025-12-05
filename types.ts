export interface AtsAnalysisResult {
  overallScore: number;
  scores: {
    skillsMatch: number;
    experienceMatch: number;
    formatting: number;
    impact: number;
  };
  strengths: string[];
  weaknesses: string[];
  missingKeywords: string[];
  actionableSteps: string[];
  rewrittenSummary: string;
  improvedResumeMarkdown: string;
}

export interface AnalysisState {
  isLoading: boolean;
  error: string | null;
  result: AtsAnalysisResult | null;
}

export enum AppStep {
  INPUT = 'INPUT',
  ANALYZING = 'ANALYZING',
  RESULTS = 'RESULTS',
}