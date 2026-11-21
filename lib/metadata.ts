import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export function constructMetadata({
  title,
  description = siteConfig.description,
}: { title?: string; description?: string } = {}): Metadata {
  return {
    title: title ? `${title} | ${siteConfig.name}` : siteConfig.name,
    description,
    metadataBase: new URL(siteConfig.url),
    openGraph: { title: title ?? siteConfig.name, description, siteName: siteConfig.name },
  };
}
