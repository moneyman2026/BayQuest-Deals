import { categories } from "@/lib/data";
import { FramerWrapper } from "../shared/FramerWrapper";
import Link from "next/link";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";

export function Categories() {
  return (
    <section className="bg-secondary py-16 sm:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <FramerWrapper>
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Navegue por Categorias
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Encontre exatamente o que você procura em nossas seções especializadas.
            </p>
          </div>
        </FramerWrapper>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category, index) => (
            <FramerWrapper key={category.id} delay={index * 0.1}>
              <Link href={`/categorias/${category.slug}`} className="group block">
                <Card className="overflow-hidden transition-all hover:shadow-xl">
                  <CardContent className="p-0">
                    <div className="relative aspect-[4/3] w-full">
                      <Image
                        src={category.imageUrl}
                        alt={category.name}
                        data-ai-hint={category.imageHint}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                       <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    </div>
                    <div className="absolute bottom-0 left-0 p-4">
                      <h3 className="text-xl font-bold text-white">{category.name}</h3>
                       <div className="mt-2 flex items-center text-sm font-medium text-primary opacity-0 transition-opacity group-hover:opacity-100">
                        Explorar <ArrowRight className="ml-1 h-4 w-4" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            </FramerWrapper>
          ))}
        </div>
      </div>
    </section>
  );
}
