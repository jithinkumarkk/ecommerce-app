import DeliveryAddress from "@/features/checkout/components/DeliveryAddress";
import { OrderSummary } from "@/features/checkout/components/OrderSummary";
import PaymentMethod from "@/features/checkout/components/PaymentMethod";
import { Accordion } from "@/shared/components/Accordion";
import AppIcon from "@/shared/components/AppIcon";
import { Price } from "@/shared/components/Price";

export default function CheckoutPage() {
  return (
    <div className="mx-auto w-11/12 py-10 px-5 mr-auto ml-auto gap-[30] ">
      <h1 className="mb-8 text-3xl mt-3 font-bold pb-3">Secure Checkout</h1>
      <div className=" w-full flex md:flex-row gap-4">
        <div className="w-full md:flex-7 flex flex-col gap-2">
          {/* <Accordion title="Contact Information">
            <div className="grid grid-cols-3 gap-3">
              <input type="email"  placeholder="Email Address" className="w-full rounded border border-gray-300 p-2 col-span-1  "  />
              <input type="tel"  placeholder="Phone Number"  className="w-full rounded border border-gray-300 p-2 col-span-1  "  />
              <label className="flex items-center gap-2 text-sm col-span-3 "> <input type="checkbox" className="accent-black" /> Send me order updates  </label>
            </div>
          </Accordion> */}

          <Accordion title="Delivery">
           
            <div className="flex flex-row gap-5 mb-5 text-sm">

            {[{ name: "Standard Delivery", price: 0 },
              { name: "Express Delivery", price: 99 },
            ].map((method) => (
                <label key={method.name} className="flex cursor-pointer items-center gap-3" >
                  <input  type="radio"  name="payment"  value={method.name} defaultChecked={method.price === 0} className="accent-black" />
                  <span>{method.name}</span>
                  <span className="rounded-full bg-green-600 px-2 py-0.5 text-sm font-mono text-white">
                    {method.price === 0 ? "Free" :  ( <> + <Price amount={method.price} /></>) }
                    
                  </span>
                </label>
              )
            )}
             
            </div>
            <DeliveryAddress />
           
          </Accordion>
          <Accordion title="Payment Method">
            <PaymentMethod />
          </Accordion>
        </div>
        <div className="w-full md:flex-3 items-start">
          <OrderSummary />
        </div>
      </div>
    </div>
  );
}
