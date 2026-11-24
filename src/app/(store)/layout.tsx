import Header from "@/components/layout/Header";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { MenuProvider } from "@/context/MenuContext";
export default function StoreLayout({ children,}: { children: React.ReactNode; }) {
  return (
    <MenuProvider>
      <Header key="Header" />
      <main>{children}</main>
      <CartDrawer key="CartDrawer"/> 
    </MenuProvider>
  );
}
