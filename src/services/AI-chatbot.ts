import { axiosClient } from "./axios";

const aiChatbotApi = () => axiosClient().create({
  baseURL: `${axiosClient().defaults.baseURL}/ai`,
});

export const getAIResponse = async (prompt: string, runbookId?: number) => {
  return await aiChatbotApi().post("/chat", { prompt, runbookId });
};
