"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import AppIcon from "../ui/AppIcon";
import { getStorage } from "@/utils/storage";
import type { productItem } from "@/data/products";
 
type storedCartItem = {
    product: productItem;
    size: string;
    quantity: number;
};

type cartItems = productItem & {
  selectedSize: string;
  quantity: number;
};

 
export function CartDrawer() {
  const [cart, setCart] = useState<cartItems[]>([]);
  const [error, setError] = useState(false);
   

  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const loadCart = async () => {
      try {
        const items = await getStorage<storedCartItem[]>("cart", []); 
        const flatItems: cartItems[] = items.map(item => ({
            ...item.product,
            selectedSize: item.size,
            quantity: item.quantity
        }));

        setCart(flatItems);
        console.log('items'+ items);
        setError(false);
      } catch {
        setError(true);
      }
    };

    const openDrawer = async () => {
      await loadCart();
      if (dialogRef.current && !dialogRef.current.open) {
        dialogRef.current.showModal();
      }
      
    };

    window.addEventListener("cart-open", openDrawer);
    window.addEventListener("storage-updated", loadCart);
    window.addEventListener("storage", loadCart);

    return () => {
      window.removeEventListener("cart-open", openDrawer);
      window.removeEventListener("storage-updated", loadCart);
      window.removeEventListener("storage", loadCart);
    };
  }, []);

  const closeDrawer = () => {
    const dialog = dialogRef.current; 
    if (!dialog?.open || dialog.classList.contains("!translate-x-full")) return; 
    dialog.classList.add("!translate-x-full"); 
    setTimeout(() => {
        dialog.close();
        dialog.classList.remove("!translate-x-full");
    }, 300);
  };

 
  const itemsCount = cart.reduce( (total, item) => total + item.quantity, 0 );
  const subtotal   = cart.reduce( (total, item) => total + item.price * item.quantity, 0 );
  
  
  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="cart-drawer-title"
      className=" cart-drawer fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-full max-w-115 overflow-hidden bg-white p-0 shadow-2xl backdrop:bg-black/50 translate-x-full open:translate-x-0 starting:open:translate-x-full [transition:translate_300ms_ease-in-out,display_300ms_allow-discrete,overlay_300ms_allow-discrete]"
      onClick={(e) => { if (e.target === e.currentTarget) {   closeDrawer();   } }}  >
      <Suspense fallback="<div>Loading...</div>">  
      <div className="flex h-full flex-col">
        {/* Drawer Header */}

        <div className="flex shrink-0 items-center justify-between border-b border-gray-200 p-5">
          <h2 id="cart-drawer-title" className="text-xl font-semibold">
            Shopping Bag ({itemsCount})
          </h2>

          <button
            type="button"
            className="cursor-pointer"
            aria-label="Close shopping bag"
            onClick={closeDrawer}
          >
            <AppIcon name="lucide:x" />
          </button>
        </div>

        {/* Scrollable Cart Items */}

        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-5">
          {error ? (
            <div className="flex h-full items-center justify-center text-sm text-red-600">
              Unable to load shopping bag.
            </div>
          ) : cart.length > 0 ? (
            cart.map((product) => (
              <div
                key={`${product.id}-${product.selectedSize}`}
                className="mb-5 flex gap-4 border-b border-gray-200 pb-5"
              >
                {/* Product Image */}

                <img
                  src={product.image}
                  alt={product.name}
                  className="aspect-3/4 w-24 shrink-0 rounded-md object-cover"
                />

                {/* Product Details */}

                <div className="flex min-w-0 flex-1 flex-col gap-2">
                  {/* Brand */}

                  <h3 className="font-semibold">{product.brand}</h3>

                  {/* Product Name */}

                  <p className="text-sm text-gray-600">{product.name}</p>

                  {/* Size and Quantity */}

                  <div className="flex flex-wrap gap-3 text-sm">
                    <span className="rounded bg-gray-100 px-3 py-1">
                      Size: {product.selectedSize}
                    </span>

                    <span className="rounded bg-gray-100 px-3 py-1">
                      Qty: {product.quantity}
                    </span>
                  </div>

                  {/* Price */}

                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-semibold">
                      ₹
                      {(product.price * product.quantity).toLocaleString(
                        "en-IN"
                      )}
                    </span>

                    <span className="text-sm text-gray-400 line-through">
                      ₹
                      {(
                        product.originalPrice * product.quantity
                      ).toLocaleString("en-IN")}
                    </span>

                    <span className="text-xs text-orange-500">
                      {product.discount}% OFF
                    </span>
                  </div>

                  {/* Remove Product */}

                  <button
                    type="button"
                    className="flex w-fit cursor-pointer items-center gap-1 text-sm text-gray-500 hover:text-red-600"
                  >
                    <AppIcon name="lucide:trash-2" />
                    Remove
                  </button>
                </div>
              </div>
            ))
          ) : (
            /* Empty Cart */

            <div className="flex h-full flex-col items-center justify-center gap-4">
              <div className="flex h-24 w-24 items-center justify-center rounded-full bg-gray-100 text-4xl text-gray-400">
                <AppIcon name="lucide:shopping-bag" />
              </div>

              <h3 className="text-lg font-semibold">
                Your shopping bag is empty
              </h3>

              <p className="text-center text-sm text-gray-500">
                Add your favourite products to the bag.
              </p>

              <button
                type="button"
                onClick={closeDrawer}
                className="cursor-pointer border border-black px-6 py-3 transition-colors hover:bg-black hover:text-white"
              >
                Continue Shopping
              </button>
            </div>
          )}
        </div>

        {/* Drawer Footer */}

        {!error && cart.length > 0 && (
          <div className="flex shrink-0 flex-col gap-4 border-t border-gray-200 p-5">
            {/* Subtotal */}

            <div className="flex items-center justify-between">
              <span className="font-semibold">Subtotal</span>

              <span className="text-xl font-semibold">
                ₹{subtotal.toLocaleString("en-IN")}
              </span>
            </div>

            {/* Delivery Information */}

            <p className="text-xs text-gray-500">
              Delivery charges calculated at checkout.
            </p>

            {/* Checkout Button */}

            <button
              type="button"
              className=" animate-press animate-icon-translate flex w-full cursor-pointer items-center justify-center gap-2 bg-black p-4 font-semibold text-white transition-colors hover:bg-gray-800"
            >
              PROCEED TO CHECKOUT
              <AppIcon name="lucide:arrow-right" className="h-5 w-5 animated-icon"  />
            </button>

            {/* Continue Shopping */}

            <button
              type="button"
              onClick={closeDrawer}
              className="cursor-pointer text-sm underline underline-offset-4"
            >
              Continue Shopping
            </button>

            {/* Secure Checkout */}

            <div className="flex items-center justify-center gap-2 text-xs text-gray-500">
              <AppIcon name="lucide:shield-check" />
              Safe & Secure Checkout
            </div>
          </div>
        )}
      </div>
      </Suspense>

    </dialog>
  );
}
