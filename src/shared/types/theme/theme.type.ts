type Theme = string;
type ThemePreference = "light" | "dark" | "system";

type ThemeShade =
  | "50"
  | "100"
  | "500"
  | "600"
  | "700";

interface ThemeColorPalette {
  50?: string;
  100?: string;
  500: string;
  600: string;
  700: string;
}

interface ThemeSurfacePalette {
  surface: string;
  "surface-raised": string;
  "surface-muted": string;
  content: string;
  "content-muted": string;
  border: string;
}

interface ThemePalette extends ThemeSurfacePalette {
  primary: ThemeColorPalette;
  secondary: ThemeColorPalette;
  success: ThemeColorPalette;
  warning: ThemeColorPalette;
  danger: ThemeColorPalette;
  info: ThemeColorPalette;
  typography?: ThemeTypography;
  interaction?: ThemeInteractionConfig;
}

interface AppThemeConfig {
  defaultTheme: Theme;
  themes: Record<Theme, ThemePalette>;
  typography: ThemeTypography;
  interaction?: ThemeInteractionConfig;
  fonts?: ThemeFontAsset[];
  systemTheme?: {
    light: Theme;
    dark: Theme;
  };
}

interface ThemeTypography {
  fontFamily: string;
  monoFontFamily: string;
  baseFontSize: string;
  lineHeight: string;
  headingLineHeight: string;
}

interface ThemeFontAsset {
  family: string;
  src: string;
  weight?: string;
  style?: "normal" | "italic";
  format?: "woff2" | "woff" | "ttf" | "otf";
}

interface ThemeInteractionState {
  scale?: number;
  brightness?: number;
  background?: string;
  color?: string;
  borderColor?: string;
  shadow?: string;
}

interface ThemeInteractionConfig {
  duration?: string;
  easing?: string;
  hover?: ThemeInteractionState;
  active?: ThemeInteractionState;
  focus?: {
    color?: string;
    width?: string;
    offset?: string;
  };
}

export type {
  Theme,
  ThemePreference,
  ThemeShade,
  ThemeColorPalette,
  ThemeSurfacePalette,
  ThemePalette,
  AppThemeConfig,
  ThemeTypography,
  ThemeFontAsset,
  ThemeInteractionState,
  ThemeInteractionConfig,
};
