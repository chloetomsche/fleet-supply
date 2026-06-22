import { useState } from "react";

function FilterBar() {
  return (
    <>
      <div className="flex justify-center gap-6 flex-wrap mt-15 text-sm">
        <button className="rounded-full border-2 cursor-pointer w-36 py-2 hover:border-[#DC2126]">
          Sales
        </button>
        <button className="rounded-full border-2 cursor-pointer w-36 py-2 hover:border-[#DC2126]">
          Lawn Mowers
        </button>
        <button className="rounded-full border-2 cursor-pointer w-36 py-2 hover:border-[#DC2126]">
          Patio
        </button>
        <button className="rounded-full border-2 cursor-pointer w-36 py-2 hover:border-[#DC2126]">
          Outdoor Equipment
        </button>
        <button className="rounded-full border-2 cursor-pointer w-36 py-2 hover:border-[#DC2126]">
          Gardening
        </button>
        <button className="rounded-full border-2 cursor-pointer w-36 py-2 hover:border-[#DC2126]">
          Air Conditioning
        </button>
        <button className="rounded-full border-2 cursor-pointer w-36 py-2 hover:border-[#DC2126]">
          Power Tools
        </button>
        <button className="rounded-full border-2 cursor-pointer w-36 py-2 hover:border-[#DC2126]">
          Pest Control
        </button>
      </div>
    </>
  );
}

export default FilterBar;
