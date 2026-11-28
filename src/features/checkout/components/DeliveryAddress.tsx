"use client";

import { useEffect, useState, type SubmitEvent } from "react";
import { getStorage, setStorage } from "@/shared/utils/storage";

type Address = {
  id: string;
  name: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
};

const emptyAddress = {
  name: "",
  phone: "",
  address: "",
  city: "",
  state: "",
  pincode: "",
};
 
export default function DeliveryAddress() {
  const [form, setForm] = useState(emptyAddress);
  
  return(
    <section className="w-1/2">
        <div className="grid grid-cols-2 gap-4 text-sm">
            <input required placeholder="Full Name" value={form.name} className="col-span-1 rounded border p-2 border-gray-300" />
            <input required type="tel" inputMode="numeric" pattern="[0-9]{10}" maxLength={10} placeholder="Mobile Number" value={form.phone} className="col-span-1 rounded border p-2 border-gray-300" />
            <textarea required placeholder="House No, Street, Area" value={form.address} className="col-span-2 w-full rounded border p-2 border-gray-300" />
             <input required placeholder="State" value={form.state} className="col-span-1  rounded border p-2 border-gray-300" />
            <input required placeholder="City" value={form.city} className="col-span-1 rounded border p-2 border-gray-300" />
            
            <input required inputMode="numeric" pattern="[0-9]{6}" maxLength={6} placeholder="PinCode" value={form.pincode} className="col-span-1 rounded border p-2 border-gray-300" />
        </div>
    </section>
  )
}
