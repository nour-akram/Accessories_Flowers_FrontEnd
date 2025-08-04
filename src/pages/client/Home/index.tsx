import HeroSlider from "../../../components/HeroSlider";
import CategorySlider from "../../../components/CategorySlider";
import useLanguageDirection from "../../../hooks/useLanguageDirection";

export default function Home() {

  const { isRTL } = useLanguageDirection();

  const categories = [
    { en: "Flowers", ar: "ورد", slides: 4 },
    { en: "antiques", ar: "تحف", slides: 3 },
    { en: "accessories", ar: "إكسسوارات", slides: 5 },
    { en: "sweets", ar: "حلويات", slides: 3 },
    { en: "Event Planning", ar: "تنظيم المناسبات", slides: 6 },
    { en: "perfumes", ar: "العطور", slides: 5 },
  ];

  return (
    <div>
      <HeroSlider />
      {categories.map((cat) => (
        <CategorySlider
          key={cat.en}
          categoryName={isRTL ? cat.ar : cat.en}
          categoryKey={cat.en} 
          noSlideToShow={cat.slides}
          isRTL={isRTL}
        />
      ))}
    </div>
  );
}
