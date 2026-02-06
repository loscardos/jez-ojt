export * from "./database";

// UI specific types
export interface NavItem {
    title: string;
    href: string;
    disabled?: boolean;
    external?: boolean;
    icon?: string;
    label?: string;
}

export interface FilterState {
    categories: string[];
    priceRange: [number, number];
    colors: string[];
    sizes: number[];
    sortBy: "popular" | "newest" | "price-low" | "price-high";
}

export interface ShippingAddress {
    name: string;
    phone: string;
    address: string;
    city: string;
    province: string;
    postal_code: string;
}

export interface Testimonial {
    id: string;
    name: string;
    avatar?: string;
    rating: number;
    content: string;
    verified?: boolean;
}
