import BannerCarousel from "../../../features/home/components/bannerCarousel";
import  ProductCard  from "../../../features/product/components/ProductCard";

import ProductGrid from "../../../features/product/components/ProductGrid";


export const WidgetRegistry ={
    bannerCarousel: BannerCarousel,
    productCard: ProductCard, 
    productGrid: ProductGrid,
}
export type WidgetType = keyof typeof WidgetRegistry