import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import type { Language } from "../types/lang";

const useLanguageDirection = () => {
  const { i18n } = useTranslation();
  const [lang, setLang] = useState<Language | null>(null);

  useEffect(() => {
    const savedLang =
      (localStorage.getItem("i18nextLng") as Language) ||
      (i18n.language as Language) ||
      "en";

    i18n.changeLanguage(savedLang).then(() => {
      document.documentElement.lang = savedLang;
      document.documentElement.dir = savedLang === "ar" ? "rtl" : "ltr";
      setLang(savedLang);
    });
  }, [i18n]);

  const toggleLang = (newLang: Language) => {
    setLang(newLang);
    localStorage.setItem("i18nextLng", newLang);
    i18n.changeLanguage(newLang);
    document.documentElement.dir = newLang === "ar" ? "rtl" : "ltr";
  };

  return {
    lang,
    toggleLang,
    isRTL: lang === "ar",
    isLoading: lang === null,
  };
};


export default useLanguageDirection;
