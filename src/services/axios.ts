import axios from "axios";
import { useAuthStore } from "../store/AuthStore";
import { ROUTES } from "../routes/Routes";


const defaultAxiosClient = axios.create({
    baseURL: import.meta.env.VITE_BACKEND_URI
});

defaultAxiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const requestUrl = error.config?.url ?? "";
    const isLoginRequest = requestUrl.includes("auth/login");

    if (error.response?.status === 401 && !isLoginRequest) {
      useAuthStore.setState({ token: null, user: null });
      window.location.href = ROUTES.login;
    }
    return Promise.reject(error);
  }
);
  
export const axiosClient = (headers = {},isFormData=false) => {
    defaultAxiosClient.defaults.headers.common = {
        ...defaultAxiosClient.defaults.headers.common,
        ...headers,
    };
     if (isFormData) {
    delete defaultAxiosClient.defaults.headers.common["Content-Type"];
  } else {
    defaultAxiosClient.defaults.headers.common["Content-Type"] = "application/json";
  }

  const token = useAuthStore.getState().token;

  if (token) {
    defaultAxiosClient.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  }

  return defaultAxiosClient;
};
export const axiosClientWithoutAuth = (headers = {}) => {
    defaultAxiosClient.defaults.headers.common = {
        ...defaultAxiosClient.defaults.headers.common,
        ...headers,
    };
    delete defaultAxiosClient.defaults.headers.common["Authorization"];
    defaultAxiosClient.defaults.headers.common['Content-Type'] = 'application/json';
    return defaultAxiosClient;
}


