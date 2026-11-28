"use client";

import type { ChangeEventHandler } from "react";
import type { productItem } from "@/types/products";

type SizeSelectorProps = {
  id: string;
  sizes: productItem["sizes"];
  onChange: ChangeEventHandler<HTMLDivElement>;
  defaultSize?: string;
};

export default function SizeSelector({  id,  sizes,  onChange,  defaultSize,}: SizeSelectorProps) {
  return (
    <div id={id}  onChange={onChange}  className="flex flex-wrap gap-2 p-1">
      {sizes.map((size) => (
        <label key={size.name}>
          <input  type="radio"  name={id}  value={size.name}  defaultChecked={defaultSize === size.name}  disabled={size.stock === 0} className="peer sr-only"  />
          <span className="relative text-center text-[12px] mt-2 leading-3.5 flex h-13 w-13 cursor-pointer items-center justify-center rounded-full border border-gray-300 bg-[linear-gradient(black,black)] bg-left bg-no-repeat bg-size-[0%_100%] transition-[background-size,color] duration-300 peer-checked:bg-size-[100%_100%] peer-checked:border-black peer-checked:text-white peer-disabled:cursor-not-allowed peer-disabled:bg-gray-100 peer-disabled:text-gray-400 peer-disabled:line-through">
            {size.name}
            {/* Size Stock Message */}
            <small className={`absolute -top-4 text-[10px] font-medium text-center whitespace-nowrap ${
              size.stock === 0
                ? "text-red-500"
                : size.stock <= 5
                ? "text-orange-500"
                : "text-green-600"
            }`}>
              {size.stock === 0
                ? "Out of stock"
                : size.stock <= 5
                ? `Only ${size.stock} left`
                : "In stock"}
            </small>
          </span>
        </label>
      ))}
    </div>
  );
}