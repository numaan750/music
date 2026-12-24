import HomePageContent from "@/components/HomePageContent";
import { getHomeMetadata } from "@/lib/home-content";

export const metadata = getHomeMetadata("fr");

export default function FrenchHomePage() {
  return <HomePageContent locale="fr" />;
}
