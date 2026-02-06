import {
    HeroSection,
    BrandsCarousel,
    ProductSection,
    CategoriesGrid,
    Testimonials,
} from "@/components/home";
import { getNewArrivals, getTopSelling } from "@/lib/api/products";
import { getCategories } from "@/lib/api/categories";

export default async function HomePage() {
    const [newArrivals, topSelling, categories] = await Promise.all([
        getNewArrivals(4),
        getTopSelling(4),
        getCategories(),
    ]);

    // Transform products for ProductCard component
    const transformProduct = (product: any) => ({
        id: product.id,
        name: product.name,
        slug: product.slug,
        price: product.price,
        originalPrice: product.original_price,
        discountPercentage: product.discount_percentage,
        image: product.images?.[0] || "/images/products/placeholder.png",
        rating: product.avg_rating,
        reviewCount: product.review_count,
    });

    const newArrivalsForDisplay = newArrivals.map(transformProduct);
    const topSellingForDisplay = topSelling.map(transformProduct);

    return (
        <>
            <HeroSection />
            <BrandsCarousel />
            <ProductSection title="NEW ARRIVALS" products={newArrivalsForDisplay} />
            <div className="container mx-auto px-4">
                <div className="border-t" />
            </div>
            <ProductSection
                title="top selling"
                products={topSellingForDisplay}
                viewAllLink="/products?sort=popular"
            />
            <CategoriesGrid categories={categories} />
            <Testimonials />
        </>
    );
}
