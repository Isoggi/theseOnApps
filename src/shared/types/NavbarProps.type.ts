import type { ClassProps } from ".";
import type { IAppRouteItem } from "../interfaces";
import type { IMenuRouteItem } from "../interfaces/approute.interface";

type NavbarProps = ClassProps & {
  routes?: IAppRouteItem[];
};

type SideBarProps = ClassProps & {
  routes?: IMenuRouteItem[];
  isCollapsed?: boolean;
};
export type { NavbarProps, SideBarProps };
