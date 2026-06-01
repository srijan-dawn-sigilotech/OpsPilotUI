import { Outlet, useNavigate } from "react-router-dom";
import Header from "../components/Header/Header";
import Navbar from "../components/NavBarComponent/SideMenuBar";
import { useAuthStore } from "../store/AuthStore";
import { useEffect, useState } from "react";
import { ROLE_REDIRECT } from "../constants/roleRedirect";
import { meService } from "../services/login";
import type { Role } from "../constants/roles";
import NotificationDrawer from "../components/Header/NotificationDrawer";
import { Box } from "@mui/material";

const MainLayout = () => {
  const navigate = useNavigate();
  const token = useAuthStore((state) => state.token);

  useEffect(() => {
    const fetchUser = async () => {
      const { token, setUser } = useAuthStore.getState();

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
  }, [token]);

  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleDrawer = (open: boolean) => {
    setDrawerOpen(open);
  };
  return (
    <>
      <div className="flex h-screen overflow-hidden">
        <Navbar />
        <div className="w-full ">
          <Header onOpenDrawer={() => handleDrawer(!drawerOpen)} />
          <main className="flex-1  px-1 py-5 w-full h-full bg-[#f5f5f5]">
            <Outlet />
          </main>
        </div>
        <Box sx={{ display: "flex", mt: "74px" }}>
        <NotificationDrawer
          open={drawerOpen}
          onClose={() => handleDrawer(false)}
        />
      </Box>
      </div>
      
    </>
  );
};

export default MainLayout;
