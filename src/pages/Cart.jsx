import { useCartContext } from "../context/CartContext.jsx";
import { useState, useEffect } from "react";

function Cart({ setPage }) {
  const { cartCount, state, dispatch } = useCartContext();
  const [showCartIsEmpty, setShowCartIsEmpty] = useState(true);

  useEffect(() => {
    if (state.items.length === 0) {
      setShowCartIsEmpty(true);
    } else if (state.items.length > 0) {
      setShowCartIsEmpty(false);
    } else {
      setShowCartIsEmpty(true);
    }
  }, [cartCount]);

  console.log(`${state.items.length} items`);
  return (
    <div className="mx-20 my-20">
      {showCartIsEmpty ? (
        <div className="flex flex-col gap-4 px-6 py-6">
          <h1 className="text-2xl font-medium">
            There are no items in your cart
          </h1>
          <h1>Start shopping now!</h1>
          <button
            className="underline cursor-pointer hover:text-[#DC2126] text-left w-fit"
            onClick={() => setPage("shop all")}
          >
            Explore All
          </button>
        </div>
      ) : (
        <div className="flex gap-10 items-start">
          <div className="flex flex-col gap-6 flex-1">
            <div className="flex gap-2 items-center border-b pb-4">
              <h1 className="text-2xl font-medium">Cart</h1>
              <p className="text-gray-500">({cartCount} items)</p>
            </div>

            {state.items.map((item) => (
              <div
                key={item.id}
                className="flex gap-6 items-center border-b pb-6"
              >
                <img
                  src={item.src}
                  className="w-28 h-28 object-contain border rounded-sm"
                />

                <div className="flex flex-col gap-1 flex-1">
                  <h1 className="font-medium text-lg">{item.name}</h1>
                  <p className="text-gray-500 text-sm">{item.category}</p>
                  {item.inStorePickup && (
                    <p className="text-green-600 text-sm">
                      Available for in-store pickup
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-3 border rounded-sm px-2 py-1">
                  <button
                    className="cursor-pointer text-lg hover:text-[#DC2126]"
                    onClick={() =>
                      dispatch({
                        type: "REMOVE_ITEM",
                        payload: {
                          id: item.id,
                        },
                      })
                    }
                  >
                    −
                  </button>
                  <p className="w-6 text-center">{item.quantity}</p>
                  <button
                    className="cursor-pointer text-lg hover:text-[#DC2126]"
                    onClick={() =>
                      dispatch({
                        type: "ADD_ITEM",
                        payload: {
                          id: item.id,
                          name: item.name,
                          price: item.price,
                          category: item.category,
                          src: item.src,
                          quantity: item.quantity,
                        },
                      })
                    }
                  >
                    +
                  </button>
                </div>

                <p className="font-semibold text-lg w-20 text-right">
                  ${item.price}
                </p>
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-4 border rounded-sm px-6 py-6 w-80 self-start">
            <h1 className="text-xl font-medium border-b pb-3">Order Summary</h1>
            <div className="flex justify-between text-gray-600">
              <p>Subtotal ({cartCount} items)</p>
              <p>
                $
                {state.items
                  .reduce((acc, item) => acc + item.price * item.quantity, 0)
                  .toFixed(2)}
              </p>
            </div>
            <div className="flex justify-between text-gray-600">
              <p>Shipping</p>
              <p>Calculated at checkout</p>
            </div>
            <div className="flex justify-between font-semibold text-lg border-t pt-3">
              <p>Total</p>
              <p>
                $
                {state.items
                  .reduce((acc, item) => acc + item.price * item.quantity, 0)
                  .toFixed(2)}
              </p>
            </div>
            <button className="bg-[#DC2126] text-white py-3 rounded-sm cursor-pointer hover:bg-[#8B0000] transition-colors duration-200">
              Proceed to Checkout
            </button>
            <button
              className="border py-3 rounded-sm cursor-pointer hover:bg-gray-100 transition-colors duration-200"
              onClick={() => setPage("shop all")}
            >
              Continue Shopping
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
export default Cart;
