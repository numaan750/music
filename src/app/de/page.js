import HomePageContent from "@/components/HomePageContent";
import { getHomeMetadata } from "@/lib/home-content";

export const metadata = getHomeMetadata("de");

export default function GermanHomePage() {
  return <HomePageContent locale="de" />;
}
