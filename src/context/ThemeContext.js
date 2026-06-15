import { createContext, useContext, useMemo } from "react";

import { darkColors, lightColors } from "../utils/constants";
import { useNewsStore } from "../store/useNewsStore";

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const themeMode = useNewsStore((state) => state.themeMode);
  const toggleTheme = useNewsStore((state) => state.toggleTheme);
  const isDark = themeMode === "dark";

  const value = useMemo(
    () => ({
      themeMode,
      isDark,
      colors: isDark ? darkColors : lightColors,
      toggleTheme,
    }),
    [isDark, themeMode, toggleTheme],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error("useTheme doit etre utilise dans ThemeProvider");
  }

  return context;
}
