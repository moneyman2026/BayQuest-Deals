import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { FramerWrapper } from '../shared/FramerWrapper';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function Hero() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-banner');

  return (
    <section className="relative h-[60vh] min-h-[500px] w-full overflow-hidden bg-secondary md:h-[70vh]">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          data-ai-hint={heroImage.imageHint}
          fill
          className="object-cover opacity-20"
          priority
        />
      )}
      <div className="container relative z-10 mx-auto flex h-full flex-col items-center justify-center px-4 text-center md:px-6">
        <FramerWrapper>
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl">
            Melhores Ofertas e Deals
            <br />
            <span className="text-primary">Atualizados Diariamente</span>
          </h1>
        </FramerWrapper>
        <FramerWrapper delay={0.2}>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground md:text-xl">
            Descubra produtos selecionados com os melhores preços. Sua curadoria de confiança para eletrônicos, gadgets e acessórios.
          </p>
        </FramerWrapper>
        <FramerWrapper delay={0.4}>
          <Button asChild size="lg" className="mt-8 bg-accent text-accent-foreground hover:bg-accent/90">
            <Link href="#featured-products">
              Ver Deals Agora <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </FramerWrapper>
      </div>
    </section>
  );
}
