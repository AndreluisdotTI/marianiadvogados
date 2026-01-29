import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import MethodologySection from "@/components/MethodologySection";
import PracticeAreasSection from "@/components/PracticeAreasSection";
import DifferentialsSection from "@/components/DifferentialsSection";
import AudienceSection from "@/components/AudienceSection";
import TeamSection from "@/components/TeamSection";
import FAQSection from "@/components/FAQSection";
import ArticlesSection from "@/components/ArticlesSection";
import CredibilitySection from "@/components/CredibilitySection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <main className="overflow-hidden">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <MethodologySection />
      <PracticeAreasSection />
      <DifferentialsSection />
      <AudienceSection />
      <TeamSection />
      <FAQSection />
      <ArticlesSection />
      <CredibilitySection />
      <Footer />
    </main>
  );
};

export default Index;
