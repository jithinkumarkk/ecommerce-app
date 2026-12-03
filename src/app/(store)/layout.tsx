import Header from "@/features/navigation/components/Header";
import { CartDrawer } from "@/features/cart/components/CartDrawer";
import { MenuProvider } from "@/features/navigation/providers/MenuContext";
import { getNavigationMenus } from "@/features/navigation/services/menu.service";  
import { fetchCurrencies, fetchTopBarMenus } from "@/infrastructure/categoryActions";

export default async function StoreLayout({ children,}: { children: React.ReactNode; }) {
  const navBarMenuItems = await getNavigationMenus();
  const topBarMenuItems = await fetchTopBarMenus();
  const currencyItems   = await fetchCurrencies();
  return (
    <MenuProvider navBarMenuItems={navBarMenuItems} topBarMenuItems={topBarMenuItems} currencyItems={currencyItems}>
      <Header/>
      <main>{children}</main>
      <CartDrawer/> 
    </MenuProvider>
  );
}
