import type { IAppRouteItem } from "../interfaces";
import { menuRouteStorage, routeStorage } from "../services";
import { appRoute, menuRoute } from "../../assets/data";
import type { IMenuRouteItem } from "../interfaces/approute.interface";
function GetNavbarRoute(): IAppRouteItem[] {
  if (routeStorage.getRoute().length) {
    return routeStorage
      .getRoute()
      .filter((route) => route.showInNavbar !== false);
  }
  const jsonAppRoute = appRoute as IAppRouteItem[];
  routeStorage.setRoute(jsonAppRoute);

  return jsonAppRoute.filter((route) => route.showInNavbar !== false);
}

function GetMenuRoute(): IMenuRouteItem[] {
  if (menuRouteStorage.getRoute().length) {
    return menuRouteStorage.getRoute();
  }
  // if (useFetch) {
  //   const menuRouteFetch: IMenuRouteItem[] =
  //     getFetch() as unknown as IMenuRouteItem[];
  //   return menuRouteFetch;
  // }
  const jsonMenuRoute = menuRoute as IMenuRouteItem[];
  menuRouteStorage.setRoute(menuRoute);
  return jsonMenuRoute;
}

export { GetMenuRoute, GetNavbarRoute };
