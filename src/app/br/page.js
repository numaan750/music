import HomePageContent from "@/components/HomePageContent";
import { getHomeMetadata } from "@/lib/home-content";

export const metadata = getHomeMetadata("br");

export default function BrazilianHomePage() {
  return <HomePageContent locale="br" />;
}
