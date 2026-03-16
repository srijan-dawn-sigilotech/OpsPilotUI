import axios from "axios";
import { useAuthStore } from "../store/AuthStore";


const defaultAxiosClient = axios.create({
    baseURL: import.meta.env.VITE_BACKEND_URI
})

  
export const axiosClient = (headers = {}) => {
    defaultAxiosClient.defaults.headers.common = {
        ...defaultAxiosClient.defaults.headers.common,
        ...headers,
    };
    defaultAxiosClient.defaults.headers.common['Content-Type'] = 'application/json';
   
    const token = useAuthStore.getState().token;
    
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