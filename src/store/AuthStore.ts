import { create } from "zustand";
import { persist } from "zustand/middleware";

interface AuthStore {
  token: string | null;
  user: unknown | null;
  isAuthenticated:boolean;

  setToken: (token: string) => void;
  getToken: () => string | null;
  setUser: (user: unknown) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      token: null,
      user: null,
      isAuthenticated:false,
      
      setToken: (token) => set({ token,isAuthenticated:true }),
      setUser: (user) => set({ user }),
      
      getToken: () => get().token,
      
     
      logout: () =>
        set({
          token: null,
          user: null,
          isAuthenticated:false
        }),
    }),
    {
      name: "API_token",
    }
  )
);