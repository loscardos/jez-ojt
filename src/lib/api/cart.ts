"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { createUntypedClient } from "@/lib/supabase/untyped-server";
import type { CartItemWithProduct } from "@/types";

export async function getCart(): Promise<CartItemWithProduct[]> {
    const supabase = await createClient();

    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        return [];
    }

    const { data, error } = await supabase
        .from("cart_items")
        .select(`
            *,
            product:products(*),
            variant:product_variants(*)
        `)
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });

    if (error) {
        console.error("Error fetching cart:", error);
        return [];
    }

    return (data as CartItemWithProduct[]) || [];
}

export async function addToCart(
    productId: string,
    variantId: string,
    quantity: number = 1
): Promise<{ error?: string; success?: boolean }> {
    const supabase = await createUntypedClient();

    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        return { error: "You must be logged in to add items to cart" };
    }

    // Check if item already exists in cart
    const { data: existingItem } = await supabase
        .from("cart_items")
        .select("id, quantity")
        .eq("user_id", user.id)
        .eq("variant_id", variantId)
        .single();

    if (existingItem) {
        // Update quantity
        const { error } = await supabase
            .from("cart_items")
            .update({ quantity: existingItem.quantity + quantity })
            .eq("id", existingItem.id);

        if (error) {
            return { error: error.message };
        }
    } else {
        // Insert new item
        const { error } = await supabase
            .from("cart_items")
            .insert({
                user_id: user.id,
                product_id: productId,
                variant_id: variantId,
                quantity,
            });

        if (error) {
            return { error: error.message };
        }
    }

    revalidatePath("/cart");
    return { success: true };
}

export async function updateCartItemQuantity(
    itemId: string,
    quantity: number
): Promise<{ error?: string; success?: boolean }> {
    const supabase = await createUntypedClient();

    if (quantity < 1) {
        return removeFromCart(itemId);
    }

    const { error } = await supabase
        .from("cart_items")
        .update({ quantity })
        .eq("id", itemId);

    if (error) {
        return { error: error.message };
    }

    revalidatePath("/cart");
    return { success: true };
}

export async function removeFromCart(itemId: string): Promise<{ error?: string; success?: boolean }> {
    const supabase = await createUntypedClient();

    const { error } = await supabase
        .from("cart_items")
        .delete()
        .eq("id", itemId);

    if (error) {
        return { error: error.message };
    }

    revalidatePath("/cart");
    return { success: true };
}

export async function clearCart(): Promise<{ error?: string; success?: boolean }> {
    const supabase = await createUntypedClient();

    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        return { error: "Not authenticated" };
    }

    const { error } = await supabase
        .from("cart_items")
        .delete()
        .eq("user_id", user.id);

    if (error) {
        return { error: error.message };
    }

    revalidatePath("/cart");
    return { success: true };
}

export async function getCartItemCount(): Promise<number> {
    const supabase = await createUntypedClient();

    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        return 0;
    }

    const { data, error } = await supabase
        .from("cart_items")
        .select("quantity")
        .eq("user_id", user.id);

    if (error || !data) {
        return 0;
    }

    return data.reduce((sum: number, item: { quantity: number }) => sum + item.quantity, 0);
}
