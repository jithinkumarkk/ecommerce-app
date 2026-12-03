"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { menu,currency } from "@/features/navigation/types/menu";
 
interface MenuContextType {
  navBarMenuItems: menu[];
  topBarMenuItems: menu[];
  currencyItems: currency[];
}
const MenuContext = createContext<MenuContextType | undefined>(undefined);

export function MenuProvider({ 
  children,
  currencyItems,
  navBarMenuItems,
  topBarMenuItems 
}: { 
  children: ReactNode; 
  currencyItems:currency[],
  navBarMenuItems:menu[],
  topBarMenuItems:menu[]
}) {
  return (
    <MenuContext.Provider value={{ currencyItems,navBarMenuItems, topBarMenuItems }}>
      {children}
    </MenuContext.Provider>
  );
}

//export const useMenu = () => useContext(MenuContext);
export function useMenu(): MenuContextType {
  const context = useContext(MenuContext);

  if (context === undefined) {
    throw new Error("useMenu must be used within MenuProvider");
  }

  return context;
}