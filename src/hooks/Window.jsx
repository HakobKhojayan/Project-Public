import { useState, useEffect } from "react";

export function useBackgroundImage(mobile, desktop) {
  const [bg, setBg] = useState(() =>
    window.innerWidth < 768 ? mobile : desktop
  );

  useEffect(() => {
    const onResize = () =>
      setBg(window.innerWidth < 768 ? mobile : desktop);

    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [mobile, desktop]);

  return bg;
}
