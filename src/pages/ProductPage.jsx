import ProductSpotlight from "../components/ProductSpotlight.jsx";
import AnimateOnScroll from "../helpers/AnimateOnScroll.jsx";
import ProductRecommendations from "../components/ProductRecommendations.jsx";

function ProductPage({
  filteredProducts,
  selectedProduct,
  selectedBrand,
  selectedDepartment,
  selectedSeason,
  category,
  setPage,
  setCategory,
  setSelectedProduct,
  backPage,
}) {
  return (
    <>
      <div className="flex flex-col gap-6 ">
        <AnimateOnScroll>
          <ProductSpotlight
            selectedProduct={selectedProduct}
            selectedBrand={selectedBrand}
            selectedDepartment={selectedDepartment}
            selectedSeason={selectedSeason}
            category={category}
            setPage={setPage}
            setCategory={setCategory}
            backPage={backPage}
          />
        </AnimateOnScroll>

        <AnimateOnScroll>
          <ProductRecommendations
            selectedProduct={selectedProduct}
            selectedBrand={selectedBrand}
            selectedDepartment={selectedDepartment}
            selectedSeason={selectedSeason}
            category={category}
            filteredProducts={filteredProducts}
            setSelectedProduct={setSelectedProduct}
          />
        </AnimateOnScroll>
      </div>
    </>
  );
}

export default ProductPage;
