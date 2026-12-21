import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

const PATHS = [
  "", "/features", "/android", "/ios", "/web-app", "/ios-waitlist", "/about", "/technology", "/support", "/faq", "/contact",
  "/privacy-security", "/privacy", "/terms", "/data-deletion", "/cookies"
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-21");
  return PATHS.map((p) => ({ url: `${SITE_URL}${p}`, lastModified, changeFrequency: "monthly", priority: p === "" ? 1 : 0.6 }));
}
