import { Skeleton } from "@/components/ui/skeleton";

export function ProfileLoading() {
    return (
        <div className="w-full">
            <Skeleton className="h-10 w-32 mb-8" />
            <div className="border rounded-xl p-6 bg-card">
                <div className="flex justify-between items-center mb-6">
                    <Skeleton className="h-7 w-48" />
                    <Skeleton className="h-9 w-20" />
                </div>
                <div className="space-y-4">
                    {[...Array(4)].map((_, i) => (
                        <div key={i} className="space-y-2">
                            <Skeleton className="h-4 w-24" />
                            <Skeleton className="h-10 w-full" />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default ProfileLoading;
