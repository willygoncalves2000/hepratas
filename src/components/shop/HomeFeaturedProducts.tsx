import Link from "next/link";
import type { Product } from "@/data/catalog";
import { ProductCard } from "@/components/shop/ProductCard";

type HomeFeaturedProductsProps = {
  products: Product[];
};

export function HomeFeaturedProducts({ products }: HomeFeaturedProductsProps) {
  const featured = products.slice(0, 4);
  return (
    <section className="w-full py-20 md:py-28 bg-card/40 border-y border-border">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="flex flex-wrap justify-between items-end gap-4 mb-12">
          <div>
            <span className="eyebrow">Destaques</span>
            <h2 className="font-display text-3xl md:text-4xl mt-3">
              Seleção curada em prata 925.
            </h2>
          </div>
          <Link
            href="/colecao/aneis"
            className="text-[10px] font-mono uppercase tracking-[0.2em] border-b border-foreground pb-1 hover:border-primary hover:text-primary transition"
          >
            Ver tudo
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 md:gap-x-6 gap-y-10 md:gap-y-12">
          {featured.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
