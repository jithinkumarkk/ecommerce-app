import { dbConnection } from "./db";
/* both interface and type are used to define the structure of objects, but they differ in flexibility and usage. 
While interface is extendable and primarily for object shapes, type is more versatile, allowing unions, intersections, and more complex type definitions */

export interface AdminMenus {
    menu_id	:number;	
    menu_name:string;	
    menu_icon:string;
    menu_path:string;
    display_order:number;
    has_submenu:string;
    is_active:string;
}
export interface Departments {
    id	:number;	
    name:string;	
    slug:string;
}

export interface Categories {
    id:number; 	
    department_id:number;	
    parent_id:number;	
    name:string;	
    slug:string	;
    path:string	;
    is_group:boolean;	
    created_at:string;
}

// Function 1
export async function getAdminMenus(): Promise<AdminMenus[]> {
    'use cache';
    const result = await dbConnection.query('select menu_id,menu_name,menu_icon,menu_path,display_order,has_submenu,is_active from admin_menus');
    return result.rows;
} 

// Function 2
export async function getDepartments(): Promise<Departments[]> {
    'use cache';
    const result = await dbConnection.query('select id,name,slug from departments');
    return result.rows;
}  
export async function getAllCategories(
    departmentId: number
): Promise<Categories[]> {
    const result = await dbConnection.query(
        `SELECT id, department_id, parent_id, name,
                slug, path, is_group, created_at
         FROM categories
         WHERE department_id = $1
         ORDER BY id`,
        [departmentId]
    );

    return result.rows;
}
export async function insertCategory(
    departmentId: number,
    data: FormData
): Promise<Categories> {
    const result = await dbConnection.query(
        `INSERT INTO categories
        (id,department_id, parent_id, name, slug, path, is_group)
        VALUES ((SELECT COALESCE(MAX(id), 0) + 1 FROM categories), $1, $2, $3, $4, $5, $6)
        RETURNING *`,
        [
            departmentId,
            Number(data.get("parent_id")) || null,
            data.get("name"),
            data.get("slug"),
            data.get("path"),
            data.has("is_group")
        ]
    );

    return result.rows[0];
}

export async function deleteCategory(
    id:number,
    departmentId: number 
): Promise<Categories> {
    const result = await dbConnection.query(
        `delete FROM categories WHERE id = $1 and department_id= $2
        RETURNING *`,
        [
            id,
            departmentId,
        ]
    );

    return result.rows[0];
}

