
// import { useNavigate, useLocation } from 'react-router-dom'
// import { ROUTES } from '../routes/Routes'
// import { RouteConfig } from '../routes/RouteConfig';
// import {  useUserStore } from '../store/user.Store';
// import { useAuthStore } from '../store/AuthStore';
// import type { Role } from '../constants/roles';


// export default function ProtectedRoutes  ()  {
    
//     const navigate=useNavigate()
//     // const {role, isAuthenticated } = useAuth();
//      const location=useLocation();
//      const userDetails=useUserStore();
//     //  const role = userDetails?.role;
//      const isAuthenticated= useAuthStore((state)=>state.isAuthenticated);
//     console.log(useAuthStore.getState())
  

//     if (!isAuthenticated){
//         return navigate(ROUTES.login)
//     }

//       if(!userDetails){
//         return null;
//     }
//     const role:Role=userDetails.role

//     const routefind=RouteConfig.find(r=>r.path===location.pathname)
//     if(routefind && !routefind?.roles.includes(role)){
//         return navigate(ROUTES.home)
//     }
    
//   }



import  { useEffect } from 'react';
import { Navigate, Outlet, useNavigate } from 'react-router-dom';

import { ROUTES } from '../routes/Routes';
import { useAuthStore } from '../store/AuthStore';
import AuthFeedback from '../components/Auth/AuthFeedback';
 
// interface ProtectedRouteProps {
//   children: React.ReactNode;
// }
 
const ProtectedRoute=()=>{
  const token = useAuthStore((state) => state.token);
  const navigate = useNavigate();
  
  useEffect(() => {
    if (!token) {
      navigate(ROUTES.login, { replace: true });
    }
  
  }, [token, navigate]);
 
  return token ? (
    <>
      <AuthFeedback />
      <Outlet/>
    </>
  ) : (
    <Navigate to={ROUTES.login} replace />
  );
};
 
export default ProtectedRoute;
