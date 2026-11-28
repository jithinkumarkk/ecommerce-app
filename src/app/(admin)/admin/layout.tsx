import { Logo } from "@/features/navigation/components/logo";
import Link from "next/link";  
import AdminMenus from "@/features/admin/components/AdminMenus";
import { Suspense } from "react";
import { fetchAdminMenus } from "@/infrastructure/categoryActions";
export default async function AdminLayout({children}:{children: React.ReactNode}){
  const adminMenus = await fetchAdminMenus(); 
  return(
    <div className="flex h-screen bg-gray-50 overflow-hidden"> 
    
    <aside className="w-58 shrink-0 p-5">
      <div className="pb-4"><Link href={"/"}><Logo /> </Link></div>
      <nav className="mt-5">
        <ul className="flex flex-col gap-1">
          <Suspense fallback={<div className="p-4">Loading menus...</div>}>
            <AdminMenus adminMenus={adminMenus}/>
          </Suspense>
        </ul>
      </nav>
        
    </aside>
  
    <div className="min-w-0 flex-1 flex flex-col h-full pr-4 pb-4">
      <header className="h-14 shrink-0"></header> 
      <main className="bg-white border border-gray-200 rounded-2xl flex-1 w-full overflow-y-auto">
        {children}
      </main>
    </div>

  </div>
  
  )
}