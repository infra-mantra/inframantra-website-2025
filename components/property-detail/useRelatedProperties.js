import { useEffect, useState } from "react";
import axios from "axios";

const normalize = (value) => String(value || "").trim().toLowerCase();

// Search within the current city, then prioritize the same locality and nearby prices.
export default function useRelatedProperties(property) {
  const [state, setState] = useState({ properties: [], loading: false });
  const city = property?.city?.name;
  const locality = property?.locality?.name;
  const subLocality = property?.subLocality?.name;
  const price = Number(property?.priceInFigure);
  const slug = property?.slug;
  const id = String(property?._id || property?.id || "");

  useEffect(() => {
    if (!city) { setState({ properties: [], loading: false }); return undefined; }
    const controller = new AbortController();
    setState({ properties: [], loading: true });
    axios.get(`${process.env.apiUrl1}/search`, {
      params: { q: "property-in-india", city, fields: "card", limit: 100, page: 1 },
      signal: controller.signal,
    }).then(({ data }) => {
      const candidates = (Array.isArray(data?.hits) ? data.hits : [])
        .filter((item) => item.slug && item.slug !== slug && (!id || String(item._id || item.id || "") !== id))
        .map((item) => ({ ...item, imageGallery: Array.isArray(item.imageGallery) ? item.imageGallery[0] : item.imageGallery }));
      const score = (item) => {
        const sameSub = subLocality && normalize(item.subLocality?.name) === normalize(subLocality);
        const sameLocal = locality && normalize(item.locality?.name) === normalize(locality);
        const itemPrice = Number(item.priceInFigure);
        const priceDistance = price > 0 && itemPrice > 0 ? Math.abs(Math.log(itemPrice / price)) : 2;
        return (sameSub ? 0 : sameLocal ? 1 : 2) + Math.min(priceDistance, 2);
      };
      candidates.sort((a, b) => score(a) - score(b));
      if (!controller.signal.aborted) setState({ properties: candidates.slice(0, 12), loading: false });
    }).catch((error) => {
      if (!controller.signal.aborted) { console.error("Related properties unavailable:", error.message); setState({ properties: [], loading: false }); }
    });
    return () => controller.abort();
  }, [city, locality, subLocality, price, slug, id]);
  return state;
}
