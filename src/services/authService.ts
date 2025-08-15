import API from "../lib/axios";
import type {
  ForgotInput,
  GoogleLoginResponse,
  LoginInput,
  RegisterInput,
  RegisterResponse,
} from "../types/auth";

export const register = async (
  data: RegisterInput
): Promise<RegisterResponse> => {
  // console.log(data,"this is data");

  const response = await API.post("/auth/register", data);
  return response.data;
};

export const verifyEmail = async (token: string) => {
  const response = await API.get(`/auth/verify-email/${token}`);
  return response.data;
};

export const googleLogin = async (
  credential: string
): Promise<GoogleLoginResponse> => {
  const response = await API.post("/auth/google-login", { credential });
  return response.data;
};

export const login = async (data: LoginInput) => {
  const res = await API.post("/auth/login", data);
  return res.data;
};

export const forgotPassword = async (data: ForgotInput) => {
  const res = await API.post("/auth/forgot-password", data);
  return res.data;
};

export const resetPassword = async (token: string, password: string) => {
  const res = await API.post(`/auth/reset-password/${token}`, { password });
  return res.data;
};

export const CheckAuth = async () => {
  const res = await API.get("/auth/check-auth", { withCredentials: true });
  return res.data;
};
