import { FramerWrapper } from "../shared/FramerWrapper";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tag, ShieldCheck, Truck } from "lucide-react";
import type { ElementType } from "react";

interface Benefit {
  id: string;
  title: string;
  description: string;
  icon: ElementType;
}

const benefits: Benefit[] = [
  {
    id: '1',
    title: 'Preços Competitivos',
    description: 'Encontramos e atualizamos os melhores preços e promoções para você.',
    icon: Tag,
  },
  {
    id: '2',
    title: 'Curadoria de Qualidade',
    description: 'Nossa equipe seleciona apenas produtos bem avaliados e de alta qualidade.',
    icon: ShieldCheck,
  },
  {
    id: '3',
    title: 'Atualizações Diárias',
    description: 'Novos deals e ofertas são adicionados todos os dias para você não perder nada.',
    icon: Truck,
  },
];

export function Benefits() {
  return (
    <section className="bg-secondary py-16 sm:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <FramerWrapper>
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Por que Comprar com a Gente?
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Oferecemos uma experiência de compra simples, segura e vantajosa.
            </p>
          </div>
        </FramerWrapper>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {benefits.map((benefit, index) => (
            <FramerWrapper key={benefit.id} delay={index * 0.1}>
              <Card className="h-full text-center">
                <CardHeader>
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <benefit.icon className="h-6 w-6" />
                  </div>
                  <CardTitle className="mt-4">{benefit.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{benefit.description}</p>
                </CardContent>
              </Card>
            </FramerWrapper>
          ))}
        </div>
      </div>
    </section>
  );
}
