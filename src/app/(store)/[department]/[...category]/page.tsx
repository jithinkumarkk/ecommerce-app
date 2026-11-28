import { Suspense } from "react";
import ProductGrid from "@/features/product/components/ProductGrid";

type PageProps = {
  params: Promise<{
    department: string;
    category: string[];
  }>;
};

export default function CategoryPage({ params }: PageProps) {
  return (
    <Suspense fallback={<p>Loading products...</p>}>
      <CategoryProducts params={params} />
    </Suspense>
  );
}

async function CategoryProducts({ params }: PageProps) {
  const { department, category } = await params;
  const path = `/${department}/${category.join("/")}`;
  const title = category.at(-1)?.replaceAll("-", " ");

  return (
    <section className="mx-auto w-11/12 px-5 py-10">
      <h1 className="mb-8 mt-3 border-b pb-3 text-2xl font-semibold capitalize">
        {title}
      </h1>

      <ProductGrid urlPath={path} />
    </section>
  );
}