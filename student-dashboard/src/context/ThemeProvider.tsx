import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import PropTypes from "prop-types";
import { ThemeContext } from "./ThemeContext";
import type { Theme } from "./ThemeContext";

interface Props {
  children: ReactNode;
}

function ThemeProvider({ children }: Props) {
  const [theme, setTheme] = useState<Theme>("light");

  function toggleTheme() {
    setTheme(theme === "light" ? "dark" : "light");
  }

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

ThemeProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

export default ThemeProvider;