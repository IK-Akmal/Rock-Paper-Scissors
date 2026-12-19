export interface ChatRequest {
  question: string;
  moves: string[];
}

export interface ChatResponse {
  answer: string;
}
