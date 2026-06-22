import { useState } from "react";
import { products } from "../constants/productsData";
function SideFilterBar({
  setCategory,
  setSelectedSeason,
  setSelectedBrand,
  setSelectedDepartment,
  filteredProducts,
  activeFilter,
  setActiveFilter,
}) {
  const brands = [...new Set(products.map((product) => product.brand))];

  const seasons = [...new Set(products.map((product) => product.season))];

  const departmentCategories = [
    ...new Set(products.map((product) => product.category)),
  ];

  return (
    <>
      {activeFilter ? (
        <div>
          <button onClick={() => setActiveFilter(null)}>← Back</button>
          <div className="flex flex-col">
            {activeFilter === "department" &&
              departmentCategories.map((department) => (
                <div>
                  <h1 onClick={() => setCategory(department)}>{department}</h1>
                </div>
              ))}
          </div>

          <div className="flex flex-col">
            {activeFilter === "season" &&
              seasons.map((season) => (
                <div>
                  <h1 onClick={() => setCategory(season)}>{season}</h1>
                </div>
              ))}
          </div>


          <div className="flex flex-col">
            {activeFilter === "brands" &&
              brands.map((brand) => (
                <div>
                  <h1 onClick={() => setCategory(brand)}>{brand}</h1>
                </div>
              ))}
          </div>
        </div>
      ) : (
        <div className="flex flex-col border w-96 self-start">
          <h1 className="font-medium border-b px-4 py-4 ">Shop All</h1>
          <div className="flex justify-between border-b px-4 py-4 hover:bg-[#DC2126] hover:text-white">
            <h1 className="">Shop By Season</h1>
            <button
              className="cursor-pointer hover:font-bold"
              onClick={() => {
                setActiveFilter("season");
              }}
            >
              &#8594;
            </button>
          </div>
          <div className="flex justify-between border-b px-4 py-4 hover:bg-[#DC2126] hover:text-white">
            <h1 className="">Shop By Department</h1>
            <button
              className="cursor-pointer hover:font-bold"
              onClick={() => {
                setActiveFilter("department");
              }}
            >
              &#8594;
            </button>
          </div>
          <div className="flex justify-between border-b px-4 py-4 hover:bg-[#DC2126] hover:text-white">
            <h1 className="">Shop By Deals</h1>
            <button
              className="cursor-pointer hover:font-bold"
              onClick={() => {
                setActiveFilter("deals");
              }}
            >
              &#8594;
            </button>
          </div>
          <div className="flex justify-between border-b px-4 py-4 hover:bg-[#DC2126] hover:text-white">
            <h1 className="">Shop By Brand</h1>
            <button
              className="cursor-pointer hover:font-bold"
              onClick={() => {
                setActiveFilter("brands");
              }}
            >
              &#8594;
            </button>
          </div>
          <h1 className="px-4 py-4 hover:bg-[#DC2126] hover:text-white cursor-pointer hover:font-bold">
            Gift Cards
          </h1>
        </div>
      )}
    </>
  );
}

export default SideFilterBar;
