
import { connection } from "next/server";
import { Suspense } from "react";
import { fetchProducts } from "@/infrastructure/categoryActions";
import { notFound } from "next/navigation";
import ProductView from "@/features/product/components/ProductView";

type ProductPageProps = {
  params: Promise<{ id: string }>;
};

async function ProductDetails({ params }: ProductPageProps) {
  await connection();
  const { id } = await params;
  const productId = Number(id);
  if (!Number.isInteger(productId) || productId <= 0) {
    notFound();
  }
  const products = await fetchProducts({ product_id: productId });

  const product = products[0];
  if (!product) {
    notFound();
  }
  return <ProductView product={product} />;
}

export default function ProductPage(props: ProductPageProps) {
  return (
    <Suspense fallback={<div>Loading product...</div>}>
      <ProductDetails {...props} />
    </Suspense>
  );
}
