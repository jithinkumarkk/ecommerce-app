"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import AppIcon from "../ui/AppIcon";
import { CartProduct } from "./CartProduct";
import { EmptyCart } from "./EmptyCart";
import { Price } from "@/components/ui/Price";
import { useRouter } from "next/navigation";
import type { cartItem } from "@/data/cartItem";
import { getSavedCartItems } from "@/utils/getSavedShoppingItems";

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

  const closeDrawer = () => {
    const dialog = dialogRef.current;
    if (!dialog?.open || dialog.classList.contains("!translate-x-full")) return;

    dialog.classList.add("!translate-x-full");
    setTimeout(() => {
      dialog.close();
      dialog.classList.remove("!translate-x-full");
    }, 300);
  };

  const itemsCount = cart.reduce((total, item) => total + item.quantity, 0);
  const subtotal = cart.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0
  );

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="cart-drawer-title"
      className=" cart-drawer fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-full max-w-115 overflow-hidden bg-white p-0 shadow-2xl backdrop:bg-black/50 translate-x-full open:translate-x-0 starting:open:translate-x-full [transition:translate_300ms_ease-in-out,display_300ms_allow-discrete,overlay_300ms_allow-discrete]"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeDrawer();
      }}
    >
      <Suspense fallback={<div>Loading...</div>}>
        <div className="flex h-full flex-col">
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

          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-5">
            {error ? (
              <p className="flex h-full items-center justify-center text-sm text-red-600">
                Unable to load shopping bag.
              </p>
            ) : cart.length > 0 ? (
              cart.map((item) => (
                <CartProduct
                  key={`${item.product.id}-${item.size}`}
                  item={item}
                />
              ))
            ) : (
              <EmptyCart onContinueShopping={closeDrawer} />
            )}
          </div>

          {!error && cart.length > 0 && (
            <div className="flex shrink-0 flex-col gap-4 border-t border-gray-200 p-5">
              <div className="flex items-center justify-between">
                <span className="font-semibold">Subtotal</span>
                <span className="text-xl font-semibold">
                  <Price amount={subtotal} />
                </span>
              </div>

              <p className="text-xs text-gray-500">
                Delivery charges calculated at checkout.
              </p>
              <button
                type="button"
                onClick={() => {
                  router.push("/checkout");
                  closeDrawer();
                }}
                className=" animate-press animate-icon-translate flex w-full cursor-pointer items-center justify-center gap-2 bg-black p-4 font-semibold text-white transition-colors hover:bg-gray-800"
              >
                PROCEED TO CHECKOUT
                <AppIcon
                  name="lucide:arrow-right"
                  className="h-5 w-5 animated-icon"
                />
              </button>

              <button
                type="button"
                onClick={closeDrawer}
                className="cursor-pointer text-sm underline underline-offset-4"
              >
                Continue Shopping
              </button>

              <div className="flex items-center justify-center gap-2 text-xs text-gray-500">
                <AppIcon name="lucide:shield-check" /> Safe & Secure Checkout
              </div>
            </div>
          )}
        </div>
      </Suspense>
    </dialog>
  );
}