import HomePageContent from "@/components/HomePageContent";
import { getHomeMetadata } from "@/lib/home-content";

export const metadata = getHomeMetadata("jp");

export default function JapaneseHomePage() {
  return <HomePageContent locale="jp" />;
}
