import { Skeleton } from "@/components/ui/skeleton";

export default function HomeLoading() {
    return (
        <div className="min-h-screen bg-background">
            {/* Hero Skeleton */}
            <div className="relative h-[500px] md:h-[600px] lg:h-[700px]">
                <Skeleton className="absolute inset-0" />
            </div>

            {/* Brands Skeleton */}
            <div className="py-8 bg-muted/30">
                <div className="container mx-auto px-4">
                    <div className="flex justify-center gap-6 overflow-hidden">
                        {[...Array(6)].map((_, i) => (
                            <Skeleton key={i} className="w-24 h-12 shrink-0" />
                        ))}
                    </div>
                </div>
            </div>

            {/* New Arrivals Section Skeleton */}
            <section className="py-16">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-10">
                        <Skeleton className="h-8 w-48 mx-auto mb-4" />
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
                        {[...Array(4)].map((_, i) => (
                            <div key={i} className="space-y-3">
                                <Skeleton className="aspect-square rounded-xl" />
                                <Skeleton className="h-4 w-3/4" />
                                <Skeleton className="h-3 w-16" />
                                <Skeleton className="h-5 w-24" />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Top Selling Section Skeleton */}
            <section className="py-16 bg-muted/30">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-10">
                        <Skeleton className="h-8 w-48 mx-auto mb-4" />
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
                        {[...Array(4)].map((_, i) => (
                            <div key={i} className="space-y-3">
                                <Skeleton className="aspect-square rounded-xl" />
                                <Skeleton className="h-4 w-3/4" />
                                <Skeleton className="h-3 w-16" />
                                <Skeleton className="h-5 w-24" />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Categories Section Skeleton */}
            <section className="py-16">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-10">
                        <Skeleton className="h-8 w-64 mx-auto mb-4" />
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {[...Array(4)].map((_, i) => (
                            <Skeleton key={i} className="aspect-[4/3] rounded-xl" />
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
