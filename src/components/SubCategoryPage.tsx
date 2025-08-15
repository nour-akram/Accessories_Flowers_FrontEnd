import { useParams } from "react-router-dom";
import { useCategoryData } from "../hooks/useCategoryData";
import Loader from "./Loader";
import { Link } from "react-router-dom";
import { useEffect } from "react";
import { queryErrorHandler } from "../utils/queryErrorHandler";
import type { CategoryItem } from "../types/category";
import { useTranslation } from "react-i18next";
import useLanguageDirection from "../hooks/useLanguageDirection";

const SubCategoryPage = () => {
  const { categoryName } = useParams();
  const { t } = useTranslation();
  const { lang } = useLanguageDirection();
  const { data, isLoading, error } = useCategoryData(categoryName ?? "");

  useEffect(() => {
    if (!categoryName) return;
    if (error || !data) {
      queryErrorHandler(error);
    }
  }, [error, data, categoryName]);

  if (!categoryName)
    return <div className="text-white text-center py-10">Invalid category</div>;

  if (isLoading) return <Loader />;

  return (
    <div className="bg-black min-h-screen text-[#D6A615] py-10 px-5">
      <h1 className="text-3xl font-bold mb-8 text-center">
        {categoryName} - {t("subcategories")}
      </h1>
      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {data?.map((subcat: CategoryItem) => (
          <Link
            to={`/products/${subcat.slug}`}
            key={subcat._id}
            className=" text-[#D6A615]   hover:scale-105 transition-transform duration-300 shadow-2xl  p-0 overflow-hidden"
          >
            {subcat.imageUrl && (
              <img
                src={subcat.imageUrl}
                alt={subcat.name.en}
                className="w-full h-60 object-cover "
              />
            )}

            <h2 className="text-lg font-semibold mb-2">
              {} {lang === "en" ? subcat.name.en : subcat.name.ar}
            </h2>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default SubCategoryPage;
