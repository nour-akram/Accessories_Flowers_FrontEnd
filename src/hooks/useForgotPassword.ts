import { useMutation } from "@tanstack/react-query";
import { forgotPassword } from "../services/authService";
import { queryErrorHandler } from "../utils/queryErrorHandler";
import { querySuccessHandler } from "../utils/querySuccessHandler";

export const useForgotPassword = () => {
  return useMutation({
    mutationFn: forgotPassword,
    onSuccess: (data) => querySuccessHandler(data, "Check your email"),
    onError: queryErrorHandler,
  });
};
