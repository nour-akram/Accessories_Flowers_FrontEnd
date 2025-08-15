import { toast } from "react-hot-toast";

type SuccessData = {
  message?: string;
};

export const querySuccessHandler = (
  data: SuccessData,
  defaultMessage = "done successfully"
) => {
  toast.success(data?.message || defaultMessage, {
    position: "top-left",
    duration: 4000,
    style: {
      background: "#d4edda",
      color: "#155724",
      borderRadius: "8px",
      padding: "12px",
    },
  });
};
