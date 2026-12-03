import { productItem } from "@/types/products";
import { dbConnection } from "./db";
import { cacheLife, cacheTag } from "next/cache";
import { menu,AdminMenus,currency } from "@/features/navigation/types/menu";

/* both interface and type are used to define the structure of objects, but they differ in flexibility and usage. 
While interface is extendable and primarily for object shapes, type is more versatile, allowing unions, intersections, and more complex type definitions */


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
    is_active:boolean;
  }
  
  export interface ProductFilters {
    search?: string;
    category_id?: number;
    brand_id?: number;
    min_price?: number;
    max_price?: number;
    limit?: number;
    offset?: number;
  };

 
export async function ProductsQuery(
    
    limit: number = 20,
    department_id?:number,
    brand_id?: number,
    category_id?: number,
    product_id?:number,
    
    
): Promise<productItem[]> {
    "use cache";

    cacheLife("minutes");
    cacheTag("products");
    
    const conditions: string[] = [];
    const params: number[] = [];

    // Optional category filter
    if (category_id !== undefined) {
        params.push(category_id);
        conditions.push(`category_id = $${params.length}`);
    }

    // Optional brand filter
    if (brand_id !== undefined) {
        params.push(brand_id);
        conditions.push(`brand_id = $${params.length}`);
    }

    // Optional brand filter
    if (department_id !== undefined) {
        params.push(department_id);
        conditions.push(`department_id = $${params.length}`);
    }


    if (product_id !== undefined) {
        params.push(product_id);
        conditions.push(`id = $${params.length}`);
    }

    

    // Build WHERE clause only if conditions exist
    const whereClause = conditions.length > 0 
        ? `WHERE ${conditions.join(" AND ")}` 
        : "";

    // Limit
    params.push(Math.max(0, Math.floor(limit)));
    const limitParam = `$${params.length}`;

    const query = `SELECT * from products_view ${whereClause}  LIMIT ${limitParam}`;
 
    const result = await dbConnection.query(query, params); 
    
    return result.rows as productItem[];
}


export async function ProductsWithFilters({
    search,
    category_id,
    brand_id,
    min_price,
    max_price,
    limit = 10,
    offset = 0,
}: ProductFilters = {}): Promise<productItem[]> {

    const params: any[] = [];
    const conditions: string[] = ["p.status = 'active'"];

    if (search?.trim()) {
        params.push(`%${search.trim()}%`);
        const searchParam = `$${params.length}`;

        conditions.push(`
            (
                p.name ILIKE ${searchParam}
                OR b.name ILIKE ${searchParam}
                OR c.name ILIKE ${searchParam}
                OR p.description ILIKE ${searchParam}
            )
        `);
    }

    if (category_id !== undefined) {
        params.push(category_id);
        conditions.push(`p.category_id = $${params.length}`);
    }

    if (brand_id !== undefined) {
        params.push(brand_id);
        conditions.push(`p.brand_id = $${params.length}`);
    }

    if (min_price !== undefined) {
        params.push(min_price);
        conditions.push(`p.price >= $${params.length}`);
    }

    if (max_price !== undefined) {
        params.push(max_price);
        conditions.push(`p.price <= $${params.length}`);
    }

    let query = `
        SELECT
            p.id,
            p.name,
            COALESCE(b.name, '') AS brand,
            p.price,
            COALESCE(p.original_price, p.price) AS "originalPrice",

            CASE
                WHEN p.original_price > p.price AND p.original_price > 0
                THEN ROUND(
                    ((p.original_price - p.price) / p.original_price * 100)::numeric
                )
                ELSE 0
            END AS discount,

            COALESCE(c.name, '') AS "categoryPath",

            COALESCE(p.average_rating, 0) AS rating,
            COALESCE(p.rating_count, 0) AS "ratingCount",
            COALESCE(p.review_count, 0) AS "reviewCount",

            COALESCE(p.description, '') AS description,

            COALESCE(p.specifications, '{}'::jsonb) AS specifications,
            COALESCE(p.delivery_options, '{}'::jsonb) AS delivery,

            COALESCE(
                (
                    SELECT json_agg(
                        pi.image_url
                        ORDER BY pi.is_primary DESC, pi.sort_order ASC, pi.id ASC
                    )
                    FROM product_images pi
                    WHERE pi.product_id = p.id
                ),
                '[]'::json
            ) AS images,

            (
                SELECT pi.image_url
                FROM product_images pi
                WHERE pi.product_id = p.id
                ORDER BY pi.is_primary DESC, pi.sort_order ASC, pi.id ASC
                LIMIT 1
            ) AS image,

            COALESCE(
                (
                    SELECT json_agg(
                        json_build_object(
                            'name', pv.size_label,
                            'stock', COALESCE(pv.stock_quantity, 0)
                        )
                        ORDER BY pv.id
                    )
                    FROM product_variants pv
                    WHERE pv.product_id = p.id
                      AND pv.is_active = true
                ),
                '[]'::json
            ) AS sizes,

            COALESCE(
                (
                    SELECT json_agg(
                        json_build_object(
                            'id', pr.id,
                            'customerName', 'Customer',
                            'rating', pr.rating,
                            'comment', COALESCE(pr.comment, '')
                        )
                        ORDER BY pr.created_at DESC
                    )
                    FROM product_reviews pr
                    WHERE pr.product_id = p.id
                ),
                '[]'::json
            ) AS reviews,

            json_build_object(
                'description', COALESCE(b.description, '')
            ) AS "brandInformation",

            '' AS "sourceUrl",

            '[]'::json AS coupons

        FROM products p

        LEFT JOIN brands b ON b.id = p.brand_id
        LEFT JOIN categories c ON c.id = p.category_id

        WHERE ${conditions.join(" AND ")}

        ORDER BY
            p.is_featured DESC,
            p.created_at DESC,
            p.id DESC

        LIMIT $${params.length + 1}
        OFFSET $${params.length + 2}
    `;

    params.push(limit, offset);

    const result = await dbConnection.query(query, params);

    return result.rows;
}  
// Function 1
export async function getAdminMenusQuery(): Promise<AdminMenus[]> {
    'use cache';
    const result = await dbConnection.query('select menu_id,menu_name,menu_icon,menu_path,display_order,has_submenu,is_active from admin_menus order by menu_id');
    return result.rows;
} 

