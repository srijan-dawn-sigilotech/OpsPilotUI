import { Routes, Route } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import { ROUTES } from "../routes/Routes";
import Home from "../pages/home";
import ProtectedRoutes from "./ProtectedRoutes";
import LoginForm from "../pages/sign-in";
import Settings from "../pages/settingsUser/Settings";
import MyTask from "../pages/myTask/MyTask";
import MyRunbook from "../pages/myRunbook"

export function Routers(){
    return(
       <Routes>
        {/* <Route path="/" element={}/> */}
        <Route path={ROUTES.login} element={<LoginForm/>}/>
        
        <Route element={<ProtectedRoutes/>}>
            <Route element={<MainLayout/>}>
                <Route path={ROUTES.home} element={<Home/>}/>
                <Route path={ROUTES.myRunbook} element={<MyRunbook/>}/>
                <Route path={ROUTES.settings} element={<Settings/>}/>
                <Route path={ROUTES.tasks} element={<MyTask/>}/> 
            </Route>
        </Route>
       </Routes>
    )
}
