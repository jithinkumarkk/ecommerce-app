import Header from "@/features/navigation/components/Header";
import { CartDrawer } from "@/features/cart/components/CartDrawer";
import { MenuProvider } from "@/providers/MenuContext";
export default function StoreLayout({ children,}: { children: React.ReactNode; }) {
  return (
    <MenuProvider>
      <Header key="Header" />
      <main>{children}</main>
      <CartDrawer key="CartDrawer"/> 
    </MenuProvider>
  );
}
