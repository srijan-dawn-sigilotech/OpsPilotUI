// helper.ts
import { meService } from "../services/login";
import { useAuthStore } from "../store/AuthStore";

export const fetchMeHelper = async () => {
  const { token, setUser } = useAuthStore.getState();

  if (!token) return;

  try {
    const res = await meService();
    setUser(res.data.user);
  } catch (error) {
    console.error("fetchMe failed:", error);
  
  }
};