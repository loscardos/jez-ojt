import Link from "next/link";
import { ArrowLeft, Search, Filter } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { createClient } from "@/lib/supabase/server";
import { getUserProfile } from "@/lib/api/user";
import { redirect } from "next/navigation";
import { OrderStatusForm } from "./order-status-form";

interface AdminOrdersPageProps {
    searchParams: Promise<{ status?: string; search?: string }>;
}

export default async function AdminOrdersPage({ searchParams }: AdminOrdersPageProps) {
    const profile = await getUserProfile();

    if (!profile || profile.role !== "admin") {
        redirect("/login");
    }

    const params = await searchParams;
    const supabase = await createClient();

    let query = supabase
        .from("orders")
        .select(`
            *,
            user:users(name, email)
        `)
        .order("created_at", { ascending: false });

    if (params.status && params.status !== "all") {
        query = query.eq("status", params.status);
    }

    const { data: orders } = await query;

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
            month: "short",
            day: "numeric",
            hour: "2-digit",
            minute: "2-digit",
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
            case "paid":
                return "bg-emerald-100 text-emerald-700";
            default:
                return "bg-gray-100 text-gray-700";
        }
    };

    return (
        <div className="min-h-screen bg-muted/30">
            {/* Header */}
            <header className="bg-background border-b">
                <div className="container mx-auto px-4 py-4 flex justify-between items-center">
                    <div>
                        <Link href="/admin" className="text-xl font-bold">
                            SNEAKERZONE Admin
                        </Link>
                    </div>
                    <nav className="flex items-center gap-6">
                        <Link href="/admin" className="text-sm text-muted-foreground hover:text-foreground">
                            Dashboard
                        </Link>
                        <Link href="/admin/products" className="text-sm text-muted-foreground hover:text-foreground">
                            Products
                        </Link>
                        <Link href="/admin/orders" className="text-sm font-medium">
                            Orders
                        </Link>
                        <Link href="/" className="text-sm text-muted-foreground hover:text-foreground">
                            View Store
                        </Link>
                    </nav>
                </div>
            </header>

            <main className="container mx-auto px-4 py-8">
                <div className="flex items-center gap-4 mb-8">
                    <Link href="/admin" className="text-muted-foreground hover:text-foreground">
                        <ArrowLeft className="h-5 w-5" />
                    </Link>
                    <h1 className="text-3xl font-bold">Orders</h1>
                </div>

                {/* Filters */}
                <div className="bg-background rounded-xl p-4 mb-6 flex flex-wrap gap-4">
                    <form className="flex-1 min-w-[200px]">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <Input
                                name="search"
                                placeholder="Search by order ID or customer..."
                                defaultValue={params.search}
                                className="pl-9"
                            />
                        </div>
                    </form>

                    <form>
                        <Select name="status" defaultValue={params.status || "all"}>
                            <SelectTrigger className="w-[180px]">
                                <Filter className="h-4 w-4 mr-2" />
                                <SelectValue placeholder="Filter by status" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">All Status</SelectItem>
                                <SelectItem value="pending">Pending</SelectItem>
                                <SelectItem value="paid">Paid</SelectItem>
                                <SelectItem value="processing">Processing</SelectItem>
                                <SelectItem value="shipped">Shipped</SelectItem>
                                <SelectItem value="delivered">Delivered</SelectItem>
                                <SelectItem value="cancelled">Cancelled</SelectItem>
                            </SelectContent>
                        </Select>
                    </form>
                </div>

                {/* Orders Table */}
                <div className="bg-background rounded-xl shadow-sm overflow-hidden">
                    {!orders || orders.length === 0 ? (
                        <div className="p-8 text-center text-muted-foreground">
                            No orders found
                        </div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead className="bg-muted/50">
                                    <tr>
                                        <th className="text-left p-4 font-medium">Order ID</th>
                                        <th className="text-left p-4 font-medium">Customer</th>
                                        <th className="text-left p-4 font-medium">Date</th>
                                        <th className="text-left p-4 font-medium">Total</th>
                                        <th className="text-left p-4 font-medium">Payment</th>
                                        <th className="text-left p-4 font-medium">Status</th>
                                        <th className="text-left p-4 font-medium">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y">
                                    {orders.map((order: any) => (
                                        <tr key={order.id} className="hover:bg-muted/30">
                                            <td className="p-4">
                                                <span className="font-mono text-sm">
                                                    #{order.id.slice(0, 8)}
                                                </span>
                                            </td>
                                            <td className="p-4">
                                                <p className="font-medium">{order.user?.name || "Guest"}</p>
                                                <p className="text-sm text-muted-foreground">
                                                    {order.user?.email}
                                                </p>
                                            </td>
                                            <td className="p-4 text-sm">
                                                {formatDate(order.created_at)}
                                            </td>
                                            <td className="p-4 font-medium">
                                                {formatPrice(order.total)}
                                            </td>
                                            <td className="p-4">
                                                <span className={`px-2 py-1 rounded text-xs capitalize ${order.payment_status === "paid"
                                                        ? "bg-green-100 text-green-700"
                                                        : "bg-yellow-100 text-yellow-700"
                                                    }`}>
                                                    {order.payment_status}
                                                </span>
                                            </td>
                                            <td className="p-4">
                                                <span className={`px-3 py-1 rounded-full text-sm capitalize ${getStatusColor(order.status)}`}>
                                                    {order.status}
                                                </span>
                                            </td>
                                            <td className="p-4">
                                                <OrderStatusForm orderId={order.id} currentStatus={order.status} />
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}
