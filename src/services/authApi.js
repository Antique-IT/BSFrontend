/** @format */

// bsapp/src/services/authApi.js
import api from "./api"; // Our configured Axios instance

const authApi = {
  login: async (username, password) => {
    try {
      const response = await api.post("/auth/login", { username, password });
      return response.data; // Contains message, user object
    } catch (error) {
      throw error;
    }
  },

  logout: async () => {
    try {
      const response = await api.post("/auth/logout");
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  refreshToken: async () => {
    try {
      const response = await api.post("/auth/refresh-token");
      return response.data; // Contains message
    } catch (error) {
      throw error;
    }
  },

  getMe: async () => {
    try {
      const response = await api.get("/users/me");
      return response.data; // Contains message, user object
    } catch (error) {
      throw error;
    }
  },
};

export default authApi;
