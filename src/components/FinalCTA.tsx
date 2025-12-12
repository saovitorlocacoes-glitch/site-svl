import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Phone, Mail, MapPin } from "lucide-react";

const whatsappLink = "https://wa.me/5511996809510?text=Ol%C3%A1!%20Quero%20fazer%20um%20or%C3%A7amento%20de%20terraplanagem.";

const FinalCTA = () => {
  return (
    <section id="contato" className="py-20 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-secondary-foreground mb-6">
            Sua Obra Não Pode Parar
          </h2>
          <p className="text-lg md:text-xl text-secondary-foreground/90 mb-8 leading-relaxed">
            Precisão na execução e pontualidade na locação. Fale conosco e solicite uma cotação. 
            Vamos analisar seu projeto e indicar a solução mais eficiente.
          </p>

          <Card className="mb-8">
            <CardContent className="p-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="flex flex-col items-center gap-2">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Phone className="w-6 h-6 text-primary" />
                  </div>
                  <span className="font-semibold text-foreground">Telefone</span>
                  <a href="tel:+5511996809510" className="text-muted-foreground hover:text-primary transition-colors">
                    (11) 9 9680-9510
                  </a>
                </div>

                <div className="flex flex-col items-center gap-2">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Mail className="w-6 h-6 text-primary" />
                  </div>
                  <span className="font-semibold text-foreground">E-mail</span>
                  <a href="mailto:saovitorlocacoes@gmail.com" className="text-muted-foreground hover:text-primary transition-colors">
                    saovitorlocacoes@gmail.com
                  </a>
                </div>

                <div className="flex flex-col items-center gap-2">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-primary" />
                  </div>
                  <span className="font-semibold text-foreground">Localização</span>
                  <span className="text-muted-foreground text-center">
                    São Paulo, SP
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Button asChild size="lg" className="text-lg px-8 py-6 h-auto shadow-xl">
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
              <Phone className="w-5 h-5 mr-2" />
              Falar com um Especialista
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;
