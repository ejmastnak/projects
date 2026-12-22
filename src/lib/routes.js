import { DEFAULT_LOCALE } from "../i18n/config.js";
import { routeGroups, routes, routesToGroups } from "../routes.js";

export function normalizeRoute(pathname) {
  return pathname.replace(/\/index\.html$|\.html$|\/$/, "") || "/";
}

export function routeToGroupName(pathname) {
  return routesToGroups[normalizeRoute(pathname)];
}

export function extractLocaleFromRoute(pathname) {
  return routes[normalizeRoute(pathname)]?.locale ?? DEFAULT_LOCALE;
}

// Only advertise translations that actually exist. Include the language
// selector as x-default for groups with an ambiguous entry point.
export function getAlternates(groupName) {
  return Object.fromEntries(
    Object.entries(routeGroups[groupName])
      .filter(([, route]) => route.type !== "implicit")
      .map(([path, route]) => [route.type === "ambiguous" ? "x-default" : route.locale, path])
  );
}

export function getExplicitRoute(groupName, locale) {
  const versions = getAlternates(groupName);
  return versions[locale] ?? versions[DEFAULT_LOCALE];
}
