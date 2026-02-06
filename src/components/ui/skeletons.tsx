import { Skeleton } from "@/components/ui/skeleton";

export function ProductCardSkeleton() {
    return (
        <div className="group">
            <div className="relative aspect-square overflow-hidden rounded-xl bg-muted">
                <Skeleton className="w-full h-full" />
            </div>
            <div className="mt-3 space-y-2">
                <Skeleton className="h-4 w-3/4" />
                <div className="flex items-center gap-1">
                    <Skeleton className="h-3 w-16" />
                </div>
                <Skeleton className="h-5 w-24" />
            </div>
        </div>
    );
}

export function ProductGridSkeleton({ count = 8 }: { count?: number }) {
    return (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {[...Array(count)].map((_, i) => (
                <ProductCardSkeleton key={i} />
            ))}
        </div>
    );
}

export function ProductDetailSkeleton() {
    return (
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
            <div className="space-y-4">
                <Skeleton className="aspect-square rounded-xl" />
                <div className="flex gap-2">
                    {[...Array(4)].map((_, i) => (
                        <Skeleton key={i} className="w-20 h-20 rounded-lg" />
                    ))}
                </div>
            </div>
            <div className="space-y-6">
                <Skeleton className="h-4 w-20" />
                <Skeleton className="h-8 w-3/4" />
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-8 w-40" />
                <Skeleton className="h-20 w-full" />
                <div className="space-y-3">
                    <Skeleton className="h-4 w-16" />
                    <div className="flex gap-2">
                        {[...Array(4)].map((_, i) => (
                            <Skeleton key={i} className="w-10 h-10 rounded-full" />
                        ))}
                    </div>
                </div>
                <div className="space-y-3">
                    <Skeleton className="h-4 w-16" />
                    <div className="flex gap-2">
                        {[...Array(6)].map((_, i) => (
                            <Skeleton key={i} className="w-12 h-10 rounded-lg" />
                        ))}
                    </div>
                </div>
                <Skeleton className="h-12 w-full rounded-full" />
            </div>
        </div>
    );
}

export function CartItemSkeleton() {
    return (
        <div className="flex gap-4 p-4 border rounded-xl">
            <Skeleton className="w-24 h-24 rounded-lg shrink-0" />
            <div className="flex-1 space-y-2">
                <Skeleton className="h-5 w-3/4" />
                <Skeleton className="h-3 w-20" />
                <Skeleton className="h-3 w-16" />
                <div className="flex justify-between items-center pt-2">
                    <Skeleton className="h-5 w-24" />
                    <Skeleton className="h-8 w-24 rounded-full" />
                </div>
            </div>
        </div>
    );
}

export function OrderSkeleton() {
    return (
        <div className="border rounded-xl p-6">
            <div className="flex flex-wrap justify-between items-start gap-4">
                <div className="space-y-1">
                    <Skeleton className="h-3 w-16" />
                    <Skeleton className="h-4 w-24" />
                </div>
                <div className="space-y-1">
                    <Skeleton className="h-3 w-16" />
                    <Skeleton className="h-4 w-32" />
                </div>
                <div className="space-y-1">
                    <Skeleton className="h-3 w-16" />
                    <Skeleton className="h-5 w-28" />
                </div>
                <Skeleton className="h-6 w-20 rounded-full" />
            </div>
        </div>
    );
}

export function HomeSkeleton() {
    return (
        <div className="space-y-16">
            {/* Hero Skeleton */}
            <Skeleton className="h-[500px] w-full" />

            {/* Brands Skeleton */}
            <div className="container mx-auto px-4">
                <div className="flex gap-4 overflow-hidden">
                    {[...Array(6)].map((_, i) => (
                        <Skeleton key={i} className="w-24 h-12 shrink-0" />
                    ))}
                </div>
            </div>

            {/* Product Section Skeleton */}
            <div className="container mx-auto px-4 space-y-8">
                <Skeleton className="h-8 w-48 mx-auto" />
                <ProductGridSkeleton count={4} />
            </div>
        </div>
    );
}
