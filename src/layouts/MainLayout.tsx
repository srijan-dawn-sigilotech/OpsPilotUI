import { Outlet } from "react-router-dom";
import Header from "../components/Header";
import Navbar from "../components/NavBarComponent/Navbar";

const MainLayout = () => {
  return (
    <>
      <div className="flex w-screen">
        <Navbar/>
        <Header/>
      </div>
    </>
  );
};

export default MainLayout;
