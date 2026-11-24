
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getAdminMenus } from "@/lib/queries";
import MenuManagement from "@/components/admin/pages/MenuManagement";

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
  const { slug } = await params;
  const currentPath = `/admin/${slug.join("/")}`;
  const adminMenus = await getAdminMenus();
  const menu = adminMenus.find(
    (item) => item.menu_path === currentPath
  );

  if (!menu ) { notFound(); }
  const pageTitle = menu?.menu_name;
  
  const pages: Record<string, React.ReactNode> = {
    "/admin/menus": <MenuManagement />
  };
  const pageContent = pages[currentPath];
  if (pageContent) {
    return pageContent;
  }
  return (
    <div className="h-full">
      <h1 className="text-2xl font-bold">
        {pageTitle}
      </h1>
     
      <div className="h-99 flex flex-col items-center justify-center text-center">
        <p className="text-xl font-semibold uppercase tracking-wide">404 Error</p>
        <h1 className="mt-2 text-xl font-bold tracking-tight text-gray-900 sm:text-5xl">Page not available</h1>
        <p className="mt-4 text-base text-gray-600">Sorry, the resource or page you are looking for doesn't exist or is currently unavailable.</p>
        <div className="mt-6">
          <a href="/admin" className="inline-flex items-center rounded-md bg-black px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-gray-600 text-white!">
            Go back home
          </a>
        </div>
      </div>

    </div>

    
  );
}
