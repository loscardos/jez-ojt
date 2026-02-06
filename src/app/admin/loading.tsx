import { Skeleton } from "@/components/ui/skeleton";

export default function AdminLoading() {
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
                <Skeleton className="h-10 w-48 mb-8" />

                {/* Stats Cards Skeleton */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    {[...Array(4)].map((_, i) => (
                        <div key={i} className="bg-background rounded-xl p-6">
                            <div className="flex items-center justify-between mb-4">
                                <Skeleton className="h-4 w-24" />
                                <Skeleton className="h-5 w-5 rounded" />
                            </div>
                            <Skeleton className="h-8 w-32" />
                        </div>
                    ))}
                </div>

                {/* Recent Orders Skeleton */}
                <div className="bg-background rounded-xl">
                    <div className="p-6 border-b flex justify-between">
                        <Skeleton className="h-6 w-32" />
                        <Skeleton className="h-4 w-20" />
                    </div>
                    <div className="divide-y">
                        {[...Array(5)].map((_, i) => (
                            <div key={i} className="p-6 flex justify-between items-center">
                                <Skeleton className="h-5 w-32" />
                                <Skeleton className="h-4 w-28" />
                                <Skeleton className="h-5 w-24" />
                                <Skeleton className="h-6 w-20 rounded-full" />
                            </div>
                        ))}
                    </div>
                </div>
            </main>
        </div>
    );
}
