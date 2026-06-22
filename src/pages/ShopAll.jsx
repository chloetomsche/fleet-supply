import Banner from "../assets/images/banner2.jpg";
import { products } from "../constants/productsData.js";
import SideFilterBar from "../components/SideFilterBar.jsx";
import ProductGrid from "../components/ProductGrid.jsx";
import { useState, useEffect } from "react";
import AnimateOnScroll from "../helpers/AnimateOnScroll.jsx";

function ShopAll() {
  const [category, setCategory] = useState("All");
  const [selectedSeason, setSelectedSeason] = useState(null);
  const [selectedDepartment, setSelectedDepartment] = useState(null);
  const [selectedBrand, setSelectedBrand] = useState(null);
  const [activeFilter, setActiveFilter] = useState(null)

  let filteredProducts;

  if (category === "All") {
    filteredProducts = products;
  } else if (category === "Season") {
    filteredProducts = products.filter(
      (product) => product.season === selectedSeason
    );
  } else if (category === "Department") {
    filteredProducts = products.filter(
      (product) => product.category === selectedDepartment
    );
  } else if (category === "Deals") {
    filteredProducts = products.filter((product) => !product.onSale);
  } else if (category === "Brands") {
    filteredProducts = products.filter(
      (product) => product.brand === selectedBrand
    );
  }

  return (
    <>
      <AnimateOnScroll>
        <div>
          <img src={Banner} className="" />
        </div>

        <div className="flex flex-col gap-4 mt-20 mx-10">
          <h1 className="font-medium">
            {products.length} results for all items
          </h1>
          <div className="flex justify-center gap-6">
            <SideFilterBar
              setCategory={setCategory}
              setSelectedSeason={setSelectedSeason}
              setSelectedDepartment={setSelectedDepartment}
              setSelectedBrand={setSelectedBrand}
              filteredProducts={filteredProducts}
              activeFilter={activeFilter}
              setActiveFilter={setActiveFilter}
            />
            <ProductGrid />
          </div>
        </div>
      </AnimateOnScroll>
    </>
  );
}
export default ShopAll;
