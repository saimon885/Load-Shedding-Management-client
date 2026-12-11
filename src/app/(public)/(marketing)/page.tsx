import CTASection from "@/components/layout/home/CTASection";
import FeaturesSection from "@/components/layout/home/FeaturesSection";
import GridFAQ from "@/components/layout/home/GridFAQ";
import HeroSection from "@/components/layout/home/HeroSection";
import HowItWorks from "@/components/layout/home/HowItWorks";
import PowerOverview from "@/components/layout/home/PowerOverview";

const HomePage = () => {
  return (
    <div className="pt-16">
      <HeroSection />
      <PowerOverview />
      <HowItWorks />
      <FeaturesSection />
      <GridFAQ />
      <CTASection />
    </div>
  );
};

export default HomePage;
