import Slider from "react-slick";
import { useCategoryData } from "../hooks/useCategoryData";
import type { CategoryItem, PropsForCategorySlider } from "../types/category";
import { HiChevronRight } from "react-icons/hi";
import { useTranslation } from "react-i18next";
import CategoryCard from "./CategoryCard";
import { useEffect } from "react";
import { queryErrorHandler } from "../utils/queryErrorHandler";
import Loader from "./Loader";
import { Link } from "react-router-dom";

const CategorySlider = ({
  categoryName,
  noSlideToShow,
  isRTL,
}: PropsForCategorySlider) => {
  const { data, isLoading, error } = useCategoryData(categoryName);
  const { t } = useTranslation();

  useEffect(() => {
    if (error) {
      queryErrorHandler(error);
    }
  }, [error]);

  if (isLoading)
    return (
      <div className="flex justify-center items-center h-64">
        <Loader />
      </div>
    );

  const settings = {
    dots: true,
    infinite: false,
    speed: 500,
    slidesToShow: noSlideToShow,
    slidesToScroll: 2,
    arrows: false,
    responsive: [
      {
        breakpoint: 1024,
        settings: { slidesToShow: 3 },
      },
      {
        breakpoint: 768,
        settings: { slidesToShow: 2 },
      },
      {
        breakpoint: 480,
        settings: { slidesToShow: 1 },
      },
    ],
  };

  const getItemClass = () => {
    switch (categoryName.toLowerCase()) {
      case "flowers":
      case "ورد":
        return "rounded-0 overflow-hidden  cursor-pointer";
      case "antiques":
      case "تحف":
        return "cursor-pointer shadow-md";
      case "accessories":
      case "إكسسوارات":
        return "rounded-full  cursor-pointer";
      case "sweets":
      case "حلويات":
        return "cursor-pointer";
      case "event planning":
        return " cursor-pointer";
      case "perfumes":
      case "تنظيم المناسبات":
      case "العطور":
        return "rounded-lg  shadow  cursor-pointer";
      default:
        return "p-2";
    }
  };

  const getImageClass = () => {
    switch (categoryName.toLowerCase()) {
      case "flowers":
      case "ورد":
        return "w-full h-80 object-cover rounded-0";
      case "antiques":
      case "تحف":
        return "w-full h-100 object-cover";
      case "accessories":
      case "إكسسوارات":
        return "w-40 h-40 object-cover mx-auto rounded-full";
      case "sweets":
      case "حلويات":
        return "w-full h-100 object-cover mx-auto";
      case "event planning":
      case "تنظيم المناسبات":
        return "w-full h-60 object-cover rounded-md";
      case "perfumes":
      case "العطور":
        return "w-full h-80 object-cover rounded-md";
      default:
        return "w-full h-40 object-cover";
    }
  };

  const isSweets =
    categoryName.toLowerCase() === "sweets" || categoryName === "حلويات";
  const isEvent =
    categoryName.toLowerCase() === "event planning" ||
    categoryName === "تنظيم المناسبات";
  return (
    <section className="py-6 px-4 my-5">
      <div className="flex justify-between items-center mb-5 px-2 text-[#D6A615]">
        <h2
          className={`text-xl font-semibold  capitalize  relative ${
            isRTL ? "categoryNameAr" : "categoryName"
          }`}
        >
          {categoryName}
        </h2>
        <Link
          className="text-lg flex items-center cursor-pointer"
          to={`/category/${categoryName}`}
        >
          <span>{t("more")}</span>
          <HiChevronRight className={`text-xl ${isRTL ? "rotate-180" : ""}`} />
        </Link>
      </div>
      <Slider {...settings}>
        {data?.map((item: CategoryItem, index: number) => {
          return (
            <CategoryCard
              key={item._id}
              item={item}
              index={index}
              categoryName={categoryName}
              isRTL={isRTL}
              isSweets={isSweets}
              isEvent={isEvent}
              getItemClass={getItemClass}
              getImageClass={getImageClass}
            />
          );
        })}
      </Slider>
    </section>
  );
};

export default CategorySlider;
