import { createClient } from "@/lib/supabase/server";
import type { Product, ProductWithDetails } from "@/types";

export interface ProductFilters {
    categorySlug?: string;
    brandId?: string;
    minPrice?: number;
    maxPrice?: number;
    sortBy?: "popular" | "newest" | "price-low" | "price-high";
    limit?: number;
    offset?: number;
}

export async function getProducts(filters?: ProductFilters): Promise<Product[]> {
    const supabase = await createClient();

    let query = supabase
        .from("products")
        .select(`
            *,
            category:categories(*),
            brand:brands(*)
        `);

    if (filters?.categorySlug) {
        const { data: category } = await supabase
            .from("categories")
            .select("id")
            .eq("slug", filters.categorySlug)
            .single();

        const categoryData = category as { id: string } | null;
        if (categoryData) {
            query = query.eq("category_id", categoryData.id);
        }
    }

    if (filters?.brandId) {
        query = query.eq("brand_id", filters.brandId);
    }

    if (filters?.minPrice) {
        query = query.gte("price", filters.minPrice);
    }

    if (filters?.maxPrice) {
        query = query.lte("price", filters.maxPrice);
    }

    // Sorting
    switch (filters?.sortBy) {
        case "newest":
            query = query.order("created_at", { ascending: false });
            break;
        case "price-low":
            query = query.order("price", { ascending: true });
            break;
        case "price-high":
            query = query.order("price", { ascending: false });
            break;
        case "popular":
        default:
            query = query.order("review_count", { ascending: false });
            break;
    }

    if (filters?.limit) {
        query = query.limit(filters.limit);
    }

    if (filters?.offset) {
        query = query.range(filters.offset, filters.offset + (filters.limit || 10) - 1);
    }

    const { data, error } = await query;

    if (error) {
        console.error("Error fetching products:", error);
        return [];
    }

    return (data as Product[]) || [];
}

export async function getProductBySlug(slug: string): Promise<ProductWithDetails | null> {
    const supabase = await createClient();

    const { data, error } = await supabase
        .from("products")
        .select(`
            *,
            category:categories(*),
            brand:brands(*),
            variants:product_variants(*)
        `)
        .eq("slug", slug)
        .single();

    if (error) {
        console.error("Error fetching product:", error);
        return null;
    }

    return data as ProductWithDetails;
}

export async function getNewArrivals(limit: number = 4): Promise<Product[]> {
    const supabase = await createClient();

    const { data, error } = await supabase
        .from("products")
        .select(`
            *,
            category:categories(*),
            brand:brands(*)
        `)
        .eq("is_new_arrival", true)
        .order("created_at", { ascending: false })
        .limit(limit);

    if (error) {
        console.error("Error fetching new arrivals:", error);
        return [];
    }

    return (data as Product[]) || [];
}

export async function getTopSelling(limit: number = 4): Promise<Product[]> {
    const supabase = await createClient();

    const { data, error } = await supabase
        .from("products")
        .select(`
            *,
            category:categories(*),
            brand:brands(*)
        `)
        .eq("is_top_selling", true)
        .order("review_count", { ascending: false })
        .limit(limit);

    if (error) {
        console.error("Error fetching top selling:", error);
        return [];
    }

    return (data as Product[]) || [];
}

export async function getRelatedProducts(productId: string, categoryId: string | null, limit: number = 4): Promise<Product[]> {
    const supabase = await createClient();

    let query = supabase
        .from("products")
        .select(`
            *,
            category:categories(*),
            brand:brands(*)
        `)
        .neq("id", productId)
        .limit(limit);

    if (categoryId) {
        query = query.eq("category_id", categoryId);
    }

    const { data, error } = await query;

    if (error) {
        console.error("Error fetching related products:", error);
        return [];
    }

    return (data as Product[]) || [];
}
