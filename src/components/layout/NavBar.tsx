"use client"
import type { menu } from "@/data/menu";
import { MegaMenu } from "./MegaMenu";
import { SearchBox } from "./SearchBox";
import { Logo } from "./logo";
import AppIcon from "../ui/AppIcon";
import ShoppingCount from "@/components/ui/ShoppingCount"; 
import { useMenu } from "@/context/MenuContext";
import Link from "next/link";
 
export default function NavBar() {
  const { navBarMenuItems } = useMenu();
  const iconAnimation ="inline-flex relative cursor-pointer flex-col items-center text-sm transition-transform active:scale-95";
  return (
    <div className="NavBar">
      <div className="relative flex flex-row w-11/12 px-5 mr-auto ml-auto gap-[30] justify-between items-center">
        <Link href={"/"}><Logo/></Link>
        <MegaMenu menuItems={navBarMenuItems} />
        <SearchBox className="flex-1 w-full"/>
        <span id="cart-account"className={iconAnimation}> <AppIcon name="boxicons:user" /><small>Account</small></span> 
        <span id="cart-wish" className={iconAnimation} onClick={() => { window.dispatchEvent(new Event("cart-open")); }}> <AppIcon name="lucide:heart" /> <ShoppingCount type="wishlist" /> <small>Wishlist</small></span>
        <span id="cart-icon" className={iconAnimation} onClick={() => { window.dispatchEvent(new Event("cart-open")); }}> <AppIcon name="lucide:shopping-bag" /> <ShoppingCount  type="cart" /> <small>cart</small> </span>
      </div>
    </div>
  );
}
