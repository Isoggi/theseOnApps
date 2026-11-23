import type { AppThemeConfig, ThemePreference } from "../types/theme";
const THEME_STORAGE_KEY = "app-theme";
const themeStorage = {
  getTheme(fallback: ThemePreference = "system"): ThemePreference {
    const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
    if (
      savedTheme === "light" ||
      savedTheme === "dark" ||
      savedTheme === "system"
    )
      return savedTheme;
    return fallback;
  },
  setTheme(theme: ThemePreference): void {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  },
};

const THEME_CONFIG_STORAGE_KEY = "app-themeconfig";

const isAppThemeConfig = (value: unknown): value is AppThemeConfig => {
  if (!value || typeof value !== "object") return false;
  const config = value as Partial<AppThemeConfig>;
  return (
    typeof config.defaultTheme === "string" &&
    !!config.themes &&
    typeof config.themes === "object" &&
    !!config.typography &&
    typeof config.typography === "object"
  );
};

const themeConfigStorage = {
  getConfig(fallback: AppThemeConfig): AppThemeConfig {
    const savedThemeConfig = localStorage.getItem(THEME_CONFIG_STORAGE_KEY);
    if (!savedThemeConfig) return fallback;

    try {
      const parsedConfig: unknown = JSON.parse(savedThemeConfig);
      return isAppThemeConfig(parsedConfig) ? parsedConfig : fallback;
    } catch {
      localStorage.removeItem(THEME_CONFIG_STORAGE_KEY);
      return fallback;
    }
  },
  setConfig(config: AppThemeConfig): void {
    if (!isAppThemeConfig(config)) {
      throw new TypeError("Invalid application theme configuration");
    }
    localStorage.setItem(THEME_CONFIG_STORAGE_KEY, JSON.stringify(config));
  },
  resetConfig(): void {
    localStorage.removeItem(THEME_CONFIG_STORAGE_KEY);
  },
  hasConfig(): boolean {
    return localStorage.getItem(THEME_CONFIG_STORAGE_KEY) !== null;
  },
};

export { themeStorage, themeConfigStorage };
