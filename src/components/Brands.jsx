import { brandsImages } from "../constants/brandsslideshow.js";
import { useState, useRef, useEffect } from "react";
function Brands() {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const getImageClass = (index) => {
    const isHovered = hoveredIndex === index;

    if (isHovered) {
      return "w-44 h-44 grayscale-0 ";
    } else {
      return "w-24 h-24 grayscale ";
    }
  };

  return (
    <div className="flex gap-12  justify-around px-6 mt-15 ">
      <div className="grid grid-cols-3 gap-12 items-center justify-center">
        {brandsImages.map((image, index) => (
          <img
            key={index}
            className="object-contain cursor-pointer w-44 h-44"
            src={image.src}
          />
        ))}
      </div>

      <div className="flex flex-col -mt-15 justify-center gap-10">
        <div className="flex flex-col">
          <div className="flex gap-2">
            <h1 className="fugaz-one-regular text-5xl font-medium text-[#DC2126]">
              BRANDS WE LOVE
            </h1>
            
          </div>
        
        </div>

        <div className="flex flex-col border-2 gap-4 rounded-sm w-96 px-4 py-4">
          <p className="text-xl">
            Every member of our team at Fleet Supply prides ourselves on
            providing Minnesota with the highest quality tools, power equipment,
            feeds, lawn & garden supplies, grills, appliances, and more from the
            most trusted names in the industry like DEWALT, Milwaukee, Scotts,
            Weber, Carhartt, Husqvarna, Ortho, GE, Big Gain, and more.
          </p>
          <button className="bg-black  text-white px-4 py-2 text-2xl rounded-sm cursor-pointer hover:bg-[#DC2126] hover:text-white">Explore Brands</button>
        </div>
      </div>
    </div>
  );
}
export default Brands;
