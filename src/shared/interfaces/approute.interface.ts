interface IAppRouteItem {
  url: string;
  displayText: string;
  page?: string;
  layout?: string;
  showInNavbar?: boolean;
}

interface IMenuRouteItem extends IAppRouteItem {
  isParent?: boolean;
  childrenNode?: IMenuRouteItem[];
  parameter?: unknown;
}

export type { IAppRouteItem, IMenuRouteItem };
