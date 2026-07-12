import { useCartContext } from "../context/CartContext.jsx";

function SearchResults({ results, productSuggestions, loading, setBackPage, setPage, setSelectedProduct }) {
  const {dispatch} = useCartContext();
  
  return (
    <div className="flex flex-col my-25 mx-25 gap-8">
      {!loading && (
        <div className="flex flex-col gap-8">
          <h1 className="text-5xl">Results</h1>
          <div className="grid grid-cols-3 gap-8">
          {results.map((result) => (
            <div className="flex flex-col gap-4 justify-center items-center border-2 rounded-sm px-4 py-4">
            <div
              className="relative group cursor-pointer "
              onClick={() => {
                setBackPage("home")
                setPage("product page");
                setSelectedProduct(result);
                window.scrollTo(0, 0);
              }}
            >
              <img className="w-full h-full object-contain" src={result.src} />
              <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
            </div>
            <h1 className="font-medium">{result.name}</h1>
            <div className="flex justify-around gap-4">
              <h1 className="font-medium">${result.price}</h1>
              {result.shippingAvailable && (
                <button
                  className="cursor-pointer border px-2 rounded-sm hover:bg-gray-200"
                  onClick={() =>
                    dispatch({
                      type: "ADD_ITEM",
                      payload: {
                        id: result.id,
                        name: result.name,
                        price: result.price,
                        category: result.category,
                        src: result.src,
                        quantity: result.quantity,
                      },
                    })
                  }
                >
                  + Add
                </button>
              )}

              <button className="cursor-pointer border px-2 rounded-sm hover:bg-gray-200">
                Favorites
              </button>
            </div>
          </div>
          ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default SearchResults;
