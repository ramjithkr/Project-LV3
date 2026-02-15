import { Navigate, Outlet } from "react-router-dom";
import { useSelector } from "react-redux";

const AdminProtectedRoute = () => {
  const { isAdmin } = useSelector((state) => state.admin);

  return isAdmin ? <Outlet /> : <Navigate to="/unauthorized" />;
};

export default AdminProtectedRoute;
