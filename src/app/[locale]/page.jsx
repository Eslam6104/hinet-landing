import TravelersHero from "@/components/travelers/TravelersHero";
import TravelersHowItWorks from "@/components/travelers/TravelersHowItWorks";
import Why from "@/components/home/Why";
import About from "@/components/home/About";
import FAQ from "@/components/home/FAQ";
import TravelersCTA from "@/components/travelers/TravelersCTA";

export default function HomePage() {
  return (
    <main>
      <TravelersHero />
      <TravelersHowItWorks />
      <Why />
      <About />
      <FAQ />
      <TravelersCTA />
    </main>
  );
}