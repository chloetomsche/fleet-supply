import FleetLogo from "../assets/images/fleet-logo.png";
import Search from "../assets/images/search.png";

function Navbar({ setPage }) {
  return (
    <>
      <nav className="flex gap-6 justify-around items-center mt-6 pb-4 border-b border-gray-300 ">
        <div className="flex gap-6 items-center">
          <img src={FleetLogo} className="w-32 cursor-pointer" onClick={() => setPage("home")}/>
          <p className="cursor pointer hover:underline hover:text-[#DC2126] font-medium">
            Glencoe
          </p>
        </div>
        <div className="flex">
          <input
            placeholder="What can we help you find..?"
            className="rounded-xs w-2xl bg-gray-200 px-2 py-2"
          ></input>
          <button className="bg-[#DC2126] px-2 py-2 rounded-xs cursor-pointer">
            <img src={Search} className="w-5" />
          </button>
        </div>
        <div className="flex gap-4">
          <a
            onClick={() => setPage("shop all")}
            className="pb-2 border-b-3 border-transparent font-medium cursor-pointer hover:text-[#DC2126] hover:border-[#DC2126] transition-colors duration-200"
          >
            Shop All
          </a>
          <a
            onClick={() => setPage("services")}
            className="pb-2 border-b-3 border-transparent cursor-pointer font-medium hover:text-[#DC2126] hover:border-[#DC2126] transition-colors duration-200"
          >
            Services
          </a>

          <a
            onClick={() => setPage("about us")}
            className="pb-2 border-b-3 border-transparent font-medium cursor-pointer hover:text-[#DC2126] hover:border-[#DC2126] transition-colors duration-200"
          >
            Cart
          </a>
          <a
            onClick={() => setPage("rewards")}
            className="pb-2 border-b-3 border-transparent font-medium cursor-pointer hover:text-[#DC2126] hover:border-[#DC2126] transition-colors duration-200"
          >
            Log In
          </a>
        </div>
      </nav>
    </>
  );
}

export default Navbar;
