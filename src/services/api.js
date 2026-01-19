/** @format */

// bsapp/src/services/api.js
import axios from "axios";

const API_URL = process.env.REACT_APP_API_URL || "https://localhost:5001/api";

const api = axios.create({
  baseURL: API_URL,
  withCredentials: true, // IMPORTANT: Allows sending/receiving cookies
  headers: {
    "Content-Type": "application/json",
  },
});

// Optional: Axios Interceptor for SSL (for development only)
// Note: For self-signed certs with Axios, you might need to
// configure Node.js or run an agent that bypasses SSL verification.
// However, the `proxy` in package.json often handles this for dev server.
// If you encounter SSL errors, this might be a place to investigate more advanced Axios config.
// In many cases, simply disabling SSL verification in Postman/Insomnia is enough for testing.

export default api;
