import { useEffect, useState } from "react";
import ThemeContext from "./ThemeContext";

const getInitialTheme = () => {
  return localStorage.getItem("app-theme") || "light";
};

const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

    const applyTheme = () => {
      const resolvedTheme =
        theme === "system" ? (mediaQuery.matches ? "dark" : "light") : theme;

      document.documentElement.setAttribute("data-theme", resolvedTheme);
    };

    applyTheme();

    if (theme !== "system") return;

    mediaQuery.addEventListener("change", applyTheme);

    return () => {
      mediaQuery.removeEventListener("change", applyTheme);
    };
  }, [theme]);

  const updateTheme = (value) => {
    if (!["light", "dark", "system"].includes(value)) return;

    localStorage.setItem("app-theme", value);
    setTheme(value);
  };

  return (
    <ThemeContext.Provider value={{ theme, updateTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export default ThemeProvider;
