import { getFeaturedProducts, getPublicCollections } from "@/features/store/home/service";
import { HomeHero } from "@/features/store/home/components/hero";
import { HomeMarquee } from "@/features/store/home/components/marquee";
import { HomeFeaturedProducts } from "@/features/store/home/components/featured-products";
import { HomeCollections } from "@/features/store/home/components/collections";
import { HomeBrands } from "@/features/store/home/components/brands";
import { HomeCTA } from "@/features/store/home/components/cta";
import { HomeAbout } from "@/features/store/home/components/about";

export default async function HomePage() {
  const [featuredProducts, collections] = await Promise.all([
    getFeaturedProducts(4),
    getPublicCollections(),
  ]);

  return (
    <>
      <HomeHero />
      <HomeMarquee />
      <HomeFeaturedProducts products={featuredProducts} />
      <HomeCollections collections={collections} />
      <HomeBrands />
      <HomeCTA />
      <HomeAbout />
    </>
  );
}
