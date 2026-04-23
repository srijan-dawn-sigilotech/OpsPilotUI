import { Navigate, Outlet,useLocation } from 'react-router-dom';

import { ROUTES } from '../routes/Routes';
import { useAuthStore } from '../store/AuthStore';
import AuthFeedback from '../components/Auth/AuthFeedback';
import { ROLE_PERMISSIONS } from '../constants/permissions';
import { ROLE_REDIRECT } from '../constants/roleRedirect';
 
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
