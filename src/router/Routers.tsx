import { Routes, Route } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import { ROUTES } from "../routes/Routes";
import Home from "../pages/home";
import ProtectedRoutes from "./ProtectedRoutes";
import LoginForm from "../pages/sign-in";
import Settings from "../pages/settingsUser/Settings";
import MyTask from "../pages/myTask/MyTask";
import MyRunbook from "../pages/myRunbook"
import ChangePasswordForm from "../pages/LoginForms/ChangePasswordForm/ChangePasswordForm";
import CompanyOnboardingSignIn from "../pages/LoginForms/CompanyOnboardingSignIN/CompanyOnboardingSignIN";
import OnboardUsers from "../pages/LoginForms/OnboardUsersRegister/OnboardUsers";
import UserOnboarding from "../pages/UserOnbording";

export function Routers(){
    return(
       <Routes>
        {/* <Route path="/" element={}/> */}
        <Route path={ROUTES.login} element={<LoginForm/>}/>
        <Route path={ROUTES.setPassword} element={<ChangePasswordForm/>}/>
        <Route path={ROUTES.onBoarding} element={<CompanyOnboardingSignIn /> } />
        
        <Route element={<ProtectedRoutes/>}>
            <Route element={<MainLayout/>}>
                <Route path={'/home'} element={<Home/>}/>
                <Route path={ROUTES.myRunbook} element={<MyRunbook/>}/>
                <Route path={ROUTES.settings} element={<Settings/>}/>
                <Route path={ROUTES.tasks} element={<MyTask/>}/> 
                <Route path={ROUTES.userOnBoarding} element={<UserOnboarding/>}/> 
                <Route path={ROUTES.formUserOnboarding} element={<OnboardUsers/>}/> 
            </Route>
        </Route>
       </Routes>
    )
}
