import { Outlet } from "react-router-dom";
import Header from "../components/Header/Header";
import Navbar from "../components/NavBarComponent/SideMenuBar";

const MainLayout = () => {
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
