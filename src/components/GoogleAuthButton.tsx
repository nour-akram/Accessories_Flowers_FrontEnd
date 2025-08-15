import { GoogleLogin } from "@react-oauth/google";
import type { CredentialResponse } from "@react-oauth/google";
import { googleLogin } from "../services/authService";
import { toast } from "react-hot-toast";
import { querySuccessHandler } from "../utils/querySuccessHandler";
import { queryErrorHandler } from "../utils/queryErrorHandler";
import { useNavigate } from "react-router-dom";

const GoogleAuthButton = () => {
  const navigate=useNavigate()
  const handleSuccess = async (response: CredentialResponse) => {
    try {
      const credential = response.credential;
      if (!credential) {
        queryErrorHandler("Google credential missing");
        return;
      }
      const res = await googleLogin(credential);
      querySuccessHandler(res, "Logged in successfully");
      navigate("/", { replace: true });
    } catch (err: unknown) {
      queryErrorHandler(err);
    }
  };

  return (
    <GoogleLogin
      onSuccess={handleSuccess}
      onError={() => toast.error("Google login failed")}
    />
  );
};

export default GoogleAuthButton;
