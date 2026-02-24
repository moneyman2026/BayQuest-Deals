import { products, categories } from "@/lib/data";
import { ProductCard } from "@/components/shared/ProductCard";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { notFound } from "next/navigation";

export async function generateStaticParams() {
  return categories.map((category) => ({
    slug: category.slug,
  }));
}

export default function CategoryPage({ params }: { params: { slug: string } }) {
  const category = categories.find((c) => c.slug === params.slug);

  if (!category) {
    notFound();
  }
  
  const categoryProducts = products.filter((p) => p.category === params.slug);

  return (
    <div className="container mx-auto px-4 py-16 md:px-6">
      <div className="mb-8 text-center">
        <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          {category.name}
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Descubra os melhores produtos na categoria {category.name}.
        </p>
      </div>

      <div className="mb-8 flex justify-end">
        <Select>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Ordenar por" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="popularity">Popularidade</SelectItem>
            <SelectItem value="price-asc">Preço: Menor para Maior</SelectItem>
            <SelectItem value="price-desc">Preço: Maior para Menor</SelectItem>
            <SelectItem value="rating">Avaliação</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 xl:gap-x-8">
        {categoryProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
        {categoryProducts.length === 0 && <p className="col-span-full text-center text-muted-foreground">Nenhum produto nesta categoria ainda.</p>}
      </div>
    </div>
  );
}
