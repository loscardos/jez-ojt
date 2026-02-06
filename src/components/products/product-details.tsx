"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Star, Minus, Plus, Check, Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { addToCart } from "@/lib/api/cart";
import { useAuth } from "@/components/providers/auth-context";
import { toast } from "sonner";
import type { ProductWithDetails, ProductVariant } from "@/types";

interface ProductDetailsProps {
    product: ProductWithDetails;
}

import { useCart } from "@/components/providers/cart-context";

export function ProductDetails({ product }: ProductDetailsProps) {
    const router = useRouter();
    const { user } = useAuth();
    const { refreshCart } = useCart();
    const [selectedColor, setSelectedColor] = useState<string | null>(null);
    const [selectedSize, setSelectedSize] = useState<number | null>(null);
    const [quantity, setQuantity] = useState(1);
    const [isLoading, setIsLoading] = useState(false);

    // Get unique colors and sizes
    const colors = [...new Set(product.variants?.map((v) => v.color) || [])];
    const colorHexMap = product.variants?.reduce((acc, v) => {
        acc[v.color] = v.color_hex;
        return acc;
    }, {} as Record<string, string>) || {};

    const sizes = [...new Set(product.variants?.map((v) => v.size) || [])].sort((a, b) => a - b);

    // Find selected variant
    const selectedVariant = product.variants?.find(
        (v) => v.color === selectedColor && v.size === selectedSize
    );

    const formatPrice = (price: number) => {
        return new Intl.NumberFormat("id-ID", {
            style: "currency",
            currency: "IDR",
            minimumFractionDigits: 0,
        }).format(price);
    };

    const handleAddToCart = async () => {
        if (!user) {
            router.push(`/login?redirect=/products/${product.slug}`);
            return;
        }

        if (!selectedVariant) {
            toast.error("Please select color and size");
            return;
        }

        setIsLoading(true);

        const result = await addToCart(product.id, selectedVariant.id, quantity);

        if (result.error) {
            toast.error(result.error);
        } else {
            toast.success("Added to cart!");
            await refreshCart();
        }

        setIsLoading(false);
    };

    const renderStars = (rating: number) => {
        return [...Array(5)].map((_, i) => (
            <Star
                key={i}
                className={`h-4 w-4 ${i < Math.floor(rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                    }`}
            />
        ));
    };

    return (
        <div className="space-y-6">
            {/* Brand */}
            {product.brand && (
                <p className="text-sm text-muted-foreground uppercase tracking-wide">
                    {product.brand.name}
                </p>
            )}

            {/* Product Name */}
            <h1 className="text-2xl md:text-3xl font-bold">{product.name}</h1>

            {/* Rating */}
            <div className="flex items-center gap-2">
                <div className="flex">{renderStars(product.avg_rating)}</div>
                <span className="text-sm text-muted-foreground">
                    {product.avg_rating}/5 ({product.review_count} reviews)
                </span>
            </div>

            {/* Price */}
            <div className="flex items-center gap-3">
                <span className="text-2xl md:text-3xl font-bold">
                    {formatPrice(product.price)}
                </span>
                {product.original_price && (
                    <>
                        <span className="text-lg text-muted-foreground line-through">
                            {formatPrice(product.original_price)}
                        </span>
                        <span className="bg-destructive/10 text-destructive text-sm px-2 py-0.5 rounded">
                            -{product.discount_percentage}%
                        </span>
                    </>
                )}
            </div>


            {/* Color Selection */}
            {colors.length > 0 && (
                <div className="space-y-3">
                    <p className="font-medium">
                        Color: {selectedColor && <span className="text-muted-foreground">{selectedColor}</span>}
                    </p>
                    <div className="flex gap-2">
                        {colors.map((color) => (
                            <button
                                key={color}
                                onClick={() => setSelectedColor(color)}
                                className={`w-10 h-10 rounded-full border-2 flex items-center justify-center transition-all ${selectedColor === color
                                    ? "border-primary"
                                    : "border-transparent"
                                    }`}
                                style={{ backgroundColor: colorHexMap[color] }}
                                title={color}
                            >
                                {selectedColor === color && (
                                    <Check className={`h-5 w-5 ${colorHexMap[color] === "#FFFFFF" || colorHexMap[color] === "#ffffff"
                                        ? "text-black"
                                        : "text-white"
                                        }`} />
                                )}
                            </button>
                        ))}
                    </div>
                </div>
            )}

            {/* Size Selection */}
            {sizes.length > 0 && (
                <div className="space-y-3">
                    <p className="font-medium">Size</p>
                    <div className="flex flex-wrap gap-2">
                        {sizes.map((size) => (
                            <button
                                key={size}
                                onClick={() => setSelectedSize(size)}
                                className={`px-4 py-2 rounded-lg border text-sm font-medium transition-all ${selectedSize === size
                                    ? "bg-primary text-primary-foreground border-primary"
                                    : "border-border hover:border-primary"
                                    }`}
                            >
                                {size}
                            </button>
                        ))}
                    </div>
                </div>
            )}

            {/* Stock Info */}
            {selectedVariant && (
                <p className={`text-sm ${selectedVariant.stock > 0 ? "text-green-600" : "text-destructive"}`}>
                    {selectedVariant.stock > 0 ? `${selectedVariant.stock} in stock` : "Out of stock"}
                </p>
            )}

            {/* Quantity & Add to Cart */}
            <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 border rounded-full">
                    <Button
                        variant="ghost"
                        size="icon"
                        className="h-10 w-10 rounded-full"
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    >
                        <Minus className="h-4 w-4" />
                    </Button>
                    <span className="w-8 text-center font-medium">{quantity}</span>
                    <Button
                        variant="ghost"
                        size="icon"
                        className="h-10 w-10 rounded-full"
                        onClick={() => setQuantity(quantity + 1)}
                    >
                        <Plus className="h-4 w-4" />
                    </Button>
                </div>

                <Button
                    className="flex-1 rounded-full"
                    size="lg"
                    onClick={handleAddToCart}
                    disabled={isLoading || !selectedVariant || selectedVariant.stock === 0}
                >
                    {isLoading ? (
                        <>
                            <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                            Adding...
                        </>
                    ) : (
                        "Add to Cart"
                    )}
                </Button>
            </div>
        </div>
    );
}
