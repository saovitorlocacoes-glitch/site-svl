import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Truck, Boxes, Construction, Wrench } from "lucide-react";

const equipment = [
  {
    icon: Construction,
    title: "Retroescavadeira",
    description: "A máquina \"tudo-em-um\". Escava valas e sapatas com a traseira e carrega caminhões ou nivela terreno com a pá dianteira.",
    badge: "Versátil"
  },
  {
    icon: Boxes,
    title: "Mini Carregadeira (Bobcat)",
    description: "A especialista em locais apertados. Ideal para limpeza rápida, espalhar materiais (brita, areia) e demolições internas.",
    badge: "Compacta"
  },
  {
    icon: Truck,
    title: "Mini Escavadeira",
    description: "Força e precisão onde a retro não chega. Perfeita para escavação de piscinas, valas complexas e serviços delicados próximos a muros.",
    badge: "Precisa"
  },
  {
    icon: Wrench,
    title: "Implementos",
    description: "Disponíveis com Martelo Rompedor, Perfuratriz (Broca) e Valetadeira para maximizar a versatilidade dos equipamentos.",
    badge: "Completo"
  }
];

const EquipmentSection = () => {
  return (
    <section className="py-20 bg-muted">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            A Máquina Certa para o Serviço Certo
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Nossa frota está sempre revisada e pronta para qualquer desafio
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {equipment.map((item, index) => (
            <Card 
              key={index} 
              className="hover:shadow-xl transition-all duration-300 border-border hover:border-primary/30 bg-card"
              style={{ boxShadow: 'var(--shadow-card)' }}
            >
              <CardHeader>
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center mb-4 mx-auto">
                  <item.icon className="w-8 h-8 text-primary-foreground" />
                </div>
                <CardTitle className="text-xl text-center">{item.title}</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <CardDescription className="text-sm leading-relaxed mb-4">
                  {item.description}
                </CardDescription>
                <span className="inline-block px-3 py-1 bg-primary/10 text-primary font-semibold text-xs rounded-full">
                  {item.badge}
                </span>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EquipmentSection;
