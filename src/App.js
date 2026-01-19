/** @format */

// bsapp/src/App.js
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./controllers/AuthController"; // Only AuthProvider needed here
import AppNavbar from "./components/layout/Navbar";
import AppFooter from "./components/layout/Footer";

// Import the new Route components
import UserRoute from "./components/routes/UserRoute";
import AdminRoute from "./components/routes/AdminRoute";

// Page Components
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import UserDashboardPage from "./pages/Dashboard/UserDashboardPage";
import AdminDashboardPage from "./pages/Dashboard/AdminDashboardPage";
import CertificateRequestsPage from "./pages/CertificateRequestsPage";

const App = () => {
  return (
    <Router>
      <AuthProvider>
        {/* Wrap the entire application with AuthProvider */}
        <AppNavbar /> {/* Your Navbar will be visible on all pages */}
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />

          {/* Protected Route for User Dashboard */}
          <Route
            path="/dashboard"
            element={
              <UserRoute>
                <UserDashboardPage />
              </UserRoute>
            }
          />

          {/* Protected Route for Admin Dashboard */}
          <Route
            path="/admin/dashboard"
            element={
              <AdminRoute>
                <AdminDashboardPage />
              </AdminRoute>
            }
          />

          {/* Route for Request Certificate Page */}
          {/* This route is not protected, allowing public users to request certificates */}
          <Route
            path="/request-certificate"
            element={<CertificateRequestsPage />}
          />

          {/* Fallback for unknown routes */}
          <Route
            path="*"
            element={
              <div
                className="d-flex justify-content-center align-items-center"
                style={{ height: "80vh" }}
              >
                <h1>404: Not Found</h1>
              </div>
            }
          />
        </Routes>
        <AppFooter />
      </AuthProvider>
    </Router>
  );
};

export default App;
