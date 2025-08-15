import { toast } from "react-hot-toast";
import axios from "axios";

export const queryErrorHandler = (error: unknown) => {
  let message = "An unexpected error occurred";

  if (axios.isAxiosError(error)) {
    message =
      error.response?.data?.message || error.message || message;
  } else if (error instanceof Error) {
    message = error.message;
  } else if (typeof error === "string") {
    message = error;
  }

  toast.error(message, {
    duration: 5000,
    position: "top-left",
    style: {
      background: "#f8d7da",
      color: "#721c24",
      borderRadius: "8px",
      padding: "16px",
    },
  });
};
