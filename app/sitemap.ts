
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://flowershop.am",
      lastModified: new Date(),
    },
    {
      url: "https://flowershop.am/about",
      lastModified: new Date(),
    },
    {
      url: "https://flowershop.am/products/1",
      lastModified: new Date(),
    },
  ];
}
