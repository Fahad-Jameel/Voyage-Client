import axios from "axios";

const API_BASE_URL =
  process.env.REACT_APP_API_BASE_URL || "http://192.168.137.34:5000";

const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

const handleError = (error) => {
  if (error.response) {
    const message = error.response.data.message || "Request failed";
    throw new Error(message);
  } else if (error.request) {
    throw new Error(
      "No response from server. Please check your internet connection."
    );
  } else {
    throw new Error("Error setting up request. Please try again.");
  }
};

const apiService = {
  login: async (email, password) => {
    try {
      const loginData = { userEmail: email, userPassword: password };
      const response = await axiosInstance.post(
        "/UserProfile/AuthenticateUser",
        loginData
      );

      if (response.data.userId) {
        localStorage.setItem("userId", response.data.userId);
      }

      return response.data;
    } catch (error) {
      handleError(error);
    }
  },
};

export default apiService;
