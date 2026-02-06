"use client";

import { useEffect } from "react";
import { OverlayScrollbars } from "overlayscrollbars";
import "overlayscrollbars/overlayscrollbars.css";

export function ScrollbarProvider({ children }: { children: React.ReactNode }) {
    useEffect(() => {
        // Initialize OverlayScrollbars on the body element
        const osInstance = OverlayScrollbars(document.body, {
            scrollbars: {
                theme: "os-theme-dark",
                autoHide: "scroll",
                autoHideDelay: 800,
                clickScroll: true,
            },
            overflow: {
                x: "hidden",
                y: "scroll",
            },
        });

        return () => {
            osInstance.destroy();
        };
    }, []);

    return <>{children}</>;
}
