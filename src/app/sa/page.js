import HomePageContent from "@/components/HomePageContent";
import { getHomeMetadata } from "@/lib/home-content";

export const metadata = getHomeMetadata("sa");

export default function SaudiHomePage() {
  return <HomePageContent locale="sa" />;
}
