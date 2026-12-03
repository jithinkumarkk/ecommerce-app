
"use client";

import { useState } from "react";
import { Icon } from "@iconify/react";

type DeliveryOption = {
  id: string;
  title: string;
  description: string;
  price: number;
  date: string;
  icon: string;
};

type PaymentOption = {
  id: string;
  title: string;
  description: string;
  icon: string;
};

type Address = {
  name: string;
  phone: string;
  street: string;
  city: string;
  pincode: string;
};

const product = {
  id: 1,
  name: "Women's Floral Midi Dress",
  variant: "Forest Green / Medium",
  price: 1999,
  quantity: 1,
  image:
    "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=700",
};

const deliveryOptions: DeliveryOption[] = [
  {
    id: "standard",
    title: "Standard Delivery",
    description: "3–5 business days",
    price: 0,
    date: "Estimated delivery: 3–5 days",
    icon: "lucide:truck",
  },
  {
    id: "express",
    title: "Express Delivery",
    description: "1–2 business days",
    price: 99,
    date: "Estimated delivery: 1–2 days",
    icon: "lucide:zap",
  },
];

const paymentOptions: PaymentOption[] = [
  {
    id: "upi",
    title: "UPI",
    description: "Google Pay, PhonePe, Paytm",
    icon: "lucide:wallet",
  },
  {
    id: "card",
    title: "Credit / Debit Card",
    description: "Visa, Mastercard, RuPay",
    icon: "lucide:credit-card",
  },
  {
    id: "bank",
    title: "Net Banking",
    description: "All major banks",
    icon: "lucide:landmark",
  },
  {
    id: "cod",
    title: "Cash on Delivery",
    description: "Pay at your doorstep",
    icon: "lucide:banknote",
  },
];

const initialAddress: Address = {
  name: "Jithin Kumar",
  phone: "+91 98765 43210",
  street: "B-204, Green Park, Sector 62",
  city: "Noida, Uttar Pradesh",
  pincode: "201309",
};

const money = (amount: number) =>
  `₹${amount.toLocaleString("en-IN")}`;

