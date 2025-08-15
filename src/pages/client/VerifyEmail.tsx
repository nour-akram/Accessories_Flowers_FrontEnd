import { useEffect } from "react";
import {  useParams } from "react-router-dom";
import { useVerifyEmail } from "../../hooks/useVerifyEmail";
import { useTranslation } from "react-i18next";

const VerifyEmail = () => {
  const { token } = useParams();
  const { t } = useTranslation();

  const { mutate, isPending, isSuccess, isError } = useVerifyEmail();

  useEffect(() => {
    if (token) {
        mutate(token);
        console.log(token,"this is the token");
        
    } else {
        console.log("no token");
        
    }
  }, [token, mutate]);

  return (
    <div className="flex items-center justify-center h-screen">
      {isPending && <p>{t("verifyEmail.verifying")}</p>}
      {isSuccess && <p>{t("verifyEmail.success")}</p>}
      {isError && <p>{t("verifyEmail.error")}</p>}
    </div>
  );
};

export default VerifyEmail;
