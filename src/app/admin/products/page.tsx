import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Plus, Search, Edit2, Trash2 } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { createClient } from "@/lib/supabase/server";
import { getUserProfile } from "@/lib/api/user";
import { redirect } from "next/navigation";

export default async function AdminProductsPage() {
    const profile = await getUserProfile();

    if (!profile || profile.role !== "admin") {
        redirect("/login");
    }

    const supabase = await createClient();

    const { data: products } = await supabase
        .from("products")
        .select(`
            *,
            category:categories(name),
            brand:brands(name)
        `)
        .order("created_at", { ascending: false });

    const formatPrice = (price: number) => {
        return new Intl.NumberFormat("id-ID", {
            style: "currency",
            currency: "IDR",
            minimumFractionDigits: 0,
        }).format(price);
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
                        <Link href="/admin/products" className="text-sm font-medium">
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
                <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-4">
                        <Link href="/admin" className="text-muted-foreground hover:text-foreground">
                            <ArrowLeft className="h-5 w-5" />
                        </Link>
                        <h1 className="text-3xl font-bold">Products</h1>
                    </div>
                    <Button>
                        <Plus className="h-4 w-4 mr-2" />
                        Add Product
                    </Button>
                </div>

                {/* Search */}
                <div className="bg-background rounded-xl p-4 mb-6">
                    <div className="relative max-w-md">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                            placeholder="Search products..."
                            className="pl-9"
                        />
                    </div>
                </div>

                {/* Products Table */}
                <div className="bg-background rounded-xl shadow-sm overflow-hidden">
                    {!products || products.length === 0 ? (
                        <div className="p-8 text-center text-muted-foreground">
                            No products found
                        </div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead className="bg-muted/50">
                                    <tr>
                                        <th className="text-left p-4 font-medium">Product</th>
                                        <th className="text-left p-4 font-medium">Category</th>
                                        <th className="text-left p-4 font-medium">Brand</th>
                                        <th className="text-left p-4 font-medium">Price</th>
                                        <th className="text-left p-4 font-medium">Rating</th>
                                        <th className="text-left p-4 font-medium">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y">
                                    {products.map((product: any) => (
                                        <tr key={product.id} className="hover:bg-muted/30">
                                            <td className="p-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-12 h-12 bg-muted rounded-lg overflow-hidden shrink-0">
                                                        {product.images?.[0] ? (
                                                            <Image
                                                                src={product.images[0]}
                                                                alt={product.name}
                                                                width={48}
                                                                height={48}
                                                                className="object-cover w-full h-full"
                                                            />
                                                        ) : (
                                                            <div className="w-full h-full flex items-center justify-center text-xs text-muted-foreground">
                                                                No img
                                                            </div>
                                                        )}
                                                    </div>
                                                    <div>
                                                        <p className="font-medium">{product.name}</p>
                                                        <p className="text-sm text-muted-foreground">
                                                            {product.slug}
                                                        </p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="p-4">
                                                {product.category?.name || "-"}
                                            </td>
                                            <td className="p-4">
                                                {product.brand?.name || "-"}
                                            </td>
                                            <td className="p-4 font-medium">
                                                {formatPrice(product.price)}
                                                {product.original_price && (
                                                    <span className="text-sm text-muted-foreground line-through ml-2">
                                                        {formatPrice(product.original_price)}
                                                    </span>
                                                )}
                                            </td>
                                            <td className="p-4">
                                                <span className="text-sm">
                                                    ⭐ {product.avg_rating.toFixed(1)} ({product.review_count})
                                                </span>
                                            </td>
                                            <td className="p-4">
                                                <div className="flex gap-2">
                                                    <Button variant="ghost" size="icon">
                                                        <Edit2 className="h-4 w-4" />
                                                    </Button>
                                                    <Button variant="ghost" size="icon" className="text-destructive">
                                                        <Trash2 className="h-4 w-4" />
                                                    </Button>
                                                </div>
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
