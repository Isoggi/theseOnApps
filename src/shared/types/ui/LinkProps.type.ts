import type React from "react";
import type { ClassProps } from "../";
import type { IMenuRouteItem } from "../../interfaces";

type LinkProps = ClassProps & {
  href: string;
  displayText?: string;
  variant?: "plain" | "primary" | "secondary";
};

type SideBarLinkProps = LinkProps & {
  isActive?: boolean;
  isParent?: boolean;
  children?: IMenuRouteItem[] | React.ReactNode[];
  isCollapsed?: boolean;
};

export type { LinkProps, SideBarLinkProps };
