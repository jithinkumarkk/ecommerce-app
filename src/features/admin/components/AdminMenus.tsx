"use client";
import type { AdminMenus } from "@/infrastructure/queries"
import Link from "next/link";
import AppIcon from "../../../shared/components/AppIcon";
import { usePathname } from "next/navigation";
type adminMenuProps = {
    adminMenus: AdminMenus[];
}
export default function AdminMenus({adminMenus}:adminMenuProps){
    const pathname = usePathname();
    return (
        <nav className="mt-5">
            <ul className="flex flex-col gap-1">
            {adminMenus.map((menu)=>(
                <li key={menu.menu_id}>
                    <Link aria-current={ pathname === menu.menu_path ? "page" : undefined } href={menu.menu_path} className=" group flex items-center gap-3  rounded-lg px-4 py-3  text-sm font-medium text-gray-600  transition-all duration-200  hover:bg-gray-100 hover:text-gray-950  aria-[current=page]:bg-black aria-[current=page]:text-white!">
                        {(menu.menu_icon)&&(
                        <AppIcon name={`lucide:${menu.menu_icon}`} className="h-4 w-4"/>
                        )}
                        <span className="truncate">{menu.menu_name}</span>
                    </Link>
                </li>
            ))}
            </ul>
        </nav>  
    )
}