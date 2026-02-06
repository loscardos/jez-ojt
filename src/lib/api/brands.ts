import { createClient } from "@/lib/supabase/server";
import type { Brand } from "@/types";

export async function getBrands(): Promise<Brand[]> {
    const supabase = await createClient();

    const { data, error } = await supabase
        .from("brands")
        .select("*")
        .order("name");

    if (error) {
        console.error("Error fetching brands:", error);
        return [];
    }

    return data || [];
}

export async function getBrandById(id: string): Promise<Brand | null> {
    const supabase = await createClient();

    const { data, error } = await supabase
        .from("brands")
        .select("*")
        .eq("id", id)
        .single();

    if (error) {
        console.error("Error fetching brand:", error);
        return null;
    }

    return data;
}
