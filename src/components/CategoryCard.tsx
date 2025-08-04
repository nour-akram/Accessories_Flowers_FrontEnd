import type { CategoryCardProps } from "../types/category";

const CategoryCard = ({item,
  index,
  categoryName,
  isRTL,
  isSweets,
  isEvent,
  getItemClass,
  getImageClass,
}: CategoryCardProps) => {
  return (
    <div
      key={item._id}
      className="px-2 overflow-x-auto overflow-y-hidden whitespace-nowrap scrollbar-hide text-[#D6A615]"
    >
      <div
        className={`relative ${getItemClass()} ${
          isEvent ? "rounded-t-full overflow-hidden" : ""
        }`}
      >
        <div className="relative">
          <img
            src={item.imageUrl}
            alt={item.name.en}
            className={`${getImageClass()} ${
              isEvent ? "rounded-t-full" : ""
            } z-0`}
          />
          {isSweets && (
            <>
              <div className="absolute bg-black opacity-60 inset-0"></div>
              <p
                className={`absolute ${
                  index % 2 === 0 ? "top-4" : "bottom-4"
                } left-4 right-4 text-yellow-400 font-semibold text-lg z-20 text-center  capitalize font-serif`}
              >
                {isRTL ? item.name.ar : item.name.en}
              </p>
            </>
          )}
        </div>
        {!isSweets && (
          <p
            className={`${
              categoryName === "accessories" || categoryName === "إكسسوارات"
                ? "text-center"
                : isRTL
                ? "text-right"
                : "text-left"
            } mt-2 text-sm font-medium`}
          >
            {isRTL ? item.name.ar : item.name.en}
          </p>
        )}
      </div>
    </div>
  );
}

export default CategoryCard
