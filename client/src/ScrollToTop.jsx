import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    // Ye line screen ko top par le jayegi
    window.scrollTo(0, 0);
  }, [pathname]); // Jab bhi pathname (URL) change hoga, ye chalega

  return null;
};

export default ScrollToTop;