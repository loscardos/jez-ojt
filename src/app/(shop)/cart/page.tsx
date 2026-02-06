"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Minus, Plus, X, Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { getCart, updateCartItemQuantity, removeFromCart } from "@/lib/api/cart";
import { useAuth } from "@/components/providers/auth-context";
import { toast } from "sonner";
import { useCart } from "@/components/providers/cart-context";
import type { CartItemWithProduct } from "@/types";
import { CartLoading } from "./loading";

export default function CartPage() {
    const { user } = useAuth();
    const { refreshCart } = useCart();
    const [cartItems, setCartItems] = useState<CartItemWithProduct[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [updatingItems, setUpdatingItems] = useState<Set<string>>(new Set());
    const [promoCode, setPromoCode] = useState("");
    const [discount, setDiscount] = useState(0);

    useEffect(() => {
        async function fetchCart() {
            if (!user) {
                setIsLoading(false);
                return;
            }
            const items = await getCart();
            setCartItems(items);
            setIsLoading(false);
        }
        fetchCart();
    }, [user]);

    const formatPrice = (price: number) => {
        return new Intl.NumberFormat("id-ID", {
            style: "currency",
            currency: "IDR",
            minimumFractionDigits: 0,
        }).format(price);
    };

    const updateQuantity = async (id: string, newQuantity: number) => {
        if (newQuantity < 1) {
            await handleRemoveItem(id);
            return;
        }

        setUpdatingItems((prev) => new Set(prev).add(id));

        const result = await updateCartItemQuantity(id, newQuantity);

        if (result.error) {
            toast.error(result.error);
        } else {
            setCartItems((items) =>
                items.map((item) =>
                    item.id === id ? { ...item, quantity: newQuantity } : item
                )
            );
            await refreshCart();
        }

        setUpdatingItems((prev) => {
            const next = new Set(prev);
            next.delete(id);
            return next;
        });
    };

    const handleRemoveItem = async (id: string) => {
        setUpdatingItems((prev) => new Set(prev).add(id));

        const result = await removeFromCart(id);

        if (result.error) {
            toast.error(result.error);
        } else {
            setCartItems((items) => items.filter((item) => item.id !== id));
            toast.success("Item removed from cart");
            await refreshCart();
        }

        setUpdatingItems((prev) => {
            const next = new Set(prev);
            next.delete(id);
            return next;
        });
    };

    const applyPromoCode = () => {
        if (promoCode.toLowerCase() === "diskon20") {
            setDiscount(20);
            toast.success("Promo code applied!");
        } else {
            setDiscount(0);
            toast.error("Invalid promo code");
        }
    };

    const subtotal = cartItems.reduce(
        (sum, item) => sum + (item.product?.price || 0) * item.quantity,
        0
    );
    const discountAmount = (subtotal * discount) / 100;
    const deliveryFee = 50000;
    const total = subtotal - discountAmount + deliveryFee;



    // ... inside component ...

    if (isLoading) {
        return <CartLoading />;
    }

    // Show empty cart for guests (instead of blocking)
    if (!user) {
        return (
            <div className="container mx-auto px-4 py-8 min-h-[calc(100vh-120px)]">
                {/* Breadcrumb */}
                <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
                    <Link href="/" className="hover:text-foreground">
                        Home
                    </Link>
                    <span>/</span>
                    <span className="text-foreground">Cart</span>
                </nav>

                <h1 className="text-3xl font-bold mb-8">Your cart</h1>

                <div className="text-center py-16">
                    <p className="text-muted-foreground mb-4">Your cart is empty</p>
                    <p className="text-sm text-muted-foreground mb-6">
                        Sign in to view your saved cart items
                    </p>
                    <div className="flex gap-4 justify-center">
                        <Link href="/products">
                            <Button variant="outline">Continue Shopping</Button>
                        </Link>
                        <Link href="/login?redirect=/cart">
                            <Button>Sign In</Button>
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-8 min-h-[calc(100vh-120px)] pb-20">
            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
                <Link href="/" className="hover:text-foreground">
                    Home
                </Link>
                <span>/</span>
                <span className="text-foreground">Cart</span>
            </nav>

            <h1 className="text-3xl font-bold mb-8">Your cart</h1>

            {cartItems.length === 0 ? (
                <div className="text-center py-16">
                    <p className="text-muted-foreground mb-4">Your cart is empty</p>
                    <Link href="/products">
                        <Button>Continue Shopping</Button>
                    </Link>
                </div>
            ) : (
                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Cart Items */}
                    <div className="lg:col-span-2 space-y-4">
                        {cartItems.map((item) => (
                            <div
                                key={item.id}
                                className="flex gap-4 p-4 border rounded-xl"
                            >
                                {/* Product Image */}
                                <div className="w-24 h-24 bg-muted rounded-lg shrink-0 flex items-center justify-center text-xs text-muted-foreground overflow-hidden">
                                    {item.product?.images?.[0] ? (
                                        <Image
                                            src={item.product.images[0]}
                                            alt={item.product.name}
                                            width={96}
                                            height={96}
                                            className="object-cover"
                                        />
                                    ) : (
                                        "Image"
                                    )}
                                </div>

                                {/* Product Info */}
                                <div className="flex-1 min-w-0">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <h3 className="font-semibold">{item.product?.name || "Product"}</h3>
                                            <p className="text-sm text-muted-foreground">
                                                Size: {item.variant?.size}
                                            </p>
                                            <p className="text-sm text-muted-foreground">
                                                Color: {item.variant?.color}
                                            </p>
                                        </div>
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            className="text-destructive hover:text-destructive"
                                            onClick={() => handleRemoveItem(item.id)}
                                            disabled={updatingItems.has(item.id)}
                                        >
                                            <X className="h-4 w-4" />
                                        </Button>
                                    </div>

                                    <div className="flex justify-between items-center mt-4">
                                        <span className="font-bold">{formatPrice(item.product?.price || 0)}</span>

                                        {/* Quantity Controls */}
                                        <div className="flex items-center gap-2 border rounded-full">
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                className="h-8 w-8 rounded-full"
                                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                disabled={updatingItems.has(item.id)}
                                            >
                                                <Minus className="h-3 w-3" />
                                            </Button>
                                            <span className="w-8 text-center text-sm">
                                                {updatingItems.has(item.id) ? (
                                                    <Loader2 className="h-3 w-3 animate-spin mx-auto" />
                                                ) : (
                                                    item.quantity
                                                )}
                                            </span>
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                className="h-8 w-8 rounded-full"
                                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                disabled={updatingItems.has(item.id)}
                                            >
                                                <Plus className="h-3 w-3" />
                                            </Button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Order Summary */}
                    <div className="lg:col-span-1">
                        <div className="border rounded-xl p-6 sticky top-24">
                            <h2 className="text-xl font-bold mb-6">Order Summary</h2>

                            <div className="space-y-4">
                                <div className="flex justify-between">
                                    <span className="text-muted-foreground">Subtotal</span>
                                    <span className="font-medium">{formatPrice(subtotal)}</span>
                                </div>

                                {discount > 0 && (
                                    <div className="flex justify-between text-destructive">
                                        <span>Discount (-{discount}%)</span>
                                        <span>-{formatPrice(discountAmount)}</span>
                                    </div>
                                )}

                                <div className="flex justify-between">
                                    <span className="text-muted-foreground">Delivery Fee</span>
                                    <span className="font-medium">{formatPrice(deliveryFee)}</span>
                                </div>

                                <Separator />

                                <div className="flex justify-between text-lg">
                                    <span className="font-bold">Total</span>
                                    <span className="font-bold">{formatPrice(total)}</span>
                                </div>
                            </div>

                            {/* Promo Code */}
                            <div className="flex gap-2 mt-6">
                                <Input
                                    placeholder="Add promo code"
                                    value={promoCode}
                                    onChange={(e) => setPromoCode(e.target.value)}
                                    className="flex-1"
                                />
                                <Button variant="outline" onClick={applyPromoCode}>
                                    Apply
                                </Button>
                            </div>

                            <Link href="/checkout" className="block mt-6">
                                <Button className="w-full rounded-full" size="lg">
                                    Go to Checkout →
                                </Button>
                            </Link>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
