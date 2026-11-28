import { create } from "zustand/react"; /* for creating Zustand store */
import { toast } from 'react-toastify';
  
type currencyStore = {
    currency: string;
    rate:number;
    setCurrency: (value: string) => void;
}

export const useCurrencyStore = create<currencyStore>( /* useCurrencyStore - hook for using store from React component*/
    (set) => ({
        currency: "INR", /* Default currency INR */
        rate: 1,
        setCurrency: async(value) => {
            if(value === "INR"){
                set({ currency: value, rate:1 }) /* Currency change function , set() - value update in Store*/
                return;
            }
            try{
                const res = await fetch( `https://api.frankfurter.dev/v2/rate/INR/${value}`);
                if(!res) throw new Error("Rate fetch failed");
                const data = await res.json();
                if (!Number.isFinite(data.rate) || data.rate <= 0) {
                    throw new Error("Invalid rate");
                }
                set({ currency: value, rate: data.rate });
            }
            catch(error){
                console.error("Currency conversion failed:", error);
                toast.error("Currency conversion failed");
            }
        }
    })
)

/* eg: if setCurrency("USD") called.. currency in store become USD from INR */