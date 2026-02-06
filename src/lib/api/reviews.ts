"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { createUntypedClient } from "@/lib/supabase/untyped-server";
import type { Review } from "@/types";

export interface ReviewWithUser extends Review {
    user: {
        name: string | null;
    };
}

export async function getProductReviews(productId: string): Promise<ReviewWithUser[]> {
    const supabase = await createClient();

    const { data, error } = await supabase
        .from("reviews")
        .select(`
            *,
            user:users(name)
        `)
        .eq("product_id", productId)
        .order("created_at", { ascending: false });

    if (error) {
        console.error("Error fetching reviews:", error);
        return [];
    }

    return (data as ReviewWithUser[]) || [];
}

export async function createReview(
    productId: string,
    rating: number,
    content: string
): Promise<{ error?: string; success?: boolean }> {
    const supabase = await createUntypedClient();

    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        return { error: "You must be logged in to write a review" };
    }

    // Check if user already reviewed this product
    const { data: existingReview } = await supabase
        .from("reviews")
        .select("id")
        .eq("product_id", productId)
        .eq("user_id", user.id)
        .single();

    if (existingReview) {
        return { error: "You have already reviewed this product" };
    }

    const { error } = await supabase
        .from("reviews")
        .insert({
            product_id: productId,
            user_id: user.id,
            rating,
            content,
        });

    if (error) {
        console.error("Error creating review:", error);
        return { error: error.message };
    }

    revalidatePath(`/products`);
    return { success: true };
}

export async function deleteReview(reviewId: string): Promise<{ error?: string; success?: boolean }> {
    const supabase = await createUntypedClient();

    const { error } = await supabase
        .from("reviews")
        .delete()
        .eq("id", reviewId);

    if (error) {
        console.error("Error deleting review:", error);
        return { error: error.message };
    }

    revalidatePath(`/products`);
    return { success: true };
}
