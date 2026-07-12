import Banner from "../assets/images/banner2.jpg";
import { products } from "../constants/productsData.js";
import SideFilterBar from "../components/SideFilterBar.jsx";
import ProductGrid from "../components/ProductGrid.jsx";
import { useState, useEffect } from "react";
import AnimateOnScroll from "../helpers/AnimateOnScroll.jsx";

function ShopAll({
  filteredProducts,
  activeFilter,
  setActiveFilter,
  setPage,
  setSelectedProduct,
  setCategory,
  setSelectedSeason,
  setSelectedDepartment,
  setSelectedBrand,
  setBackPage,
}) {
  return (
    <>
      <AnimateOnScroll>
        <div>
          <img src={Banner} className="" />
        </div>

        <div className="flex flex-col gap-4 mt-20 mx-10">
          <h1 className="font-bold">{filteredProducts.length} results</h1>
          <div className="flex justify-center gap-6">
            <SideFilterBar
              setCategory={setCategory}
              setSelectedSeason={setSelectedSeason}
              setSelectedDepartment={setSelectedDepartment}
              setSelectedBrand={setSelectedBrand}
              activeFilter={activeFilter}
              setActiveFilter={setActiveFilter}
            />
            <ProductGrid
              filteredProducts={filteredProducts}
              setPage={setPage}
              setSelectedProduct={setSelectedProduct}
              setBackPage={setBackPage}
            />
          </div>
        </div>
      </AnimateOnScroll>
    </>
  );
}
export default ShopAll;
