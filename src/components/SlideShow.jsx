import { useState } from "react";
import { slideshowImages } from "../constants/slideshowImages.js";
import LeftArrow from "../assets/images/arrowleft.png";
import RightArrow from "../assets/images/arrowright.png";

function SlideShow() {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  const nextSlide = () => {
    setIsVisible(false);
    setTimeout(() => {
      setCount((prev) => (prev === slideshowImages.length - 1 ? 0 : prev + 1));
      setIsVisible(true);
    }, 900);
  };

  const backSlide = () => {
    setIsVisible(false);

    setTimeout(() => {
      setCount((prev) => (prev === 0 ? slideshowImages.length - 1 : prev - 1));
      setIsVisible(true);
    }, 900);
  };

  return (
    <>
      <div className="flex flex-col items-center  justify-center min-h-screen px-4">
        <div className="flex items-center justify-center gap-4">
          <button className="cursor-pointer" onClick={backSlide}>
            <img src={LeftArrow} className="w-10"/>
          </button>

          <img
            className={`border flex-none w-3xl object-cover transition-all duration-900 ease-out ${
              isVisible ? "opacity-100 " : "opacity-0 "
            }`}
            src={slideshowImages[count].src}
          />

          <button className="cursor-pointer" onClick={nextSlide}>
            <img src={RightArrow} className="w-10"/>
          </button>
        </div>

        <p className="mt-4">{count + 1}/4</p>
      </div>
    </>
  );
}

export default SlideShow;
