export const APP_NAME = "Cheers & Clinks";

export interface RouteInfo {
  path: string;
  label: string;
}

export const WEB_ROUTES: RouteInfo[] = [
  { path: "/", label: "Home" },
  { path: "/about", label: "About" },
];
