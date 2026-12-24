import HomePageContent from "@/components/HomePageContent";
import { getHomeMetadata } from "@/lib/home-content";

export const metadata = getHomeMetadata("us");

export default function HomePage() {
  return <HomePageContent locale="us" />;
}
