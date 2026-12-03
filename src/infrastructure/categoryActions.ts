"use server";
import "server-only";
import { getDepartmentsQuery,getAllCategoriesQuery,insertCategoryQuery,updateCategoryQuery,deleteCategoryQuery, ProductsQuery, getAdminMenusQuery, getAllTopMenuQuery, getCurrenciesQuery } from "./queries";


export async function fetchCurrencies() {
    return await getCurrenciesQuery(); 
  }

export async function fetchTopBarMenus() {
  const result =  await getAllTopMenuQuery();
    return result.map((item) => ({
        menu_Id: item.menu_Id,
        menu_Name: item.menu_Name,
        menu_HasSubmenu: false,
        subMenu: [],
      }));
}

export async function fetchAdminMenus() {
    return await getAdminMenusQuery();
}

export async function fetchDepartments() {
    return await getDepartmentsQuery();
}

export async function fetchCategories(department_id:number) {
    return await getAllCategoriesQuery(department_id);
}
export async function createCategory(departmentId: number, data: FormData) {
    console.log('create');
    return await insertCategoryQuery(departmentId, data);
}
export async function updateCategory(departmentId: number, data: FormData, ) {
    console.log('update');
    return await updateCategoryQuery(departmentId, data);
}

export async function removeCategory(id: number, departmentId: number) {
    return await deleteCategoryQuery(id,departmentId);
}
 
type FetchProductsParams = {
    limit?: number;
    department_id?: number;
    category_id?: number;
    brand_id?: number;
    product_id?: number;
};

export async function fetchProducts({ limit = 20, department_id, brand_id, category_id, product_id}: FetchProductsParams = {}) {
    return ProductsQuery(limit, department_id, brand_id, category_id, product_id);
}

 