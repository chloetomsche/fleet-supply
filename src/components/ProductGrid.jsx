import { products } from "../constants/productsData.js";

function ProductGrid() {
  return (
    <>
      <div className="grid grid-cols-3 gap-8">
        {products.map((product) => (
          <div className="flex flex-col gap-4 justify-center items-center border-2 rounded-sm px-4 py-4">
            <img src={product.src} />
            <h1 className="font-medium">{product.name}</h1>
            <div className="flex justify-around gap-4">
              <h1 className="font-medium">${product.price}</h1>
              <button className="cursor-pointer border px-2 rounded-sm hover:bg-gray-200">
                + Add
              </button>
              <button className="cursor-pointer border px-2 rounded-sm hover:bg-gray-200">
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
