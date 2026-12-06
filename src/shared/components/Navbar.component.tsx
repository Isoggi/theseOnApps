import type { ClassProps } from "../types";
import { GetNavbarRoute } from "../utils";
import { Button, Link, Logo, ToggleButton } from "./ui";
import { useTheme } from "../hooks";
import LogoImage from "../../assets/theseon.logo.svg";

const NavbarComponent = ({ className }: ClassProps) => {
  const routes = GetNavbarRoute();
  const { theme, resolvedTheme, setTheme, availableThemes } = useTheme();
  return (
    <header className="border-b border-border bg-(--surface-raised)">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-2 sm:px-8">
        <div className="px-0 mx-0">
          <nav className="flex items-center gap-6">
            <ToggleButton
              className="btn-primary!"
              states={["open", "close"]}
              initialState={"close"}
              children={"☰"}
            ></ToggleButton>
            <Logo src={LogoImage} />
          </nav>
        </div>
        <div className="px-0 mx-0">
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
            <label className="flex items-center gap-2 text-sm text-content-muted">
              <span>Theme</span>
              <select
                value={theme}
                onChange={(event) =>
                  setTheme(event.target.value as typeof theme)
                }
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
            <Button variant="ghost">⋮</Button>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default NavbarComponent;
