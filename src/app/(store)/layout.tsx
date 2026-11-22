import Header from "@/components/layout/Header";
import { CartDrawer } from "@/components/cart/CartDrawer";
export default function StoreLayout({ children,}: { children: React.ReactNode; }) {
  return (
    <>
      <Header key="Header" />
      <main>{children}</main>
      <CartDrawer  key="CartDrawer"/> 
    </>
  );
}
