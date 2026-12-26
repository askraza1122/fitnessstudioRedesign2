import type { MetadataRoute } from "next";
import { BLOG_POSTS } from "@/lib/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://fitnessstudiopk.com";
  const pages = ["", "/programs", "/about", "/shop", "/contact", "/blog"].map((path) => ({
    url: `${base}${path}`, lastModified: new Date("2026-12-26"),
  }));
  const posts = BLOG_POSTS.map((p) => ({ url: `${base}/blog/${p.slug}`, lastModified: new Date(p.date) }));
  return [...pages, ...posts];
}
