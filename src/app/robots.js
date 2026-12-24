import { getHomeMetadata } from "@/lib/home-content";

export default function robots() {
  const { metadataBase } = getHomeMetadata();

  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: new URL("/sitemap.xml", metadataBase).href,
  };
}
