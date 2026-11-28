import Link from "next/link"
 
import type { productItem } from "@/types/products"
import { Price } from "@/shared/components/Price"

type ProductCardProps={
    product: productItem
}
export  default function ProductCard({product}: ProductCardProps){
     
    return(
        
        <Link key={product.id}  href={`/product/${product.id}`}>
         <div className="h-full w-full overflow-hidden rounded-lg border border-gray-100">
                {/* Product Image */}
                <div className="aspect-square w-full overflow-hidden bg-gray-50">
                 
                    <img
                    src={product.image}
                    alt={product.name}
                    className="block h-full w-full object-contain"
                    />
                 
                </div>

                {/* Product Details */}
                <div className="p-3">
                <h3 className="truncate font-bold">
                    {product.brand}
                </h3>

                <p className="truncate text-sm text-gray-500">
                    {product.name}
                </p>

                <span className="font-semibold">
                    <Price amount={product.price} />
                </span>
                </div>

                </div>
        </Link> 
    )
}