import { useState } from "react";
import {
  FiMenu,
  FiUser,
  FiShoppingBag,
  FiSearch,
  FiGlobe,
} from "react-icons/fi";
import useLanguageDirection from "../hooks/useLanguageDirection";
import { useTranslation } from "react-i18next";
import logo from "../assets/logo.png";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showLangs, setShowLangs] = useState(false);
  const { lang, toggleLang } = useLanguageDirection();
  const { t } = useTranslation();
  const navigate = useNavigate();
  return (
    <header className="sticky top-0 z-50 text-[#D6A615] border-b border-[#D6A615] bg-black shadow-md">
      <div className="container-fluid mx-auto px-5 py-3 pb-1 flex items-center justify-between">
        <div className="flex items-center gap-5">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-[1.7rem] cursor-pointer"
          >
            <FiMenu />
          </button>

          <div className="hidden md:flex w-70 items-center border-b border-[#D6A615] pb-1 gap-2">
            <FiSearch className="mr-2 text-xl" />
            <input
              type="text"
              placeholder={t("search")}
              className="bg-transparent outline-none text-sm text-[#D6A615] placeholder-[#D6A615]"
            />
          </div>
        </div>

        <div
          className="text-center cursor-pointer"
          onClick={() => navigate("/")}
        >
          <img src={logo} alt="logo" className="mx-auto w-18 md:w-23" />
        </div>

        <div className="flex items-center gap-5 text-xl relative">
          <FiUser
            className="cursor-pointer"
            onClick={() => navigate("/profile")}
          />
          <FiShoppingBag className="cursor-pointer" />

          <div className="relative">
            <FiGlobe
              className="cursor-pointer"
              onClick={() => setShowLangs((prev) => !prev)}
            />
            {showLangs && (
              <div
                className={`absolute mt-2 p-2 z-1000  text-[#D6A615]  rounded shadow-lg bg-black ${
                  lang === "ar" ? "left-0" : "right-0"
                }`}
              >
                <button
                  className="block w-full text-center hover:bg-[#D6A615] hover:text-black cursor-pointer p-2"
                  onClick={() => {
                    toggleLang("en");
                    setShowLangs(false);
                  }}
                >
                  English
                </button>
                <button
                  className="block w-full text-center hover:bg-[#D6A615] hover:text-black cursor-pointer p-2"
                  onClick={() => {
                    toggleLang("ar");
                    setShowLangs(false);
                  }}
                >
                  العربية
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="md:hidden px-4 pb-2 mt-2">
        <div className="flex items-center border-b border-yellow-500">
          <FiSearch className="mr-2 text-[1.7rem]" />
          <input
            type="text"
            placeholder={t("search")}
            className="bg-transparent outline-none text-xl text-[#D6A615] placeholder-[#D6A615] w-full"
          />
        </div>
      </div>
    </header>
  );
};

export default Navbar;
