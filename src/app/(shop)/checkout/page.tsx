"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { getCart } from "@/lib/api/cart";
import { createOrder } from "@/lib/api/orders";
import { useAuth } from "@/components/providers/auth-context";
import { toast } from "sonner";
import type { CartItemWithProduct, ShippingAddress } from "@/types";
import { CheckoutLoading } from "./loading";

export default function CheckoutPage() {
    const router = useRouter();
    const { user } = useAuth();
    const [cartItems, setCartItems] = useState<CartItemWithProduct[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [promoCode, setPromoCode] = useState("");
    const [discount, setDiscount] = useState(0);
    const [shippingAddress, setShippingAddress] = useState<ShippingAddress>({
        name: "",
        phone: "",
        address: "",
        city: "",
        province: "",
        postal_code: "",
    });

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

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setShippingAddress((prev) => ({ ...prev, [name]: value }));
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

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        // Validate all fields
        const requiredFields = ["name", "phone", "address", "city", "province", "postal_code"];
        const emptyField = requiredFields.find((field) => !shippingAddress[field as keyof ShippingAddress]);
        if (emptyField) {
            toast.error("Please fill in all required fields");
            return;
        }

        setIsSubmitting(true);

        const result = await createOrder(
            shippingAddress,
            discount > 0 ? promoCode : undefined
        );

        if (result.error) {
            toast.error(result.error);
            setIsSubmitting(false);
            return;
        }

        toast.success("Order placed successfully!");
        router.push(`/account?tab=orders`);
    };

    const subtotal = cartItems.reduce(
        (sum, item) => sum + (item.product?.price || 0) * item.quantity,
        0
    );
    const discountAmount = (subtotal * discount) / 100;
    const deliveryFee = 50000;
    const total = subtotal - discountAmount + deliveryFee;

    useEffect(() => {
        if (!isLoading && !user) {
            router.push("/login?redirect=/checkout");
        }
    }, [user, isLoading, router]);

    if (isLoading) {
        return <CheckoutLoading />;
    }

    if (!user) {
        return null;
    }

    if (cartItems.length === 0) {
        return (
            <div className="container mx-auto px-4 py-16 text-center min-h-[calc(100vh-120px)]">
                <p className="text-muted-foreground mb-4">Your cart is empty</p>
                <Link href="/products">
                    <Button>Continue Shopping</Button>
                </Link>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-8 min-h-[calc(100vh-120px)] pb-20">
            {/* Back Button */}
            <Link
                href="/cart"
                className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-6"
            >
                <ArrowLeft className="h-4 w-4" />
                Back to Cart
            </Link>

            <h1 className="text-3xl font-bold mb-8">Checkout</h1>

            <form onSubmit={handleSubmit}>
                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Shipping Form */}
                    <div className="lg:col-span-2 space-y-6">
                        <div className="border rounded-xl p-6">
                            <h2 className="text-xl font-bold mb-6">Shipping Address</h2>

                            <div className="grid md:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="name">Full Name *</Label>
                                    <Input
                                        id="name"
                                        name="name"
                                        value={shippingAddress.name}
                                        onChange={handleInputChange}
                                        placeholder="John Doe"
                                        required
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="phone">Phone *</Label>
                                    <Input
                                        id="phone"
                                        name="phone"
                                        value={shippingAddress.phone}
                                        onChange={handleInputChange}
                                        placeholder="+62 812 3456 7890"
                                        required
                                    />
                                </div>

                                <div className="space-y-2 md:col-span-2">
                                    <Label htmlFor="address">Full Address *</Label>
                                    <Input
                                        id="address"
                                        name="address"
                                        value={shippingAddress.address}
                                        onChange={handleInputChange}
                                        placeholder="Street, building, apartment"
                                        required
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="city">City *</Label>
                                    <Input
                                        id="city"
                                        name="city"
                                        value={shippingAddress.city}
                                        onChange={handleInputChange}
                                        placeholder="Jakarta Selatan"
                                        required
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="province">Province *</Label>
                                    <Input
                                        id="province"
                                        name="province"
                                        value={shippingAddress.province}
                                        onChange={handleInputChange}
                                        placeholder="DKI Jakarta"
                                        required
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="postal_code">Postal Code *</Label>
                                    <Input
                                        id="postal_code"
                                        name="postal_code"
                                        value={shippingAddress.postal_code}
                                        onChange={handleInputChange}
                                        placeholder="12345"
                                        required
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Order Summary */}
                    <div className="lg:col-span-1">
                        <div className="border rounded-xl p-6 sticky top-24">
                            <h2 className="text-xl font-bold mb-6">Order Summary</h2>

                            {/* Items */}
                            <div className="space-y-4 mb-6">
                                {cartItems.map((item) => (
                                    <div key={item.id} className="flex gap-3">
                                        <div className="w-16 h-16 bg-muted rounded-lg shrink-0 overflow-hidden">
                                            {item.product?.images?.[0] ? (
                                                <Image
                                                    src={item.product.images[0]}
                                                    alt={item.product.name}
                                                    width={64}
                                                    height={64}
                                                    className="object-cover"
                                                />
                                            ) : (
                                                <div className="w-full h-full flex items-center justify-center text-xs text-muted-foreground">
                                                    Image
                                                </div>
                                            )}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className="font-medium text-sm truncate">
                                                {item.product?.name}
                                            </p>
                                            <p className="text-xs text-muted-foreground">
                                                {item.variant?.size} / {item.variant?.color} × {item.quantity}
                                            </p>
                                            <p className="text-sm font-medium mt-1">
                                                {formatPrice((item.product?.price || 0) * item.quantity)}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <Separator className="my-4" />

                            {/* Promo Code */}
                            <div className="flex gap-2 mb-4">
                                <Input
                                    placeholder="Promo code"
                                    value={promoCode}
                                    onChange={(e) => setPromoCode(e.target.value)}
                                    className="flex-1"
                                />
                                <Button type="button" variant="outline" onClick={applyPromoCode}>
                                    Apply
                                </Button>
                            </div>

                            {/* Totals */}
                            <div className="space-y-3">
                                <div className="flex justify-between text-sm">
                                    <span className="text-muted-foreground">Subtotal</span>
                                    <span>{formatPrice(subtotal)}</span>
                                </div>

                                {discount > 0 && (
                                    <div className="flex justify-between text-sm text-destructive">
                                        <span>Discount (-{discount}%)</span>
                                        <span>-{formatPrice(discountAmount)}</span>
                                    </div>
                                )}

                                <div className="flex justify-between text-sm">
                                    <span className="text-muted-foreground">Delivery</span>
                                    <span>{formatPrice(deliveryFee)}</span>
                                </div>

                                <Separator />

                                <div className="flex justify-between font-bold">
                                    <span>Total</span>
                                    <span>{formatPrice(total)}</span>
                                </div>
                            </div>

                            <Button
                                type="submit"
                                className="w-full mt-6 rounded-full"
                                size="lg"
                                disabled={isSubmitting}
                            >
                                {isSubmitting ? (
                                    <>
                                        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                                        Processing...
                                    </>
                                ) : (
                                    "Place Order"
                                )}
                            </Button>

                            <p className="text-xs text-muted-foreground text-center mt-4">
                                By placing this order, you agree to our Terms of Service
                            </p>
                        </div>
                    </div>
                </div>
            </form>
        </div>
    );
}
