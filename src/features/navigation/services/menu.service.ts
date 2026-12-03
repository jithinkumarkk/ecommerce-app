import { fetchDepartments, fetchCategories } from "@/infrastructure/categoryActions"; 
import type { menu } from "@/features/navigation/types/menu"; 
export async function getNavigationMenus(): Promise<menu[]> {
  const departments = await fetchDepartments();

  const menus = await Promise.all(
    departments.map(async (department) => {
      const categories = await fetchCategories(department.id);
      return {
        menu_Id: department.id,
        menu_Name: department.name,
        menu_HasSubmenu: categories.length > 0,
        subMenu: categories
                .filter((category)=> category.parent_id === null)
                .map((category)=>({
                    subMenu_Id: category.id,
                    subMenu_Name: category.name,
                    subMenu_Path:category.path ?? undefined,
                    items: categories
                           .filter((child)=> child.parent_id === category.id)
                           .map((child)=>({
                                item_Id: child.id,
                                item_Name: child.name,
                                item_Path: child.path ?? undefined,
                                items: [],
                           }))  
                })),
      };
    })
  );
  //console.log(JSON.stringify(menus));
  return menus;
}