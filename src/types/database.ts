export type Json =
    | string
    | number
    | boolean
    | null
    | { [key: string]: Json | undefined }
    | Json[];

export interface Database {
    public: {
        Tables: {
            users: {
                Row: {
                    id: string;
                    email: string;
                    name: string | null;
                    phone: string | null;
                    address: string | null;
                    role: "customer" | "admin";
                    created_at: string;
                };
                Insert: {
                    id: string;
                    email: string;
                    name?: string | null;
                    phone?: string | null;
                    address?: string | null;
                    role?: "customer" | "admin";
                    created_at?: string;
                };
                Update: {
                    id?: string;
                    email?: string;
                    name?: string | null;
                    phone?: string | null;
                    address?: string | null;
                    role?: "customer" | "admin";
                    created_at?: string;
                };
            };
            categories: {
                Row: {
                    id: string;
                    name: string;
                    slug: string;
                    image_url: string | null;
                    created_at: string;
                };
                Insert: {
                    id?: string;
                    name: string;
                    slug: string;
                    image_url?: string | null;
                    created_at?: string;
                };
                Update: {
                    id?: string;
                    name?: string;
                    slug?: string;
                    image_url?: string | null;
                    created_at?: string;
                };
            };
            brands: {
                Row: {
                    id: string;
                    name: string;
                    logo_url: string | null;
                    created_at: string;
                };
                Insert: {
                    id?: string;
                    name: string;
                    logo_url?: string | null;
                    created_at?: string;
                };
                Update: {
                    id?: string;
                    name?: string;
                    logo_url?: string | null;
                    created_at?: string;
                };
            };
            products: {
                Row: {
                    id: string;
                    name: string;
                    slug: string;
                    description: string | null;
                    price: number;
                    original_price: number | null;
                    discount_percentage: number | null;
                    category_id: string | null;
                    brand_id: string | null;
                    images: string[];
                    avg_rating: number;
                    review_count: number;
                    is_new_arrival: boolean;
                    is_top_selling: boolean;
                    created_at: string;
                };
                Insert: {
                    id?: string;
                    name: string;
                    slug: string;
                    description?: string | null;
                    price: number;
                    original_price?: number | null;
                    discount_percentage?: number | null;
                    category_id?: string | null;
                    brand_id?: string | null;
                    images?: string[];
                    avg_rating?: number;
                    review_count?: number;
                    is_new_arrival?: boolean;
                    is_top_selling?: boolean;
                    created_at?: string;
                };
                Update: {
                    id?: string;
                    name?: string;
                    slug?: string;
                    description?: string | null;
                    price?: number;
                    original_price?: number | null;
                    discount_percentage?: number | null;
                    category_id?: string | null;
                    brand_id?: string | null;
                    images?: string[];
                    avg_rating?: number;
                    review_count?: number;
                    is_new_arrival?: boolean;
                    is_top_selling?: boolean;
                    created_at?: string;
                };
            };
            product_variants: {
                Row: {
                    id: string;
                    product_id: string;
                    color: string;
                    color_hex: string;
                    size: number;
                    stock: number;
                    created_at: string;
                };
                Insert: {
                    id?: string;
                    product_id: string;
                    color: string;
                    color_hex: string;
                    size: number;
                    stock?: number;
                    created_at?: string;
                };
                Update: {
                    id?: string;
                    product_id?: string;
                    color?: string;
                    color_hex?: string;
                    size?: number;
                    stock?: number;
                    created_at?: string;
                };
            };
            reviews: {
                Row: {
                    id: string;
                    product_id: string;
                    user_id: string;
                    rating: number;
                    content: string | null;
                    created_at: string;
                };
                Insert: {
                    id?: string;
                    product_id: string;
                    user_id: string;
                    rating: number;
                    content?: string | null;
                    created_at?: string;
                };
                Update: {
                    id?: string;
                    product_id?: string;
                    user_id?: string;
                    rating?: number;
                    content?: string | null;
                    created_at?: string;
                };
            };
            cart_items: {
                Row: {
                    id: string;
                    user_id: string;
                    product_id: string;
                    variant_id: string;
                    quantity: number;
                    created_at: string;
                };
                Insert: {
                    id?: string;
                    user_id: string;
                    product_id: string;
                    variant_id: string;
                    quantity?: number;
                    created_at?: string;
                };
                Update: {
                    id?: string;
                    user_id?: string;
                    product_id?: string;
                    variant_id?: string;
                    quantity?: number;
                    created_at?: string;
                };
            };
            orders: {
                Row: {
                    id: string;
                    user_id: string;
                    status: "pending" | "paid" | "processing" | "shipped" | "delivered" | "cancelled";
                    subtotal: number;
                    discount: number;
                    delivery_fee: number;
                    total: number;
                    promo_code: string | null;
                    xendit_invoice_id: string | null;
                    payment_status: "pending" | "paid" | "expired" | "failed";
                    shipping_address: Json;
                    created_at: string;
                };
                Insert: {
                    id?: string;
                    user_id: string;
                    status?: "pending" | "paid" | "processing" | "shipped" | "delivered" | "cancelled";
                    subtotal: number;
                    discount?: number;
                    delivery_fee?: number;
                    total: number;
                    promo_code?: string | null;
                    xendit_invoice_id?: string | null;
                    payment_status?: "pending" | "paid" | "expired" | "failed";
                    shipping_address: Json;
                    created_at?: string;
                };
                Update: {
                    id?: string;
                    user_id?: string;
                    status?: "pending" | "paid" | "processing" | "shipped" | "delivered" | "cancelled";
                    subtotal?: number;
                    discount?: number;
                    delivery_fee?: number;
                    total?: number;
                    promo_code?: string | null;
                    xendit_invoice_id?: string | null;
                    payment_status?: "pending" | "paid" | "expired" | "failed";
                    shipping_address?: Json;
                    created_at?: string;
                };
            };
            order_items: {
                Row: {
                    id: string;
                    order_id: string;
                    product_id: string;
                    variant_id: string;
                    quantity: number;
                    price: number;
                    created_at: string;
                };
                Insert: {
                    id?: string;
                    order_id: string;
                    product_id: string;
                    variant_id: string;
                    quantity: number;
                    price: number;
                    created_at?: string;
                };
                Update: {
                    id?: string;
                    order_id?: string;
                    product_id?: string;
                    variant_id?: string;
                    quantity?: number;
                    price?: number;
                    created_at?: string;
                };
            };
        };
        Views: {
            [_ in never]: never;
        };
        Functions: {
            [_ in never]: never;
        };
        Enums: {
            [_ in never]: never;
        };
    };
}

// Helper types
export type Tables<T extends keyof Database["public"]["Tables"]> =
    Database["public"]["Tables"][T]["Row"];
export type InsertTables<T extends keyof Database["public"]["Tables"]> =
    Database["public"]["Tables"][T]["Insert"];
export type UpdateTables<T extends keyof Database["public"]["Tables"]> =
    Database["public"]["Tables"][T]["Update"];

// Common types
export type User = Tables<"users">;
export type Category = Tables<"categories">;
export type Brand = Tables<"brands">;
export type Product = Tables<"products">;
export type ProductVariant = Tables<"product_variants">;
export type Review = Tables<"reviews">;
export type CartItem = Tables<"cart_items">;
export type Order = Tables<"orders">;
export type OrderItem = Tables<"order_items">;

// Extended types with relations
export type ProductWithDetails = Product & {
    category: Category | null;
    brand: Brand | null;
    variants: ProductVariant[];
};

export type CartItemWithProduct = CartItem & {
    product: Product;
    variant: ProductVariant;
};

export type OrderWithItems = Order & {
    items: (OrderItem & {
        product: Product;
        variant: ProductVariant;
    })[];
};
