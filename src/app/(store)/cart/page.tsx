import { CartDrawer } from "@/features/cart/components/CartDrawer";
import { Suspense } from "react";
export default function CartPage() {
    return (
      <Suspense fallback={<div>Loading product...</div>}>
        <CartDrawer key="CartDrawer"/>
      </Suspense>
    );
  }