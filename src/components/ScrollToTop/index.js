import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);

    const handleClick = (e) => {
      const anchor = e.target.closest("a");
      if (anchor && anchor.href && anchor.origin === window.location.origin) {
        const targetPath = new URL(anchor.href).pathname;
        if (targetPath === window.location.pathname) {
          window.scrollTo(0, 0);
        }
      }
    };

    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, [pathname]);

  return null;
};

export default ScrollToTop;
