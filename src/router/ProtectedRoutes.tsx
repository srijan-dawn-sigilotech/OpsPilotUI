import React from 'react'
import { Outlet,Navigate } from 'react-router-dom'
import { ROUTES } from '../routes/Routes'
import { useAuth } from '../hooks/UseAuth';

export default function ProtectedRoutes  ()  {
      const { isAuthenticated } = useAuth();
    

    if (!isAuthenticated){
        return <Navigate to={ROUTES.login} replace/>
    }
    else{
        return <Outlet/>
    }

  }

