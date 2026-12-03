
"use client";

import Link from "next/link";
import type { menu } from "@/features/navigation/types/menu";

type MobileMenuProps = {
  menuItems: menu[];
  isOpen: boolean;
  onClose: () => void;
};

export default function MobileMenu({
  menuItems,
  isOpen,
  onClose,
}: MobileMenuProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-100 md:hidden">
      {/* Overlay */}
      <button
        type="button"
        aria-label="Close menu"
        onClick={onClose}
        className="absolute inset-0 h-full w-full bg-black/50"
      />

      {/* Drawer */}
      <div className="absolute left-0 top-0 h-full w-[85%] max-w-sm overflow-y-auto bg-white shadow-xl">
        <div className="flex items-center justify-between border-b p-4">
          <h2 className="text-lg font-semibold">Menu</h2>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="p-2 text-xl"
          >
            ✕
          </button>
        </div>

        <div className="border-b p-4">
          <Link
            href="/account"
            onClick={onClose}
            className="flex items-center gap-3"
          >
            <span className="text-xl">👤</span>
            <span>My Account</span>
          </Link>
        </div>

        <nav className="p-4">
          {menuItems.map((menu) => (
            <div
              key={`${menu.menu_Id}-${menu.menu_Name}`}
              className="border-b"
            >
              {menu.menu_HasSubmenu ? (
                <details className="group">
                  <summary className="flex cursor-pointer list-none items-center justify-between py-4 font-medium">
                    {menu.menu_Name}
                    <span className="transition-transform group-open:rotate-180">
                      ↓
                    </span>
                  </summary>

                  <div className="pb-4 pl-3">
                    {menu.subMenu?.map((subMenu) => (
                      <div
                        key={subMenu.subMenu_Id}
                        className="mb-4"
                      >
                        {subMenu.subMenu_Path ? (
                          <Link
                            href={subMenu.subMenu_Path}
                            onClick={onClose}
                            className="mb-2 block font-semibold text-rose-800"
                          >
                            {subMenu.subMenu_Name}
                          </Link>
                        ) : (
                          <h3 className="mb-2 font-semibold text-rose-800">
                            {subMenu.subMenu_Name}
                          </h3>
                        )}

                        <ul className="space-y-3 pl-2">
                          {subMenu.items?.map((item) => (
                            <li key={item.item_Id}>
                              {item.item_Path ? (
                                <Link
                                  href={item.item_Path}
                                  onClick={onClose}
                                  className="block text-sm text-gray-600"
                                >
                                  {item.item_Name}
                                </Link>
                              ) : (
                                <span className="text-sm text-gray-600">
                                  {item.item_Name}
                                </span>
                              )}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </details>
              ) : (
                <div className="py-4 font-medium">
                  {menu.menu_Name}
                </div>
              )}
            </div>
          ))}
        </nav>
      </div>
    </div>
  );
}
