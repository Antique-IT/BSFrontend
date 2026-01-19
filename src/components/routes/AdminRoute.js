// bsapp/src/components/routes/AdminRoute.js
import { Navigate } from "react-router-dom";
import { useAuth } from "../../controllers/AuthController"; // Assuming AuthController is one directory up

// PrivateRoute component for Admin role
const AdminRoute = ({ children }) => {
  const { isAuthenticated, user, loading } = useAuth();

  if (loading) {
    return null; // The AuthProvider itself shows a global spinner
  }

  if (!isAuthenticated || user?.role !== "Admin") {
    // Navigate to login if not authenticated or not an 'admin'
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default AdminRoute;
