"use client";

import type { Departments } from "@/infrastructure/queries"; 
import CategoryList from "../../catalog/components/CategoryList";
import { useState } from "react";
type DepartmentListProps = {
    customerMenus: Departments[];
  };
export default function DepartmentList({customerMenus}:DepartmentListProps){ 
    const [department, setDepartment] = useState<Departments | null>(null);
    return(
        <>
            <nav className="w-fit py-3 flex flex-row">
                <ul className="flex flex-row gap-4">
                    {customerMenus.map((cmenu)=>(
                        <li onClick={()=>{setDepartment(cmenu)}} className="py-2 px-5 text-sm bg-gray-100 hover:bg-gray-900 hover:text-white font-medium rounded-full  animate-press" key={`${cmenu.id}-${cmenu.name}`}>{cmenu.name}</li>
                    ))} 
                </ul>
            </nav> 
            {department ? (
                <CategoryList department={department}  />
            ) : null}
        </>
    )
}