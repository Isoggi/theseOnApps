import type {
  AppThemeConfig,
  Theme,
  ThemePalette,
  ThemeColorPalette,
  ThemePreference,
  ThemeInteractionConfig,
} from "../types/theme";

const fontFiles = import.meta.glob("../../assets/fonts/**/*.{woff2,woff,ttf,otf}", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;

export class ThemeConfig {
  private readonly config: AppThemeConfig;

  constructor(config: AppThemeConfig) {
    this.config = config;
  }

  get names(): Theme[] {
    return Object.keys(this.config.themes);
  }

  get defaultTheme(): Theme {
    return this.config.themes[this.config.defaultTheme]
      ? this.config.defaultTheme
      : this.names[0];
  }

  getTheme(name: Theme): ThemePalette | undefined {
    return this.config.themes[name];
  }

  resolveTheme(preference: ThemePreference, prefersDark = false): Theme {
    if (preference === "system") {
      const mappedTheme = prefersDark
        ? this.config.systemTheme?.dark
        : this.config.systemTheme?.light;
      if (mappedTheme && this.getTheme(mappedTheme)) return mappedTheme;
      return prefersDark && this.getTheme("dark")
        ? "dark"
        : this.getTheme("light")
          ? "light"
          : this.defaultTheme;
    }
    return this.getTheme(preference) ? preference : this.defaultTheme;
  }

  apply(name: Theme): Theme {
    const palette = this.getTheme(name) ?? this.getTheme(this.defaultTheme);
    if (!palette) return name;
    const resolvedName = this.getTheme(name) ? name : this.defaultTheme;

    const root = document.documentElement;
    root.setAttribute("data-theme", resolvedName);
    this.applyFontAssets();
    this.applyTypography(root, palette);
    this.applyInteraction(root, palette);

    this.applySurface(root, palette);
    this.applyColors(root, "primary", palette.primary);
    this.applyColors(root, "secondary", palette.secondary);
    this.applyColors(root, "success", palette.success);
    this.applyColors(root, "warning", palette.warning);
    this.applyColors(root, "danger", palette.danger);
    this.applyColors(root, "info", palette.info);

    root.style.colorScheme = resolvedName === "dark" ? "dark" : "light";
    return resolvedName;
  }

  private applySurface(
    root: HTMLElement,
    palette: ThemePalette,
  ): void {
    root.style.setProperty("--surface", palette.surface);
    root.style.setProperty("--surface-raised", palette["surface-raised"]);
    root.style.setProperty("--surface-muted", palette["surface-muted"]);
    root.style.setProperty("--content", palette.content);
    root.style.setProperty("--content-muted", palette["content-muted"]);
    root.style.setProperty("--border", palette.border);
  }

  private applyColors(
    root: HTMLElement,
    name: string,
    palette: ThemeColorPalette,
  ): void {
    Object.entries(palette).forEach(([shade, value]) => {
      root.style.setProperty(`--${name}-${shade}`, value);
    });
  }

  private applyTypography(
    root: HTMLElement,
    palette: ThemePalette,
  ): void {
    const typography = palette.typography ?? this.config.typography;
    root.style.setProperty("--font-family", typography.fontFamily);
    root.style.setProperty("--font-mono", typography.monoFontFamily);
    root.style.setProperty("--text-base-size", typography.baseFontSize);
    root.style.setProperty("--text-line-height", typography.lineHeight);
    root.style.setProperty("--heading-line-height", typography.headingLineHeight);
  }

  private applyInteraction(
    root: HTMLElement,
    palette: ThemePalette,
  ): void {
    const interaction =
      palette.interaction ?? this.config.interaction ?? {};
    root.style.setProperty(
      "--interaction-duration",
      interaction.duration ?? "150ms",
    );
    root.style.setProperty(
      "--interaction-easing",
      interaction.easing ?? "ease",
    );
    this.applyInteractionState(root, "hover", interaction.hover);
    this.applyInteractionState(root, "active", interaction.active);

    const focus = interaction.focus;
    root.style.setProperty("--focus-ring-color", focus?.color ?? "var(--primary-500)");
    root.style.setProperty("--focus-ring-width", focus?.width ?? "2px");
    root.style.setProperty("--focus-ring-offset", focus?.offset ?? "2px");

    const createStateRules = (
      pseudo: ":hover" | ":active",
      state: ThemeInteractionConfig["hover"] | undefined,
    ) => {
      if (!state) return "";
      const declarations = [
        state.background ? `background-color: ${state.background} !important;` : "",
        state.color ? `color: ${state.color} !important;` : "",
        state.borderColor ? `border-color: ${state.borderColor} !important;` : "",
        state.shadow ? `box-shadow: ${state.shadow} !important;` : "",
      ].filter(Boolean);
      if (declarations.length === 0) return "";
      return `.btn${pseudo}, .resource-card${pseudo}, .link-primary${pseudo}, .link-secondary${pseudo} {\n  ${declarations.join("\n  ")}\n}`;
    };

    let styleElement =
      document.querySelector<HTMLStyleElement>("style[data-theme-interactions]");
    if (!styleElement) {
      styleElement = document.createElement("style");
      styleElement.dataset.themeInteractions = "true";
      document.head.appendChild(styleElement);
    }
    styleElement.textContent = [
      createStateRules(":hover", interaction.hover),
      createStateRules(":active", interaction.active),
    ].filter(Boolean).join("\n");
  }

  private applyInteractionState(
    root: HTMLElement,
    prefix: "hover" | "active",
    state: ThemeInteractionConfig["hover"] | undefined,
  ): void {
    root.style.setProperty(`--${prefix}-scale`, String(state?.scale ?? 1));
    root.style.setProperty(`--${prefix}-brightness`, String(state?.brightness ?? 1));
    root.style.setProperty(`--${prefix}-background`, state?.background ?? "");
    root.style.setProperty(`--${prefix}-color`, state?.color ?? "");
    root.style.setProperty(`--${prefix}-border-color`, state?.borderColor ?? "");
    root.style.setProperty(`--${prefix}-shadow`, state?.shadow ?? "none");
  }

  private applyFontAssets(): void {
    if (!this.config.fonts) return;

    let styleElement =
      document.querySelector<HTMLStyleElement>("style[data-theme-fonts]");
    if (!styleElement) {
      styleElement = document.createElement("style");
      styleElement.dataset.themeFonts = "true";
      document.head.appendChild(styleElement);
    }

    styleElement.textContent = this.config.fonts
      .map((font) => {
        const fontEntry = Object.entries(fontFiles).find(([path]) =>
          path.replaceAll("\\", "/").endsWith(`/assets/fonts/${font.src}`),
        );
        if (!fontEntry) return "";

        const extension = font.src.split(".").pop()?.toLowerCase();
        const format =
          font.format ??
          (extension === "woff2"
            ? "woff2"
            : extension === "woff"
              ? "woff"
              : extension === "ttf"
                ? "truetype"
                : "opentype");

        return `@font-face {
  font-family: "${font.family}";
  src: url("${fontEntry[1]}") format("${format}");
  font-weight: ${font.weight ?? "400"};
  font-style: ${font.style ?? "normal"};
  font-display: swap;
}`;
      })
      .join("\n");
  }
}
