import { Skeleton } from "@/components/ui/skeleton";

export default function AdminProductsLoading() {
    return (
        <div className="min-h-screen bg-muted/30">
            {/* Header Skeleton */}
            <header className="bg-background border-b">
                <div className="container mx-auto px-4 py-4 flex justify-between items-center">
                    <Skeleton className="h-6 w-40" />
                    <div className="flex gap-6">
                        {[...Array(4)].map((_, i) => (
                            <Skeleton key={i} className="h-4 w-20" />
                        ))}
                    </div>
                </div>
            </header>

            <main className="container mx-auto px-4 py-8">
                <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-4">
                        <Skeleton className="h-5 w-5" />
                        <Skeleton className="h-10 w-32" />
                    </div>
                    <Skeleton className="h-10 w-32" />
                </div>

                {/* Search Skeleton */}
                <div className="bg-background rounded-xl p-4 mb-6">
                    <Skeleton className="h-10 w-80" />
                </div>

                {/* Table Skeleton */}
                <div className="bg-background rounded-xl overflow-hidden">
                    <div className="bg-muted/50 p-4 flex gap-4">
                        {["Product", "Category", "Brand", "Price", "Rating", "Actions"].map((_, i) => (
                            <Skeleton key={i} className="h-4 w-20" />
                        ))}
                    </div>
                    <div className="divide-y">
                        {[...Array(8)].map((_, i) => (
                            <div key={i} className="p-4 flex gap-4 items-center">
                                <div className="flex items-center gap-3">
                                    <Skeleton className="w-12 h-12 rounded-lg" />
                                    <div className="space-y-1">
                                        <Skeleton className="h-4 w-40" />
                                        <Skeleton className="h-3 w-24" />
                                    </div>
                                </div>
                                <Skeleton className="h-4 w-20" />
                                <Skeleton className="h-4 w-20" />
                                <Skeleton className="h-5 w-24" />
                                <Skeleton className="h-4 w-20" />
                                <div className="flex gap-2">
                                    <Skeleton className="h-8 w-8" />
                                    <Skeleton className="h-8 w-8" />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </main>
        </div>
    );
}
