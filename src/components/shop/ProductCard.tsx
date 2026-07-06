import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/data/catalog";
import { formatPrice } from "@/data/catalog";

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  const mainImage = product.gallery[0];

  return (
    <Link href={`/produto/${product.slug}`} className="group block">
      <div className="relative mb-4 aspect-[3/4] overflow-hidden rounded-sm bg-muted/40">
        {mainImage ? (
          <Image
            src={mainImage}
            alt={product.name}
            width={800}
            height={1024}
            className="size-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:scale-[1.04]"
          />
        ) : (
          <div className="size-full bg-gradient-to-br from-background via-muted to-card transition-transform duration-700 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:scale-[1.04]" />
        )}
        {product.bestSeller ? (
          <span className="absolute top-3 left-3 rounded-full bg-background/90 px-3 py-1 font-mono text-[9px] uppercase tracking-[0.18em]">
            Best Seller
          </span>
        ) : null}
        {product.isNew ? (
          <span className="absolute top-3 left-3 rounded-full bg-primary/90 px-3 py-1 font-mono text-[9px] uppercase tracking-[0.18em] text-primary-foreground">
            Novo
          </span>
        ) : null}
      </div>
      <h3 className="font-body text-sm font-medium text-foreground">
        {product.name}
      </h3>
      <p className="mt-1 mb-3 font-mono text-xs text-muted-foreground">
        {formatPrice(product.price)}
      </p>
      <span className="inline-flex w-full justify-center rounded-sm border border-border py-3 font-mono text-[10px] uppercase tracking-[0.2em] transition-colors group-hover:border-foreground group-hover:bg-foreground group-hover:text-background">
        Ver detalhes
      </span>
    </Link>
  );
}
