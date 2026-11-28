import AppIcon from "@/shared/components/AppIcon";
type EmptyCartProps = {
    onContinueShopping:()=> void;
}
export function EmptyCart({onContinueShopping}: EmptyCartProps){
    return(
        <div className="flex h-full flex-col items-center justify-center gap-5 px-5 text-center">
            <AppIcon name="lucide:shopping-bag"  className="h-16 w-16"  />
            <div className="space-y-2">
                <h3 className="text-xl font-semibold text-gray-900"> Your Shopping Bag is Empty  </h3>
                <p className="max-w-64 text-sm leading-6 text-gray-500">  Looks like you haven't added anything to your bag yet. </p>
            </div>

            
            <button onClick={onContinueShopping} type="button" className=" animate-press animate-icon-translate flex w-full cursor-pointer items-center justify-center gap-2 bg-black p-4 font-semibold text-white transition-colors hover:bg-gray-800">
              Continue Shopping
              <AppIcon name="lucide:arrow-left" className="h-5 w-5 animated-icon"  />
            </button>

        </div>
    )
}