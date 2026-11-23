import type { ThemePreference } from "../types/theme";

export const themeStorage = {
  getTheme(fallback: ThemePreference = "system"): ThemePreference {
    const savedTheme = localStorage.getItem("app-theme");
    if (savedTheme === "light" || savedTheme === "dark" || savedTheme === "system")
      return savedTheme;
    return fallback;
  },
  setTheme(theme: ThemePreference): void {
    localStorage.setItem("app-theme", theme);
    document.documentElement.setAttribute("data-theme", theme);
  },
};
