import { Button } from "@/components/ui/button";
import { Phone } from "lucide-react";

const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <h2 className="text-2xl md:text-3xl font-bold text-foreground">SVL - Terraplanagem & Locação</h2>
        <Button asChild className="gap-2">
          <a href="https://wa.me/5511996809510?text=Ol%C3%A1!%20Quero%20fazer%20um%20or%C3%A7amento%20de%20terraplanagem." target="_blank" rel="noopener noreferrer">
            <Phone className="w-4 h-4" />
            <span className="hidden sm:inline">Contato</span>
          </a>
        </Button>
      </div>
    </header>
  );
};

export default Header;
