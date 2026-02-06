"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { createUntypedClient } from "@/lib/supabase/untyped-server";
import type { User } from "@/types";

export async function getUserProfile(): Promise<User | null> {
    const supabase = await createClient();

    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        return null;
    }

    const { data, error } = await supabase
        .from("users")
        .select("*")
        .eq("id", user.id)
        .single();

    if (error) {
        console.error("Error fetching user profile:", error);
        return null;
    }

    return data as User;
}

export async function updateUserProfile(
    updates: Partial<Pick<User, "name" | "phone" | "address">>
): Promise<{ error?: string; success?: boolean }> {
    const supabase = await createUntypedClient();

    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        return { error: "Not authenticated" };
    }

    const { error } = await supabase
        .from("users")
        .update(updates)
        .eq("id", user.id);

    if (error) {
        return { error: error.message };
    }

    revalidatePath("/account");
    return { success: true };
}

// Admin functions
export async function getAllUsers(): Promise<User[]> {
    const supabase = await createClient();

    const { data, error } = await supabase
        .from("users")
        .select("*")
        .order("created_at", { ascending: false });

    if (error) {
        console.error("Error fetching users:", error);
        return [];
    }

    return (data as User[]) || [];
}

export async function getUserCount(): Promise<number> {
    const supabase = await createClient();

    const { count, error } = await supabase
        .from("users")
        .select("*", { count: "exact", head: true });

    if (error) {
        console.error("Error counting users:", error);
        return 0;
    }

    return count || 0;
}
