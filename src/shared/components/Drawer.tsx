import { ReactNode, RefObject, useRef } from "react";
import AppIcon from "./AppIcon";
type drawerProps={
    dialogRef: RefObject<HTMLDialogElement | null>;
    title: string; 
    children: (closeDrawer: () => void) => ReactNode;
    footer?: (closeDrawer: () => void) => ReactNode;
}
export default function Drawer({title,  dialogRef,children, footer}:drawerProps){
    
    const closeDrawer = () => {
        const dialog = dialogRef.current;
        if (!dialog?.open || dialog.classList.contains("!translate-x-full")) return;
    
        dialog.classList.add("!translate-x-full");
        setTimeout(() => {
          dialog.close();
          dialog.classList.remove("!translate-x-full");
        }, 300);
      };
    return(
        <dialog onClick={(e) => {if (e.target === e.currentTarget) closeDrawer();}}  onCancel={(e) => {  e.preventDefault(); closeDrawer();}} ref={dialogRef} aria-labelledby="drawer-title" className=" cart-drawer fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-full max-w-115 overflow-hidden bg-white p-0 shadow-2xl backdrop:bg-black/50 translate-x-full open:translate-x-0 starting:open:translate-x-full [transition:translate_300ms_ease-in-out,display_300ms_allow-discrete,overlay_300ms_allow-discrete]">
            <div className="flex h-full flex-col">
               
                {/* header */}
                <div className="flex shrink-0 items-center justify-between border-b border-gray-200 p-5">
                    <h2 id="cart-drawer-title" className="text-xl font-semibold relative flex flex-row" dangerouslySetInnerHTML={{ __html: title }}></h2>
                    
                    <button type="button"  className="cursor-pointer" aria-label="Close shopping bag" onClick={closeDrawer}> <AppIcon name="lucide:x" /></button>
                </div>

                {/* content */}
                <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-5">
                    {children(closeDrawer)}
                </div>
                

                {/* footer */}
                
                {footer &&(
                    <div className="flex shrink-0 flex-col gap-4 border-t border-gray-200 p-5">
                        {footer(closeDrawer)}
                    </div>
                )}
                 
            </div>
        </dialog>
    )
}