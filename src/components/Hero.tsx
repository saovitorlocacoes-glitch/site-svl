import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import heroImage from "@/assets/hero-construction.jpg";

const whatsappLink = "https://wa.me/5511996809510?text=Ol%C3%A1!%20Quero%20fazer%20um%20or%C3%A7amento%20de%20terraplanagem.";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroImage} 
          alt="Máquinas de terraplanagem em operação" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-secondary/95 via-secondary/80 to-transparent" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-32 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-primary-foreground mb-6 leading-tight">
            Terraplanagem e Locação: Do Aluguel à Empreita
          </h1>
          <p className="text-lg md:text-xl lg:text-2xl text-primary-foreground/90 mb-8 leading-relaxed">
            Executamos seu serviço com precisão ou fornecemos a máquina que você precisa. 
            <span className="block mt-2 text-accent font-semibold">Equipamentos revisados, prontos para o trabalho.</span>
          </p>
          <Button 
            asChild
            variant="hero" 
            size="lg" 
            className="text-lg px-8 py-6 h-auto"
          >
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
              Orçamento Rápido
              <ArrowRight className="w-5 h-5 ml-2" />
            </a>
          </Button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary-foreground/50 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-primary-foreground/50 rounded-full" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
