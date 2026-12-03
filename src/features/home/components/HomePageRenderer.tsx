import WidgetRenderer from "@/shared/components/widgets/WidgetRenderer"; 
export function HomePageRenderer(){
    return(
        <>
        <WidgetRenderer widget={{ id: 1, type: "bannerCarousel" }} />
        <div className="flex flex-col w-11/12 px-5 mr-auto ml-auto ">
            
       {/*  <WidgetRenderer widget={{ id: 2, type: "productGrid", title: "Trending in Women's Fashion", categoryPath: "/women/dresses", limit: 10, }} /> 
        <WidgetRenderer widget={{ id: 3, type: "productGrid", title: "H&M Collection for Women", department: "women", brand: "H&M", limit: 10, }} /> 
        <WidgetRenderer widget={{ id: 4, type: "productGrid", title: "Explore Men's Fashion", department: "men", limit: 10, }} /> 
        <WidgetRenderer widget={{ id: 5, type: "productGrid", title: "Women's Ethnic Collection", categoryPath: "/women/kurtas", limit: 10, }} /> 
        <WidgetRenderer widget={{ id: 6, type: "productGrid", title: "Adorable Styles for Kids", department: "kids", limit: 10, }} /> 
        <WidgetRenderer widget={{ id: 7, type: "productGrid", title: "Beauty Must-Haves", department: "beauty", limit: 10, }} /> 
        <WidgetRenderer widget={{ id: 8, type: "productGrid", title: "Home & Living", department: "home", limit: 10, }} /> */}
        </div>
        </>
    )
}