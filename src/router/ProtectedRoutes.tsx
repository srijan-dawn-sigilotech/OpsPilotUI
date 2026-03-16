
import { Outlet,Navigate, useLocation } from 'react-router-dom'
import { ROUTES } from '../routes/Routes'
import { RouteConfig } from '../routes/RouteConfig';
import { useStore } from '../store/user.Store';
import { useAuthStore } from '../store/AuthStore';


export default function ProtectedRoutes  ()  {
    

    // const {role, isAuthenticated } = useAuth();
     const location=useLocation();
     const userDetails=useStore();
     const role=userDetails?.user?.role
     const isAuthenticated= useAuthStore((state)=>state.isAuthenticated);
    
    

    if (!isAuthenticated){
        return <Navigate to={ROUTES.login} replace/>
    }
    const routefind=RouteConfig.find(r=>r.path===location.pathname)
    if(routefind && !routefind?.roles.includes(role)){
        return <Navigate to={ROUTES.home}/>
    }
    return <Outlet/>
  }

