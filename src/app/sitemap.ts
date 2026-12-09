import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/cambalkon", "/giyotin", "/sineklik", "/pvc", "/pvctamir", "/dusakabin", "/hakkimizda"].map((path) => ({
    url: `https://asdeyapi.com${path}`,
  }));
}
