import { createContext, useContext, useState, useReducer } from "react";

const FavoritesContext = createContext(null);

export function FavoritesProvider({ children }) {
  const initialFavoritesState = { items: [] };

  const [state, dispatch] = useReducer(reducer, initialFavoritesState);

  function reducer(favoritesState, action) {
    switch (action.type) {
      case "ADD_FAVORITES":
        const existingItem = favoritesState.items.find(
          (item) => item.id === action.payload.id
        );
        if (existingItem) {
          return favoritesState;
        } else {
          return {
            items: [...favoritesState.items, { ...action.payload }],
          };
        }

      default:
        return favoritesState;
    }
  }
  const value = { state, dispatch };

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavoritesContext() {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error("useFavoritesContext must be used inside a provider");
  }
  return context;
}
