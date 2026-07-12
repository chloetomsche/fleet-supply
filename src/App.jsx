import Navbar from "./components/Navbar.jsx";
import Header from "./components/Header.jsx";
import Home from "./pages/Home.jsx";
import ShopAll from "./pages/ShopAll.jsx";
import Rewards from "./pages/Rewards.jsx";
import Services from "./pages/Services.jsx";
import Cart from "./pages/Cart.jsx";
import { useState, useEffect } from "react";
import Footer from "./components/Footer.jsx";
import ProductPage from "./pages/ProductPage.jsx";
import { products } from "./constants/productsData.js";
import Promotions from "./pages/Promotions.jsx";
import { CartProvider } from "./context/CartContext.jsx";
import Checkout from "./pages/Checkout.jsx";
import SearchResults from "./pages/SearchResults.jsx";
import Favorites from "./pages/Favorites.jsx";
import { FavoritesProvider } from "./context/FavoritesContext.jsx";

function App() {
  const [page, setPage] = useState("home");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [category, setCategory] = useState("All");
  const [selectedSeason, setSelectedSeason] = useState(null);
  const [selectedDepartment, setSelectedDepartment] = useState(null);
  const [selectedBrand, setSelectedBrand] = useState(null);
  const [activeFilter, setActiveFilter] = useState(null);
  const [backPage, setBackPage] = useState("home");
  const [input, setInput] = useState("");
  const [showContent, setShowContent] = useState(true);
  const [loading, setLoading] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showFavoritesPopUp, setShowFavoritesPopUp] = useState(false);

  const [results, setResults] = useState([]);

  const [productSuggestions, setProductSuggestions] = useState([]);

  useEffect(() => {
    if (page === "home") {
      setBackPage("home");
    }
  }, [page]);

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

  console.log(backPage);
  return (
    <>
      <CartProvider>
        <FavoritesProvider>
          <div className="overflow-x-hidden">
            <Header
              setPage={setPage}
              isLoggedIn={isLoggedIn}
              showFavoritesPopUp={showFavoritesPopUp}
              setShowFavoritesPopUp={setShowFavoritesPopUp}
            />
            <Navbar
              loading={loading}
              setLoading={setLoading}
              setPage={setPage}
              setCategory={setCategory}
              input={input}
              setInput={setInput}
              results={results}
              setResults={setResults}
              productSuggestions={productSuggestions}
              setProductSuggestions={setProductSuggestions}
              setShowContent={setShowContent}
            />

            {page === "home" && (
              <Home
                setBackPage={setBackPage}
                setPage={setPage}
                setSelectedProduct={setSelectedProduct}
                setCategory={setCategory}
                selectedSeason={selectedSeason}
                setSelectedDepartment={setSelectedDepartment}
                selectedDepartment={selectedDepartment}
                selectedBrand={selectedBrand}
                showContent={showContent}
                setShowContent={setShowContent}
              />
            )}
            {page === "services" && <Services />}
            {page === "shop all" && (
              <ShopAll
                setBackPage={setBackPage}
                filteredProducts={filteredProducts}
                setActiveFilter={setActiveFilter}
                activeFilter={activeFilter}
                setPage={setPage}
                setSelectedProduct={setSelectedProduct}
                category={category}
                setCategory={setCategory}
                selectedSeason={selectedSeason}
                setSelectedSeason={setSelectedSeason}
                selectedDepartment={selectedDepartment}
                setSelectedDepartment={setSelectedDepartment}
                selectedBrand={selectedBrand}
                setSelectedBrand={setSelectedBrand}
              />
            )}
            {page === "cart" && (
              <Cart setPage={setPage} setBackPage={setBackPage} />
            )}
            {page === "rewards" && <Rewards />}
            {page === "product page" && (
              <ProductPage
                filteredProducts={filteredProducts}
                selectedProduct={selectedProduct}
                selectedBrand={selectedBrand}
                selectedDepartment={selectedDepartment}
                selectedSeason={selectedSeason}
                category={category}
                setPage={setPage}
                activeFilter={activeFilter}
                setCategory={setCategory}
                setSelectedProduct={setSelectedProduct}
                backPage={backPage}
              />
            )}
            {page === "promotions" && <Promotions />}
            {page === "checkout" && <Checkout />}
            {page === "search results" && (
              <SearchResults
                loading={loading}
                setLoading={setLoading}
                results={results}
                productSuggestions={productSuggestions}
                setBackPage={setBackPage}
                setPage={setPage}
                setSelectedProduct={setSelectedProduct}
              />
            )}

            {page === "favorites" && <Favorites />}

            <Footer />
          </div>
        </FavoritesProvider>
      </CartProvider>
    </>
  );
}

export default App;
