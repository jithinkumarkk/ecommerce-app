import productsData from "./products.json";

export type productItem = {
  id: number;
  name: string;
  brand: string;
  price: number;
  image: string;

  originalPrice: number;
  discount: number;
  categoryPath: string;
  images: string[];

  rating: number;
  ratingCount: number;
  reviewCount: number;

  sizes: {
    name: string;
    stock: number;
  }[];

  description: string;

  specifications: {
    fabric: string;
    color: string;
    fit: string;
    occasion: string;
    washCare: string;
    length: string;
    sleeveLength: string;
    pattern: string;
  };

  delivery: {
    cashOnDelivery: boolean;
    freeDelivery: boolean;
    returnDays: number;
    exchangeAvailable: boolean;
  };

  coupons: {
    id: number;
    title: string;
    code: string;
    description: string;
  }[];

  reviews: {
    id: number;
    customerName: string;
    rating: number;
    comment: string;
  }[];

  brandInformation: {
    description: string;
  };

  sourceUrl: string;
};
if (!Array.isArray(productsData)) {
  throw new Error("products.json must be an array");
}
export const Products: productItem[] = productsData;
