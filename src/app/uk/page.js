import HomePageContent from "@/components/HomePageContent";
import { getHomeMetadata } from "@/lib/home-content";

export const metadata = getHomeMetadata("uk");

export default function UnitedKingdomHomePage() {
  return <HomePageContent locale="uk" />;
}
