
import { Suspense } from "react";
import { notFound } from "next/navigation";
import ProductGrid from "@/Features/product/components/ProductGrid"; 
import { fetchDepartments } from "@/infrastructure/categoryActions";
type PageProps = {
  params: Promise<{
    department: string;
  }>;
};

export default function DepartmentPage({ params }: PageProps) {
  return (
    <Suspense fallback={<p>Loading products...</p>}>
      <DepartmentContent params={params} />
    </Suspense>
  );
}

async function DepartmentContent({ params }: PageProps) {
  // Await params inside Suspense
  const { department } = await params;

  // Fetch departments inside Suspense
  const departments = await fetchDepartments();

  const isValidDepartment = departments.some(
    (item) => item.slug === department
  );

  if (!isValidDepartment) {
    notFound();
  }

  const path = `/${department}`;
  const title = department.replaceAll("-", " ");

  return (
    <section className="mx-auto w-11/12 px-5 py-10">
      <h1 className="mb-8 mt-3 border-b pb-3 text-2xl font-semibold capitalize">
        {title}
      </h1>

      <ProductGrid urlPath={path} />
    </section>
  );
}
