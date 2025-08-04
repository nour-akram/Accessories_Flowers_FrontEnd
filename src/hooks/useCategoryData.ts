import { useQuery } from "@tanstack/react-query";
import { getCategoryItems } from "../services/categoryService";

export const useCategoryData = (category: string) => {
  return useQuery({
    queryKey: ["category", category],
    queryFn: () => getCategoryItems(category),
    staleTime: 5 * 60 * 1000,
  });
};
