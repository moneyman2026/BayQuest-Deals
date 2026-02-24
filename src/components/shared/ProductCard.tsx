import type { Product } from "@/lib/types";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Rating } from "./Rating";
import { ArrowRight } from "lucide-react";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Card className="group h-full w-full overflow-hidden rounded-lg border-transparent shadow-sm transition-all hover:shadow-xl">
      <Link href={`/produtos/${product.id}`} className="block">
        <CardContent className="p-0">
          <div className="relative aspect-[4/5] w-full overflow-hidden">
            <Image
              src={product.imageUrl}
              alt={product.name}
              data-ai-hint={product.imageHint}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </div>
        </CardContent>
      </Link>
      <CardFooter className="flex flex-col items-start gap-3 p-4">
        <div className="w-full">
          <Link href={`/produtos/${product.id}`} className="block">
            <h3 className="truncate font-medium text-foreground">{product.name}</h3>
          </Link>
          <div className="mt-1 flex items-center gap-2">
            <Rating rating={product.rating} />
            <span className="text-xs text-muted-foreground">({product.reviewCount})</span>
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <p className="text-lg font-semibold text-primary">R${product.price.toFixed(2)}</p>
            {product.originalPrice && (
              <p className="text-sm text-muted-foreground line-through">
                R${product.originalPrice.toFixed(2)}
              </p>
            )}
          </div>
        </div>
        <Button asChild className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
          <a href={product.affiliateUrl} target="_blank" rel="noopener noreferrer">
            Ver na Loja <ArrowRight className="ml-2 h-4 w-4" />
          </a>
        </Button>
      </CardFooter>
    </Card>
  );
}
