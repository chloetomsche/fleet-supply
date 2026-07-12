import { useState } from "react";
import { products } from "../constants/productsData";
function SideFilterBar({
  setCategory,
  setSelectedSeason,
  setSelectedBrand,
  setSelectedDepartment,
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
        <div className="flex flex-col w-96 self-start gap-2">
          <button
            className="font-medium cursor-pointer w-20 hover:font-bold"
            onClick={() => setActiveFilter(null)}
          >
            ← Back
          </button>
          <div className="flex flex-col border-t border-l border-r ">
            <div className="flex flex-col">
              {activeFilter === "department" &&
                departmentCategories.map((department) => (
                  <div className="cursor-pointer hover:bg-[#DC2126] hover:text-white ">
                    <h1
                      className="font-medium border-b px-4 py-4 "
                      onClick={() => {
                        setCategory("Department");
                        setSelectedDepartment(department);
                      }}
                    >
                      {department}
                    </h1>
                  </div>
                ))}
            </div>

            <div className="flex flex-col">
              {activeFilter === "season" &&
                seasons.map((season) => (
                  <div>
                    <h1
                      className="cursor-pointer hover:bg-[#DC2126] hover:text-white font-medium border-b px-4 py-4 "
                      onClick={() => {
                        setCategory("Season");
                        setSelectedSeason(season);
                      }}
                    >
                      {season}
                    </h1>
                  </div>
                ))}
            </div>

            <div className="flex flex-col">
              {activeFilter === "brands" &&
                brands.map((brand) => (
                  <div>
                    <h1
                      className="cursor-pointer hover:bg-[#DC2126] hover:text-white font-medium border-b px-4 py-4 "
                      onClick={() => {
                        setCategory("Brands");
                        setSelectedBrand(brand);
                      }}
                    >
                      {brand}
                    </h1>
                  </div>
                ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="flex flex-col border w-96 self-start">
          <h1 className="font-medium border-b px-4 py-4 ">Shop All</h1>
          <div className="flex border-b px-4 py-4 cursor-pointer hover:bg-[#DC2126] hover:text-white">
            <h1
              className=""
              onClick={() => {
                setActiveFilter("season");
              }}
            >
              Shop By Season
            </h1>
          </div>
          <div className="flex justify-between border-b px-4 py-4 hover:bg-[#DC2126] cursor-pointer hover:text-white">
            <h1
              className=""
              onClick={() => {
                setActiveFilter("department");
              }}
            >
              Shop By Department
            </h1>
          </div>
          <div className="flex justify-between border-b px-4 py-4 cursor-pointer hover:bg-[#DC2126] hover:text-white">
            <h1
              className=""
              onClick={() => {
                setActiveFilter("deals");
              }}
            >
              Shop By Deals
            </h1>
          </div>
          <div className="flex justify-between border-b px-4 py-4 hover:bg-[#DC2126] cursor-pointer hover:text-white">
            <h1
              className=""
              onClick={() => {
                setActiveFilter("brands");
              }}
            >
              Shop By Brand
            </h1>
          </div>
          <h1 className="px-4 py-4 hover:bg-[#DC2126] hover:text-white cursor-pointer">
            Gift Cards
          </h1>
        </div>
      )}
    </>
  );
}

export default SideFilterBar;
