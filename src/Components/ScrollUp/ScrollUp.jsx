import { useEffect, useState } from "react";
import { animateScroll as scroll } from "react-scroll";
import UpScroll from "../../assets/Container.svg";

export default function ScrollUp() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 50) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    scroll.scrollToTop({
      duration: 400,
      smooth: true,
    });
  };

  return (
    <div>
      {isVisible && (
        <button
          onClick={scrollToTop}
          className="cursor-pointer fixed flex items-center justify-center bottom-6 right-2 z-50 shadow-xl/20 
          lg:bottom-6 right-10 z-50 shadow-xl/20 md:flex items-center justify-center w-12 h-12 bg-[#138CA1] 
          text-white rounded-[8px] shadow-xl/20"
        >
          <img src={UpScroll} />
        </button>
      )}
    </div>
  );
}