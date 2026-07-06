import Image from "next/image";
import Link from "next/link";
import type { Category } from "@/data/catalog";

type HomeCategoriesProps = {
  categories: Category[];
};

export function HomeCategories({ categories }: HomeCategoriesProps) {
  return (
    <section className="py-20 md:py-28 max-w-7xl mx-auto px-5 md:px-8">
      <div className="mb-10 md:mb-14 max-w-2xl">
        <span className="eyebrow">Categorias</span>
        <h2 className="font-display text-3xl md:text-4xl mt-3">
          Por onde seu brilho começa.
        </h2>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3 md:gap-4">
        {categories.map((cat, idx) => (
          <Link
            key={cat.slug}
            href="/colecao/[slug]"
            as={`/colecao/${cat.slug}`}
            className={`group cursor-pointer ${idx % 2 === 1 ? "md:pt-10" : ""}`}
          >
            <div className="aspect-square bg-card rounded-2xl overflow-hidden mb-3 ring-1 ring-border">
              {cat.cover ? (
                <Image
                  src={cat.cover}
                  alt={cat.name}
                  width={400}
                  height={400}
                  className="size-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:scale-[1.05]"
                />
              ) : (
                <div className="size-full bg-gradient-to-br from-background via-muted to-card" />
              )}
            </div>
            <span className="font-display text-lg md:text-xl block">
              {cat.name}
            </span>
            <span className="text-xs text-muted-foreground hidden md:block">
              {cat.description}
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