export default function CheckoutExperience() {
  const [address, setAddress] = useState<Address>(initialAddress);

  const [delivery, setDelivery] = useState("standard");
  const [payment, setPayment] = useState("upi");

  const [editingAddress, setEditingAddress] = useState(false);
  const [showPayment, setShowPayment] = useState(false);

  const [coupon, setCoupon] = useState("");
  const [couponApplied, setCouponApplied] = useState(false);
  const [couponError, setCouponError] = useState("");

  const selectedDelivery = deliveryOptions.find(
    (item) => item.id === delivery
  )!;

  const selectedPayment = paymentOptions.find(
    (item) => item.id === payment
  )!;

  const subtotal = product.price * product.quantity;
  const shipping = selectedDelivery.price;
  const discount = couponApplied ? 200 : 0;
  const total = subtotal + shipping - discount;

  const handleCoupon = () => {
    if (coupon.trim().toUpperCase() === "SAVE200") {
      setCouponApplied(true);
      setCouponError("");
    } else {
      setCouponApplied(false);
      setCouponError("Invalid coupon code. Try SAVE200.");
    }
  };

  const handleAddressChange = (
    field: keyof Address,
    value: string
  ) => {
    setAddress((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const handleAddressSave = () => {
    if (
      !address.name.trim() ||
      !address.phone.trim() ||
      !address.street.trim() ||
      !address.city.trim() ||
      !address.pincode.trim()
    ) {
      return;
    }

    setEditingAddress(false);
  };

  const openPayment = () => {
    if (
      !address.name.trim() ||
      !address.phone.trim() ||
      !address.street.trim() ||
      !address.pincode.trim()
    ) {
      setEditingAddress(true);
      return;
    }

    setShowPayment(true);
  };

  return (
    <main className="min-h-screen  text-[#20221f]">

      

      <div className="mx-auto max-w-[1400px] px-5 py-8 lg:px-10 lg:py-14">

        {/* PAGE HEADING */}

        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">

          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-emerald-800">
              Your shopping journey
            </p>

            <h1 className="font-serif text-4xl tracking-tight md:text-6xl">
              Almost yours.
            </h1>

            <p className="mt-3 text-sm text-gray-500">
              Just a few details before your new favourite arrives.
            </p>
          </div>

          <a
            href="/cart"
            className="flex items-center gap-2 text-sm text-gray-600 transition hover:text-emerald-800"
          >
            <Icon icon="lucide:arrow-left" width={17} />
            Back to bag
          </a>

        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1fr)_390px]">

          {/* LEFT CONTENT */}

          <section className="min-w-0 space-y-12">

            {/* PRODUCT PREVIEW */}

            <section className="flex flex-col gap-5 border-b border-black/10 pb-8 sm:flex-row">

              <div className="h-56 w-full overflow-hidden rounded-xl bg-[#e9e9e4] sm:w-44">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between">

                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-gray-500">
                    Your selected piece
                  </p>

                  <h2 className="mt-3 font-serif text-2xl">
                    {product.name}
                  </h2>

                  <p className="mt-2 text-sm text-gray-500">
                    {product.variant}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between">
                  <span className="text-sm text-gray-500">
                    Quantity: {product.quantity}
                  </span>

                  <span className="text-xl font-semibold">
                    {money(subtotal)}
                  </span>
                </div>

              </div>

            </section>

            {/* DELIVERY ADDRESS */}

            <section>

              <div className="mb-5 flex items-center justify-between">

                <div>
                  <p className="text-xs uppercase tracking-widest text-emerald-800">
                    01 / Destination
                  </p>

                  <h2 className="mt-2 font-serif text-3xl">
                    Where to send it?
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={() => setEditingAddress(!editingAddress)}
                  className="flex items-center gap-2 text-sm underline underline-offset-4 hover:text-emerald-800"
                >
                  <Icon
                    icon={editingAddress ? "lucide:x" : "mdi:plus"}
                    width={15}
                  />

                  {editingAddress ? "Cancel" : "Add"}
                </button>

              </div>

              {editingAddress ? (

                <div className="grid gap-4 rounded-xl border border-black/10 bg-white p-5 sm:grid-cols-2">

                  {(
                    [
                      ["name", "Full name"],
                      ["phone", "Mobile number"],
                      ["street", "House / Street"],
                      ["city", "City / State"],
                      ["pincode", "Pincode"],
                    ] as [keyof Address, string][]
                  ).map(([field, label]) => (

                    <div
                      key={field}
                      className={field === "street" ? "sm:col-span-2" : ""}
                    >
                      <label className="mb-2 block text-xs font-medium text-gray-500">
                        {label}
                      </label>

                      <input
                        value={address[field]}
                        onChange={(e) =>
                          handleAddressChange(field, e.target.value)
                        }
                        className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-emerald-700"
                      />
                    </div>

                  ))}

                  <button
                    type="button"
                    onClick={handleAddressSave}
                    className="rounded-lg bg-[#20221f] px-5 py-3 text-sm font-medium text-white transition hover:bg-emerald-900 sm:col-span-2"
                  >
                    Save address
                  </button>

                </div>

              ) : (

                <div className="flex flex-col gap-4 rounded-xl border border-emerald-800/30 bg-white p-5 sm:flex-row sm:items-center">

                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-800">
                    <Icon icon="lucide:map-pin" width={22} />
                  </div>

                  <div className="flex-1">

                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="font-semibold">
                        {address.name}
                      </h3>

                      <span className="rounded-full bg-emerald-50 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-emerald-800">
                        Default address
                      </span>
                    </div>

                    <p className="mt-1 text-sm text-gray-500">
                      {address.phone}
                    </p>

                    <p className="mt-1 text-sm text-gray-600">
                      {address.street}, {address.city} - {address.pincode}
                    </p>

                  </div>

                  <button
                    type="button"
                    onClick={() => setEditingAddress(true)}
                    className="flex items-center gap-1 text-sm text-gray-500 hover:text-emerald-800"
                  >
                    <Icon icon="lucide:pencil" width={15} />
                    Edit
                  </button>

                </div>

              )}

            </section>

            {/* DELIVERY OPTIONS */}

            <section>

              <div className="mb-5">

                <p className="text-xs uppercase tracking-widest text-emerald-800">
                  02 / Arrival
                </p>

                <h2 className="mt-2 font-serif text-3xl">
                  Choose your delivery.
                </h2>

              </div>

              <div className="grid gap-3 sm:grid-cols-2">

                {deliveryOptions.map((option) => {

                  const active = delivery === option.id;

                  return (

                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setDelivery(option.id)}
                      className={`relative rounded-xl border p-5 text-left transition-all ${
                        active
                          ? "border-emerald-800 bg-emerald-50/60"
                          : "border-black/10 bg-white hover:border-black/30"
                      }`}
                    >

                      {active && (
                        <span className="absolute right-4 top-4 flex h-5 w-5 items-center justify-center rounded-full bg-emerald-800 text-white">
                          <Icon icon="lucide:check" width={13} />
                        </span>
                      )}

                      <Icon
                        icon={option.icon}
                        width={25}
                        className={
                          active ? "text-emerald-800" : "text-gray-500"
                        }
                      />

                      <h3 className="mt-4 font-semibold">
                        {option.title}
                      </h3>

                      <p className="mt-1 text-xs text-gray-500">
                        {option.description}
                      </p>

                      <p className="mt-3 text-xs font-medium text-emerald-800">
                        {option.date}
                      </p>

                      <p className="mt-3 text-sm font-semibold">
                        {option.price === 0
                          ? "Complimentary"
                          : money(option.price)}
                      </p>

                    </button>

                  );

                })}

              </div>

            </section>

            {/* PAYMENT METHOD */}

            <section>

              <div className="mb-5">

                <p className="text-xs uppercase tracking-widest text-emerald-800">
                  03 / Payment
                </p>

                <h2 className="mt-2 font-serif text-3xl">
                  How would you like to pay?
                </h2>

              </div>

              <div className="divide-y divide-black/10 rounded-xl border border-black/10 bg-white px-5">

                {paymentOptions.map((option) => {

                  const active = payment === option.id;

                  return (

                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setPayment(option.id)}
                      className="flex w-full items-center gap-4 py-5 text-left"
                    >

                      <span
                        className={`flex h-11 w-11 items-center justify-center rounded-full ${
                          active
                            ? "bg-emerald-50 text-emerald-800"
                            : "bg-gray-100 text-gray-500"
                        }`}
                      >
                        <Icon icon={option.icon} width={21} />
                      </span>

                      <span className="flex-1">

                        <span className="block text-sm font-semibold">
                          {option.title}
                        </span>

                        <span className="mt-1 block text-xs text-gray-500">
                          {option.description}
                        </span>

                      </span>

                      <span
                        className={`flex h-5 w-5 items-center justify-center rounded-full border ${
                          active
                            ? "border-emerald-800"
                            : "border-gray-300"
                        }`}
                      >
                        {active && (
                          <span className="h-2.5 w-2.5 rounded-full bg-emerald-800" />
                        )}
                      </span>

                    </button>

                  );

                })}

              </div>

            </section>

            {/* MOBILE TOTAL */}

            <div className="border-t border-black/10 pt-6 lg:hidden">

              <div className="mb-4 flex justify-between">
                <span className="text-sm text-gray-500">
                  Total to pay
                </span>

                <span className="text-2xl font-semibold">
                  {money(total)}
                </span>
              </div>

              <button
                type="button"
                onClick={openPayment}
                className="flex w-full items-center justify-center gap-3 rounded-full bg-[#20221f] py-4 text-sm font-semibold text-white transition hover:bg-emerald-900"
              >
                Continue to payment
                <Icon icon="lucide:arrow-right" width={18} />
              </button>

            </div>

          </section>

          {/* RIGHT ORDER SUMMARY */}

          <aside className="hidden lg:block">

            <div className="sticky top-28 space-y-6">

              <div className="rounded-2xl border border-black/10 bg-white p-7">

                <div className="flex items-center justify-between">

                  <h2 className="font-serif text-2xl">
                    Your order
                  </h2>

                  <span className="text-xs text-gray-400">
                    01 item
                  </span>

                </div>

                {/* PRODUCT */}

                <div className="mt-7 flex gap-4">

                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-24 w-20 rounded-lg object-cover"
                  />

                  <div className="flex flex-1 flex-col justify-between">

                    <div>
                      <p className="text-sm font-semibold">
                        {product.name}
                      </p>

                      <p className="mt-1 text-xs text-gray-500">
                        {product.variant}
                      </p>
                    </div>

                    <p className="font-semibold">
                      {money(subtotal)}
                    </p>

                  </div>

                </div>

                {/* COUPON */}

                <div className="mt-7 border-y border-black/10 py-5">

                  <label className="mb-3 flex items-center gap-2 text-xs font-medium">
                    <Icon icon="lucide:tag" width={16} />
                    Have a discount code?
                  </label>

                  <div className="flex gap-2">

                    <input
                      value={coupon}
                      onChange={(e) => {
                        setCoupon(e.target.value);
                        setCouponApplied(false);
                        setCouponError("");
                      }}
                      placeholder="Enter code"
                      className="min-w-0 flex-1 rounded-lg border border-black/10 px-3 py-3 text-xs outline-none focus:border-emerald-800"
                    />

                    <button
                      type="button"
                      onClick={handleCoupon}
                      className="rounded-lg bg-[#20221f] px-4 text-xs font-semibold text-white hover:bg-emerald-900"
                    >
                      Apply
                    </button>

                  </div>

                  {couponApplied && (
                    <p className="mt-2 text-xs text-emerald-800">
                      SAVE200 applied successfully!
                    </p>
                  )}

                  {couponError && (
                    <p className="mt-2 text-xs text-red-600">
                      {couponError}
                    </p>
                  )}

                </div>

                {/* PRICE BREAKDOWN */}

                <div className="space-y-4 py-6 text-sm">

                  <div className="flex justify-between text-gray-500">
                    <span>Subtotal</span>
                    <span>{money(subtotal)}</span>
                  </div>

                  <div className="flex justify-between text-gray-500">
                    <span>Delivery</span>
                    <span>
                      {shipping === 0 ? "FREE" : money(shipping)}
                    </span>
                  </div>

                  {discount > 0 && (
                    <div className="flex justify-between text-emerald-800">
                      <span>Discount</span>
                      <span>-{money(discount)}</span>
                    </div>
                  )}

                  <div className="flex justify-between border-t border-black/10 pt-5 text-lg font-semibold">
                    <span>Total</span>
                    <span>{money(total)}</span>
                  </div>

                </div>

                {/* CHECKOUT BUTTON */}

                <button
                  type="button"
                  onClick={openPayment}
                  className="flex w-full items-center justify-center gap-3 rounded-full bg-[#20221f] py-4 text-sm font-semibold text-white transition hover:bg-emerald-900"
                >
                  Continue to payment
                  <Icon icon="lucide:arrow-right" width={18} />
                </button>

                <div className="mt-5 flex items-center justify-center gap-2 text-xs text-gray-400">
                  <Icon icon="lucide:shield-check" width={16} />
                  Secure and encrypted checkout
                </div>

              </div>

              {/* SUPPORT */}

              <div className="flex items-center gap-3 px-3 text-xs text-gray-500">
                <Icon icon="lucide:package-check" width={21} />
                Easy returns and order tracking
              </div>

            </div>

          </aside>

        </div>

      </div>

      {/* PAYMENT PREVIEW MODAL */}

      {showPayment && (

        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-0 sm:items-center sm:p-5"
          onClick={() => setShowPayment(false)}
        >

          <div
            className="w-full max-w-md rounded-t-2xl bg-white p-7 sm:rounded-2xl"
            onClick={(e) => e.stopPropagation()}
          >

            <div className="mb-5 flex items-center justify-between">

              <div>
                <p className="text-xs uppercase tracking-widest text-emerald-800">
                  Final step
                </p>

                <h2 className="mt-2 font-serif text-3xl">
                  Ready to pay?
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setShowPayment(false)}
                className="rounded-full bg-gray-100 p-2"
              >
                <Icon icon="lucide:x" width={20} />
              </button>

            </div>

            <p className="text-sm text-gray-500">
              Selected payment method
            </p>

            <div className="mt-3 flex items-center gap-3 rounded-xl border border-black/10 p-4">

              <Icon
                icon={selectedPayment.icon}
                width={24}
                className="text-emerald-800"
              />

              <div>
                <p className="text-sm font-semibold">
                  {selectedPayment.title}
                </p>

                <p className="text-xs text-gray-500">
                  {selectedPayment.description}
                </p>
              </div>

            </div>

            <div className="my-6 rounded-xl bg-gray-50 p-5">

              <p className="text-xs text-gray-500">
                Final amount
              </p>

              <p className="mt-1 text-3xl font-semibold">
                {money(total)}
              </p>

            </div>

            <p className="mb-5 text-xs leading-5 text-gray-500">
              This is a frontend demonstration. Connect your backend
              and payment gateway before accepting real orders.
            </p>

            <button
              type="button"
              onClick={() => setShowPayment(false)}
              className="w-full rounded-full bg-[#20221f] py-4 text-sm font-semibold text-white hover:bg-emerald-900"
            >
              Close preview
            </button>

          </div>

        </div>

      )}

    </main>
  );
}
