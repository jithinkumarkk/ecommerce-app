import ProductCard from "./ProductCard";
import { Products } from "@/data/products";

export type ProductGridProps = {
  title?: string;
  categoryPath?: string;
  department?: string;
  brand?: string;
  limit?: number;
};

export default function ProductGrid({title,categoryPath,department,brand,limit,}: ProductGridProps) {

  const filteredProducts = Products.filter((product) => {

    // Filter by exact category
    if ( categoryPath &&  product.categoryPath !== categoryPath) {
      return false;
    }

    // Filter by department: men, women, kids, etc.
    if (department &&  !product.categoryPath.startsWith(`/${department}/`) ) {
      return false;
    }

    // Filter by brand
    if (brand &&product.brand.toLowerCase() !== brand.toLowerCase()) {
      return false;
    }

    return true;
  });

  // Show limited products if limit is passed
  const displayProducts = limit  ? filteredProducts.slice(0, limit) : filteredProducts;

  if (displayProducts.length === 0) {
    return null;
  }

  return (
    <section className="mx-auto mt-10 w-full">

      {title && ( <h2 className="mb-6 text-2xl font-bold"> {title}</h2>  )}

      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
        {displayProducts.map((product) => (
          <ProductCard  key={product.id}   product={product}/>
        ))}
      </div>

    </section>
  );
}