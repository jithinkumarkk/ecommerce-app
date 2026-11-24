"use server";
import { getAllCategories,insertCategory,deleteCategory } from "./queries";
export async function fetchCategories(department_id:number) {
    return await getAllCategories(department_id);
}
export async function createCategory(departmentId: number, data: FormData) {
    return await insertCategory(departmentId, data);
}

export async function removeCategory(id: number, departmentId: number) {
    return await deleteCategory(id,departmentId);
}