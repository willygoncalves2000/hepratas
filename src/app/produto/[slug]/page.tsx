import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { RelatedProducts } from "@/components/shop/RelatedProducts";
import { relatedProducts } from "@/data/catalog";
import {
  formatProductPrice,
  getProductBySlug,
  getProductSlugs,
} from "@/domain/products";
import { productWhatsappUrl } from "@/lib/whatsapp";

type ProductPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return getProductSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return {
      title: "Produto nao encontrado | HE Pratas",
    };
  }

  return {
    title: `${product.name} | HE Pratas`,
    description:
      product.description ??
      "Joia em prata 925 com acabamento delicado da HE Pratas.",
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const mainImage = product.gallery[0];
  const related = relatedProducts(product.slug, product.category);

  return (
    <>
      <section className="w-full bg-brand-off-white pt-10 pb-20 md:pt-16">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <nav className="eyebrow mb-8 flex flex-wrap gap-2">
            <Link href="/" className="hover:text-foreground">
              HE Pratas
            </Link>
            <span>/</span>
            <Link
              href={`/colecao/${product.category}`}
              className="capitalize hover:text-foreground"
            >
              {product.category}
            </Link>
            <span>/</span>
            <span className="text-foreground">{product.name}</span>
          </nav>

          <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
            <div className="flex gap-3 md:gap-5">
              {product.gallery.length > 1 && (
                <div className="hidden w-20 shrink-0 flex-col gap-3 md:flex lg:w-24">
                  {product.gallery.map((galleryImage, index) => (
                    <div
                      key={galleryImage}
                      className="aspect-square overflow-hidden rounded-sm bg-muted/40 ring-1 ring-border"
                    >
                      <Image
                        src={galleryImage}
                        alt={`${product.name} miniatura ${index + 1}`}
                        width={200}
                        height={200}
                        className="size-full object-cover"
                      />
                    </div>
                  ))}
                </div>
              )}

              <div className="flex-1">
                <div className="aspect-[4/5] overflow-hidden rounded-sm bg-muted/40 ring-1 ring-border">
                  {mainImage ? (
                    <Image
                      src={mainImage}
                      alt={product.name}
                      width={1000}
                      height={1250}
                      priority
                      className="size-full object-cover"
                    />
                  ) : (
                    <div className="size-full bg-gradient-to-br from-brand-white via-brand-blush to-brand-silver-light" />
                  )}
                </div>

                {product.gallery.length > 1 && (
                  <div className="mt-3 flex gap-3 md:hidden">
                    {product.gallery.map((galleryImage, index) => (
                      <div
                        key={galleryImage}
                        className="size-16 overflow-hidden rounded-sm bg-muted/40 ring-1 ring-border"
                      >
                        <Image
                          src={galleryImage}
                          alt={`${product.name} miniatura ${index + 1}`}
                          width={160}
                          height={160}
                          className="size-full object-cover"
                        />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="self-start lg:sticky lg:top-24">
              <span className="eyebrow text-primary">Prata 925 legitima</span>
              <h1 className="mt-3 text-balance font-display text-3xl leading-tight text-foreground md:text-5xl">
                {product.name}
              </h1>
              <p className="mt-5 font-display text-2xl italic text-foreground md:text-3xl">
                {formatProductPrice(product.price)}
              </p>

              {product.description && (
                <p className="mt-7 leading-relaxed text-muted-foreground">
                  {product.description}
                </p>
              )}

              <ul className="mt-8 space-y-3 text-sm text-foreground">
                <li className="flex items-center gap-3">
                  <span className="size-1.5 rounded-full bg-primary" />
                  Material: Prata 925 com selo de garantia
                </li>
                <li className="flex items-center gap-3">
                  <span className="size-1.5 rounded-full bg-primary" />
                  Embalagem exclusiva para presente
                </li>
                <li className="flex items-center gap-3">
                  <span className="size-1.5 rounded-full bg-primary" />
                  {product.inStock
                    ? "Disponivel em estoque - Envio para todo Brasil"
                    : "Produto indisponivel no momento"}
                </li>
              </ul>

              <a
                href={productWhatsappUrl(product.name, product.slug)}
                target="_blank"
                rel="noreferrer"
                className="btn-primary mt-10 w-full py-5 text-xs"
              >
                Comprar pelo WhatsApp
              </a>

              <details className="mt-8 border-t border-border pt-6">
                <summary className="cursor-pointer font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground transition hover:text-foreground">
                  Cuidados com sua joia
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  Guarde em local seco e arejado. Evite contato com perfumes,
                  produtos de limpeza e agua do mar. Para limpeza, utilize
                  flanela macia ou pano especifico para prata.
                </p>
              </details>
            </div>
          </div>
        </div>
      </section>

      <RelatedProducts category={product.category} products={related} />
    </>
  );
}
