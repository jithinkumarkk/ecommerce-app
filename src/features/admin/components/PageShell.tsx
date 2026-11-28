type PageShellProps = {
    title:string;
    subTitle?:string;
    buttonChildren?: React.ReactNode;
    children:React.ReactNode;
}
export default function PageShell({title, subTitle, buttonChildren, children}:PageShellProps){
    return(
        <>
        <div className=" flex flex-row justify-between align-middle items-center pb-1 sticky top-0 z-10 ">
            <div className="bg-linear-to-b from-white via-white/95 to-transparent w-full p-6 pb-0">
                <h1 className="text-2xl font-bold pb-1"> {title} </h1>
                <p className="text-xs">{subTitle}</p>
            </div>
            {buttonChildren}
        </div> 
        <div className="flex flex-col p-6">
           {children}
        </div>
      </>
    )
}