// Function 2
export async function getDepartmentsQuery(): Promise<Departments[]> {
    'use cache';
    const result = await dbConnection.query('select id,name,slug from departments');
    return result.rows;
}  
export async function getAllCategoriesQuery(
    departmentId: number
): Promise<Categories[]> {
    "use cache";
    const result = await dbConnection.query(
        `SELECT id, department_id, parent_id, name,
                slug, url_path, is_group, created_at
         FROM categories
         WHERE department_id = $1
         ORDER BY id`,
        [departmentId]
    );

    return result.rows;
}

export async function getAllTopMenuQuery(): Promise<menu[]> {
    "use cache";
    const result = await dbConnection.query( `SELECT id AS "menu_Id",
    top_menu_name AS "menu_Name" FROM top_bar_menus where is_active=TRUE ORDER BY id`);
    return result.rows;
}
export async function getCurrenciesQuery(): Promise<currency[]> {
    'use cache';
    const result = await dbConnection.query('select currency_id,currency_name from currency where is_active= true');
    return result.rows;
}



export async function insertCategoryQuery(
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

export async function updateCategoryQuery(department_id:number, data: FormData): Promise<Categories> {
    const query = `UPDATE categories SET 
    name = $1,
    slug = $2,
    path = $3,
    is_group = $4,
    parent_id = $5
    WHERE department_id = $6 AND id = $7 
    RETURNING *`;
    const values = [
        data.get("name"),
        data.get("slug"),
        data.get("path"),
        data.has("is_group"),
        data.get("parent_id"),
        department_id,
        data.get("id")
    ];
     
    console.log(query.replace(/\$(\d+)/g, (_, i) =>
    JSON.stringify(values[Number(i) - 1])
));
    const result =  await dbConnection.query(query, values);
    return result.rows[0];   
}

export async function deleteCategoryQuery(
    id:number,
    departmentId: number 
): Promise<Categories> {
    const result = await dbConnection.query(
        `delete FROM categories WHERE id = $1 and department_id= $2`,
        [
            id,
            departmentId,
        ]
    );

    return result.rows[0];
}

