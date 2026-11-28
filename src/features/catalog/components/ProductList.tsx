"use client";
import { useEffect, useRef, useState } from "react";
import ProductCard from "@/features/product/components/ProductCard";
import type { productItem } from "@/types/products"; 

export type ProductGridProps = {
  Products:productItem[];
  title?: string;
  categoryPath?: string;
  department?: string;
  brand?: string;
  limit?: number;
  pageSize?: number;
};

export default function ProductListAdmin({
  Products,
  title,
  categoryPath,
  department,
  brand,
  limit,
  pageSize = 10,
}: ProductGridProps) {

  const [visibleCount, setVisibleCount] = useState(pageSize);
  const loaderRef = useRef<HTMLDivElement>(null);
   
  /* const filteredProducts = Products.filter((product) => {

    if (categoryPath && product.categoryPath !== categoryPath) {
      return false;
    }

    if (
      department &&
      !product.categoryPath.startsWith(`/${department}/`)
    ) {
      return false;
    }

    if (brand && product.brand.toLowerCase() !== brand.toLowerCase()) {
      return false;
    }

    return true;
  }); 

  // Keep the existing maximum limit behavior
  
*/

const products = limit
    ? Products.slice(0, limit)
    : Products;

  // Reset when filters change
  useEffect(() => {
    setVisibleCount(pageSize);
  }, [categoryPath, department, brand, limit, pageSize]);

  // Load data when the user reaches the bottom
  useEffect(() => {
    const target = loaderRef.current;

    if (!target || visibleCount >= products.length) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisibleCount((current) =>
            Math.min(current + pageSize, products.length)
          );
        }
      },
      { rootMargin: "200px" }
    );

    observer.observe(target);

    return () => observer.disconnect();
  }, [visibleCount, products.length, pageSize]);

  const displayProducts = products.slice(0, visibleCount);

  if (displayProducts.length === 0) return null;

  return (
    <section className="mx-auto  w-full relative">
      <div className="pointer-events-none sticky top-10 z-40 mt-[-50]  flex justify-end">
        <p className=" -mt-2 pointer-events-auto rounded-lg bg-white/95 px-3 py-1.5 text-sm font-bold text-slate-800 shadow-sm ring-1 ring-slate-200 backdrop-blur">
        Total Products {products.length}
        </p>
      </div>
      {title && (
        <h2 className="mb-6 text-2xl font-bold">{title}</h2> 
      )}
      
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5 mt-[60] ">
        {displayProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {/* Scroll detection element */}
      {visibleCount < products.length && (
        <div ref={loaderRef} className="h-10" />
      )}

    </section>
  );
}