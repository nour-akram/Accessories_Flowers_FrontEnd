import { useQuery } from "@tanstack/react-query";
import { getUserProfile } from "../services/userService";


export const useGetProfile = () => {
  return useQuery({
    queryKey: ["profile"],
    queryFn: getUserProfile,
  });
};
