import BannerCarousel from "../../Features/home/components/bannerCarousel";
import  ProductCard  from "../../Features/product/components/ProductCard";

import ProductGrid from "../../Features/product/components/ProductGrid";


export const WidgetRegistry ={
    bannerCarousel: BannerCarousel,
    productCard: ProductCard, 
    productGrid: ProductGrid,
}
export type WidgetType = keyof typeof WidgetRegistry