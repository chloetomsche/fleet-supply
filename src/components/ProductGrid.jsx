import { useState } from "react";
import { useCartContext } from "../context/CartContext.jsx";
import { useFavoritesContext } from "../context/FavoritesContext.jsx";
function ProductGrid({
  filteredProducts,
  setPage,
  setSelectedProduct,
  setBackPage,
}) {
  const { dispatch: cartDispatch } = useCartContext();
  const { state, dispatch: favoritesDispatch } = useFavoritesContext();
  
  console.log('favorites:', state.items);
  return (
    <>
      <div className="grid grid-cols-3 gap-8">
        {filteredProducts.map((product) => (
          <div className="flex flex-col gap-4 justify-center items-center border-2 rounded-sm px-4 py-4">
            <div
              className="relative group cursor-pointer "
              onClick={() => {
                setBackPage("shop all");
                setPage("product page");
                setSelectedProduct(product);
                window.scrollTo(0, 0);
              }}
            >
              <img className="w-full h-full object-contain" src={product.src} />
              <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
            </div>
            <h1 className="font-medium">{product.name}</h1>
            <div className="flex justify-around gap-4">
              <h1 className="font-medium">${product.price}</h1>
              {product.shippingAvailable && (
                <button
                  className="cursor-pointer border px-2 rounded-sm hover:bg-gray-200"
                  onClick={() =>
                    cartDispatch({
                      type: "ADD_ITEM",
                      payload: {
                        id: product.id,
                        name: product.name,
                        price: product.price,
                        category: product.category,
                        src: product.src,
                        quantity: product.quantity,
                      },
                    })
                  }
                >
                  + Add
                </button>
              )}

              <button
                className="cursor-pointer border px-2 rounded-sm hover:bg-gray-200"
                onClick={() => {
                  console.log(`product added to favorites: ${product.name}`);
                 
                  favoritesDispatch({
                    type: "ADD_FAVORITES",
                    payload: {
                      id: product.id,
                      name: product.name,
                      price: product.price,
                      category: product.category,
                      src: product.src,
                    },
                  });
                }}
              >
                Favorites
              </button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

export default ProductGrid;
