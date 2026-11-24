import { Suspense } from "react";
import { Products } from "@/data/products";
import { notFound } from "next/navigation";
import ProductView from "@/components/product/ProductView";
type ProductPageProps = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ vt?: string }>;
};

// Read the dynamic product ID
async function ProductDetails({ params,searchParams }: ProductPageProps) {
  const { id } = await params;
  const { vt } = await searchParams;
  const product = Products.find(
    (item) => item.id === Number(id)
  );

  if (!product) {
    notFound();
  }

  return <ProductView product={product} transitionName={ typeof vt === "string" ? vt : `product-${product.id}`}/>;
}

// Main page
export default function ProductPage({ params,searchParams, }: ProductPageProps) {
  return (
    <Suspense fallback={<div>Loading product...</div>}>
      <ProductDetails params={params} searchParams={searchParams}  />
    </Suspense>
  );
}
