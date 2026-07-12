
import { useState } from "react";
import LeftArrow from "../assets/images/arrow-left.png";
import RightArrow from "../assets/images/arrow-right.png";

function SalesDisplay({
  setBackPage,
  filteredProducts,
  setPage,
  setSelectedProduct,
  setSelectedDepartment,
  setSelectedSeason,
  setSelectedBrand,
  setCategory,
}) {
  const [expandDisplay, setExpandDisplay] = useState(false);

  if (!filteredProducts) return null;
  return (
    <div className="bg-gradient-to-br from-[#FF3B3F] via-[#DC2126] to-[#8B0000]">
      <div className="flex justify-center my-20 mx-10 items-center gap-8">
        <button
          onClick={() => setExpandDisplay(false)}
          className={expandDisplay ? "visible" : "invisible"}
        >
          <img src={LeftArrow} className="w-10 cursor-pointer" />
        </button>

        {expandDisplay
          ? filteredProducts.slice(6, 11).map((product) => (
              <div
                key={product.id}
                className="flex flex-col justify-center gap-4 rounded-sm px-4 py-4 items-center w-80 h-[420px] bg-white my-8"
              >
                <h1 className="font-bold">{product.name}</h1>
                <div
                  className="relative group cursor-pointer"
                  onClick={() => {
                    setPage("product page");
                    setCategory(product.category);
                    setSelectedProduct(product);
                    setSelectedDepartment(product.category);
                    setSelectedSeason(product.season);
                    setSelectedBrand(product.brand);
                    setBackPage("home")

                  }}
                >
                  <img src={product.src} />
                  <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
                </div>
                {product.onSale ? (
                  <div className="flex justify-center gap-6">
                    <p>Was ${product.salePrice}</p>
                    <p className="font-bold">NOW ${product.price}</p>
                  </div>
                ) : (
                  <p className="text-2xl font-medium">${product.price}</p>
                )}
              </div>
            ))
          : filteredProducts.slice(0, 5).map((product) => (
              <div
                key={product.id}
                className="flex flex-col justify-center gap-4 rounded-sm px-4 py-4 items-center w-80 h-[420px] bg-white my-8"
              >
                <h1 className="font-bold">{product.name}</h1>
                <div
                  className="relative group cursor-pointer"
                  onClick={() => {
                    setPage("product page");
                    setSelectedProduct(product);
                    setCategory("Department");
                    setSelectedDepartment(product.category);
                    setSelectedSeason(product.season);
                    setSelectedBrand(product.brand);
                    setBackPage("home");
                  }}
                >
                  <img src={product.src} />
                  <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
                </div>
                {product.onSale ? (
                  <div className="flex justify-center gap-6">
                    <div className="flex gap-1 items-center">
                        <p>WAS</p>
                    <p className="line-through">${product.price}</p>
                    </div>
                    <p className="font-bold">NOW ${product.salePrice}</p>
                  </div>
                ) : (
                  <p className="text-2xl font-medium">${product.price}</p>
                )}
              </div>
            ))}

        <button
          onClick={() => setExpandDisplay(true)}
          className={!expandDisplay ? "visible" : "invisible"}
        >
          <img src={RightArrow} className="w-10 cursor-pointer" />
        </button>
      </div>
    </div>
  );
}

export default SalesDisplay;
