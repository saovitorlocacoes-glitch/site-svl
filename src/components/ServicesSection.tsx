import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Hammer, Mountain, Drill, Wrench } from "lucide-react";

const services = [
  {
    icon: Hammer,
    title: "Demolição Controlada",
    description: "Removemos estruturas antigas, concreto armado, pisos e fundações com martelo rompedor. Preparamos seu terreno para a nova construção com agilidade.",
    highlight: "Agilidade, terreno pronto"
  },
  {
    icon: Mountain,
    title: "Limpeza e Terraplanagem",
    description: "Retiramos vegetação e entulho. Fazemos o corte e aterro (compactado) para deixar seu terreno rigorosamente no nível e prumo exigidos pelo projeto.",
    highlight: "Precisão, nível exigido"
  },
  {
    icon: Drill,
    title: "Perfuração de Estacas (Brocas)",
    description: "Executamos a perfuração para fundações, sapatas e blocos. Garantimos o diâmetro e a profundidade exatos para a sua estrutura, prontos para a concretagem.",
    highlight: "Exatidão, pronto para concretar"
  },
  {
    icon: Wrench,
    title: "Serviços Complementares",
    description: "Abertura de valas (saneamento, elétrica, hidráulica). Carregamento de caminhões. Movimentação de materiais e paletes no canteiro.",
    highlight: "Soluções completas"
  }
];

const ServicesSection = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-background to-muted">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Nossas Soluções de Execução (Empreita)
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Aqui, nós cuidamos de tudo: máquina, operador e o serviço pronto.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <Card 
              key={index} 
              className="hover:shadow-xl transition-all duration-300 border-border hover:border-primary/30"
              style={{ boxShadow: 'var(--shadow-card)' }}
            >
              <CardHeader>
                <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <service.icon className="w-7 h-7 text-primary" />
                </div>
                <CardTitle className="text-2xl">{service.title}</CardTitle>
                <CardDescription className="text-base leading-relaxed mt-3">
                  {service.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-accent/10 rounded-full">
                  <span className="text-sm font-semibold text-accent-foreground">
                    Foco: {service.highlight}
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
