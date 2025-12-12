import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Clock, ArrowRight } from "lucide-react";

const modes = [
  {
    icon: CheckCircle2,
    title: "Empreita (O Serviço Pronto)",
    description: "A solução completa. Analisamos o projeto, definimos o prazo e o preço. Você recebe o serviço finalizado, sem se preocupar com máquina ou operador.",
    features: [
      "Preço fixo definido antes",
      "Prazo garantido",
      "Operador incluso",
      "Gestão do serviço por nossa conta"
    ],
    highlight: "Ideal para: Projetos completos com prazo definido"
  },
  {
    icon: Clock,
    title: "Locação por Hora ou Mês",
    description: "Você gerencia o serviço. Fornecemos o equipamento (com ou sem operador) pelo tempo que precisar, seja para um serviço rápido (hora) ou para o mês inteiro.",
    features: [
      "Máximo controle da operação",
      "Flexibilidade de tempo",
      "Com ou sem operador",
      "Custo por hora ou mensal reduzido"
    ],
    highlight: "Ideal para: Flexibilidade e controle direto"
  }
];

const whatsappLink = "https://wa.me/5511996809510?text=Ol%C3%A1!%20Quero%20fazer%20um%20or%C3%A7amento%20de%20terraplanagem.";

const ContractModesSection = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-background to-muted">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Você Escolhe Como Trabalhar
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Duas modalidades para atender suas necessidades específicas
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {modes.map((mode, index) => (
            <Card 
              key={index} 
              className="hover:shadow-xl transition-all duration-300 border-2 border-border hover:border-primary/50"
              style={{ boxShadow: 'var(--shadow-card)' }}
            >
              <CardHeader>
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <mode.icon className="w-9 h-9 text-primary" />
                </div>
                <CardTitle className="text-2xl">{mode.title}</CardTitle>
                <CardDescription className="text-base leading-relaxed mt-3">
                  {mode.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-2">
                  {mode.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
                <div className="pt-4 border-t border-border">
                  <p className="text-sm font-semibold text-accent-foreground">
                    {mode.highlight}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button 
            asChild
            variant="default" 
            size="lg" 
            className="text-lg px-8 py-6 h-auto"
          >
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
              Solicitar Cotação
              <ArrowRight className="w-5 h-5 ml-2" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ContractModesSection;
