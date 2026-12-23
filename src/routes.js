export const routeGroups = {
  index: {
    "/": { type: "ambiguous", canonical: { en: "/en", sl: "/sl" } },
    "/en": { type: "explicit", locale: "en" },
    "/sl": { type: "explicit", locale: "sl" },
  },
  "attic-apartment": {
    "/attic-apartment": { type: "implicit", locale: "en", canonical: "/en/attic-apartment" },
    "/en/attic-apartment": { type: "explicit", locale: "en" },
    "/mansardno-stanovanje": { type: "implicit", locale: "sl", canonical: "/sl/mansardno-stanovanje" },
    "/sl/mansardno-stanovanje": { type: "explicit", locale: "sl" },
  },
  minioffice: {
    "/minioffice": { type: "implicit", locale: "en", canonical: "/en/minioffice" },
    "/en/minioffice": { type: "explicit", locale: "en" },
    "/mini-pisarna": { type: "implicit", locale: "sl", canonical: "/sl/mini-pisarna" },
    "/sl/mini-pisarna": { type: "explicit", locale: "sl" },
  },
  "attic-gym": {
    "/attic-gym": { type: "implicit", locale: "en", canonical: "/en/attic-gym" },
    "/en/attic-gym": { type: "explicit", locale: "en" },
    "/telovadnica-na-podstresju": { type: "implicit", locale: "sl", canonical: "/sl/telovadnica-na-podstresju" },
    "/sl/telovadnica-na-podstresju": { type: "explicit", locale: "sl" },
  },
  "lj16-panel": {
    "/lj16-panel": { type: "implicit", locale: "en", canonical: "/en/lj16-panel" },
    "/en/lj16-panel": { type: "explicit", locale: "en" },
    "/menjava-elektricne-omarice": { type: "implicit", locale: "sl", canonical: "/sl/menjava-elektricne-omarice" },
    "/sl/menjava-elektricne-omarice": { type: "explicit", locale: "sl" },
  },
  404: {
    "/404": { type: "ambiguous", canonical: { en: "/en/404", sl: "/sl/404" }, excludeFromSitemap: true },
    "/en/404": { type: "explicit", locale: "en", excludeFromSitemap: true },
    "/sl/404": { type: "explicit", locale: "sl", excludeFromSitemap: true },
  },
};

export const routes = Object.assign({}, ...Object.values(routeGroups));
export const routesToGroups = Object.fromEntries(
  Object.entries(routeGroups).flatMap(([name, group]) =>
    Object.keys(group).map(path => [path, name])
  )
);
