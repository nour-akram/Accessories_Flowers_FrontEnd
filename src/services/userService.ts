import API from "../lib/axios";

export const getUserProfile = async () => {
  const response = await API.get(`/users/profile`, { withCredentials: true });
  return response.data;
};

