export type CategoryItem = {
  _id: string;
  name: {
    ar: string;
    en: string;
  };
  slug: string;
  parent?: string | null;
  imageUrl?: string;
  createdAt: string;
  updatedAt: string;
};




export type PropsForCategorySlider = {
  categoryName: string;
  categoryKey: string;
  noSlideToShow: number;
  isRTL: boolean;
};



export type CategoryCardProps = {
  item: CategoryItem;
  index: number;
  categoryName: string;
  isRTL: boolean;
  isSweets: boolean;
  isEvent: boolean;
  getItemClass: () => string;
  getImageClass: () => string;
};