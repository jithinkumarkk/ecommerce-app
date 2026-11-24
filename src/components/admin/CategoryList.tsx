import { fetchCategories,createCategory, removeCategory  } from "@/lib/categoryActions";
import { SearchBox } from "@/components/layout/SearchBox";
import AppIcon from "@/components/ui/AppIcon";
import { Categories, Departments } from "@/lib/queries";
import { useEffect, useState, useTransition } from "react";
import ModalPopup from "../ui/ModalPopup";
import CategoryForm from "./CategoryForm";

import { useOptimistic, startTransition } from "react";
import { toast } from "react-toastify";

 
type CategoryListProps = {
    department: Departments;
  };
export default function CategoryList({department}:CategoryListProps){
  let departmentId=  department.id;
  const [categories, setCategories] = useState<Categories[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<Categories | null>(null);
  
  const [optimisticCategories, setOptimisticCategories] = useOptimistic(categories);
  const [isPending, startTransition] = useTransition();

  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(()=>{ 
    async function loadMappedCategories(departmentId:number) {
        let categoriesList = await fetchCategories(departmentId);
        setCategories(categoriesList);
        setLoading(false);
        console.log(categories);
    }
    loadMappedCategories(departmentId);
  },[departmentId]);
  async function AddCategories(data: FormData){
    console.log("Parent received:", Object.fromEntries(data));
    const inputPath = String(data.get("path") ?? "").trim().toLowerCase();
    const isPathTaken = categories.some(
        (cat)=> cat.path.trim().toLowerCase() === inputPath 
    )
    if(isPathTaken){
        toast.error("Category path already exists!", {
            containerId: "modal",
            position:"bottom-center"
        });
        
        return;
    }
    const newCategory: Categories = {
        id: -Date.now(),
        department_id: departmentId,
        parent_id: -Date.now(),
        name: String(data.get("name")),
        slug: String(data.get("slug")),
        path: String(data.get("path")),
        is_group: data.has("is_group"),
        created_at: new Date().toISOString()
    };
    setIsModalOpen(false);
    setSelectedCategory(null);
    startTransition(async()=>{
        setOptimisticCategories(prev=>[...prev, newCategory]);
        try {
            const savedCategory = await createCategory(departmentId, data); 
            startTransition(() => {
                setCategories(prev => [...prev, savedCategory]);
            }); 
            toast.success("Category added successfully!");
        } catch (error) {
            toast.error("Failed to add category!");
        } 
        
    }); 
    
   }

   async function deleteCategory(category: Categories){
    startTransition(async () => {
        setOptimisticCategories(prev=> prev.filter(c => c.id !== category.id));
        try {
            const removedCategory = await removeCategory( category.id,category.department_id); 
            startTransition(() => {
                setCategories(prev => [...prev, removedCategory]);
            }); 
            toast.success("Category Removed successfully!");
        } catch (error) {
            toast.error("Failed to remove category!");
        } 
        startTransition(() => {
            setCategories(prev => prev.filter(c => c.id !== category.id));
        });
    }); 
   }

  if(loading){(<>Loading categories...</>)}
  return(
        <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[minmax(0,1fr)_50%]">
            <section className="min-w-0 overflow-hidden rounded-xl border border-gray-200 bg-white">
                <div className="space-y-4 border-b border-gray-200 p-5">
                    <div>
                        <h2 className="text-base font-semibold">
                        {department.name} Category Structure
                        </h2>
                        <p className="mt-1 text-xs text-gray-500">
                        Select a category to view or edit its details.
                        </p>
                    </div>
                   
                </div>

                {(optimisticCategories.length === 0) ? (
            <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
                <div className="mb-4 flex size-14 items-center justify-center rounded-full bg-gray-100">
                    <AppIcon  name="solar:folder-open-linear" className="size-7 text-gray-400"/>
                </div>

                <h3 className="text-sm font-semibold text-gray-900">
                    No categories found
                </h3>

                <p className="mt-1 text-sm text-gray-500">
                    No categories have been added to {department.name} yet.
                </p>

                <button onClick={()=>{ setSelectedCategory(null); setIsModalOpen(true); }} className="mt-5 flex items-center gap-2 rounded-lg bg-black px-4 py-2.5 text-sm font-medium text-white hover:bg-gray-800 animate-press">
                    <AppIcon name="solar:add-circle-linear" className="size-5" />
                    Add Category
                </button> 
            </div>
            ): (
                <> 
                <SearchBox className="absolute w-fill m-3"/> 
                <ul className="divide-y divide-gray-200 overflow-hidden rounded-xl border border-gray-200 bg-white m-2">
                {optimisticCategories.map((category) => (
                    <li key={`${category.name}_${category.slug}`}>
                    {/* Parent Category */}
                    <div className="flex items-center justify-between bg-gray-50 px-5 py-2">
                        <div className="flex items-center gap-3">
                        <AppIcon name="solar:folder-linear" className="size-5 text-gray-500"/>

                        <div>
                            <h3 className="text-sm font-semibold text-gray-900">{category.name} </h3> 
                        </div>
                        </div>

                        <div className="flex items-center gap-3">
                        { isPending ? (
                            <AppIcon name="svg-spinners:ring-resize" className="size-5 text-gray-500"/>
                        ) :''}

                        <button className="rounded-lg p-2 text-gray-500 hover:bg-gray-200 hover:text-black">
                            <AppIcon name="solar:add-circle-linear" className="size-5" />
                        </button>
                        <button onClick={()=>{deleteCategory(category)}} className="rounded-lg p-2 text-gray-500 hover:bg-gray-200 hover:text-black">
                            <AppIcon name="ep:delete"  className="size-5" />
                        </button>
                        <button onClick={()=>{ setSelectedCategory(category); setIsModalOpen(true); }} className="rounded-lg p-2 text-gray-500 hover:bg-gray-200 hover:text-black">
                            <AppIcon name="solar:pen-linear" className="size-5" />
                        </button>
                        </div>
                    </div>

                    
                    </li>
                ))}
                </ul>
                <button onClick={()=>{ setSelectedCategory(null); setIsModalOpen(true); }}  className="mt-5 mb-5 ml-auto mr-auto flex items-center gap-2 rounded-lg bg-black px-4 py-2.5 text-sm font-medium text-white hover:bg-gray-800 animate-press">
                    <AppIcon name="solar:add-circle-linear" className="size-5" />
                    Add New Category
                </button>
                </> 
            )}
            
             
            </section>
            <section className="min-w-0 min-h-full overflow-hidden rounded-xl border border-gray-200 bg-white">
           
            </section>
            <ModalPopup isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={selectedCategory ? "Edit Category" : "Add New Category"}>
            {isModalOpen && (
                <CategoryForm departmentName={department.name} formData={selectedCategory} onClickfunc={AddCategories} onClosefun={()=>setIsModalOpen(false)}/>
            )}
            </ModalPopup>  
        </div>   
    )
}

