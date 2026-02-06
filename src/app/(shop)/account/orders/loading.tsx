import { Skeleton } from "@/components/ui/skeleton";

export function OrdersLoading() {
    return (
        <div className="space-y-4">
            {[...Array(3)].map((_, i) => (
                <div key={i} className="border rounded-xl p-6 bg-card">
                    <div className="flex flex-wrap justify-between items-start gap-4">
                        {[...Array(4)].map((_, j) => (
                            <div key={j} className="space-y-2">
                                <Skeleton className="h-3 w-16" />
                                <Skeleton className="h-5 w-24" />
                            </div>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
}

export default OrdersLoading;
