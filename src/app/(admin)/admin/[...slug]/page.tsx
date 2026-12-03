
import { connection } from "next/server";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { fetchProducts,fetchDepartments, fetchAdminMenus } from "@/infrastructure/categoryActions"; 
import PageShell from "@/features/admin/components/PageShell";
import DepartmentList from "@/features/admin/components/DepartmentList";  
import ProductListAdmin from "@/features/catalog/components/ProductList";  

type PageProps = {
  params: Promise<{
    slug: string[];
  }>;
};

// Parent component: does not await params
export default function AdminDynamicPage({ params }: PageProps) {
  
  return (
    <Suspense
      fallback={
        <div className="p-6 text-gray-500">
          Loading admin page...
        </div>
      }
    >
      <AdminPageContent params={params} />
    </Suspense>
  );
}

// Child component: runtime data stays inside Suspense
async function AdminPageContent({ params }: PageProps) {
  await connection();
  const { slug } = await params;
  const currentPath = `/admin/${slug.join("/")}`;
  const adminMenus = await fetchAdminMenus();
  const menu = adminMenus.find(
    (item) => item.menu_path === currentPath
  );

  if (!menu ) { notFound(); }
  /* const pageTitle = menu?.menu_name;
  
  const pages: Record<string, React.ReactNode> = {
    "/admin/menus": <MenuManagement />,
    "/admin/products":<ProductManagement/>
  };
  const pageContent = pages[currentPath];
  if (pageContent) {
    return pageContent;
  } */

  let title: string;
  let subTitle: string;
  let content: React.ReactNode;

  switch (currentPath) {
    case "/admin/menus":
      const customerMenus = await fetchDepartments();
      title = "Catalog";
      subTitle = "Manage departments, categories and subcategories";
      content = (
          <DepartmentList customerMenus={customerMenus} />
      );
      break;

  case "/admin/products": 
      const ProductsData = await fetchProducts();
      //console.log('ProductsData'+JSON.stringify(ProductsData));
      title = "Products";
      subTitle = "Manage your products";
      content = <ProductListAdmin Products={ProductsData} department="men" pageSize={10}/>;
      break;

  case "/admin/orders":
      title = "Orders";
      subTitle = "Manage customer orders";
      content = <></>;
      break;

  case "/admin/customers":
      title = "Customers";
      subTitle = "Manage customers";
      content = <></>;
      break;
  case "/admin/marketing":
        title = "Marketing";
        subTitle = "Manage marketing";
        content = <></>;
        break;   
  case "/admin/reports":
        title = "Marketing";
        subTitle = "Manage marketing";
        content = <></>;
        break;   
  case "/admin/settings":
        title = "Settings";
        subTitle = "Profile settings";
        content = <></>;
        break;     
  default:
      notFound();
  }
  return (
      <PageShell title={title} subTitle={subTitle}>
      {content}
    </PageShell>
  );
}
