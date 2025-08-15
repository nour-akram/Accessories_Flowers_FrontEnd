import { Navigate, Outlet } from "react-router-dom";
import { useCheckAuth } from "../hooks/useCheckAuth";


const RequireAuth = () => {
    const { data, isLoading } = useCheckAuth();

  if (isLoading) return <div>Loading...</div>;

  if (!data?.isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
};

export default RequireAuth;
