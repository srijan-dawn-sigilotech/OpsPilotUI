import { Routes, Route } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import { ROUTES } from "../routes/Routes";
import Home from "../pages/home";
import ProtectedRoutes from "./ProtectedRoutes";
import LoginForm from "../pages/sign-in";

export function Routers(){
    return(
       <Routes>
        {/* <Route path="/" element={}/> */}
        <Route path={ROUTES.login} element={<LoginForm/>}/>
        
        <Route element={<ProtectedRoutes/>}>
            <Route element={<MainLayout/>}>
                <Route path={ROUTES.home} element={<Home/>}/>
            </Route>
        </Route>
       </Routes>
    )
}
