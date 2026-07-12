import CartUnfilled from "../assets/images/shopping-cart-unfilled.png";
import CartFilled from "../assets/images/shopping-cart-filled.png";
import FacebookIcon from "../assets/images/facebook.png";
import { useState } from "react";
import { useCartContext } from "../context/CartContext.jsx";
import HeartFilled from "../assets/images/heart-filled.png";
import HeartOutline from "../assets/images/heart-outline.png";
import FavoritesPopUp from "./FavoritesPopUp.jsx";

function Header({
  setPage,
  isLoggedIn,
  setShowFavoritesPopUp,
  showFavoritesPopUp,
}) {
  const [cartHovered, setCartHovered] = useState(false);
  const [favoritesHovered, setFavoritesHovered] = useState(false);
  const { state, cartCount } = useCartContext();

  return (
    <div className="flex flex-col">
      <div className="w-full justify-between items-center flex  text-white bg-[#DC2126] h-8 px-8">
        <div className="flex gap-4">
          <p className="text-xs">Join Fleet Rewards today to start saving! </p>
          <p className="text-xs underline cursor-pointer">Join</p>
        </div>
        <div className="flex items-center gap-4">
          <button className="text-xs underline cursor-pointer">
            <img src={FacebookIcon} className="w-5 cursor-pointer" />
          </button>
          <button
            className="w-5 cursor-pointer "
            onClick={() =>
              isLoggedIn ? setPage("favorites") : setShowFavoritesPopUp(true)
            }
            onMouseEnter={() => setFavoritesHovered(true)}
            onMouseLeave={() => setFavoritesHovered(false)}
          >
            {<img src={favoritesHovered ? HeartFilled : HeartOutline} />}
          </button>
          <div className="flex relative">
            <button
              className="w-5 cursor-pointer "
              onClick={() => setPage("cart")}
              onMouseEnter={() => setCartHovered(true)}
              onMouseLeave={() => setCartHovered(false)}
            >
              {<img src={cartHovered ? CartFilled : CartUnfilled} />}
            </button>
            <p className="absolute text-xs left-5.5 -top-2 ">{cartCount}</p>
          </div>
        </div>
      </div>
      {showFavoritesPopUp && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-sm px-8 py-8 flex flex-col gap-4 w-96">
            <h1 className="font-medium text-lg">
              Log in to access your favorites
            </h1>
            <form className="flex flex-col gap-4">
              <div className="flex flex-col gap-1">
                <h1 className="font-medium">Username:</h1>
                <input
                  className="border px-2 py-2 rounded-sm bg-gray-100"
                  placeholder="Username"
                />
              </div>
              <div className="flex flex-col gap-1">
                <h1 className="font-medium">Password:</h1>
                <input
                  className="border px-2 py-2 rounded-sm bg-gray-100"
                  placeholder="Password"
                  type="password"
                />
              </div>
              <button className="bg-[#DC2126] text-white py-2 rounded-sm cursor-pointer hover:bg-[#8B0000]">
                Log In
              </button>
              <button
                className="border py-2 rounded-sm cursor-pointer hover:bg-gray-100"
                onClick={() => setShowFavoritesPopUp(false)}
              >
                Cancel
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Header;
