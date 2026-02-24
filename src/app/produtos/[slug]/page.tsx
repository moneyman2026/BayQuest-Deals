import { products } from "@/lib/data";
import { notFound } from "next/navigation";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Rating } from "@/components/shared/Rating";
import { ProductCard } from "@/components/shared/ProductCard";
import { ArrowRight, ShoppingCart } from "lucide-react";

export async function generateStaticParams() {
  return products.map((product) => ({
    slug: product.id,
  }));
}

export default function ProductDetailPage({ params }: { params: { slug: string } }) {
  const product = products.find((p) => p.id === params.slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = products.filter(
    (p) => p.category === product.category && p.id !== product.id
  ).slice(0, 4);

  return (
    <div className="container mx-auto px-4 py-12 md:px-6">
      <div className="grid gap-12 md:grid-cols-2">
        <div>
          <div className="relative aspect-square w-full overflow-hidden rounded-lg">
            <Image
              src={product.imageUrl}
              alt={product.name}
              data-ai-hint={product.imageHint}
              fill
              className="object-cover"
            />
          </div>
          {/* Add more images here if available */}
        </div>
        <div className="space-y-6">
          <h1 className="text-3xl font-bold md:text-4xl">{product.name}</h1>
          <div className="flex items-center gap-2">
            <Rating rating={product.rating} />
            <span className="text-sm text-muted-foreground">({product.reviewCount} avaliações)</span>
          </div>
          <div className="flex items-baseline gap-2">
            <p className="text-3xl font-bold text-primary">R${product.price.toFixed(2)}</p>
            {product.originalPrice && (
              <p className="text-xl text-muted-foreground line-through">
                R${product.originalPrice.toFixed(2)}
              </p>
            )}
          </div>
          <p className="text-muted-foreground">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
          </p>
          <div>
            <h3 className="mb-2 text-lg font-semibold">Especificações:</h3>
            <ul className="list-disc list-inside space-y-1 text-muted-foreground">
              <li>Característica 1</li>
              <li>Característica 2</li>
              <li>Característica 3</li>
            </ul>
          </div>
          <Button asChild size="lg" className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
            <a href={product.affiliateUrl} target="_blank" rel="noopener noreferrer">
              <ShoppingCart className="mr-2 h-5 w-5" /> Comprar Agora
            </a>
          </Button>
        </div>
      </div>

      <div className="mt-24">
        <h2 className="mb-8 text-center text-3xl font-bold">Produtos Relacionados</h2>
        <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 xl:gap-x-8">
          {relatedProducts.map((relatedProduct) => (
            <ProductCard key={relatedProduct.id} product={relatedProduct} />
          ))}
        </div>
      </div>
    </div>
  );
}
