import { Logo } from "@/components/layout/logo";
import Link from "next/link"; 
import { getAdminMenus } from "@/lib/queries"  
import AdminMenus from "@/components/admin/AdminMenus";
import { Suspense } from "react";
export default async function AdminLayout({children}:{children: React.ReactNode}){
  const adminMenus = await getAdminMenus(); 
  return(
    <div className="flex h-screen bg-gray-50 overflow-hidden"> 
    
    <aside className="w-50 shrink-0 p-5">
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
      <main className="p-6 bg-white border border-gray-200 rounded-2xl flex-1 w-full overflow-y-auto">
        {children}
      </main>
    </div>

  </div>
  
  )
}