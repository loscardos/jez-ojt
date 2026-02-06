"use client";

import { useEffect, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";

export function PageLoader() {
    const [loading, setLoading] = useState(false);
    const [visible, setVisible] = useState(false);
    const pathname = usePathname();
    const searchParams = useSearchParams();

    useEffect(() => {
        // Show loader on route change
        setLoading(true);
        setVisible(true);

        // Start fade out after content likely loaded
        const fadeTimeout = setTimeout(() => {
            setLoading(false);
        }, 400);

        // Hide completely after fade animation
        const hideTimeout = setTimeout(() => {
            setVisible(false);
        }, 700);

        return () => {
            clearTimeout(fadeTimeout);
            clearTimeout(hideTimeout);
        };
    }, [pathname, searchParams]);

    if (!visible) return null;

    return (
        <div
            className={`fixed inset-0 z-[9999] flex items-center justify-center bg-background/90 backdrop-blur-md transition-opacity duration-300 ${loading ? "opacity-100" : "opacity-0"
                }`}
        >
            <div className={`flex flex-col items-center gap-6 transition-all duration-300 ${loading ? "scale-100 opacity-100" : "scale-95 opacity-0"
                }`}>
                {/* Animated Logo/Brand */}
                <div className="relative">
                    {/* Outer ring */}
                    <div className="h-16 w-16 rounded-full border-4 border-muted animate-pulse"></div>

                    {/* Spinning ring */}
                    <div className="absolute inset-0 h-16 w-16 animate-spin rounded-full border-4 border-transparent border-t-primary border-r-primary/30"></div>

                    {/* Inner dot */}
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="h-4 w-4 rounded-full bg-primary animate-pulse"></div>
                    </div>
                </div>

                {/* Brand text */}
                <div className="text-center">
                    <p className="text-lg font-bold text-foreground tracking-wider">SNEAKERZONE.ID</p>
                    <p className="text-xs text-muted-foreground mt-1 animate-pulse">Loading...</p>
                </div>

                {/* Progress bar */}
                <div className="w-48 h-1 bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-primary rounded-full animate-[loading_1s_ease-in-out_infinite]"></div>
                </div>
            </div>
        </div>
    );
}
