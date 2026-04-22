import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api",
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const responseData = error?.response?.data;

    if (Array.isArray(responseData?.errors) && responseData.errors.length > 0) {
      error.userMessage = responseData.errors[0]?.msg;
    } else {
      error.userMessage =
        responseData?.message || error?.message || "Request failed";
    }

    return Promise.reject(error);
  },
);

export default api;
