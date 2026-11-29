import { createElement, type ComponentType } from "react";
import {
  createBrowserRouter,
  type RouteObject,
} from "react-router";
import type { IAppRouteItem, IMenuRouteItem } from "../interfaces";

interface RouteEngineOptions {
  appRoutes: IAppRouteItem[];
  menuRoutes: IMenuRouteItem[];
  pages: Record<string, ComponentType>;
  layouts: Record<string, ComponentType>;
  errorPage: ComponentType;
  notFoundPage: ComponentType;
  rootLayout?: string;
}

function flattenMenuRoutes(routes: IMenuRouteItem[]): IMenuRouteItem[] {
  return routes.flatMap((route) => [
    route,
    ...flattenMenuRoutes(route.childrenNode ?? []),
  ]);
}

function normalizePath(url: string): string {
  const path = url
    .replace(/\[([^\]]+)\]/g, ":$1")
    .replace(/^\/+|\/+$/g, "");
  return path;
}

function toPageRoute(
  route: IAppRouteItem,
  pages: Record<string, ComponentType>,
): RouteObject | undefined {
  if (!route.page) return undefined;
  const page = pages[route.page];
  if (!page) {
    throw new Error(
      `Route "${route.url}" references unknown page "${route.page}"`,
    );
  }

  const path = normalizePath(route.url);
  return path
    ? { path, element: createElement(page) }
    : { index: true, element: createElement(page) };
}

/** Build the app router from the application and menu route JSON data. */
export function createRouteEngine({
  appRoutes,
  menuRoutes,
  pages,
  layouts,
  errorPage,
  notFoundPage,
  rootLayout = "root",
}: RouteEngineOptions) {
  const rootLayoutComponent = layouts[rootLayout];
  if (!rootLayoutComponent) {
    throw new Error(`Unknown root layout "${rootLayout}"`);
  }

  const routesByLayout = new Map<string, RouteObject[]>();
  const routePaths = new Set<string>();
  const configuredRoutes = [...appRoutes, ...flattenMenuRoutes(menuRoutes)];

  configuredRoutes.forEach((route) => {
    if (!route.page) return;

    const layout = route.layout ?? rootLayout;
    if (!layouts[layout]) {
      throw new Error(`Route "${route.url}" references unknown layout "${layout}"`);
    }

    const path = normalizePath(route.url);
    const routeKey = `${layout}:${path}`;
    if (routePaths.has(routeKey)) return;
    routePaths.add(routeKey);

    const pageRoute = toPageRoute(route, pages);
    if (!pageRoute) return;

    const layoutRoutes = routesByLayout.get(layout) ?? [];
    layoutRoutes.push(pageRoute);
    routesByLayout.set(layout, layoutRoutes);
  });

  const rootRoutes = routesByLayout.get(rootLayout) ?? [];
  const nestedLayoutRoutes: RouteObject[] = [];

  routesByLayout.forEach((layoutRoutes, layout) => {
    if (layout === rootLayout) return;
    nestedLayoutRoutes.push({
      element: createElement(layouts[layout]),
      errorElement: createElement(errorPage),
      children: layoutRoutes,
    });
  });

  return createBrowserRouter([
    {
      element: createElement(rootLayoutComponent),
      errorElement: createElement(errorPage),
      children: [
        ...rootRoutes,
        ...nestedLayoutRoutes,
        { path: "*", element: createElement(notFoundPage) },
      ],
    },
  ]);
}

export type { RouteEngineOptions };
