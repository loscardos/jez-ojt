import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/products/product-card";

interface ProductForCard {
    id: string;
    name: string;
    slug: string;
    price: number;
    originalPrice: number | null;
    discountPercentage: number | null;
    image: string;
    rating: number;
    reviewCount: number;
}

interface ProductSectionProps {
    title: string;
    products: ProductForCard[];
    viewAllLink?: string;
}

export function ProductSection({
    title,
    products,
    viewAllLink = "/products",
}: ProductSectionProps) {
    return (
        <section className="py-12 md:py-16">
            <div className="container mx-auto px-4">
                <h2 className="text-2xl md:text-3xl font-bold text-center mb-8">
                    {title}
                </h2>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                    {products.map((product, index) => (
                        <ProductCard
                            key={product.id}
                            product={product}
                            priority={index < 4}
                        />
                    ))}
                </div>

                <div className="text-center mt-8">
                    <Link href={viewAllLink}>
                        <Button variant="outline" className="rounded-full px-8">
                            View All
                        </Button>
                    </Link>
                </div>
            </div>
        </section>
    );
}
