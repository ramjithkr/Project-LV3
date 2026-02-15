import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";

import Loader from "../components/common/Loader";
import UserProtectedRoute from "../components/protected/UserProtectedRoute";

// Lazey Layout
const UserLayout = lazy(
  () => import("../components/layout/userLayout/UserLayout"),
);
// Lazy pages
const Dashboard = lazy(() => import("../features/user/Dashboard"));
const Profile = lazy(() => import("../features/user/Profile"));

const UserRoutes = () => (
  <Suspense fallback={<Loader />}>
    <Routes>
      <Route element={<UserProtectedRoute />}>
        <Route element={<UserLayout />}>  
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="profile" element={<Profile />} />
        </Route>
      </Route>
    </Routes>
  </Suspense>
);

export default UserRoutes;
