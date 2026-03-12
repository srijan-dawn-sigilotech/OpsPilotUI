import React from 'react'
import { Outlet,Navigate, useLocation } from 'react-router-dom'
import { ROUTES } from '../routes/Routes'
import { useAuth } from '../UseAuthhooks/UseAuth';
import { RouteConfig } from '../routes/RouteConfig';

export default function ProtectedRoutes  ()  {
    const {role, isAuthenticated } = useAuth();
    const location=useLocation();
    

    if (!isAuthenticated){
        return <Navigate to={ROUTES.login} replace/>
    }
    const routefind=RouteConfig.find(r=>r.path===location.pathname)
    if(routefind && !routefind?.roles.includes(role)){
        return <Navigate to={ROUTES.home}/>
    }
    return <Outlet/>
  }

