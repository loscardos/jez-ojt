"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/components/providers/auth-context";
import { getUserOrders } from "@/lib/api/orders";
import type { Order } from "@/types";
import { OrdersLoading } from "./loading";

export default function OrdersPage() {
    const { user, isLoading: authLoading } = useAuth();
    const [orders, setOrders] = useState<Order[]>([]);
    const [isLoadingOrders, setIsLoadingOrders] = useState(true);

    useEffect(() => {
        async function fetchOrders() {
            if (!user) return;
            const data = await getUserOrders();
            setOrders(data);
            setIsLoadingOrders(false);
        }
        if (user) {
            fetchOrders();
        } else if (!authLoading) {
            setIsLoadingOrders(false);
        }
    }, [user, authLoading]);

    const formatPrice = (price: number) => {
        return new Intl.NumberFormat("id-ID", {
            style: "currency",
            currency: "IDR",
            minimumFractionDigits: 0,
        }).format(price);
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
        });
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case "delivered":
                return "bg-green-100 text-green-700";
            case "shipped":
                return "bg-blue-100 text-blue-700";
            case "processing":
                return "bg-yellow-100 text-yellow-700";
            case "cancelled":
                return "bg-red-100 text-red-700";
            default:
                return "bg-gray-100 text-gray-700";
        }
    };

    if (authLoading) {
        return (
            <div className="space-y-4">
                <div className="h-10 w-48 mb-8 bg-muted animate-pulse rounded" />
                <OrdersLoading />
            </div>
        );
    }

    if (!user) {
        // Layout or middleware should handle redirect, but safe fallback
        return null;
    }

    return (
        <div className="space-y-4">
            <h1 className="text-3xl font-bold mb-8">Order History</h1>

            {isLoadingOrders ? (
                <OrdersLoading />
            ) : orders.length === 0 ? (
                <div className="text-center py-16 border rounded-xl bg-card">
                    <p className="text-muted-foreground mb-4">No orders yet</p>
                    <Link href="/products">
                        <Button>Start Shopping</Button>
                    </Link>
                </div>
            ) : (
                <div className="space-y-4">
                    {orders.map((order) => (
                        <div key={order.id} className="border rounded-xl p-6 bg-card">
                            <div className="flex flex-wrap justify-between items-start gap-4 mb-4">
                                <div>
                                    <p className="text-sm text-muted-foreground">Order ID</p>
                                    <p className="font-mono text-sm">{order.id.slice(0, 8)}...</p>
                                </div>
                                <div>
                                    <p className="text-sm text-muted-foreground">Date</p>
                                    <p>{formatDate(order.created_at)}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-muted-foreground">Total</p>
                                    <p className="font-bold">{formatPrice(order.total)}</p>
                                </div>
                                <div>
                                    <span className={`px-3 py-1 rounded-full text-sm capitalize ${getStatusColor(order.status)}`}>
                                        {order.status}
                                    </span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
