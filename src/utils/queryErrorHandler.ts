import { toast } from "react-hot-toast";

export const queryErrorHandler = (error: unknown) => {
  const message = error instanceof Error ? error.message : "An unexpected error occurred";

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
