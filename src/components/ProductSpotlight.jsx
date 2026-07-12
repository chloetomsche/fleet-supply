import { useCartContext } from "../context/CartContext.jsx";
import { useFavoritesContext } from "../context/FavoritesContext.jsx";

function ProductSpotlight({
  selectedProduct,
  selectedBrand,
  selectedDepartment,
  selectedSeason,
  category,
  setPage,
  setCategory,
  backPage,
}) {
  const { dispatch: cartDispatch } = useCartContext();
  const { dispatch: favoritesDispatch } = useFavoritesContext();

  console.log("backPage value:", backPage);
  return (
    <>
      <div className="flex justify-center gap-25 items-center my-20 mx-20">
        <div className="flex flex-col gap-10">
          <div className="flex gap-2 font-medium text-2xl">
            <h1>{category}</h1>
            <h1>/</h1>
            <h1>
              {category === "Season" && <h1> {selectedSeason}</h1>}
              {category === "Department" && <h1>{selectedDepartment}</h1>}
              {category === "Brands" && <h1>{selectedBrand}</h1>}
            </h1>
          </div>
          <div className="flex flex-col gap-4">
            <button
              className="font-medium cursor-pointer w-20 hover:font-bold"
              onClick={() => {
                if (backPage === "home") {
                  setPage("home");
                  setCategory("All");
                } else if (backPage === "shop all") {
                  setPage("shop all");
                  setCategory("All");
                }
              }}
            >
              ← Back
            </button>
            <img
              src={selectedProduct.src}
              className="w-2xl border rounded sm"
            />
          </div>
          <div className="flex gap-3">
            <img
              src={selectedProduct.src}
              className="border rounded sm w-32 h-32"
            />
            <img
              src={selectedProduct.src}
              className="border rounded sm w-32 h-32"
            />
            <img
              src={selectedProduct.src}
              className="border rounded sm w-32 h-32"
            />
            <img
              src={selectedProduct.src}
              className="border rounded sm w-32 h-32"
            />
            <img
              src={selectedProduct.src}
              className="border rounded sm w-32 h-32"
            />
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <h1 className="text-3xl font-semibold">{selectedProduct.name}</h1>
          <p className="text-2xl font-bold">${selectedProduct.price}</p>

          {selectedProduct.shippingAvailable === true ? (
            <div className="flex gap-4">
              <button
                className="cursor-pointer border rounded-full px-2 py-2 hover:bg-[#DC2126] hover:text-white"
                onClick={() => {
                  console.log(`item added: ${selectedProduct}`);
                  cartDispatch({
                    type: "ADD_ITEM",
                    payload: {
                      id: selectedProduct.id,
                      name: selectedProduct.name,
                      price: selectedProduct.price,
                      category: selectedProduct.category,
                      src: selectedProduct.src,
                      quantity: selectedProduct.quantity,
                    },
                  });
                }}
              >
                Add to Cart
              </button>
              <button className="cursor-pointer border rounded-full px-2 py-2 hover:bg-green-700 hover:text-white">
                Buy Now
              </button>
            </div>
          ) : (
            <h1>Shipping not available</h1>
          )}

          <h1>
            In-store Pickup:
            {selectedProduct.inStorePickup ? (
              <h1>Available </h1>
            ) : (
              <h1>Not Available</h1>
            )}
          </h1>

          <div className="flex gap-4">
            <button
              className="cursor-pointer underline hover:text-[#DC2126]"
              onClick={() =>
                favoritesDispatch({
                  type: "ADD_FAVORITES",
                  payload: {
                    id: selectedProduct.id,
                    name: selectedProduct.name,
                    price: selectedProduct.price,
                    category: selectedProduct.category,
                    src: selectedProduct.src,
                  },
                })
              }
            >
              Add to Favorites
            </button>
            <button className="cursor-pointer underline hover:text-[#DC2126]">
              Check in-store availability
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default ProductSpotlight;
