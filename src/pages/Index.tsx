import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import PracticeAreasSection from "@/components/PracticeAreasSection";
import StatsSection from "@/components/StatsSection";
import TeamSection from "@/components/TeamSection";
import QuoteSection from "@/components/QuoteSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <main className="overflow-hidden">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <PracticeAreasSection />
      <StatsSection />
      <TeamSection />
      <QuoteSection />
      <Footer />
    </main>
  );
};

export default Index;
