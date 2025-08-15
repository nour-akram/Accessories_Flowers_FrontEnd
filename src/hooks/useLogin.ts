import { useMutation } from "@tanstack/react-query";
import { login } from "../services/authService";
import { queryErrorHandler } from "../utils/queryErrorHandler";
import { querySuccessHandler } from "../utils/querySuccessHandler";
import { useNavigate } from "react-router-dom";

export const useLogin = () => {
  const navigate=useNavigate();
  return useMutation({
    mutationFn: login,

    onSuccess: (data) => {
      querySuccessHandler(data, "Logged in successfully");
      navigate("/", { replace: true });
    },
    onError: queryErrorHandler,
  });
};
