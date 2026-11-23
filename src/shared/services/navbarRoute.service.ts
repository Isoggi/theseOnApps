import type { IAppRouteItem, IMenuRouteItem } from "../interfaces";

const APP_ROUTE_KEY = "app-routes";
const routeStorage = {
  getRoute(): IAppRouteItem[] {
    const appRoute = localStorage.getItem(APP_ROUTE_KEY);

    return appRoute ? (JSON.parse(appRoute) as IAppRouteItem[]) : [];
  },
  setRoute(routes: IAppRouteItem[]): void {
    localStorage.setItem(APP_ROUTE_KEY, JSON.stringify(routes));
  },
  resetRoute(appRoute?: IAppRouteItem[]): void {
    if (appRoute) {
      this.setRoute(appRoute);
      return;
    }
    localStorage.removeItem(APP_ROUTE_KEY);
  },
};

const MENU_ROUTE_KEY = "menu-routes";
const menuRouteStorage = {
  getRoute(): IMenuRouteItem[] {
    const appRoute = localStorage.getItem(MENU_ROUTE_KEY);

    return appRoute ? (JSON.parse(appRoute) as IAppRouteItem[]) : [];
  },
  setRoute(routes: IMenuRouteItem[]): void {
    localStorage.setItem(MENU_ROUTE_KEY, JSON.stringify(routes));
  },
  resetRoute(appRoute?: IMenuRouteItem[]): void {
    if (appRoute) {
      this.setRoute(appRoute);
      return;
    }
    localStorage.removeItem(MENU_ROUTE_KEY);
  },
};

export { routeStorage, menuRouteStorage };
