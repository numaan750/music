import HomePageContent from "@/components/HomePageContent";
import { getHomeMetadata } from "@/lib/home-content";

export const metadata = getHomeMetadata("ru");

export default function RussianHomePage() {
  return <HomePageContent locale="ru" />;
}
