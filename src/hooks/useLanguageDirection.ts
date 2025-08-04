import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import type { Language } from "../types/lang";


const useLanguageDirection = () => {
  const { i18n } = useTranslation();
  const lang = i18n.language || "en";

  useEffect(() => {
    const html = document.documentElement;
    html.setAttribute("lang", lang);
    html.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
  }, [lang]);

 const toggleLang = (newLang: Language) => {
   i18n.changeLanguage(newLang);
   localStorage.setItem("i18nextLng", newLang);
 };

  return {
    lang,
    toggleLang,
    isRTL: lang === "ar",
  };
};

export default useLanguageDirection;
