import { createContext, useContext } from "react";
import { type IThemeEnum } from "~/utils";

interface Theme {
  theme: IThemeEnum;
  toggleTheme: () => void;
  handleToggleTheme: () => void;
}

export const ThemeContext = createContext<Theme>({} as Theme);

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
};
