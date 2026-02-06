import Link from "next/link";
import Image from "next/image";
import { Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface Product {
    id: string;
    name: string;
    slug: string;
    price: number;
    originalPrice?: number | null;
    discountPercentage?: number | null;
    image: string;
    rating: number;
    reviewCount: number;
}

interface ProductCardProps {
    product: Product;
    priority?: boolean;
}

export function ProductCard({ product, priority = false }: ProductCardProps) {
    const formatPrice = (price: number) => {
        return new Intl.NumberFormat("id-ID", {
            style: "currency",
            currency: "IDR",
            minimumFractionDigits: 0,
        }).format(price);
    };

    return (
        <Link href={`/products/${product.slug}`} className="group block overflow-hidden">
            <div className="relative aspect-square rounded-xl bg-muted/50 overflow-hidden mb-3">
                {/* Product Image */}
                {product.image ? (
                    <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                        priority={priority}
                    />
                ) : (
                    <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200">
                        <span className="text-muted-foreground text-sm text-center px-2">{product.name}</span>
                    </div>
                )}

                {/* Discount badge */}
                {product.discountPercentage && (
                    <Badge className="absolute top-3 right-3 bg-destructive text-white">
                        -{product.discountPercentage}%
                    </Badge>
                )}
            </div>

            <div className="space-y-1">
                <h3 className="font-semibold text-sm line-clamp-1 group-hover:text-primary transition-colors">
                    {product.name}
                </h3>

                {/* Rating */}
                <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                        <Star
                            key={i}
                            className={`h-3 w-3 ${i < Math.floor(product.rating)
                                ? "fill-yellow-400 text-yellow-400"
                                : "text-muted"
                                }`}
                        />
                    ))}
                    <span className="text-xs text-muted-foreground ml-1">
                        {product.rating}/5
                    </span>
                </div>

                {/* Price */}
                <div className="flex flex-wrap items-center gap-1">
                    <span className="font-bold text-sm">{formatPrice(product.price)}</span>
                    {product.originalPrice && (
                        <span className="text-xs text-muted-foreground line-through">
                            {formatPrice(product.originalPrice)}
                        </span>
                    )}
                </div>
            </div>
        </Link>
    );
}
