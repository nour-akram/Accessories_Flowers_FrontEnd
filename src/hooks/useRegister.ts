import { useMutation } from "@tanstack/react-query";
import { register } from "../services/authService";
import { queryErrorHandler } from "../utils/queryErrorHandler";
import type { RegisterInput } from "../types/auth";
import { querySuccessHandler } from "../utils/querySuccessHandler";

export const useRegister = () => {
  return useMutation({
    mutationFn: (data: RegisterInput) => register(data),

    onSuccess: (data) =>
      querySuccessHandler(data, "Check your email to verify your account"),
    onError: queryErrorHandler,
  });
};
