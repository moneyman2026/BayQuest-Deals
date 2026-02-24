import Link from 'next/link';
import Image from 'next/image';
import { videos } from '@/lib/data';
import { Card, CardContent } from '@/components/ui/card';
import { Youtube } from 'lucide-react';

export default function AllVideosPage() {
  return (
    <div className="container mx-auto px-4 py-16 md:px-6">
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          Todos os Vídeos
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Assista nossas análises e reviews para fazer a melhor escolha.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {videos.map((video) => (
          <Link key={video.id} href={video.videoUrl} target="_blank" rel="noopener noreferrer" className="group block">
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
        ))}
      </div>
    </div>
  );
}
