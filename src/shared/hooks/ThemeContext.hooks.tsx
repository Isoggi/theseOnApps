import React, {
  createContext,
  useContext,
  useMemo,
  useState,
  useEffect,
} from "react";
import { themeStorage } from "../services";
import type { Theme, ThemePreference } from "../types/theme";
import { ThemeConfig } from "../classes";
import type { ThemeProviderProps } from "../interfaces/theme";

interface ThemeContextType {
  theme: ThemePreference;
  resolvedTheme: Theme;
  toggleTheme: () => void;
  setTheme: (theme: ThemePreference) => void;
  availableThemes: ThemePreference[];
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<ThemeProviderProps> = ({
  children,
  config,
}) => {
  const themeConfig = useMemo(() => new ThemeConfig(config), [config]);
  const availableThemes: ThemePreference[] = ["light", "dark", "system"];
  const [theme, setThemeState] = useState<ThemePreference>(() =>
    themeStorage.getTheme(
      themeConfig.defaultTheme === "system" ? "system" : "light",
    ),
  );
  const [prefersDark, setPrefersDark] = useState(() =>
    window.matchMedia("(prefers-color-scheme: dark)").matches,
  );
  const resolvedTheme = themeConfig.resolveTheme(theme, prefersDark);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const handleChange = (event: MediaQueryListEvent) =>
      setPrefersDark(event.matches);

    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  useEffect(() => {
    themeConfig.apply(resolvedTheme);
    themeStorage.setTheme(theme);
  }, [theme, resolvedTheme, themeConfig]);

  const setTheme = (nextTheme: ThemePreference) => {
    setThemeState(nextTheme);
  };

  const toggleTheme = () => {
    setThemeState((prev) => {
      const currentIndex = availableThemes.indexOf(prev);
      const nextIndex =
        currentIndex === -1 ? 0 : (currentIndex + 1) % availableThemes.length;
      return availableThemes[nextIndex] ?? "system";
    });
  };

  return (
    <ThemeContext.Provider
      value={{ theme, resolvedTheme, toggleTheme, setTheme, availableThemes }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme must be used within a ThemeProvider");
  return context;
};
