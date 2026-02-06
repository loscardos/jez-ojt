import { Skeleton } from "@/components/ui/skeleton";
import { Separator } from "@/components/ui/separator";

export function CheckoutLoading() {
    return (
        <div className="container mx-auto px-4 py-8 min-h-[calc(100vh-120px)] pb-20">
            <Skeleton className="h-4 w-24 mb-6" />
            <Skeleton className="h-10 w-40 mb-8" />

            <div className="grid lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-6">
                    <div className="border rounded-xl p-6">
                        <Skeleton className="h-7 w-48 mb-6" />
                        <div className="grid md:grid-cols-2 gap-4">
                            {[...Array(6)].map((_, i) => (
                                <div key={i} className={`space-y-2 ${i === 2 ? 'md:col-span-2' : ''}`}>
                                    <Skeleton className="h-4 w-24" />
                                    <Skeleton className="h-10 w-full" />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="lg:col-span-1">
                    <div className="border rounded-xl p-6 sticky top-24">
                        <Skeleton className="h-7 w-40 mb-6" />
                        <div className="space-y-4 mb-6">
                            {[...Array(3)].map((_, i) => (
                                <div key={i} className="flex gap-3">
                                    <Skeleton className="w-16 h-16 rounded-lg shrink-0" />
                                    <div className="flex-1 space-y-2">
                                        <Skeleton className="h-4 w-32" />
                                        <Skeleton className="h-3 w-20" />
                                        <Skeleton className="h-4 w-16" />
                                    </div>
                                </div>
                            ))}
                        </div>
                        <Separator className="my-4" />
                        <div className="flex gap-2 mb-4">
                            <Skeleton className="h-10 flex-1" />
                            <Skeleton className="h-10 w-20" />
                        </div>
                        <div className="space-y-3">
                            <div className="flex justify-between">
                                <Skeleton className="h-4 w-16" />
                                <Skeleton className="h-4 w-20" />
                            </div>
                            <div className="flex justify-between">
                                <Skeleton className="h-4 w-16" />
                                <Skeleton className="h-4 w-20" />
                            </div>
                            <Separator />
                            <div className="flex justify-between">
                                <Skeleton className="h-6 w-12" />
                                <Skeleton className="h-6 w-24" />
                            </div>
                        </div>
                        <Skeleton className="h-12 w-full rounded-full mt-6" />
                    </div>
                </div>
            </div>
        </div>
    );
}

export default CheckoutLoading;
