export default function PaymentMethod(){
    return(
        <div className="flex flex-row gap-5">
        {["UPI", "Credit / Debit Card", "Cash on Delivery"].map(
          (method) => (
            <label key={method} className="flex cursor-pointer items-center gap-2" >
              <input  type="radio"  name="payment"  value={method} defaultChecked={method === "UPI"} className="accent-black" />
              {method}
            </label>
          )
        )}
      </div>
    )
}