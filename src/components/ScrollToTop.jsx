import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0); // har safar path o'zgarganda scroll yuqoriga
  }, [pathname]);

  return null;
};

export default ScrollToTop;
