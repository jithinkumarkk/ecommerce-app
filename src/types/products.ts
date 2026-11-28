export type productItem = {
  id: number;
  name: string;
  brand: string;
  price: number;
  image: string;

  originalPrice: number;
  discount: number;
  department_name: string;
  departmentslug: string;

  category_name: string;
  categoryslug: string;
  categorypath: string;
  category_url_path:string;
  
  category_parent_name:string;
  category_parent_url_path:string;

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
  };/* 

  sourceUrl: string; */
};
