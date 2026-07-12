import SlideShow from "../components/SlideShow.jsx";
import Welcome from "../components/Welcome.jsx";
import Brands from "../components/Brands.jsx";
import AnimateOnScroll from "../helpers/AnimateOnScroll.jsx";
import RewardsBlock from "../components/RewardsBlock.jsx";
import FilterBar from "../components/FilterBar.jsx";
import SalesDisplay from "../components/SalesDisplay.jsx";
import { useState } from "react";
import { products } from "../constants/productsData.js";

function Home({
  setBackPage,
  setPage,
  setSelectedProduct,
  setSelectedSeason,
  setSelectedDepartment,
  setSelectedBrand,
  setCategory,
  showContent,
  setShowContnet,
}) {
  const [filter, setFilter] = useState("Sales");

  console.log(products.filter((product) => product.onSale).length);
  let filteredProducts;

  if (filter === "Sales") {
    filteredProducts = products.filter((product) => product.onSale);
  } else if (filter === "Hand Tools") {
    filteredProducts = products.filter(
      (product) => product.category === filter
    );
  } else if (filter === "Patio") {
    filteredProducts = products.filter(
      (product) => product.category === filter
    );
  } else if (filter === "Outdoor Equipment") {
    filteredProducts = products.filter(
      (product) => product.category === filter
    );
  } else if (filter === "Gardening") {
    filteredProducts = products.filter(
      (product) => product.category === filter
    );
  } else if (filter === "Appliances") {
    filteredProducts = products.filter(
      (product) => product.category === filter
    );
  } else if (filter === "Power Tools") {
    filteredProducts = products.filter(
      (product) => product.category === filter
    );
  } else if (filter === "Pest Control") {
    filteredProducts = products.filter(
      (product) => product.category === filter
    );
  }

  return (
    <>
      <div>
        {showContent && (
          <>
            <AnimateOnScroll>
              <FilterBar
                filter={filter}
                setFilter={setFilter}
                setCategory={setCategory}
              />
            </AnimateOnScroll>

            <AnimateOnScroll>
              <SalesDisplay
                filteredProducts={filteredProducts}
                setBackPage={setBackPage}
                setPage={setPage}
                setSelectedProduct={setSelectedProduct}
                setSelectedDepartment={setSelectedDepartment}
                setCategory={setCategory}
                setSelectedBrand={setSelectedBrand}
                setSelectedSeason={setSelectedSeason}
              />
            </AnimateOnScroll>

            <AnimateOnScroll>
              <Welcome />
            </AnimateOnScroll>

            <AnimateOnScroll>
              <RewardsBlock />
            </AnimateOnScroll>

            <AnimateOnScroll>
              <Brands />
            </AnimateOnScroll>
          </>
        )}
      </div>
    </>
  );
}

export default Home;
