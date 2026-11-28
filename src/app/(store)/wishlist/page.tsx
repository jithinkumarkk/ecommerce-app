import { CartDrawer } from "@/Features/cart/components/CartDrawer";
import { Suspense } from "react";
export default function WishlistPage() {
    return (
      <Suspense fallback={<div>Loading product...</div>}>
        <CartDrawer key="CartDrawer"/>
      </Suspense>
    );
  }