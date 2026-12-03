import { useEffect, useState } from "react";

const STORAGE_KEY = "asad-theme";

// The page script in public/index.html already picked the first theme
// (saved choice, otherwise the device setting) before React started.
function readTheme() {
  return document.documentElement.getAttribute("data-theme") === "light"
    ? "light"
    : "dark";
}

function useTheme() {
  const [theme, setTheme] = useState(readTheme);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch (e) {
      // Storage can be blocked (private window). The toggle still works.
    }
  };

  return [theme, toggleTheme];
}

export default useTheme;
