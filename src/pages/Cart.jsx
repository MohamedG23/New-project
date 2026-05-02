export default function Cart() {
  return (
    <div className="">
      <h1>Shopping Cart</h1>
      <div className="flex gap-5">
        <div className="w-[50%]"></div>
        <div className="w-[536px] border-gray-500 border p-12 rounded">
          <h1 className="pb-6 font-bold text-2xl">Order Summary</h1>
          <div className="flex flex-col gap-5">
            <div className="flex flex-col gap-2">
              <label>Discount code / Promo code</label>
              <input className="input w-full" placeholder="Code" type="text" />
              <label>Your bonus card number</label>
              <input
                className="input w-full"
                placeholder="Enter Card Number"
                type="text"
              />
            </div>
            <div className="flex flex-col gap-3">
              <div className="flex justify-between">
                <h1>Subtotal</h1>
                <p>$2345</p>
              </div>
              <div className="flex justify-between">
                <h1>Estimated Tax</h1>
                <p>$50</p>
              </div>
              <div className="flex justify-between">
                <h1>Estimated shipping & Handling</h1>
                <p>$2345</p>
              </div>
              <div className="flex justify-between">
                <h1>Total</h1>
                <p>$2426</p>
              </div>
            </div>
          </div>
          <button className="bg-black text-white rounded w-full mt-7 p-4">Checkout</button>
        </div>
      </div>
    </div>
  );
}
