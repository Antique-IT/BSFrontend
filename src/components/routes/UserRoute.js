// bsapp/src/components/routes/UserRoute.js
import { Navigate } from "react-router-dom";
import { useAuth } from "../../controllers/AuthController"; // Assuming AuthController is one directory up

// PrivateRoute component for User role
const UserRoute = ({ children }) => {
  const { isAuthenticated, user, loading } = useAuth();

  if (loading) {
    return null; // The AuthProvider itself shows a global spinner
  }

  if (!isAuthenticated || user?.role !== "Standard") {
    // Navigate to login if not authenticated or not a 'user'
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default UserRoute;
