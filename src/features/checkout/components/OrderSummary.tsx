"use client" 
import { useEffect, useState } from "react"; 
import { getSavedCartItems } from "@/shared/utils/getSavedShoppingItems";
import { CartProduct } from "../../cart/components/CartProduct"; 
import type { cartItem } from "@/types/cartItem";
import CartItemCard from "../../cart/components/CartItemView";

export function OrderSummary(){
    const [cart, setCart] = useState<cartItem[]>([]);
    const [error, setError] = useState(false);
    useEffect(()=>{ 
        const loadCart = async () => {
            try {
              const items = await getSavedCartItems();
              setCart(items); // Keep nested { product, size, quantity } objects.
              setError(false);
            } catch (error) {
              console.error("Unable to load shopping bag:", error);
              setError(true);
            }
          };
          void loadCart(); // Load on mount.      
    },[])
    return(
        <div className="flex flex-col w-full lg:sticky lg:top-41 ">
            <div className="group rounded-lg border border-gray-200 p-4 w-full">
                <div className="flex flex-col list-none justify-between gap-4">
                    <span className="font-bold text-xl text-gray-900 text-left">Order Summary</span> 
                    {cart.map((item) => (
                          <CartItemCard
                          key={`${item.product.id}-${item.size}`}
                          item={item}
                        />
                    ))}
                </div>
                <div className="flex gap-2">
                    <input type="text" placeholder="Enter coupon code" className="min-w-0 flex-1 rounded border border-gray-300 p-3 text-sm" />
                    <button type="button" className="rounded bg-black px-5 text-sm text-white animate-press"> Apply </button>
                </div>
            </div>
        </div>
    )
}