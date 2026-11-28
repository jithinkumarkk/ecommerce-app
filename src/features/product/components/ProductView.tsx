"use client";

import type { productItem } from "@/types/products"; 
import AppIcon from "@/shared/components/AppIcon"; 
import { WishList } from "./ui/WishList";
import { AddTocart } from "./ui/AddtoCart";
import { useState } from "react";
import { QuantityInput } from "./ui/QuantityInput";
import type { cartItem } from "@/types/cartItem"; 
import { hideTooltip } from "../../../shared/components/ToolTip";
import { Price } from "../../../shared/components/Price";
import SizeSelector from "./ui/SizeSelector";
import ProductGallery from "./ProductGallery";
import Breadcrumb from "../../../shared/components/Breadcrumb";
import ProductReviews from "./ProductReviews";
 
type ProductViewProps = {
  product: productItem; 
};

export default function ProductView({product}: ProductViewProps) {   
  const [productSize,setProductSize]= useState<string>('');
  const [productQuantity,setProductQuantity]= useState<number>(1);
  const selectedProduct: cartItem = {
    product: product,
    size: productSize,
    quantity: productQuantity
  };
  
  const breadcrumbItems = [
    { name: "Home", path: "/" },
  
    {
      name: product.department_name,
      path: product.departmentslug,
    },
  
    ...(product.category_parent_name
      ? [{
          name: product.category_parent_name,
          path: product.category_parent_url_path,
        }]
      : []),
  
    {
      name: product.category_name,
      path: product.category_url_path,
    },
  
    { name: product.name },
  ];
  
console.log(JSON.stringify(product));
  return (
    <div className="mx-auto w-11/12 py-10"> 
      <div className="mt-5 flex flex-col items-start gap-8 lg:flex-row">
     
        {/* LEFT SECTION - Product Gallery */}

       

        <div className="w-full lg:sticky lg:top-41 lg:w-1/2"> 
        
        <Breadcrumb className="mb-5" items={breadcrumbItems}/>
        <ProductGallery images={product.images.length ? product.images : [product.image]} name={product.name}  />

        </div>

        {/* RIGHT SECTION - Product Information */}
        <div className="flex w-full flex-col gap-5 lg:w-1/2 pt-14">

          {/* Product Name and Brand */}
          <div>
            <h1 className="text-xl font-semibold">
              {product.brand}
            </h1>

            <p className="mt-1 text-gray-500">
              {product.name}
            </p>

            {/* Rating */}
            <div className="mt-3 flex items-center gap-2 text-sm">
              <span>{product.rating}</span>

              <AppIcon
                name="mdi:star"
                className="h-5 w-5 text-green-600"
              />

              <span className="text-gray-500">
                | {product.ratingCount} Ratings
              </span>
            </div>
          </div>

          {/* Product Price */}
          <div className="border-t border-gray-200 pt-4">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-2xl font-bold">
                 <Price amount={product.price}/>
              </span>

              <span className="text-gray-400 line-through">
                <Price amount={product.originalPrice}/>
              </span>

              <span className="font-semibold text-green-600">
                {product.discount}% OFF
              </span>
            </div>
          </div>

          {/* Size Selection */}
          <div className="border-t border-gray-200 pt-4"> 
            <div className="flex flex-wrap gap-3 justify-between"  > {/* Event Delegation - attaching one event handler to the parent container instead of attaching a handler to every child element. */}
              
              <div className="flex flex-col gap-1">
                <h3 className="mb-3 font-semibold">Select Size</h3>
                { product.sizes && product.sizes.length > 0 && 
                  (
                    <SizeSelector id="product-size" sizes={product.sizes} onChange={(e) => { setProductSize((e.target as HTMLInputElement).value);  hideTooltip("product-size");}} />           
                  )
                }
               </div>
              
              <div className="flex flex-col gap-1">
               <h3 className="mb-3 font-semibold">Quantity</h3>
                <QuantityInput  id="product-quantity" quantity={productQuantity} setProductQuantity={setProductQuantity} />
              </div>
            </div>
          </div>

          {/* Wishlist and Add to Bag */}
          <div className="flex gap-3">
             <WishList product={selectedProduct} sizeElementId="product-size"  quantityElementId="product-quantity"  />
             <AddTocart product={selectedProduct} sizeElementId="product-size"  quantityElementId="product-quantity" />  
          </div>

          {/* Delivery Information */}
          <div className="border-t border-gray-200 pt-5">
            <h3 className="mb-3 font-semibold">
              Select Delivery Location
            </h3>

            <div className="flex border border-gray-300">
              <input
                type="text"
                inputMode="numeric"
                maxLength={6}
                placeholder="Enter Pincode"
                className="min-w-0 flex-1 p-3 outline-none"
              />

              <button
                type="button"
                className="px-4 font-semibold text-rose-700"
              >
                Check
              </button>
            </div>

            <ul className="mt-4 space-y-3 text-sm">
              {product.delivery.freeDelivery && (
                <li className="flex items-center gap-2">
                  <AppIcon name="lucide:truck" />
                  Free Delivery
                </li>
              )}

              {product.delivery.cashOnDelivery && (
                <li className="flex items-center gap-2">
                  <AppIcon name="lucide:banknote" />
                  Cash on Delivery Available
                </li>
              )}

              {product.delivery.returnDays > 0 && (
                <li className="flex items-center gap-2">
                  <AppIcon name="lucide:refresh-cw" />
                  {product.delivery.returnDays} Days Return
                </li>
              )}

              {product.delivery.exchangeAvailable && (
                <li className="flex items-center gap-2">
                  <AppIcon name="lucide:repeat" />
                  Exchange Available
                </li>
              )}
            </ul>
          </div>

          {/* Coupons */}
          {product.coupons.length > 0 && (
            <div className="border-t border-gray-200 pt-5">
              <h3 className="mb-3 font-semibold">
                Coupons
              </h3>

              <div className="flex flex-wrap gap-3">
                {product.coupons.map((coupon) => (
                  <div
                    key={coupon.id}
                    className="flex-1 border border-dashed border-gray-300 p-4"
                  >
                    <h4 className="font-bold text-rose-700">
                      {coupon.title}
                    </h4>

                    <p className="mt-2 text-sm text-gray-500">
                      {coupon.description}
                    </p>

                    <div className="mt-3 bg-gray-100 p-2 text-center text-sm font-semibold">
                      {coupon.code}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Product Information */}
          <div className="border-t border-gray-200 pt-5">
            <h3 className="mb-3 font-semibold">
              Product Information
            </h3>

            <details className="border-0 border-gray-200 py-4">
              <summary className="cursor-pointer font-medium">
                Product Details
              </summary>

              <p className="mt-3 text-sm leading-6 text-gray-600">
                {product.description}
              </p>
            </details>

            {/* Specifications */}
            <details className="border-0 border-gray-200 py-4">
              <summary className="cursor-pointer font-medium">
                Know Your Product
              </summary>

              <div className="mt-4 grid grid-cols-2 gap-4">
                {Object.entries(product.specifications).map(
                  ([key, value]) => (
                    <div key={key}>
                      <p className="text-xs capitalize text-gray-500">
                        {key.replace(/([A-Z])/g, " $1")}
                      </p>

                      <p className="text-sm font-medium">
                        {value}
                      </p>
                    </div>
                  )
                )}
              </div>
            </details>

            {/* Return Policy */}
            <details className="border-0 border-gray-200 py-4">
              <summary className="cursor-pointer font-medium">
                Return and Exchange Policy
              </summary>

              <p className="mt-3 text-sm text-gray-600">
                {product.delivery.returnDays > 0
                  ? `${product.delivery.returnDays} days return available.`
                  : "Return unavailable."}
              </p>

              <p className="mt-2 text-sm text-gray-600">
                {product.delivery.exchangeAvailable
                  ? "Exchange available."
                  : "Exchange unavailable."}
              </p>
            </details>
          </div>

          {/* Ratings and Reviews */}
           
          <ProductReviews
            rating={product.rating}
            ratingCount={product.ratingCount}
            reviewCount={product.reviewCount}
            reviews={product.reviews}
          />

          {/* Brand Information */}
          <div className="border-t border-gray-200 py-5">
            <h3 className="mb-3 font-semibold">
              About {product.brand}
            </h3>

            <p className="text-sm leading-6 text-gray-600">
              {product.brandInformation?.description}
            </p>  
          </div>

        </div>
        
      </div>
    </div>
  );
}
