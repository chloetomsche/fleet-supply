import { useState, useEffect, useRef } from "react";

function SlideIn() {
  const [isVisible, setIsVisible] = useState(false);
  const paragraphRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!paragraphRef.current) return;

      // getBoundingClientRect() gives you the element's position relative to the viewport
      // .top is how many pixels from the top of the screen the element is
      const { top, bottom } = paragraphRef.current.getBoundingClientRect();

      // window.innerHeight is the height of the visible screen
      // if the element's top is less than the screen height, it's visible
      if (top < window.innerHeight && bottom > 0) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    // run once on mount in case it's already in view
    handleScroll();
    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
}
