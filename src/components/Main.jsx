import Hero from "./Hero";
import StepCard from "./StepCard";
import AboutApp from "./AboutApp";
import {
  LazyContact,
  LazyFaqs,
  LazyTemplates,
  LazyTestimonials,
} from "./LazyHomeSections";
import MusicCreation from "./MusicCreation";

export default function Main() {
  return (
    <div>
      <Hero />
      <LazyTemplates />
      <StepCard />
      <AboutApp />
      <MusicCreation />
      <LazyTestimonials />
      <LazyFaqs />
      <LazyContact />
    </div>
  );
}
