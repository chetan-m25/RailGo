import { Navigate, Outlet } from "react-router-dom";
import useAuth from "../features/auth/hooks/useAuth";
import { ROUTES } from "../constants/routes";
import GlobalLoader from "../shared/components/GlobalLoader";

const AdminRoute = () => {
  const { isAuthenticated, isInitializing, user } = useAuth();

  if (isInitializing) {
    return <GlobalLoader />;
  }

  if (!isAuthenticated) {
    return <Navigate to={ROUTES.LOGIN} replace />;
  }

  if (user?.role !== "admin") {
    return <Navigate to={ROUTES.TRAINS} replace />;
  }

  return <Outlet />;
};

export default AdminRoute;
