import { useState, useRef, useEffect } from "react";
import SlideShow from "./SlideShow.jsx";

function Welcome({ setPage }) {
  return (
    <div className="flex">
      <div className="flex justify-between px-6">
        <div className="flex flex-col rounded-sm gap-20 ">
          <div className="flex flex-col mt-15 rounded-sm px-4 py-4 gap-8 ">
            <h1 className="fugaz-one-regular text-5xl font-medium text-[rgb(220,33,38)]">
              WELCOME TO FLEET SUPPLY
            </h1>

            <div className="flex flex-col border-2 px-4 py-4 gap-4 rounded-sm">
              <p className="text-xl">
                Welcome to Fleet Supply! Your trusted partner for all your ag,
                farm, and DIY needs. Established in 1965 with a commitment to
                convenience, quality, and service, we have been proudly serving
                our community and the surrounding areas with farm and ranch
                supplies, power tools, hand tools, feed, gardening products,
                snow blowers, ice fishing supplies, work wear, and more for more
                than six decades.
              </p>
              <button
                onClick={() => setPage("about us")}
                className="bg-black  text-white px-4 py-2 text-2xl rounded-sm cursor-pointer hover:bg-[#DC2126] hover:text-white"
              >
                Learn More
              </button>
              
            </div>
            {/* <div className="flex flex-col bg-[#DC2126] text-white items-center px-4 py-4 rounded-sm">
                <h1 className="font-medium">
                  CHECK OUT OUR STORE LOCATIONS FOR IN-STORE PURCHASES!
                </h1>
                <button className="bg-white text-red-600">Store Locations</button>
              </div> */}
          </div>
        </div>

        <SlideShow />
      </div>
    </div>
  );
}

export default Welcome;
