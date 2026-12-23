import type { MetadataRoute } from "next";
import { MODEL_REGISTRY } from "@/data/models";

const BASE_URL = "https://alphalensai.site";

const STATIC_ROUTES = [
  "",
  "/about",
  "/mission",
  "/team",
  "/terminal",
  "/algo",
  "/advisory",
  "/risk",
  "/labs",
  "/models",
  "/research",
  "/datasets",
  "/technology",
  "/gpu-computing",
  "/architecture",
  "/security",
  "/achievements",
  "/roadmap",
  "/blog",
  "/changelog",
  "/releases",
  "/business-model",
  "/pricing",
  "/early-access",
  "/contact",
  "/api-docs",
  "/docs",
  "/privacy",
  "/terms",
  "/compliance",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-21");

  const coreEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : ["/labs", "/models", "/gpu-computing", "/about"].includes(route) ? 0.8 : 0.6,
  }));

  const modelEntries: MetadataRoute.Sitemap = MODEL_REGISTRY.map((model) => ({
    url: `${BASE_URL}/models/${model.slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...coreEntries, ...modelEntries];
}
