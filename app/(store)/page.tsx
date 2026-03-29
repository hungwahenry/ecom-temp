import { getFeaturedProducts, getPublicCollections } from "@/features/store/home/service";
import { getHomeContent } from "@/features/settings/service";
import { HomeHero }             from "@/features/store/home/components/hero";
import { HomeMarquee }          from "@/features/store/home/components/marquee";
import { HomeFeaturedProducts } from "@/features/store/home/components/featured-products";
import { HomeCollections }      from "@/features/store/home/components/collections";
import { HomeBrands }           from "@/features/store/home/components/brands";
import { HomeCTA }              from "@/features/store/home/components/cta";
import { HomeAbout }            from "@/features/store/home/components/about";

export default async function HomePage() {
  const [homeContent, collections] = await Promise.all([
    getHomeContent(),
    getPublicCollections(),
  ]);

  const featuredProducts = await getFeaturedProducts(homeContent.featured.limit);

  return (
    <>
      <HomeHero             content={homeContent.hero}        />
      <HomeMarquee          content={homeContent.marquee}     />
      <HomeFeaturedProducts content={homeContent.featured}    products={featuredProducts} />
      <HomeCollections      content={homeContent.collections} collections={collections}   />
      <HomeBrands           content={homeContent.brands}      />
      <HomeCTA              content={homeContent.cta}         />
      <HomeAbout            content={homeContent.about}       />
    </>
  );
}
