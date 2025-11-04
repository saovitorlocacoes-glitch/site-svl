import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ServicesSection from "@/components/ServicesSection";
import EquipmentSection from "@/components/EquipmentSection";
import ContractModesSection from "@/components/ContractModesSection";
import FinalCTA from "@/components/FinalCTA";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <ServicesSection />
      <EquipmentSection />
      <ContractModesSection />
      <FinalCTA />
      
      <footer className="bg-secondary text-secondary-foreground py-6">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm">
            © 2024 São Vitor Locações (SVL) - Terraplanagem & Locação. Todos os direitos reservados.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
