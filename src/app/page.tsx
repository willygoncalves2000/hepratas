import { HomeHero } from "@/components/shop/HomeHero";
import { HomeCategories } from "@/components/shop/HomeCategories";
import { HomeFeaturedProducts } from "@/components/shop/HomeFeaturedProducts";
import { categories, products } from "@/data/catalog";
import { HomeCTA } from "@/components/shop/HomeCta";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center  bg-brand-off-white font-sans dark:bg-black">
      <HomeHero />
      <HomeCategories categories={categories} />
      <HomeFeaturedProducts products={products} />
      <HomeCTA />
    </div>
  );
}
