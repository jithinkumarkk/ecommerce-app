import ProductCard from "./ProductCard"; 
import { fetchProducts } from "@/infrastructure/categoryActions";
export type ProductGridProps = {
  title?: string;
  urlPath?: string;
  department?: string;
  brand?: string;
  limit?: number;
};

export default async function ProductGrid({title,urlPath,department,brand,limit,}: ProductGridProps) {
  const Products = await fetchProducts();
  
  // Show limited products if limit is passed
  const displayProducts = limit  ? Products.slice(0, limit) : Products;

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