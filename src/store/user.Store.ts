// export function useAuth() {
//   const token = localStorage.getItem("API_token");
//   const role = JSON.parse(localStorage.getItem( "role_person")||"null");
//   const name= JSON.parse(localStorage.getItem( "UserName")||"");



  
//   return {
//     token,
//     role,
//     name,
//     isAuthenticated: !!token,
//   };
// }

import { useEffect, useState } from "react";
import { meService } from "../services/login";
import { useAuthStore } from "./AuthStore";

 
type User={
    username: string;
    role: string;
}

export const useStore =()=>{
  const[user,setUser]=useState<User|null>(null);
  const token=useAuthStore((state)=>state.token);

useEffect(()=>{
  if (!token) return;

  const fetchUser=async ()=>{
      const res=await meService();
      setUser(res.data);

  }
  fetchUser();
    
},[token])


return user;
  
}