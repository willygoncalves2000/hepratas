import Link from "next/link";
import type { Product } from "@/data/catalog";
import { ProductCard } from "@/components/shop/ProductCard";

type RelatedProductsProps = {
  category: Product["category"];
  products: Product[];
};

export function RelatedProducts({ category, products }: RelatedProductsProps) {
  if (products.length === 0) {
    return null;
  }

  return (
    <section className="w-full border-t border-border bg-card/40 py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="mb-10 flex items-end justify-between gap-4">
          <h2 className="font-display text-2xl md:text-3xl">
            Voce tambem vai amar
          </h2>
          <Link
            href={`/colecao/${category}`}
            className="border-b border-foreground pb-1 font-mono text-[10px] uppercase tracking-[0.2em] transition hover:border-primary hover:text-primary"
          >
            Ver mais
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-6 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
