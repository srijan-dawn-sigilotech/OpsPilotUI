import axios from "axios";
import { useAuthStore } from "../store/AuthStore";
import { ROUTES } from "../routes/Routes";

export const api = axios.create({
  baseURL: import.meta.env.VITE_BACKEND_URI,
  withCredentials: true,
});

let refreshPromise: Promise<string> | null = null;
api.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token;
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use((res) => res,
  async ({ response, config }) => {
    if (
      response?.status !== 401 ||
      config._retry ||
      config.url?.includes("/auth/login") ||
      config.url?.includes("/auth/refresh")
    ) {
      return Promise.reject(response);
    }

    config._retry = true;
    try {
      refreshPromise ??= api
        .post("/auth/refresh")
        .then(({ data }) => {
          useAuthStore.setState({ token: data.access_token });
          return data.access_token;
        })
        .finally(() => (refreshPromise = null));

      const token = await refreshPromise;
      config.headers.Authorization = `Bearer ${token}`;
      return api(config);
    } catch (error) {
      useAuthStore.setState({ token: null, user: null });
      window.location.replace(ROUTES.login);
      return Promise.reject(error);
    }
  },
);
