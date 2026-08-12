export interface AnalysisResult {
  clarity: string;
  specificity: string;
  context: string;
  constraints: string;
  output_format: string;
}

export interface OptimizeResponse {
  original_prompt: string;
  optimized_prompt: string;
  score: number;
  analysis: AnalysisResult;
  improvements: string[];
  category: string;
  style: string;
}

export interface OptimizeRequest {
  prompt: string;
  category: string;
  style: string;
}

export interface HistoryItem {
  id: string;
  original_prompt: string;
  optimized_prompt: string;
  score: number;
  category: string;
  style: string;
  timestamp: number;
}

export interface PromptTemplate {
  id: string;
  title: string;
  category: string;
  description: string;
  template: string;
}

export interface ToastMessage {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info';
}
