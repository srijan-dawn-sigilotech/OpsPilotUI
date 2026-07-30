import { api } from "./axios";
export const getAIResponse = (prompt: string, runbookId?: number) =>
  api.post("ai/chat", { prompt, runbookId });