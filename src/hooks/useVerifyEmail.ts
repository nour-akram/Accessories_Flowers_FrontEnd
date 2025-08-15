import { useMutation } from "@tanstack/react-query";
import { verifyEmail } from "../services/authService";
import { queryErrorHandler } from "../utils/queryErrorHandler";
import { querySuccessHandler } from "../utils/querySuccessHandler";
import { useNavigate } from "react-router-dom";

export const useVerifyEmail = () => {
  const navigate = useNavigate();
  return useMutation({
    mutationFn: verifyEmail,

    onSuccess: (data) => {
      querySuccessHandler(data, "Email verified successfully!");
      setTimeout(() => navigate("/login"), 2000);
    },
    onError: queryErrorHandler,
  });
};
