import type { Metadata } from "next";
import { HeroBanner } from "@/components/home/HeroBanner";
import { TrustBar } from "@/components/home/TrustBar";
import { CategoryGrid } from "@/components/home/CategoryGrid";
import { FeaturedDeals } from "@/components/home/FeaturedDeals";
import { TopPicksSection } from "@/components/home/TopPicksSection";
import { LatestReviews } from "@/components/home/LatestReviews";
import { loadAllCategories } from "@/lib/content/categories";
import { loadFeaturedProducts, loadDealsProducts, loadLatestReviews } from "@/lib/content/products";

export const metadata: Metadata = {
  title: "BestTopReviews — Independent Reviews & Editor-Curated Picks",
  description:
    "Independent, hands-on reviews and editor-curated picks across tech, home, audio, and more. We test the products, so you can shop with confidence.",
};

export default async function HomePage() {
  const [categories, featuredProducts, dealsProducts, latestReviews] =
    await Promise.all([
      loadAllCategories(),
      loadFeaturedProducts(3),
      loadDealsProducts(),
      loadLatestReviews(6),
    ]);

  return (
    <>
      <HeroBanner />
      <TrustBar />
      {dealsProducts.length > 0 && <FeaturedDeals products={dealsProducts} />}
      <CategoryGrid categories={categories} />
      {featuredProducts.length > 0 && (
        <TopPicksSection products={featuredProducts} />
      )}
      <LatestReviews products={latestReviews} />
    </>
  );
}
