import { productItem } from "@/data/products"
import AppIcon from "../ui/AppIcon";
import { Price } from "../ui/Price";
 
type CartItemProps = {
    product: productItem & {
      selectedSize: string;
      quantity: number;
    };
  };
  
export function CartItem({product}:CartItemProps){
    const totalItemPrice = (priceOfItem:number, quantity:number) =>{
            return (product.price * product.quantity);
    }
    return(
        <div  key={`${product.id}-${product.selectedSize}-${product.quantity}`} className="mb-5 flex gap-4 border-b border-gray-200 pb-5" >
             <img src={product.image}  alt={product.name}  className="aspect-3/4 w-24 shrink-0 rounded-md object-cover" />
             
             <div className="flex min-w-0 flex-1 flex-col gap-2">
                
                <h3 className="font-semibold">{product.brand}</h3>
                <p className="text-sm text-gray-600">{product.name}</p>
                  
                  <div className="flex flex-wrap gap-3 text-sm">
                    <span className="rounded bg-gray-100 px-3 py-1"> Size: {product.selectedSize} </span> 
                    <span className="rounded bg-gray-100 px-3 py-1"> Qty: {product.quantity} </span>
                  </div>
                  <p className="text-xs text-gray-500"> <Price amount={product.price} /> each</p>
                  <div className="flex flex-wrap items-center gap-2"> 
                    <span className="font-semibold"> <Price amount = {totalItemPrice(product.price, product.quantity)}/> </span> 
                    <span className="text-sm text-gray-400 line-through"><Price amount = {totalItemPrice(product.originalPrice, product.quantity)}/></span>
                    <span className="text-xs text-orange-500">{product.discount}% OFF</span>
                    <button type="button" className="flex w-fit cursor-pointer items-center gap-1 text-sm text-gray-500 hover:text-red-600"  >
                     <AppIcon name="lucide:trash-2" /> Remove
                    </button>
                  </div>
                  
             </div>
        </div>
    )
}