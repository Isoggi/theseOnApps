import type { AppThemeConfig, ThemePreference, Theme } from "../../types/theme";
interface ThemeProviderProps {
  children: React.ReactNode;
  config?: AppThemeConfig;
}

interface ThemeContextType {
  theme: ThemePreference;
  resolvedTheme: Theme;
  config: AppThemeConfig;
  toggleTheme: () => void;
  setTheme: (theme: ThemePreference) => void;
  setConfig: (config: AppThemeConfig) => void;
  resetConfig: () => void;
  availableThemes: ThemePreference[];
}

export type { ThemeProviderProps, ThemeContextType };
