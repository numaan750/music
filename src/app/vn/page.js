import HomePageContent from "@/components/HomePageContent";
import { getHomeMetadata } from "@/lib/home-content";

export const metadata = getHomeMetadata("vn");

export default function VietnameseHomePage() {
  return <HomePageContent locale="vn" />;
}
