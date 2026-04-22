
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
import { Navigate, Outlet,useLocation } from 'react-router-dom';

import { ROUTES } from '../routes/Routes';
import { useAuthStore } from '../store/AuthStore';
import AuthFeedback from '../components/Auth/AuthFeedback';
import { ROLE_PERMISSIONS } from '../constants/permissions';
import { ROLE_REDIRECT } from '../constants/roleRedirect';
 
// interface ProtectedRouteProps {
//   children: React.ReactNode;
// }
const ProtectedRoute=()=>{
  const token = useAuthStore((state) => state.token);
  const isHydrated = useAuthStore((state) => state._hasHydrated); 
  const user = useAuthStore((state) => state.user);
  const location = useLocation();
  if (!isHydrated) return <p>Loading...</p>; 
  // useEffect(() => {
  //   if (isHydrated && !token) {
  //     navigate(ROUTES.login, { replace: true });
  //   }
  // }, [token, navigate]);
    if (!token) {
    return <Navigate to={ROUTES.login} replace />;
  }
  if (user) {
    const allowedRoutes = ROLE_PERMISSIONS[user.role];
    const isAllowed = allowedRoutes.some((route) =>
      location.pathname.startsWith(route)
    );
    if (!isAllowed) {
      const fallback = ROLE_REDIRECT[user.role];
      return <Navigate to={fallback} replace />;
    }
  }
 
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
