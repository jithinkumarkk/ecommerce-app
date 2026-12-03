import { useCurrencyStore } from "@/shared/utils/currencyStore";
import { useMenu } from "@/features/navigation/providers/MenuContext";
import { useState } from "react";
export function Topbar() {
 const {  topBarMenuItems } = useMenu();
 const currency = useCurrencyStore((state) => state.currency);
 const setCurrency = useCurrencyStore((state) => state.setCurrency);
 const [closedMenuId, setClosedMenuId] = useState<number | null>(null);
  

  return (
    <div className="topBar">      
      <ul className="mx-auto flex w-11/12 flex-wrap items-center gap-3 px-2 py-2 text-xs sm:flex-nowrap sm:justify-evenly sm:gap-5 sm:px-5 sm:text-sm">
        {/* <li className="w-full text-center sm:w-auto sm:flex-1 sm:text-left">
          Free shipping, 30-day return or refund guarantee.
        </li>
 */}
        {topBarMenuItems.map((menu) => (

          
          <li
            key={menu.menu_Id}
            onClick={() => setClosedMenuId(menu.menu_Id)}
            onMouseOver={() => setClosedMenuId(null)}
            onMouseLeave={() => setClosedMenuId(null)}
            className={`shrink-0 ${menu.subMenu ? "has-submenu" : ""}  ${(menu.menu_Id == 1) ? "w-full text-center sm:w-auto sm:flex-1 sm:text-left":"" } `}
          >
            <span className= {`block w-15 ${(menu.menu_Id == 1) ? "w-full text-left ": "text-center cursor-pointer" }`}>
              {menu.menu_Name === "Currency" ? currency : menu.menu_Name}
            </span>

            {menu.subMenu && closedMenuId !== menu.menu_Id && (
              <ul className="submenu flex-col">
                {menu.subMenu.map((subMenu) => (
                  <li
                    key={subMenu.subMenu_Id}
                    className="p-1 text-center"
                    onClick={(e) => {
                      e.stopPropagation();
                      if (menu.menu_Name === "Currency") {
                        setCurrency(subMenu.subMenu_Name);
                        setClosedMenuId(menu.menu_Id);
                      }
                    }}
                  >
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
