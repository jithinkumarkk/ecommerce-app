"use client"
import { useCurrencyStore } from "@/shared/utils/currencyStore"

export function Price({amount}: {amount:number}){
    const currency =useCurrencyStore((state)=>state.currency)
    const rate = useCurrencyStore((state) => state.rate);
    return(
        <span>
        {new Intl.NumberFormat("en-IN", {
          style: "currency",
          currency,
        }).format(amount * rate)}
      </span>
    )
}