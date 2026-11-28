"use client";
import { createContext, useContext } from "react";
type AdminMenuProviderProps = {
    children: React.ReactNode;
    adminMenus:any[];
}
const AdminMenuContext = createContext<any[]>([]);
export function AdminMenuProvider({children, adminMenus}:AdminMenuProviderProps){
 return(
    <AdminMenuContext.Provider value={adminMenus}>
        {children}
    </AdminMenuContext.Provider>
 )
}
export const useAdminMenus = () => useContext(AdminMenuContext);