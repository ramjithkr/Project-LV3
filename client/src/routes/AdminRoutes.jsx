import { Routes, Route } from "react-router-dom";
import { lazy, Suspense } from "react";

import Loader from "../components/common/Loader";
import AdminProtectedRoute from "../components/protected/AdminProtectedRoute";

// Lazy Layout
const AdminLayout = lazy(() => import("../components/layout/AdminLayout"));

// Lazy Pages
const AdminLogin = lazy(() => import("../features/admin/AdminLogin"));
const AdminDashboard = lazy(() => import("../features/admin/AdminDashboard"));
const ManageUsers = lazy(() => import("../features/admin/ManageUsers"));

const AdminRoutes = () => {
  return (
    <Suspense fallback={<Loader />}>
      <Routes>
        <Route path="login" element={<AdminLogin />} />

        <Route element={<AdminProtectedRoute />}>
          <Route element={<AdminLayout />}>
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="users" element={<ManageUsers />} />
          </Route>
        </Route>
      </Routes>
    </Suspense>
  );
};

export default AdminRoutes;
