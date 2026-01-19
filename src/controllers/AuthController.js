/** @format */

// bsapp/src/controllers/AuthController.js
import React, { createContext, useState, useContext, useEffect } from "react";
import { findUser } from "../db/usersDB"; // Import the lookup function (Server-side simulation)

// Storage Key to simulate the HttpOnly cookie storage
const TOKEN_KEY = "mock_jwt_token";

// --- Mock JWT Functions (Simulating Server-Side JWT Handling) ---
const encodeMockJWT = (payload) => {
  const encodedPayload = btoa(JSON.stringify(payload));
  return `mockHeader.${encodedPayload}.mockSignature`;
};

const decodeMockJWT = (token) => {
  try {
    const parts = token.split(".");
    if (parts.length !== 3) throw new Error("Invalid JWT format");
    const payload = parts[1];
    return JSON.parse(atob(payload));
  } catch (e) {
    console.error("Failed to decode JWT:", e);
    return null;
  }
};
// ----------------------------------------------------------------

// Create the Auth Context (Still the core mechanism)
const AuthContext = createContext(null);

// Auth Provider Component
// This component acts as the "Controller" for the authentication state
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // --- Initial Authentication Check ---
  const checkAuthStatus = async () => {
    try {
      const token = sessionStorage.getItem(TOKEN_KEY);
      if (!token) return;

      const decodedUser = decodeMockJWT(token);

      if (decodedUser) {
        setUser(decodedUser);
      } else {
        sessionStorage.removeItem(TOKEN_KEY);
      }
    } catch (error) {
      console.error("Auth check error:", error);
      sessionStorage.removeItem(TOKEN_KEY);
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    checkAuthStatus();
  }, []);

  // --- Login Function ---
  const login = async (username, password) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const foundUser = findUser(username, password);

        if (foundUser) {
          const jwtToken = encodeMockJWT(foundUser);

          sessionStorage.setItem(TOKEN_KEY, jwtToken);

          setUser(foundUser);

          resolve({ message: "Login successful", user: foundUser });
        } else {
          setUser(null);
          reject(new Error("Invalid credentials"));
        }
      }, 500);
    });
  };

  // --- Logout Function ---
  const logout = async () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        setUser(null);
        sessionStorage.removeItem(TOKEN_KEY);
        resolve({ message: "Logout successful" });
      }, 500);
    });
  };

  const contextValue = {
    user,
    isAuthenticated: !!user,
    loading,
    login,
    logout,
    checkAuthStatus,
  };

  if (loading) {
    return (
      <div
        className="d-flex justify-content-center align-items-center"
        style={{ height: "100vh" }}
      >
        <p>Loading session...</p>
      </div>
    );
  }

  return (
    <AuthContext.Provider value={contextValue}>{children}</AuthContext.Provider>
  );
};

// Custom hook to easily consume the AuthContext
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
