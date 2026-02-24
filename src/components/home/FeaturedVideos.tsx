import { videos } from "@/lib/data";
import { FramerWrapper } from "../shared/FramerWrapper";
import Link from "next/link";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Youtube } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

export function FeaturedVideos() {
  return (
    <section className="py-16 sm:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <FramerWrapper>
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Reviews e Análises em Vídeo
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Veja os produtos em ação e tire suas dúvidas com nossos vídeos selecionados.
            </p>
          </div>
        </FramerWrapper>
        <FramerWrapper delay={0.2}>
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent>
              {videos.map((video) => (
                <CarouselItem key={video.id} className="md:basis-1/2 lg:basis-1/3">
                  <div className="p-1">
                    <Link href={video.videoUrl} target="_blank" rel="noopener noreferrer" className="group block">
                      <Card className="overflow-hidden">
                        <CardContent className="relative aspect-video p-0">
                          <Image
                            src={video.thumbnailUrl}
                            alt={video.title}
                            data-ai-hint={video.imageHint}
                            fill
                            className="object-cover transition-transform duration-300 group-hover:scale-105"
                          />
                          <div className="absolute inset-0 flex items-center justify-center bg-black/40">
                            <Youtube className="h-16 w-16 text-white/80 transition-all group-hover:h-20 group-hover:w-20 group-hover:text-white" />
                          </div>
                        </CardContent>
                      </Card>
                      <h3 className="mt-3 truncate font-medium text-foreground">{video.title}</h3>
                    </Link>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden sm:flex" />
            <CarouselNext className="hidden sm:flex" />
          </Carousel>
        </FramerWrapper>
      </div>
    </section>
  );
}
