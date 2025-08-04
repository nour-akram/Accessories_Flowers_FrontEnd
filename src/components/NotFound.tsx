import { Link } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";
import { useTranslation } from "react-i18next";

const NotFound = () => {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-black text-white flex flex-col justify-center items-center p-4 text-center">
      <h1 className="text-9xl font-bold mb-4 text-[#D3A95C]">404</h1>
      <p className="text-2xl mb-6">{t("pageNotFound") || "Page Not Found"}</p>
      <Link
        to="/"
        className="flex items-center gap-2 text-[#D3A95C] hover:underline"
      >
        <FaArrowLeft />
        {t("backToHome") || "Back to Home"}
      </Link>
    </div>
  );
};

export default NotFound;
