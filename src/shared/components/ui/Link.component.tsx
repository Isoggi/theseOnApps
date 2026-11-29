import type React from "react";
import type { LinkProps, SideBarLinkProps } from "../../types/ui";
import { Link as RouterLink, NavLink } from "react-router";

const Link: React.FC<LinkProps> = ({
  href,
  displayText,
  className,
  variant = "plain",
}) => {
  const variantClass =
    variant === "primary"
      ? "link-primary"
      : variant === "secondary"
        ? "link-secondary"
        : "text-xl font-bold tracking-tight text-content";

  return (
    <RouterLink to={href} className={`${variantClass} ${className ?? ""}`}>
      {displayText && displayText}
    </RouterLink>
  );
};

const SideBarLink: React.FC<SideBarLinkProps> = ({
  href,
  displayText,
  className,
  // isActive = false,
}) => {
  return (
    <NavLink
      to={href}
      className={({ isActive }) => {
        `block rounded-lg px-4 py-2.5 text-sm font-medium transition-colors ${className ? className + " " : ""}${
          isActive
            ? "border-l-4 border-primary-600 bg-primary-50 text-primary-700"
            : "text-content-muted hover:bg-surface-muted hover:text-content"
        }`;
      }}
    >
      {displayText}
    </NavLink>
  );
};
export { Link, SideBarLink };
