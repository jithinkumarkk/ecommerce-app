import { useCurrencyStore } from "@/store/currencyStore";
import { useMenu } from "@/context/MenuContext";
import { useState } from "react";
export function Topbar() {
 const {  topBarMenuItems } = useMenu();
 const currency = useCurrencyStore((state) => state.currency);
 const setCurrency = useCurrencyStore((state) => state.setCurrency);
 const [closedMenuId, setClosedMenuId] = useState<number | null>(null);
  return (
    <div className="topBar">
      <ul className="topbar-menus flex flex-row w-11/12 px-5 mr-auto ml-auto gap-[30] text-sm">
        <li className="flex-1">
          Free shipping, 30-day return or refund guarantee.
        </li>
        {topBarMenuItems.map((menu) => (
          <li onClick={()=>setClosedMenuId(menu.menu_Id)} onMouseOver={() => setClosedMenuId(null)} onMouseLeave={() => setClosedMenuId(null)} className={menu.subMenu ? "has-submenu" : ""} key={menu.menu_Id}>  
            <span className="w-10 block text-center">{menu.menu_Name === "Currency" ? `${currency}` : menu.menu_Name}</span>

            {menu.subMenu && closedMenuId !== menu.menu_Id &&  (
              <ul className="submenu flex-col">
                {menu.subMenu?.map((subMenu) => (  
                    <li className="text-center p-1"  
                    {...(menu.menu_Name === "Currency" && {
                      onClick: () => {setCurrency(subMenu.subMenu_Name);setClosedMenuId(menu.menu_Id);}
                    })}
                    key={subMenu.subMenu_Id}>
                      {subMenu.subMenu_Name}
                    </li> 
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
