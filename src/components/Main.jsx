import Hero from "./Hero";
import MusicGeneratorDefinition from "./MusicGeneratorDefinition";
import Templates from "./Templates";
import StepCard from "./StepCard";
import AboutApp from "./AboutApp";
import Testimonials from "./Testimonials";
import { LazyContact, LazyFaqs } from "./LazyHomeSections";
import MusicCreation from "./MusicCreation";
import { getHomeContent } from "@/lib/home-content";

export default function Main({ locale = "us" }) {
  const content = getHomeContent(locale);

  return (
    <main lang={content.language} dir={content.direction || "ltr"} className="flex-1">
      <Hero content={content} />
      <MusicGeneratorDefinition content={content.definition} />
      <StepCard content={content.steps} />
      <Templates content={content.features} />
      <AboutApp content={content.creators} />
      <MusicCreation content={content.musicCreation} />
      <Testimonials content={content.testimonials} />
      <LazyFaqs content={content.faq} />
      <LazyContact content={content.contact} />
    </main>
  );
}
