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
import { useLocation, useNavigate } from "react-router-dom";
import { ROUTES } from "../routes/Routes";
import type { Role } from "../constants/roles";


type user = {
  username: string;
  role: Role;
  userId?: number;
}

export const useStore = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [user, setUser] = useState<user | null>(null);
  const token = useAuthStore((state) => state.token);
  const userId = location.state?.userId;
  
  
  useEffect(() => {
    if (!token) {
      console.log(userId);
      
      navigate(ROUTES.setPassword, {
        state: { userId: Number(userId) }
      })
    };

    const fetchUser = async () => {
      const res = await meService();
      setUser(res.data.user);

    }
    fetchUser();

  }, [token,navigate,userId])


  return user;

}