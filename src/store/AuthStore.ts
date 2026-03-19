import { create } from "zustand";
import { persist } from "zustand/middleware";
import { meService } from "../services/login";
import type { Role } from "../constants/roles";

interface User {
  username: string;
  role: Role;
  email?: string;
}
interface AuthStore {
  token: string | null;
  user:  User | null;
  // isAuthenticated:boolean;

  setToken: (token: string) => void;
  // getToken: () => string | null;
  setUser: (user: User) => void;
  fetchMe:() => Promise<void>;
  logout: () => void;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      token: null,
      user: null,
      // isAuthenticated:false,
      
      setToken: (token) => set({ token 
        // , isAuthenticated:true
      }),
      setUser: (user) => set({ user }),
      
      // getToken: () => get().token,
      
      fetchMe:async () =>{
        const token=get().token;
        if(!token) return;

        try {
          const res=await meService();
          set({user:res.data.user});
          
        } catch (error) {
          console.error("fetchMe failed:", error);
          set({ token: null, user: null });
        }
      }
     ,
      logout: () =>
        set({
          token: null,
          user: null
          // isAuthenticated:false
        }),
    }),
    {
      name: "API_token",
    }
  )
);