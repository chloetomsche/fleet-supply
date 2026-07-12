function ProductRecommendations({
  filteredProducts,
  selectedProduct,
  setSelectedProduct,
}) {
  const recommendations = filteredProducts
    .filter((product) => product.id !== selectedProduct.id)
    .slice(0, 4);

  if (!filteredProducts || filteredProducts.length === 0) return null;

  return (
    <>
      <div className="flex flex-col gap-8 mx-20 my-25">
        <h1 className="fugaz-one-regular text-5xl font-medium text-[#DC2126]">
          RECOMMENDED FOR YOU
        </h1>

        <div className="flex gap-4">
          {recommendations.map((recommendation) => (
            <div className="flex flex-col justify-between items-center px-4 py-4 gap-4 border rounded-sm">
              <div
                className="relative group cursor-pointer "
                onClick={() => {
                  setSelectedProduct(recommendation);
                  window.scrollTo(0, 0);
                }}
              >
                <img
                  src={recommendation.src}
                  className="w-full h-full object-contain"
                />
                <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
              </div>
              <h1>{recommendation.name}</h1>

              <div className="flex justify-around gap-4">
                <h1 className="font-medium">${recommendation.price}</h1>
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
      </div>
    </>
  );
}

export default ProductRecommendations;
