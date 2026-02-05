import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { MenuSection } from "@/components/MenuSection";
import { WhyUsSection } from "@/components/WhyUsSection";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { MobileOrderBar } from "@/components/MobileOrderBar";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <MenuSection />
      <WhyUsSection />
      <Footer />
      <FloatingWhatsApp />
      <MobileOrderBar />
    </div>
  );
};

export default Index;
