import React, {
  createContext,
  useContext,
  useMemo,
  useState,
  useEffect,
} from "react";
import { themeConfig as defaultThemeConfig } from "../../assets/data";
import { themeConfigStorage, themeStorage } from "../services";
import type { AppThemeConfig, ThemePreference } from "../types/theme";
import { ThemeConfig } from "../classes";
import type { ThemeProviderProps, ThemeContextType } from "../interfaces/theme";

export const ThemeContext = createContext<ThemeContextType | undefined>(
  undefined,
);

export function useTheme(): ThemeContextType {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({
  children,
  config,
}) => {
  const fallbackConfig = useMemo(
    () => config ?? (defaultThemeConfig as AppThemeConfig),
    [config],
  );
  const [activeConfig, setActiveConfig] = useState<AppThemeConfig>(() =>
    themeConfigStorage.getConfig(fallbackConfig),
  );
  const themeConfig = useMemo(
    () => new ThemeConfig(activeConfig),
    [activeConfig],
  );
  const availableThemes: ThemePreference[] = ["light", "dark", "system"];
  const [theme, setThemeState] = useState<ThemePreference>(() =>
    themeStorage.getTheme(
      activeConfig.defaultTheme === "system"
        ? "system"
        : activeConfig.defaultTheme === "dark"
          ? "dark"
          : "light",
    ),
  );
  const [prefersDark, setPrefersDark] = useState(
    () => window.matchMedia("(prefers-color-scheme: dark)").matches,
  );
  const resolvedTheme = themeConfig.resolveTheme(theme, prefersDark);

  useEffect(() => {
    if (!themeConfigStorage.hasConfig()) {
      setActiveConfig(fallbackConfig);
    }
  }, [fallbackConfig]);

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

  const setConfig = (nextConfig: AppThemeConfig) => {
    themeConfigStorage.setConfig(nextConfig);
    setActiveConfig(nextConfig);
  };

  const resetConfig = () => {
    themeConfigStorage.resetConfig();
    setActiveConfig(fallbackConfig);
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
      value={{
        theme,
        resolvedTheme,
        config: activeConfig,
        toggleTheme,
        setTheme,
        setConfig,
        resetConfig,
        availableThemes,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};
