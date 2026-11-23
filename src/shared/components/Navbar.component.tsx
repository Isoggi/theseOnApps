import type { ClassProps } from "../types";
import { GetNavbarRoute } from "../utils";
import { Link } from "./ui";
import { useTheme } from "../hooks/ThemeContext.hooks";
import { ResetLocalStorageButton } from "./experimental";

const NavbarComponent = ({ className }: ClassProps) => {
  const routes = GetNavbarRoute();
  const { theme, resolvedTheme, setTheme, availableThemes } = useTheme();
  return (
    <header className="border-b border-border bg-[var(--surface-raised)]">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
        <nav className="flex items-center gap-6">
          {routes.map((route, index) => (
            <Link
              key={index}
              href={route.url}
              displayText={route.displayText}
              variant="primary"
              className={className}
            />
          ))}
        </nav>

        <label className="flex items-center gap-2 text-sm text-content-muted">
          <span>Theme</span>
          <select
            value={theme}
            onChange={(event) => setTheme(event.target.value as typeof theme)}
            className="rounded-lg border border-border bg-[var(--surface-raised)] px-3 py-2 font-medium text-content"
            aria-label="Select theme"
            title={`Resolved theme: ${resolvedTheme}`}
          >
            {availableThemes.map((themeOption) => (
              <option key={themeOption} value={themeOption}>
                {themeOption.charAt(0).toUpperCase() + themeOption.slice(1)}
              </option>
            ))}
          </select>
        </label>
        <ResetLocalStorageButton />
      </div>
    </header>
  );
};

export default NavbarComponent;
