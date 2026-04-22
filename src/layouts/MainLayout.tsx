import { Outlet,useNavigate } from "react-router-dom";
import Header from "../components/Header/Header";
import Navbar from "../components/NavBarComponent/SideMenuBar";
import { useAuthStore } from "../store/AuthStore";
import { useEffect } from "react";
import { ROLE_REDIRECT } from "../constants/roleRedirect";
import { meService } from "../services/login";
import type { Role } from "../constants/roles";

const MainLayout=()=>{
   const navigate = useNavigate();
const token = useAuthStore((state) => state.token);

useEffect(() => {
   
  const fetchUser = async () => {
    const { user, token, setUser } = useAuthStore.getState();

    if (!token) return;

    try {
      const res = await meService();
      const newUser = res.data.user;
      setUser(newUser);

      // if(user){
      //   const redirectPath = ROLE_REDIRECT[newUser.role as Role];
      //   navigate(redirectPath);
      // }
       if (location.pathname === "/" || location.pathname === "/login") {
        const redirectPath = ROLE_REDIRECT[newUser.role as Role];
        navigate(redirectPath, { replace: true });
      }

    } catch (error) {
      console.error("fetchMe failed:", error);

    }
  };

 fetchUser();
}, [token,location.pathname,navigate]);


  return (
    <>
      <div className="flex ">
        <Navbar/>
        <div className="grid w-full">
          <Header/>
          <main className="flex-1 overflow-y-auto px-5 py-5 h-[90vh] bg-[#f5f5f5]">
            <Outlet/>
          </main>
        </div>
      </div>
    </>
  );
};

export default MainLayout;
