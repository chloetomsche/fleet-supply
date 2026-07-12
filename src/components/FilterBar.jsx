import { useState } from "react";
function FilterBar({ setFilter, filter, setCategory }) {
  const buttons = [
    { label: "Sales", value: "Sales" },
    { label: "Hand Tools", value: "Hand Tools" },
    { label: "Patio", value: "Patio" },
    { label: "Outdoor Equipment", value: "Outdoor Equipment" },
    { label: "Gardening", value: "Gardening" },
    { label: "Appliances", value: "Appliances" },
    { label: "Power Tools", value: "Power Tools" },
    { label: "Pest Control", value: "Pest Control" },
  ];

  
  return (
    <div className="flex justify-center items-center gap-6 flex-wrap mt-15 text-sm ">
      {buttons.map((button) => (
        <button
          key={button.value}
          onClick={() => {
            setFilter(button.value);
            setCategory(button.value);
          }}
          className={`rounded-full border-2 cursor-pointer w-36 py-2 transition-colors duration-200
            ${
              filter === button.value
                ? "bg-[#DC2126] text-white border-[#DC2126]"
                : "hover:border-[#DC2126] text-black"
            }`}
        >
          {button.label}
        </button>
      ))}
    </div>
  );
}

export default FilterBar;
