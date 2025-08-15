import { z } from "zod";
import type { registerSchema } from "../validations/registerSchema";
import type { loginSchema } from "../validations/loginSchema";
import type { forgotSchema } from "../validations/forgotSchema";

export type RegisterInput = z.infer<typeof registerSchema>;

export type RegisterResponse = {
  message: string;
  userId?: string;
};

export type GoogleLoginResponse = {
  message: string;
  user: {
    id: string;
    username: string;
    email: string;
    userImage?: string;
  };
};

export type LoginInput = z.infer<typeof loginSchema>;
export type ForgotInput = z.infer<typeof forgotSchema>;
export type ResetInput = { password: string; confirmPassword: string };
