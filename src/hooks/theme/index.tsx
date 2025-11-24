import { useEffect, type ReactNode } from "react";
import useUtilStore from "~/store/util";
import { clientTheme, storeValue, ThemeEnum, type IThemeEnum } from "~/utils";
import { ThemeContext } from "./useTheme";

interface IProps {
  children: ReactNode;
}

const ThemeProvider = ({ children }: IProps) => {
  const theme = useUtilStore((state) => state.theme);
  const toggleTheme = useUtilStore((state) => state.toggleTheme);

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("data-theme", "light");
  }, [theme]);

  const handleToggleTheme = async () => {
    toggleTheme();
    const newTheme =
      theme === ThemeEnum.LIGHT ? ThemeEnum.DARK : ThemeEnum.LIGHT;
    storeValue({ key: clientTheme, value: newTheme });
  };

  // Type guard to check if a string is a valid ThemeEnum value
  function isThemeEnum(value: string): value is IThemeEnum {
    return Object.values(ThemeEnum).includes(value as IThemeEnum);
  }

  const safeTheme = isThemeEnum(theme) ? theme : ThemeEnum.LIGHT;

  return (
    <ThemeContext.Provider
      value={{ theme: safeTheme, toggleTheme, handleToggleTheme }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export { ThemeProvider };
