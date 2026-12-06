import type React from "react";
import type { LinkProps, SideBarLinkProps } from "../../types/ui";
import { Link as RouterLink, NavLink } from "react-router";
import type { IMenuRouteItem } from "../../interfaces";

const Link = ({
  href,
  displayText,
  className,
  variant = "plain",
}: LinkProps) => {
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

const SideBarLink = ({
  href,
  displayText,
  className,
  children,
  isParent,
  // isActive = false,
}: SideBarLinkProps) => {
  const defaultClassName =
    "block rounded-lg px-4 py-2.5 text-sm font-medium transition-colors";

  if (isParent && children) {
    return (
      <>
        {
          <NavLink
            key={0}
            to={href}
            className={({ isActive }) =>
              `${defaultClassName}  ${className ?? ""} ${
                isActive
                  ? "border-l-4 border-primary-600 bg-primary-50 text-primary-700"
                  : "text-content-muted hover:bg-surface-muted hover:text-content"
              }`
            }
          >
            {displayText}
          </NavLink>
        }
        {children.map((child, index) => {
          if (
            typeof child === "object" &&
            typeof (child as IMenuRouteItem).url === "string"
          ) {
            const _child = child as IMenuRouteItem;
            return (
              <NavLink
                key={index}
                to={_child.url}
                className={({ isActive }) =>
                  `${defaultClassName}  ${className ?? ""} ${
                    isActive
                      ? "border-l-4 border-primary-600 bg-primary-50 text-primary-700"
                      : "text-content-muted hover:bg-surface-muted hover:text-content"
                  }`
                }
              >
                {_child.displayText}
              </NavLink>
            );
          }

          return child as React.ReactNode;
        })}
      </>
    );
  }

  return (
    <NavLink
      to={href}
      className={({ isActive }) => {
        `${defaultClassName} ${className ?? ""} ${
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
