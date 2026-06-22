import Navbar from "./components/Navbar.jsx";
import Header from "./components/Header.jsx";
import Home from "./pages/Home.jsx";
import ShopAll from "./pages/ShopAll.jsx";
import Rewards from "./pages/Rewards.jsx";
import Services from "./pages/Services.jsx";
import About from "./pages/About.jsx";
import { useState } from "react";
import Footer from "./components/Footer.jsx";


function App() {
  const [page, setPage] = useState("home");

  return (
    <>
      <div className="overflow-x-hidden">
        <Header />
        <Navbar setPage={setPage} />
       
        {page === "home" && <Home setPage={setPage} />}
        {page === "services" && <Services />}
        {page === "shop all" && <ShopAll />}
        {page === "about us" && <About />}
        {page === "rewards" && <Rewards />}
        <Footer />
      </div>
    </>
  );
}

export default App;
