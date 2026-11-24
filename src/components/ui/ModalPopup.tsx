import { useEffect, useRef } from "react";
import AppIcon from "./AppIcon";
import { ToastContainer } from 'react-toastify';

type ModalProps={
    isOpen:boolean;
    onClose:()=>void;
    title:string;
    children:React.ReactNode;
}
export default function ModalPopup({ isOpen, onClose, title, children }:ModalProps){
    const dialogRef = useRef<HTMLDialogElement>(null);

    const modalStylex = "m-auto w-full max-w-md rounded-xl bg-white p-0 shadow-xl opacity-0 scale-95 transition-all transition-discrete duration-200 ease-out open:opacity-100 open:scale-100 starting:open:opacity-0 starting:open:scale-95   backdrop:bg-black/0 backdrop:backdrop-blur-none backdrop:transition-all backdrop:transition-discrete backdrop:duration-200 open:backdrop:bg-black/50 open:backdrop:backdrop-blur-sm starting:open:backdrop:bg-black/0";
    useEffect(()=>{
        const dialog = dialogRef.current;
        if(!dialog) return;
        if(isOpen){
            if(!dialog.open) dialog.showModal()
        }
        else{
            if(dialog.open) dialog.close()   
        }
    },[isOpen])
    return( 
    <dialog ref={dialogRef} onClose={onClose} onClick={()=>{}} className={modalStylex}>
          <ToastContainer containerId="modal" position="top-center" />
        <div className="p-6 transition-all transition-discrete duration-200 ease-out open:opacity-100 open:scale-100 " >
        <div className="flex items-center justify-between border-b border-gray-100 pb-3">
          <h3 className="text-sm font-semibold text-gray-900">{title}</h3>
          <button type="button" onClick={onClose}  className=" cursor-pointer text-gray-400 rounded-full p-1  hover:bg-black hover:text-white"  aria-label="Close modal" >
            <AppIcon name="lucide:x" />
          </button>
        </div>

        <div className="mt-1">{children}</div>
      </div>
    </dialog>
        
    )
}