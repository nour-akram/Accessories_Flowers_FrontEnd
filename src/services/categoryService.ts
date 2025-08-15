import { AxiosError } from "axios";
import API from "../lib/axios";

export const getCategoryItems = async (category: string) => {
  try {
    const res = await API.get(`/categories/subcategories/${category}`);
    return res.data;
  } catch (error) {
    const axiosError = error as AxiosError<{ error: string }>;

    const message =
      axiosError.response?.data?.error ||
      axiosError.message ||
      "An unexpected error occurred while fetching category items";

    throw new Error(message);
  }
};
