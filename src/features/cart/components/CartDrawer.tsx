"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import AppIcon from "../../../shared/components/AppIcon";
import { CartProduct } from "./CartProduct";
import { EmptyCart } from "./EmptyCart";
import { Price } from "@/shared/components/Price";
import { useRouter } from "next/navigation";
import type { cartItem } from "@/types/cartItem";
import { getSavedCartItems } from "@/shared/utils/getSavedShoppingItems";
import Drawer from "../../../shared/components/Drawer";

export function CartDrawer() {
  const [cart, setCart] = useState<cartItem[]>([]);
  const [error, setError] = useState(false);
  const router = useRouter();
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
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

    const openDrawer = async () => {
      await loadCart();
      if (dialogRef.current && !dialogRef.current.open) {
        dialogRef.current.showModal();
      }
    };

    void loadCart(); // Load on mount, not only when the drawer is opened.
    window.addEventListener("cart-open", openDrawer);
    window.addEventListener("storage-updated", loadCart);
    window.addEventListener("storage", loadCart);

    return () => {
      window.removeEventListener("cart-open", openDrawer);
      window.removeEventListener("storage-updated", loadCart);
      window.removeEventListener("storage", loadCart);
    };
  }, []);

  const itemsCount = cart.reduce((total, item) => total + item.quantity, 0);
  const subtotal = cart.reduce( (total, item) => total + item.product.price * item.quantity, 0 );

  return (
    <Drawer dialogRef={dialogRef}  title={`Shopping Bag <span class="m-1.5 flex min-w-5 h-5 items-center justify-center rounded-full bg-gray-800 p-2 text-xs text-white">${itemsCount}</span>`}

    
    footer={!error && cart.length > 0 ? (closeDrawer) => (
      <div className="flex shrink-0 flex-col gap-4 border-0 border-gray-200 p-5">
        <div className="flex items-center justify-between">
          <span className="font-semibold">Subtotal</span>
          <span className="text-xl font-semibold">
            <Price amount={subtotal} />
          </span>
        </div>

        <p className="text-xs text-gray-500">
          Delivery charges calculated at checkout.
        </p>
        <button type="button"  onClick={() => { router.push("/checkout"); closeDrawer();}} className=" animate-press animate-icon-translate flex w-full cursor-pointer items-center justify-center gap-2 bg-black p-4 font-semibold text-white transition-colors hover:bg-gray-800">
          PROCEED TO CHECKOUT <AppIcon name="lucide:arrow-right"  className="h-5 w-5 animated-icon" />
        </button>

        <button type="button" onClick={()=>{closeDrawer(); router.push("/")}}  className="cursor-pointer text-sm underline underline-offset-4">
          Continue Shopping
        </button>

        <div className="flex items-center justify-center gap-2 text-xs text-gray-500">
          <AppIcon name="lucide:shield-check" /> Safe & Secure Checkout
        </div>
      </div>
    ): undefined}> 
      {(closeDrawer) => (
        <>
          {error ? ( <p className="flex h-full items-center justify-center text-sm text-red-600"> Unable to load shopping bag.</p> ) 
             : cart.length > 0 ? ( cart.map((item) => (<CartProduct key={`${item.product.id}-${item.size}`} item={item} />  ))) 
             : (<EmptyCart onContinueShopping={closeDrawer} /> )}
        </>
      )} 
    </Drawer>
  );
}
