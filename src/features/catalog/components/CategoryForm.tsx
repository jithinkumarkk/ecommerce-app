import { useEffect } from "react";
import AppIcon from "../../../shared/components/AppIcon";
import type { Categories } from "@/infrastructure/queries";
//you can use Record when all properties have the same type.


type CategoryFormProps={
    departmentId:number;
    departmentName:string;
    categories:Categories[];
    formData?: Categories | null;
    action:string;
    onClickfunc?:(data: FormData)=>void;
    onClosefun:()=>void;
}
export default function CategoryForm({departmentId,departmentName,categories,formData,action,onClickfunc,onClosefun}:CategoryFormProps){
    
    
    function handleSubmit(e:React.SubmitEvent<HTMLFormElement>){
        e.preventDefault();
        const formDataForSubmit = new FormData(e.currentTarget);
        //console.log(Object.fromEntries(formDataForSubmit));
        
        onClickfunc?.(formDataForSubmit);
        //e.currentTarget.reset();
    }
   function handleChange(e:React.SyntheticEvent<HTMLFormElement>){
        const {name,value } = e.target as HTMLInputElement;
        if (name === "slug") {
            const path = e.currentTarget.elements.namedItem("path") as HTMLInputElement;
            path.value = `${departmentName}/${value}`.toLowerCase().replace(/\s+/g, "");
        } 
   }
    return(
        <form className="space-y-4 p-2 text-left" name="categoryForm" onChange={handleChange} onSubmit={handleSubmit} >
            
            <div>
                <label className="mb-1 block text-sm font-medium">Category Name</label>
                <input type="hidden" defaultValue={formData?.id} name="id"/>
                <input type="text" defaultValue={formData?.name} name="name"   placeholder="Enter category name" required className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none focus:border-black"/>
            </div>
            <div>
                <label className="mb-1 block text-sm font-medium">Slug</label>
                <input type="text"  defaultValue={formData?.slug} name="slug"   placeholder="category-name" required className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none focus:border-black"/>
            </div>
            <div>
                <label className="mb-1 block text-sm font-medium">Parent Category </label>
                <select name="parent_id" defaultValue={formData?.parent_id}   className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none focus:border-black">
                     <option value="">Main Category</option>
                     {
                        categories
                        .filter(cat =>  cat.parent_id === null  && cat.department_id === departmentId)
                        .map((cat)=>(
                           
                            <option key={cat.id} value={cat.id}> {cat.name}</option>
                        ))
                     }
                </select>
            </div>
            <div>
                <label className="mb-1 block text-sm font-medium">URL Path</label>
                <input type="text" defaultValue={formData?.path} name="path"  placeholder="/department/category-name" className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none focus:border-black"/>
            </div>
            
            <div className="group relative cursor-help flex flex-row items-center gap-1" tabIndex={0}>
                <label className="flex items-center gap-2 text-sm">
                    <input type="checkbox" defaultChecked={formData?.is_group}   name="is_group"     className="size-4 accent-black"/>
                    Group Category
                </label>
                
                <AppIcon name="solar:info-circle-linear" className="size-4 text-gray-400 hover:text-black"/>
                <span className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 w-56 -translate-x-1/2 rounded-lg bg-gray-900 p-3 text-xs leading-relaxed text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus:opacity-100">
                Enable this option to allow subcategories under this category, e.g. Clothing contains T-Shirts and Jeans.
                </span>
            </div>
            <div className="flex justify-end gap-2 border-t border-gray-200 pt-4">
                <button type="button"  onClick={()=>onClosefun() }  className="cursor-pointer rounded-lg border border-gray-200 px-4 py-2 text-sm hover:bg-gray-100  animate-press">Cancel</button>
                <button type="submit"  className="cursor-pointer rounded-lg bg-black px-4 py-2 text-sm text-white hover:bg-gray-700 animate-press">{ (action === 'Add') ? 'Add' : 'Update' }</button>
            </div>
        </form>
    )
}

 /* 
    Method	                        Purpose
     formData.get("name")	         Get a single field value
     formData.getAll("category")	 Get all values with the same field name
     formData.has("is_group")	     Check whether a field exists
     Object.fromEntries(formData)	 Convert all form fields into an object
    */     
   
/* 
        setForm(prev =>({...prev,[name]:value}) )
        prev — Previous state- contains the current form data before updating it. You can call it anything, such as previousState or oldForm.
        ...prev — Spread operator - Copies all existing properties from the previous state.This prevents losing other form values when updating a single field.
        [name]: value — Computed property name. The square brackets [] allow JavaScript to use the value of the variable as the property name.

        */