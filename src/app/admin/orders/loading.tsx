import { Skeleton } from "@/components/ui/skeleton";

export default function AdminOrdersLoading() {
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
                <div className="flex items-center gap-4 mb-8">
                    <Skeleton className="h-5 w-5" />
                    <Skeleton className="h-10 w-32" />
                </div>

                {/* Filters Skeleton */}
                <div className="bg-background rounded-xl p-4 mb-6 flex gap-4">
                    <Skeleton className="flex-1 h-10" />
                    <Skeleton className="w-[180px] h-10" />
                </div>

                {/* Table Skeleton */}
                <div className="bg-background rounded-xl overflow-hidden">
                    <div className="bg-muted/50 p-4 flex gap-4">
                        {["Order ID", "Customer", "Date", "Total", "Payment", "Status", "Actions"].map((_, i) => (
                            <Skeleton key={i} className="h-4 w-20" />
                        ))}
                    </div>
                    <div className="divide-y">
                        {[...Array(5)].map((_, i) => (
                            <div key={i} className="p-4 flex gap-4 items-center">
                                <Skeleton className="h-4 w-20" />
                                <div className="space-y-1">
                                    <Skeleton className="h-4 w-32" />
                                    <Skeleton className="h-3 w-40" />
                                </div>
                                <Skeleton className="h-4 w-28" />
                                <Skeleton className="h-5 w-24" />
                                <Skeleton className="h-5 w-16" />
                                <Skeleton className="h-6 w-20 rounded-full" />
                                <Skeleton className="h-9 w-[130px]" />
                            </div>
                        ))}
                    </div>
                </div>
            </main>
        </div>
    );
}
