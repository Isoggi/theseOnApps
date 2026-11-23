import type { ClassProps } from "../";

type LinkProps = ClassProps & {
  href: string;
  displayText?: string;
  variant?: "plain" | "primary" | "secondary";
};

type SideBarLinkProps = LinkProps & {
  isActive?: boolean;
};

export type { LinkProps, SideBarLinkProps };
