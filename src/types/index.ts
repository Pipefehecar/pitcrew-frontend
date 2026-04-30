// Tipos compartidos en toda la app — espejo de los pydantic models del backend.

export type ProviderName = "claude" | "openai" | "gemini" | "ollama";

export type Role = "user" | "assistant" | "system";

export interface ChatMessage {
  role: Role;
  content: string;
}

export interface ChatSource {
  video_id: string;
  url: string;
  snippet: string;
}

export interface ChatResponse {
  answer: string;
  sources: ChatSource[];
  provider: string;
}

export type PreviewStatus = "preview" | "approved" | "rejected" | "error";

export interface PreviewItem {
  job_id: string;
  url: string;
  video_id: string | null;
  transcript: string;
  summary: string;
  is_relevant: boolean;
  relevance_reason: string;
  relevance_confidence: number;
  status: PreviewStatus;
  error: string | null;
}

export interface VideoRecord {
  id: string;
  url: string;
  summary: string;
  created_at: string;
}

export interface ConfigResponse {
  provider: string;
  model: string;
  topic_focus: string;
  available_providers: string[];
}
