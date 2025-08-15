import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";
import { useTranslation } from "react-i18next";
import useLanguageDirection from "../hooks/useLanguageDirection";
import logo from "../assets/logo.png";

const sections = [
  {
    title: "footer.product",
    items: [
      "footer.autocapture",
      "footer.dataGovernance",
      "footer.virtualEvents",
      "footer.virtualUsers",
      "footer.behavioralAnalytics",
      "footer.connect",
    ],
  },
  {
    title: "footer.explore",
    items: ["footer.resources", "footer.blog", "footer.documents"],
  },
  {
    title: "footer.community",
    items: [
      "footer.communityCentral",
      "footer.support",
      "footer.help",
      "footer.myInfo",
    ],
  },
  {
    title: "footer.company",
    items: [
      "footer.aboutUs",
      "footer.partners",
      "footer.customers",
      "footer.contactUs",
    ],
  },
];

const socials = [FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn];

export default function Footer() {
  const { t } = useTranslation();
  const { lang } = useLanguageDirection();

  return (
    <footer
      className={`bg-black text-[#D6A615] px-4 py-10 text-sm  border-t  border-[#D6A615]${
        lang === "ar" ? "text-right rtl" : "text-left"
      }`}
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
          {sections.map(({ title, items }) => (
            <div key={title}>
              <h3 className="font-semibold mb-2">{t(title)}</h3>
              <ul className="space-y-1 ">
                {items.map((item, index) => (
                  <li key={index} className="opacity-70">{t(item)}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex justify-center my-6">
          <img src={logo} alt="Lotus" className="h-16" />
        </div>

        <div className="flex flex-col  justify-between items-center   text-center gap-4">
          <p>© 2025 ABC. {t("footer.rightsReserved")}</p>
          <div className="flex gap-4 text-lg">
            {socials.map((Icon, idx) => (
              <Icon key={idx} className="hover:text-white cursor-pointer" />
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
