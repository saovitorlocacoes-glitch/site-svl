import { Button } from "@/components/ui/button";
import { Phone } from "lucide-react";

const Header = () => {
  const scrollToContact = () => {
    document.getElementById("contato")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div>
          <h2 className="text-xl md:text-2xl font-bold text-foreground">São Vitor Locações</h2>
          <p className="text-xs text-muted-foreground">SVL - Terraplanagem & Locação</p>
        </div>
        <Button onClick={scrollToContact} className="gap-2">
          <Phone className="w-4 h-4" />
          <span className="hidden sm:inline">Contato</span>
        </Button>
      </div>
    </header>
  );
};

export default Header;
