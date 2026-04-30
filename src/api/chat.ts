import { api } from "./client";
import type { ChatMessage, ChatResponse } from "../types";

export async function sendChat(message: string, history: ChatMessage[]): Promise<ChatResponse> {
  const { data } = await api.post<ChatResponse>("/api/chat", { message, history });
  return data;
}
