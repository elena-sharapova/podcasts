import type { RouteName } from "../types/index.ts";

const ROUTES: RouteName[] = [
  "tracks",
  "favorites",
  "profile",
  "login",
  "register",
];

export const parseRoute = (hash: string): RouteName => {
  const path = hash.replace(/^#\/?/, "");
  const route = ROUTES.find((item) => item === path);
  return route ?? "tracks";
};

export const routeToHash = (route: RouteName): string => `#/${route}`;

export const subscribeToRoute = (
  callback: (route: RouteName) => void
): (() => void) => {
  const handler = (): void => {
    callback(parseRoute(window.location.hash));
  };

  window.addEventListener("hashchange", handler);
  handler();

  return () => {
    window.removeEventListener("hashchange", handler);
  };
};

export const navigateTo = (route: RouteName): void => {
  const hash = routeToHash(route);
  if (window.location.hash !== hash) {
    window.location.hash = hash;
  }
};
