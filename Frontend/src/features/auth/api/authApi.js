import api from "../../../api/axios";
import { API_ENDPOINTS } from "../../../constants/apiEndpoints";

export const registerApi = async (payload) => {
  const response = await api.post(API_ENDPOINTS.AUTH.REGISTER, payload);
  return response.data;
};

export const loginApi = async (payload) => {
  const response = await api.post(API_ENDPOINTS.AUTH.LOGIN, payload);
  return response.data;
};

export const getMeApi = async () => {
  const response = await api.get(API_ENDPOINTS.AUTH.ME);
  return response.data;
};

export const logoutApi = async () => {
  const response = await api.post(API_ENDPOINTS.AUTH.LOGOUT);
  return response.data;
};
