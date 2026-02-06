import { ProductDetailSkeleton } from "@/components/ui/skeletons";

export default function ProductDetailLoading() {
    return (
        <div className="container mx-auto px-4 py-8">
            {/* Breadcrumb Skeleton */}
            <div className="flex items-center gap-2 mb-6">
                <div className="h-4 w-12 bg-muted rounded animate-pulse" />
                <span className="text-muted-foreground">/</span>
                <div className="h-4 w-16 bg-muted rounded animate-pulse" />
                <span className="text-muted-foreground">/</span>
                <div className="h-4 w-32 bg-muted rounded animate-pulse" />
            </div>

            <ProductDetailSkeleton />

            {/* Product Tabs Skeleton */}
            <section className="mt-16">
                {/* Centered Tabs List Skeleton */}
                <div className="flex justify-center border-b mb-6 md:mb-8">
                    <div className="flex gap-8">
                        <div className="h-10 w-32 bg-transparent border-b-2 border-transparent" />
                        <div className="h-10 w-32 bg-transparent border-b-2 border-muted animate-pulse" />
                        <div className="h-10 w-24 bg-transparent border-b-2 border-transparent" />
                    </div>
                </div>

                {/* Reviews Header Skeleton */}
                <div className="flex justify-between items-center mb-6">
                    <div className="h-8 w-48 bg-muted rounded animate-pulse" />
                    <div className="flex gap-3">
                        <div className="h-10 w-10 bg-muted rounded-full animate-pulse" />
                        <div className="h-10 w-24 bg-muted rounded-full animate-pulse" />
                        <div className="h-10 w-36 bg-muted rounded-full animate-pulse" />
                    </div>
                </div>

                {/* Content Skeleton - Grid of Cards */}
                <div className="grid md:grid-cols-2 gap-4">
                    {[...Array(4)].map((_, i) => (
                        <div key={i} className="border rounded-2xl p-6 space-y-4">
                            <div className="flex justify-between">
                                <div className="flex gap-1">
                                    {[...Array(5)].map((_, j) => (
                                        <div key={j} className="h-4 w-4 bg-muted rounded-full animate-pulse" />
                                    ))}
                                </div>
                                <div className="h-5 w-5 bg-muted rounded animate-pulse" />
                            </div>

                            <div className="space-y-3">
                                <div className="flex items-center gap-2">
                                    <div className="h-6 w-32 bg-muted rounded animate-pulse" />
                                    <div className="h-5 w-5 bg-muted rounded-full animate-pulse" />
                                </div>
                                <div className="space-y-2">
                                    <div className="h-4 w-full bg-muted rounded animate-pulse" />
                                    <div className="h-4 w-5/6 bg-muted rounded animate-pulse" />
                                    <div className="h-4 w-4/6 bg-muted rounded animate-pulse" />
                                </div>
                            </div>

                            <div className="h-4 w-40 bg-muted rounded animate-pulse pt-2" />
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}
