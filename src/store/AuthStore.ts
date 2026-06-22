import { create } from "zustand";
import { persist } from "zustand/middleware";
import { meService } from "../services/login";
import type { Role } from "../constants/roles";
interface Company {
  companyId: number;
  companyName: string;
  adminEmail?: string;
  description?: string;
}
export interface User {
  userId: number;
  username: string;
  email: string;
  role: string;
  company: {
    companyId: number;
    companyName: string;
    adminEmail: string;
    description: string;
  };
  countryCode?: string | null;
  phoneNumber?: string | null;
  createdAt?: string;
  exp?: number;
  iat?: number;
}
interface AuthStore {
  token: string | null;
  user: User | null;
  tokenExpiresAt: number | null;
   _hasHydrated: boolean;
  // isAuthenticated:boolean;

  setToken: (token: string, expiresAt?: number | string | null) => void;
  // getToken: () => string | null;
  setUser: (user: User) => void;
  fetchMe: () => Promise<void>;
  logout: () => void;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      token: null,
      user: null,
       _hasHydrated: false, 
      tokenExpiresAt: null,
      // isAuthenticated:false,

      setToken: (token, expiresAt) => {
        const tokenExpiresAt =
          typeof expiresAt === "string" ? Date.parse(expiresAt) : expiresAt ?? null;
        const hasValidExpiry =
          tokenExpiresAt !== null && !Number.isNaN(tokenExpiresAt);
        if (!token || (tokenExpiresAt !== null && !hasValidExpiry)) {
          set({ token: null, user: null, tokenExpiresAt: null });
          localStorage.removeItem("API_token");
          return;
        }
        set({
          token,
          tokenExpiresAt: hasValidExpiry ? tokenExpiresAt : null,
          // , isAuthenticated:true
        });
      },
      setUser: (user) => set({ user }),

      // getToken: () => get().token,

      fetchMe: async () => {
        const token = get().token;
        if (!token) return;

        try {
          const res = await meService();
          set({ user: res.data.user });

        } catch (error) {
          console.error("fetchMe failed:", error);
          set({ token: null, user: null, tokenExpiresAt: null });
        }
      }
      ,
      logout: () => {
        set({
          token: null,
          user: null,
          tokenExpiresAt: null
          // isAuthenticated:false
        });
        localStorage.removeItem("API_token");
      },
    }),
    {
      name: "API_token",
      onRehydrateStorage: () => (state) => {
        if(state){
          state._hasHydrated = true
        }
        if (!state?.token) {
          state?.logout();
          return;
        }
        if (
          state.tokenExpiresAt !== null &&
          state.tokenExpiresAt !== undefined &&
          state.tokenExpiresAt <= Date.now()
        ) {
          state.logout();
        }
      },
    }
  )
);
