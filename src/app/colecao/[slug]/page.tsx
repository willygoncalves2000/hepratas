import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductCard } from "@/components/shop/ProductCard";
import {
  categories,
  findCategory,
  productsByCategory,
  type CategorySlug,
} from "@/data/catalog";

type CategoryPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return categories.map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = findCategory(slug);

  if (!category) {
    return {
      title: "Colecao nao encontrada | HE Pratas",
    };
  }

  const description =
    category.description ??
    `Joias da colecao ${category.name} em prata 925 da HE Pratas.`;

  return {
    title: `${category.name} em Prata 925 | HE Pratas`,
    description,
    openGraph: {
      title: `${category.name} | HE Pratas`,
      description,
    },
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const category = findCategory(slug);

  if (!category) {
    notFound();
  }

  const list = productsByCategory(category.slug);
  const activeSlug: CategorySlug = category.slug;
  const description =
    category.description ??
    `Joias delicadas em prata 925 para compor seu brilho todos os dias.`;

  return (
    <>
      <section className="w-full pt-14 pb-10 md:pt-20">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <nav className="eyebrow mb-6 flex gap-2">
            <Link href="/" className="hover:text-foreground">
              HE Pratas
            </Link>
            <span>/</span>
            <span className="text-foreground">{category.name}</span>
          </nav>
          <h1 className="max-w-2xl text-balance font-display text-4xl md:text-6xl">
            {category.name} em prata 925.
          </h1>
          <p className="mt-4 max-w-xl text-muted-foreground">{description}</p>
        </div>
      </section>

      <section className="w-full">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="flex flex-wrap gap-2 border-b border-border pb-10">
            {categories.map((item) => {
              const active = item.slug === activeSlug;

              return (
                <Link
                  key={item.slug}
                  href={`/colecao/${item.slug}`}
                  className={`rounded-full border px-4 py-2 font-mono text-[10px] uppercase tracking-[0.18em] transition ${
                    active
                      ? "border-foreground bg-foreground text-background"
                      : "border-border text-foreground hover:bg-muted"
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="w-full py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          {list.length === 0 ? (
            <p className="py-20 text-center text-muted-foreground">
              Em breve novas pecas nesta categoria.
            </p>
          ) : (
            <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-6 md:gap-y-14 lg:grid-cols-4">
              {list.map((product) => (
                <ProductCard key={product.slug} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
