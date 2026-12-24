import HomePageContent from "@/components/HomePageContent";
import { getHomeMetadata } from "@/lib/home-content";

export const metadata = getHomeMetadata("mx");

export default function MexicanHomePage() {
  return <HomePageContent locale="mx" />;
}
