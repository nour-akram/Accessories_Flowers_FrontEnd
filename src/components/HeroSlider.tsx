import { useTranslation } from "react-i18next";
import Slider from "react-slick";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import { IoGift } from "react-icons/io5";
import hero from "../assets/hero.jpg";
import hero2 from "../assets/hero2.jpg";
const HeroSlider = () => {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === "ar";

  const slides = [
    {
      title: t("hero.title"),
      button: t("hero.button"),
      image: hero,
    },
    {
      title: t("hero.title"),
      button: t("hero.button"),
      image: hero2,
    },
  ];

  const CustomNextArrow = ({ onClick }: { onClick?: () => void }) => (
    <button
      onClick={onClick}
      className="absolute z-20 right-4 top-1/2 transform -translate-y-1/2  bg-opacity-50 text-black p-2 rounded-full hover:bg-opacity-80 cursor-pointer"
    >
      <FaArrowRight />
    </button>
  );

  const CustomPrevArrow = ({ onClick }: { onClick?: () => void }) => (
    <button
      onClick={onClick}
      className="absolute z-20 left-4 top-1/2 transform -translate-y-1/2  bg-opacity-50 text-black p-2 rounded-full hover:bg-opacity-80 cursor-pointer"
    >
      <FaArrowLeft />
    </button>
  );

  const settings = {
    dots: true,
    infinite: true,
    rtl: isRTL,
    speed: 2000,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
    nextArrow: <CustomNextArrow />,
    prevArrow: <CustomPrevArrow />,
  };

  return (
    <section className="relative w-full">
      <Slider {...settings}>
        {slides.map((slide, index) => (
          <div key={index}>
            <div
              className="h-[480px] flex items-center justify-start relative "
              style={{
                backgroundImage: `url(${slide.image})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              <div className="absolute inset-0 bg-black opacity-50" />
              <div
                className={`relative z-10 text-center flex flex-col ms-15 ${
                  isRTL ? "text-right items-end " : "text-left items-start"
                } max-w-md font-serif`}
              >
                <h1 className="text-3xl md:text-2xl xl:text-5xl font-bold text-black  mb-4 ">
                  {slide.title}
                </h1>
                <button className="flex items-center gap-2 bg-black text-[#D6A615] px-6 py-2 rounded hover:bg-[#D6A615] hover:text-black transition-colors cursor-pointer">
                  <p> {slide.button}</p>
                  <IoGift />
                </button>
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </section>
  );
};

export default HeroSlider;
