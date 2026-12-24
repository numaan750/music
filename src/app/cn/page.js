import HomePageContent from "@/components/HomePageContent";
import { getHomeMetadata } from "@/lib/home-content";

export const metadata = getHomeMetadata("cn");

export default function ChineseHomePage() {
  return <HomePageContent locale="cn" />;
}
