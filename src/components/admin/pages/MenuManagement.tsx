import AppIcon from "@/components/ui/AppIcon";
import {  getDepartments } from "@/lib/queries";
import type { Departments } from "@/lib/queries"; 
import DepartmentList from "../DepartmentList";
export default async function MenuManagement(){ 
    const customerMenus = await getDepartments() as Departments[];
    
    return(
      <>
        <div className=" flex flex-row justify-between align-middle items-center pb-1">
            <div className="fl">
                <h1 className="text-2xl font-bold pb-1"> Menu Management </h1>
                <p className="text-xs">Manage customer website navigation</p>
            </div>
            <button className="bg-black hover:bg-gray-900 text-white font-medium py-2 px-4 text-sm rounded-full flex flex-row animate-press"><AppIcon name="carbon:add" className="h-5 w-5"/> Add Category</button>
        </div> 
        <div className="flex flex-col pt-2">
             <DepartmentList customerMenus = {customerMenus}/>
        </div>
      </>
      
    )
}