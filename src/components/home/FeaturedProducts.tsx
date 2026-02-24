import { products } from "@/lib/data";
import { ProductCard } from "../shared/ProductCard";
import { FramerWrapper } from "../shared/FramerWrapper";

export function FeaturedProducts() {
  return (
    <section id="featured-products" className="py-16 sm:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <FramerWrapper>
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Produtos em Destaque
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Uma seleção especial dos produtos mais desejados com preços incríveis.
            </p>
          </div>
        </FramerWrapper>
        <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 xl:gap-x-8">
          {products.map((product, index) => (
            <FramerWrapper key={product.id} delay={index * 0.1}>
              <ProductCard product={product} />
            </FramerWrapper>
          ))}
        </div>
      </div>
    </section>
  );
}
