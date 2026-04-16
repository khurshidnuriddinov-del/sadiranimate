import { createFileRoute } from "@tanstack/react-router";
import { HeroAnimation } from "../components/HeroAnimation";
import { AboutSection } from "../components/AboutSection";
import { ServicesSection } from "../components/ServicesSection";
import { FeaturedModels } from "../components/FeaturedModels";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <div>
      <HeroAnimation />
      <AboutSection />
      <ServicesSection />
      <FeaturedModels />
    </div>
  );
}
