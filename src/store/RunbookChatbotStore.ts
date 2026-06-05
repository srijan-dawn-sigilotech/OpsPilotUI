import { create } from 'zustand';

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

interface ChatStore {
  runbookChats: Record<number, ChatMessage[]>;

  initializeChat: (
    runbookId: number,
  ) => void;

  addMessage: (
    runbookId: number,
    message: ChatMessage,
  ) => void;

  clearRunbookChat: (
    runbookId: number,
  ) => void;
}

export const useChatStore =
  create<ChatStore>((set) => ({
    runbookChats: {},

    initializeChat: (runbookId) =>
      set((state) => {
        if (state.runbookChats[runbookId]) return state;

        return {
          runbookChats: {
            ...state.runbookChats,
            [runbookId]: [{
              role: 'assistant',
              content: 'Hi! How can I help you with this runbook ?',
            }],
          }
        };
      }),

    addMessage: (runbookId, message) =>
      set((state) => ({
        runbookChats: {
          ...state.runbookChats,
          [runbookId]: [
            ...(state.runbookChats[runbookId] || []),
            message,
          ],
        },
      })),

    clearRunbookChat: (runbookId) =>
      set((state) => {
        const chats = { ...state.runbookChats };
        delete chats[runbookId];
        return { runbookChats: chats };
      }),
  }));
