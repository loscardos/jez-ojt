import Link from "next/link";
import {
    Package,
    ShoppingCart,
    Users,
    TrendingUp,
    ArrowRight,
    Clock
} from "lucide-react";

import { createClient } from "@/lib/supabase/server";
import { getUserProfile } from "@/lib/api/user";
import { redirect } from "next/navigation";

async function getAdminStats() {
    const supabase = await createClient();

    // Get total revenue and order count
    const { data: ordersData } = await supabase
        .from("orders")
        .select("total, status") as { data: { total: number; status: string }[] | null };

    const totalRevenue = ordersData?.reduce((sum, order) => sum + order.total, 0) || 0;
    const totalOrders = ordersData?.length || 0;
    const pendingOrders = ordersData?.filter(o => o.status === "pending").length || 0;

    // Get product count
    const { count: productCount } = await supabase
        .from("products")
        .select("*", { count: "exact", head: true });

    // Get customer count
    const { count: customerCount } = await supabase
        .from("users")
        .select("*", { count: "exact", head: true })
        .eq("role", "customer");

    // Get recent orders
    const { data: recentOrders } = await supabase
        .from("orders")
        .select(`
            *,
            user:users(name, email)
        `)
        .order("created_at", { ascending: false })
        .limit(5);

    return {
        totalRevenue,
        totalOrders,
        pendingOrders,
        productCount: productCount || 0,
        customerCount: customerCount || 0,
        recentOrders: recentOrders || [],
    };
}

export default async function AdminDashboardPage() {
    const profile = await getUserProfile();

    if (!profile || profile.role !== "admin") {
        redirect("/login");
    }

    const stats = await getAdminStats();

    const formatPrice = (price: number) => {
        return new Intl.NumberFormat("id-ID", {
            style: "currency",
            currency: "IDR",
            minimumFractionDigits: 0,
        }).format(price);
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString("en-US", {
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
                        <Link href="/admin" className="text-sm font-medium">
                            Dashboard
                        </Link>
                        <Link href="/admin/products" className="text-sm text-muted-foreground hover:text-foreground">
                            Products
                        </Link>
                        <Link href="/admin/orders" className="text-sm text-muted-foreground hover:text-foreground">
                            Orders
                        </Link>
                        <Link href="/" className="text-sm text-muted-foreground hover:text-foreground">
                            View Store
                        </Link>
                    </nav>
                </div>
            </header>

            <main className="container mx-auto px-4 py-8">
                <h1 className="text-3xl font-bold mb-8">Dashboard</h1>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    <div className="bg-background rounded-xl p-6 shadow-sm">
                        <div className="flex items-center justify-between mb-4">
                            <span className="text-muted-foreground">Total Revenue</span>
                            <TrendingUp className="h-5 w-5 text-green-500" />
                        </div>
                        <p className="text-2xl font-bold">{formatPrice(stats.totalRevenue)}</p>
                    </div>

                    <div className="bg-background rounded-xl p-6 shadow-sm">
                        <div className="flex items-center justify-between mb-4">
                            <span className="text-muted-foreground">Total Orders</span>
                            <ShoppingCart className="h-5 w-5 text-blue-500" />
                        </div>
                        <p className="text-2xl font-bold">{stats.totalOrders}</p>
                        <p className="text-sm text-muted-foreground mt-1">
                            {stats.pendingOrders} pending
                        </p>
                    </div>

                    <div className="bg-background rounded-xl p-6 shadow-sm">
                        <div className="flex items-center justify-between mb-4">
                            <span className="text-muted-foreground">Products</span>
                            <Package className="h-5 w-5 text-purple-500" />
                        </div>
                        <p className="text-2xl font-bold">{stats.productCount}</p>
                    </div>

                    <div className="bg-background rounded-xl p-6 shadow-sm">
                        <div className="flex items-center justify-between mb-4">
                            <span className="text-muted-foreground">Customers</span>
                            <Users className="h-5 w-5 text-orange-500" />
                        </div>
                        <p className="text-2xl font-bold">{stats.customerCount}</p>
                    </div>
                </div>

                {/* Recent Orders */}
                <div className="bg-background rounded-xl shadow-sm">
                    <div className="p-6 border-b flex justify-between items-center">
                        <h2 className="text-xl font-bold">Recent Orders</h2>
                        <Link href="/admin/orders" className="text-sm text-primary hover:underline inline-flex items-center gap-1">
                            View All <ArrowRight className="h-4 w-4" />
                        </Link>
                    </div>

                    {stats.recentOrders.length === 0 ? (
                        <div className="p-6 text-center text-muted-foreground">
                            No orders yet
                        </div>
                    ) : (
                        <div className="divide-y">
                            {stats.recentOrders.map((order: any) => (
                                <div key={order.id} className="p-6 flex flex-wrap items-center justify-between gap-4">
                                    <div>
                                        <p className="font-medium">{order.user?.name || order.user?.email || "Guest"}</p>
                                        <p className="text-sm text-muted-foreground font-mono">
                                            #{order.id.slice(0, 8)}
                                        </p>
                                    </div>
                                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                        <Clock className="h-4 w-4" />
                                        {formatDate(order.created_at)}
                                    </div>
                                    <div>
                                        <span className="font-bold">{formatPrice(order.total)}</span>
                                    </div>
                                    <div>
                                        <span className={`px-3 py-1 rounded-full text-sm capitalize ${getStatusColor(order.status)}`}>
                                            {order.status}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}
