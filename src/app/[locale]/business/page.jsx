import Hero from "@/components/home/Hero";
import Features from "@/components/home/Features";
import HowItWorks from "@/components/home/HowItWorks";
import Security from "@/components/home/Security";
import FAQ from "@/components/home/FAQ";
import Advice from "@/components/home/Advice";

export default function BusinessPage() {
  return (
    <main>
      <Hero />
      <Features />
      <HowItWorks />
      <Security />
      <FAQ contactHref="/contactUs?type=business" />
      <Advice />
    </main>
  );
}