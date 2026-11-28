"use client";

import AppIcon from "@/shared/components/AppIcon";
import { animateFlyToTarget } from "@/shared/utils/flyAnimations";
import { useState } from "react";  
import { showTooltip } from "@/shared/components/ToolTip";
import { getStorage, setStorage } from "@/shared/utils/storage";
import type { cartItem } from "@/types/cartItem";
/* combine productItem and the additional cart properties into a single cartItem type 
   using the TypeScript intersection operator (&). */
 
  
type productProps= {
    product : cartItem;
    sizeElementId?: string;
    quantityElementId?: string;
}
export function WishList({ product,sizeElementId,quantityElementId }: productProps){
  const [isWishlisted, setIsWishlisted] = useState(false);    
  const handleAddToWishlist = async () => {
    if (!product.size) {
      if (sizeElementId) {
        showTooltip(sizeElementId, "Please select a size");
      }
      return;
    }
    if (!Number.isInteger(product.quantity) || product.quantity < 1) {
      if (quantityElementId) {
        showTooltip(quantityElementId, "Invalid quantity");
      }
      return;
    }
    const wishList = await getStorage<cartItem[]>("wishlist", []);
    wishList.push(product); 
    await setStorage ("wishlist", wishList);
    animateFlyToTarget("product-image", "cart-wish");
    setIsWishlisted(true);
  };

    return(
        <button type="button"
        className="flex flex-1 cursor-pointer items-center justify-center gap-2 border border-gray-300 py-3 animate-press animate-icon-scale"
        onClick={() =>  handleAddToWishlist()  }
        >
        <span className="animated-icon">  <AppIcon name={isWishlisted ? "mdi:heart" : "mdi:heart-outline"} className={`h-5 w-5 ${isWishlisted ? "text-red-500" : ""}`}/></span> {isWishlisted ? 'Wishlisted': 'WishList'}
        </button>
    )
}