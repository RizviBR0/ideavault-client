import Banner from "@/components/Banner";
import TrendingIdeas from "@/components/TrendingIdeas";
import InnovationEngine from "@/components/InnovationEngine";
import FounderTestimonials from "@/components/FounderTestimonials";
import StartupFAQ from "@/components/StartupFAQ";

export default function Home() {
  return (
    <main className="vault">
      <Banner />

      <TrendingIdeas />

      <InnovationEngine />

      <FounderTestimonials />

      <StartupFAQ />
    </main>
  );
}
