/*
  Projects of a city in the site's ranking order, for the search dropdown:
  the city's top picks first (same order as the home page "Premium Picks"),
  then the locality lists. Fetched once per city and kept in memory.

  Source: GET {apiUrl1}/property/citywise/{City}?localityLimit=10
    mainCity.properties[]          ranked top projects
    localities[].properties[]      more projects, grouped by locality
*/
const cache = new Map(); // city label → Promise<project[]>

const toProject = (p) => ({
  type: "property",
  title: (p.name || "").trim(),
  slug: p.slug,
  place: [p.subLocality?.name, p.locality?.name].filter(Boolean).join(", "),
  price: p.startingPrice,
  priceInFigure: p.priceInFigure,
  config: p.configuration,
  status: p.status,
  unitType: p.propertyType?.subType || p.propertySubType,
  image: p.imageGallery?.url,
});

export function loadCityProjects(cityLabel) {
  if (!cityLabel) return Promise.resolve([]);
  if (!cache.has(cityLabel)) {
    const url = `${process.env.apiUrl1}/property/citywise/${encodeURIComponent(cityLabel)}?localityLimit=10`;
    const request = fetch(url)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        const ranked = [
          ...(data?.mainCity?.properties || []),
          ...(data?.localities || []).flatMap((l) => l.properties || []),
        ];
        const seen = new Set();
        return ranked
          .filter((p) => p?.slug && !seen.has(p.slug) && seen.add(p.slug))
          .map(toProject);
      })
      .catch(() => {
        cache.delete(cityLabel); // try again next time
        return [];
      });
    cache.set(cityLabel, request);
  }
  return cache.get(cityLabel);
}

// Projects whose name, sector, locality or configuration contains every typed word
// and satisfies any active filters (status, bhk, unit, budget).
export function matchProjects(projects, query = "", filters = {}, limit = 6) {
  if (!Array.isArray(projects)) return [];
  const words = (query || "").toLowerCase().split(/\s+/).filter(Boolean);

  const hasFilterActive = Boolean(
    (filters.bhk && filters.bhk.length > 0) ||
    filters.budget ||
    (filters.status && filters.status.length > 0) ||
    (filters.unit && filters.unit.length > 0)
  );

  // If no search words and no active filters, don't show any local filtered matches
  if (!words.length && !hasFilterActive) return [];

  return projects
    .filter((p) => {
      // 1. Text match (if query words are present)
      if (words.length > 0) {
        const hay = `${p.title || ""} ${p.place || ""} ${p.config || ""} ${p.status || ""}`.toLowerCase();
        const matchesWords = words.every((w) => hay.includes(w));
        if (!matchesWords) return false;
      }

      // 2. Status filter
      if (Array.isArray(filters.status) && filters.status.length > 0) {
        const pStatus = (p.status || "").toLowerCase().trim();
        const matchesStatus = filters.status.some((s) =>
          pStatus.includes(String(s).toLowerCase().trim())
        );
        if (!matchesStatus) return false;
      }

      // 3. BHK / Configuration filter
      if (Array.isArray(filters.bhk) && filters.bhk.length > 0) {
        const pConfig = String(p.config || "").toLowerCase();
        const matchesBhk = filters.bhk.some((b) => {
          const val = String(b).toLowerCase().trim();
          return pConfig.includes(val);
        });
        if (!matchesBhk) return false;
      }

      // 4. Unit / Property type filter
      if (Array.isArray(filters.unit) && filters.unit.length > 0) {
        const pUnit = String(p.unitType || "").toLowerCase();
        const matchesUnit = filters.unit.some((u) => {
          const val = String(u).toLowerCase().trim();
          return pUnit.includes(val);
        });
        if (!matchesUnit) return false;
      }

      // 5. Budget filter
      if (filters.budget) {
        const minCr = filters.budget.min != null ? Number(filters.budget.min) : null;
        const maxCr = filters.budget.max != null ? Number(filters.budget.max) : null;
        const priceNum = Number(p.priceInFigure);
        if (!isNaN(priceNum) && priceNum > 0) {
          if (minCr != null && priceNum < minCr * 1e7) return false;
          if (maxCr != null && priceNum > maxCr * 1e7) return false;
        }
      }

      return true;
    })
    .slice(0, limit);
}
