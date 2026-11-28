import { getStorage } from "@/shared/utils/storage";
import type { cartItem } from "@/types/cartItem";
 

// Get Cart Items
export const getSavedCartItems = () => getStorage<cartItem[]>("cart", []);

// Get Wishlist Items
export const getSavedWishlistItems = () => getStorage<cartItem[]>("wishlist", []);

// Get both Wishlist & cart Items
export async function getSavedCartAndWishlistItems() {
  const [cart, wishlist] = await Promise.all([
    getStorage<cartItem[]>("cart", []),
    getStorage<cartItem[]>("wishlist", []),
  ]);

  return { cart, wishlist };
}