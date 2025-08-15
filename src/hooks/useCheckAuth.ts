import { useQuery } from "@tanstack/react-query";
import { CheckAuth } from "../services/authService";

export const useCheckAuth = () => {
  return useQuery({
    queryKey: ["auth-check"],
    queryFn: CheckAuth,
    retry:false
  });
};



