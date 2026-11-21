"use client";
import NavBar from "./NavBar"; 
import { Topbar } from "./Topbar";
export default function Header(){ 
    return(
       <header className="sticky top-0 z-50 w-full bg-white shadow-sm">
        <Topbar/>
        <NavBar/>
       </header>
    )
}