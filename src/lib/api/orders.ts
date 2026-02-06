"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { createUntypedClient } from "@/lib/supabase/untyped-server";
import type { Order, OrderWithItems, ShippingAddress } from "@/types";

interface CartItemWithProduct {
    id: string;
    product_id: string;
    variant_id: string;
    quantity: number;
    product?: { price: number };
    variant?: {
        id: string;
        size: string;
        color: string;
    };
}

export async function createOrder(
    shippingAddress: ShippingAddress,
    promoCode?: string
): Promise<{ error?: string; success?: boolean; orderId?: string }> {
    const supabase = await createUntypedClient();

    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        return { error: "You must be logged in to place an order" };
    }

    // Get cart items
    const { data: cartItems, error: cartError } = await supabase
        .from("cart_items")
        .select(`
            *,
            product:products(price),
            variant:product_variants(*)
        `)
        .eq("user_id", user.id);

    const typedCartItems = cartItems as CartItemWithProduct[] | null;

    if (cartError || !typedCartItems || typedCartItems.length === 0) {
        return { error: "Your cart is empty" };
    }

    // Calculate totals
    const subtotal = typedCartItems.reduce(
        (sum, item) => sum + (item.product?.price || 0) * item.quantity,
        0
    );

    let discount = 0;
    if (promoCode?.toLowerCase() === "diskon20") {
        discount = subtotal * 0.2;
    }

    const deliveryFee = 50000;
    const total = subtotal - discount + deliveryFee;

    // Create order
    const { data: order, error: orderError } = await supabase
        .from("orders")
        .insert({
            user_id: user.id,
            status: "pending",
            subtotal,
            discount,
            delivery_fee: deliveryFee,
            total,
            promo_code: promoCode || null,
            payment_status: "pending",
            shipping_address: shippingAddress,
        })
        .select()
        .single();

    if (orderError || !order) {
        return { error: orderError?.message || "Failed to create order" };
    }

    // Create order items
    const orderItems = typedCartItems.map((item) => ({
        order_id: order.id,
        product_id: item.product_id,
        variant_id: item.variant_id,
        quantity: item.quantity,
        price: item.product?.price || 0,
    }));

    const { error: itemsError } = await supabase
        .from("order_items")
        .insert(orderItems);

    if (itemsError) {
        // Rollback order if items fail
        await supabase.from("orders").delete().eq("id", order.id);
        return { error: "Failed to create order items" };
    }

    // Clear cart
    await supabase
        .from("cart_items")
        .delete()
        .eq("user_id", user.id);

    revalidatePath("/cart");
    revalidatePath("/account");

    return { success: true, orderId: order.id };
}

export async function getUserOrders(): Promise<Order[]> {
    const supabase = await createClient();

    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        return [];
    }

    const { data, error } = await supabase
        .from("orders")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });

    if (error) {
        console.error("Error fetching orders:", error);
        return [];
    }

    return (data as Order[]) || [];
}

export async function getOrderById(orderId: string): Promise<OrderWithItems | null> {
    const supabase = await createClient();

    const { data, error } = await supabase
        .from("orders")
        .select(`
            *,
            items:order_items(
                *,
                product:products(*),
                variant:product_variants(*)
            )
        `)
        .eq("id", orderId)
        .single();

    if (error) {
        console.error("Error fetching order:", error);
        return null;
    }

    return data as OrderWithItems;
}

// Admin functions
export async function getAllOrders(): Promise<Order[]> {
    const supabase = await createClient();

    const { data, error } = await supabase
        .from("orders")
        .select(`
            *,
            user:users(name, email)
        `)
        .order("created_at", { ascending: false });

    if (error) {
        console.error("Error fetching all orders:", error);
        return [];
    }

    return (data as Order[]) || [];
}

export async function updateOrderStatus(
    orderId: string,
    status: Order["status"]
): Promise<{ error?: string; success?: boolean }> {
    const supabase = await createUntypedClient();

    const { error } = await supabase
        .from("orders")
        .update({ status })
        .eq("id", orderId);

    if (error) {
        return { error: error.message };
    }

    revalidatePath("/admin/orders");
    return { success: true };
}
