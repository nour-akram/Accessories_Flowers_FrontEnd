import { useMutation } from "@tanstack/react-query";
import { resetPassword } from "../services/authService";
import { queryErrorHandler } from "../utils/queryErrorHandler";
import { useNavigate } from "react-router-dom";
import { querySuccessHandler } from "../utils/querySuccessHandler";

export const useResetPassword = (token: string) => {
  const navigate = useNavigate();
  return useMutation({
    mutationFn: (password: string) => resetPassword(token, password),

    onSuccess: (data) => {
      querySuccessHandler(data, "Password reset successfully");
      navigate("/login");
    },
    onError: queryErrorHandler,
  });
};
