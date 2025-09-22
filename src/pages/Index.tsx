import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import RecommendationEngine from "@/components/RecommendationEngine";
import GrowthAssistant from "@/components/GrowthAssistant";
import SustainabilityAdvisor from "@/components/SustainabilityAdvisor";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroSection />
        <section id="modules" className="py-20">
          <div className="container mx-auto px-4 lg:px-6 text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Complete Farming Ecosystem
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              From pre-sowing recommendations to post-harvest sustainability - 
              SADRISHTI guides you through every step of your farming journey
            </p>
          </div>
        </section>
        <RecommendationEngine />
        <GrowthAssistant />
        <SustainabilityAdvisor />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
