import { createContext, useContext, useReducer } from "react";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const initialCartState = { items: [], coupon: null };
  const [state, dispatch] = useReducer(reducer, initialCartState);

  let cartCount;
  if (state.items.length > 0) {
    cartCount = state.items.reduce((acc, item) => acc + item.quantity, 0);
  }

  function reducer(cartState, action) {
    switch (action.type) {
      case "ADD_ITEM":
        const existingItem = cartState.items.find(
          (item) => item.id === action.payload.id
        );
        if (existingItem) {
          return {
            items: cartState.items.map((item) =>
              item.id === action.payload.id
                ? { ...item, quantity: item.quantity + 1 }
                : item
            ),
            coupon: null,
          };
        }
        return {
          items: [...cartState.items, { ...action.payload, quantity: 1 }],
          coupon: null,
        };

      case "REMOVE_ITEM":
        const matchedItem = cartState.items.find(
          (item) => item.id === action.payload.id
        );
        if (matchedItem) {
          if (matchedItem.quantity === 1) {
            return {
              items: cartState.items.filter(
                (item) => item.id !== action.payload.id
              ),
              coupon: nulel,
            };
          } else {
            return {
              items: cartState.items.map((item) =>
                item.id === action.payload.id
                  ? { ...item, quantity: item.quantity - 1 }
                  : item
              ),
              coupon: null,
            };
          }
        } else {
          return cartState;
        }

      case "CLEAR_CART":
        if (cartState.items) {
          return {
            items: [],
            coupon: null,
          };
        }

      case "APPLY_COUPON":
        return {
          ...cartState,
          coupon: action.payload,
        };

      default:
        return cartState;
    }
  }

  const value = { state, dispatch, cartCount };
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCartContext() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCartContext must be used inside a provider");
  }
  return context;
}
