import { Outlet,useNavigate } from "react-router-dom";
import Header from "../components/Header/Header";
import Navbar from "../components/NavBarComponent/SideMenuBar";
import { useAuthStore } from "../store/AuthStore";
import { useEffect } from "react";
import { ROLE_REDIRECT } from "../constants/roleRedirect";
import { fetchMeHelper } from "../utils/Helper";



const MainLayout=()=>{
    const navigate = useNavigate();

  const user = useAuthStore((state) => state.user);
  const token = useAuthStore((state) => state.token);

  useEffect(() => {
    const fetchUser = async () => {
      await fetchMeHelper();
    };

    if (!user && token) {
      fetchUser();
    }
  }, [user, token]);

  useEffect(() => {
    if (!user) return;

    const redirectPath = ROLE_REDIRECT[user.role];
    navigate(redirectPath);
  }, [user, navigate]);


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
