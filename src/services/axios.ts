import axios from "axios";
import { getFromLocalStorage } from "../utils/localstorage";
import { AUTH_TOKEN } from "../constants/constants";

// const axiosInstance = axios.create({
//   baseURL: "http://localhost:3002",
//   headers: {
//     "Content-Type": "application/json",
//   },
// });

const defaultAxiosClient = axios.create({
    baseURL: import.meta.env.VITE_BACKEND_URI
})


const getToken = () => {
  const token = localStorage.getItem("API_token");

  if (!token) return null;

  try {
    return JSON.parse(token);
  } catch {
    return null;
  }
};


export const axiosClient = (headers = {}) => {
    defaultAxiosClient.defaults.headers.common = {
        ...defaultAxiosClient.defaults.headers.common,
        ...headers,
    };
    defaultAxiosClient.defaults.headers.common['Content-Type'] = 'application/json';
    // const token: any = getFromLocalStorage(AUTH_TOKEN)
    const token = getFromLocalStorage<{ accessToken: string }>("API_token");
    console.log(token);
    
    if (token) {
        defaultAxiosClient.defaults.headers.common['Authorization'] = `Bearer ${token}`
    }
    return defaultAxiosClient
}

export const axiosClientWithoutAuth = (headers = {}) => {
    defaultAxiosClient.defaults.headers.common = {
        ...defaultAxiosClient.defaults.headers.common,
        ...headers,
    };
    defaultAxiosClient.defaults.headers.common['Content-Type'] = 'application/json';
    return defaultAxiosClient
}



// axiosInstance.interceptors.request.use((config)=>{
//     const token=localStorage.getItem("auth");
//     if(token){
//         config.headers.Authorization=`Bearer ${token}`
//     }
//     return config;
// },(error)=>Promise.reject(error));


// axiosInstance.interceptors.response.use(
//   (response) => response,
//   (error) => {
//     if (error.response?.status === 401) {
//       console.log("Unauthorized - maybe redirect to login");
//     }

//     return Promise.reject(error);
//   }
// );

// export default axiosInstance;