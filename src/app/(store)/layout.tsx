import Header from "@/Features/navigation/components/Header";
import { CartDrawer } from "@/Features/cart/components/CartDrawer";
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
