"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { getCartItemCount } from "@/lib/api/cart";
import { useAuth } from "@/components/providers/auth-context";

interface CartContextType {
    itemCount: number;
    refreshCart: () => Promise<void>;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
    const { user } = useAuth();
    const [itemCount, setItemCount] = useState(0);

    const refreshCart = async () => {
        if (!user) {
            setItemCount(0);
            return;
        }
        try {
            const count = await getCartItemCount();
            setItemCount(count);
        } catch (error) {
            console.error("Failed to fetch cart count:", error);
        }
    };

    useEffect(() => {
        refreshCart();
    }, [user]);

    return (
        <CartContext.Provider value={{ itemCount, refreshCart }}>
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    const context = useContext(CartContext);
    if (context === undefined) {
        throw new Error("useCart must be used within a CartProvider");
    }
    return context;
}
