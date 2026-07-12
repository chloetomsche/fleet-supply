import FleetLogo from "../assets/images/fleet-logo.png";
import Search from "../assets/images/search.png";
import { useState, useEffect } from "react";
import { products } from "../constants/productsData.js";
import StoresGrid from "./StoresGrid.jsx";

function Navbar({
  setPage,
  setCategory,
  input,
  setInput,
  setShowContent,
  setResults,
  loading,
  setLoading,
  productSuggestions,
  setProductSuggestions,
}) {
  const [showDropDown, setShowDropDown] = useState(false);

  const handleSearch = (e) => {
    if (e) e.preventDefault();
    if (input.length >= 2) {
      setShowDropDown(false);

      const results = products.filter((product) =>
        product.tags.some((tag) => tag.includes(input.toLowerCase()))
      );

      setResults(results);

      setShowContent(false);
      setLoading(true);

      setTimeout(() => {
        setInput("");
        setLoading(false);
        setPage("search results");
        setShowContent(true);
      }, 3000);
    }
  };

  useEffect(() => {
    if (input.length <= 0) {
      setShowDropDown(false);
      setProductSuggestions([]);
    } else {
      const suggestions = products.filter((product) =>
        product.tags.some((tag) => tag.includes(input.toLowerCase()))
      );
      setShowDropDown(true);
      setProductSuggestions(suggestions);
    }
  }, [input]);

  return (
    <div className="flex flex-col">
      <nav className="flex gap-6 justify-around items-center mt-6 pb-4 border-b border-gray-300">
        <div className="flex gap-6 items-center">
          <img
            src={FleetLogo}
            className="w-32 cursor-pointer"
            onClick={() => setPage("home")}
          />
          <p className="cursor-pointer hover:underline hover:text-[#DC2126] font-medium">
            Glencoe
          </p>
        </div>

        <div className="flex relative">
          <form onSubmit={handleSearch}>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="What can we help you find..?"
              className="rounded-xs w-2xl bg-gray-200 px-2 py-2"
            />
            <button
              className="bg-[#DC2126] px-2 py-2 rounded-xs cursor-pointer"
              onClick={handleSearch}
            >
              <img src={Search} className="w-5" />
            </button>
          </form>

          {showDropDown && (
            <div className="absolute top-full left-0 w-full bg-white border rounded-sm shadow-md z-50">
              {productSuggestions.slice(0, 5).map((product) => (
                
                <li
                  key={product.id}
                  className="list-none px-4 py-2 cursor-pointer hover:bg-gray-100 border-b"
                  onClick={handleSearch}
                >
                  {product.name}
                </li>
              ))}
            </div>
          )}
        </div>

        <div className="flex gap-4">
          <a
            onClick={() => {
              setPage("shop all");
              setCategory("All");
            }}
            className="pb-2 border-b-3 border-transparent font-medium cursor-pointer hover:text-[#DC2126] hover:border-[#DC2126] transition-colors duration-200"
          >
            Shop All
          </a>
          <a
            onClick={() => setPage("promotions")}
            className="pb-2 border-b-3 border-transparent font-medium cursor-pointer hover:text-[#DC2126] hover:border-[#DC2126] transition-colors duration-200"
          >
            Promotions
          </a>
          <a
            onClick={() => setPage("services")}
            className="pb-2 border-b-3 border-transparent cursor-pointer font-medium hover:text-[#DC2126] hover:border-[#DC2126] transition-colors duration-200"
          >
            Services
          </a>
          <a
            onClick={() => setPage("rewards")}
            className="pb-2 border-b-3 border-transparent font-medium cursor-pointer hover:text-[#DC2126] hover:border-[#DC2126] transition-colors duration-200"
          >
            Log In
          </a>
        </div>
      </nav>

      {loading && (
        <div className="flex gap-2 items-center justify-center mt-60">
          <div
            className="w-3 h-3 bg-[#DC2126] rounded-full animate-bounce"
            style={{ animationDelay: "0ms" }}
          />
          <div
            className="w-3 h-3 bg-[#DC2126] rounded-full animate-bounce"
            style={{ animationDelay: "150ms" }}
          />
          <div
            className="w-3 h-3 bg-[#DC2126] rounded-full animate-bounce"
            style={{ animationDelay: "300ms" }}
          />
        </div>
      )}
    </div>
  );
}

export default Navbar;
