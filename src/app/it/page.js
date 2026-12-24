import HomePageContent from "@/components/HomePageContent";
import { getHomeMetadata } from "@/lib/home-content";

export const metadata = getHomeMetadata("it");

export default function ItalianHomePage() {
  return <HomePageContent locale="it" />;
}
