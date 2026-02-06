import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { getProductBySlug, getRelatedProducts } from "@/lib/api/products";
import { getProductReviews } from "@/lib/api/reviews";
import { ProductImageGallery } from "@/components/products/product-image-gallery";
import { ProductDetails } from "@/components/products/product-details";
import { ProductCard } from "@/components/products/product-card";
import { ProductTabs } from "@/components/products/product-tabs";

interface ProductPageProps {
    params: Promise<{ slug: string }>;
}

export default async function ProductPage({ params }: ProductPageProps) {
    const { slug } = await params;

    const product = await getProductBySlug(slug);

    if (!product) {
        notFound();
    }

    const [reviews, relatedProducts] = await Promise.all([
        getProductReviews(product.id),
        getRelatedProducts(product.id, product.category_id, 4),
    ]);

    // Transform related products for ProductCard
    const relatedForDisplay = relatedProducts.map((p: any) => ({
        id: p.id,
        name: p.name,
        slug: p.slug,
        price: p.price,
        originalPrice: p.original_price,
        discountPercentage: p.discount_percentage,
        image: p.images?.[0] || "/images/products/placeholder.png",
        rating: p.avg_rating,
        reviewCount: p.review_count,
    }));

    return (
        <div className="container mx-auto px-4 py-8">
            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
                <Link href="/" className="hover:text-foreground">
                    Home
                </Link>
                <span>/</span>
                <Link href="/products" className="hover:text-foreground">
                    Products
                </Link>
                <span>/</span>
                <span className="text-foreground">{product.name}</span>
            </nav>

            {/* Back Button (Mobile) */}
            <Link
                href="/products"
                className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-4 md:hidden"
            >
                <ArrowLeft className="h-4 w-4" />
                Back to Products
            </Link>

            {/* Product Section */}
            <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
                {/* Product Images - Interactive Gallery */}
                <ProductImageGallery
                    images={product.images || []}
                    productName={product.name}
                />

                {/* Product Info */}
                <ProductDetails product={product} />
            </div>

            {/* Product Tabs (Description & Reviews) */}
            <section className="mt-16">
                <ProductTabs
                    description={product.description || ""}
                    reviews={reviews}
                    productId={product.id}
                />
            </section>

            {/* Related Products */}
            {relatedForDisplay.length > 0 && (
                <section className="mt-16">
                    <h2 className="text-2xl font-bold mb-8">You might also like</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                        {relatedForDisplay.map((p) => (
                            <ProductCard key={p.id} product={p} />
                        ))}
                    </div>
                </section>
            )}
        </div>
    );
}
