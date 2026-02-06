"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { User, Package, LogOut } from "lucide-react";
import { cn } from "@/lib/utils";
import { signOut } from "@/lib/actions/auth-actions";

const sidebarItems = [
    {
        title: "Profile",
        href: "/account",
        icon: User,
    },
    {
        title: "Orders",
        href: "/account/orders",
        icon: Package,
    },
];

interface SidebarNavProps {
    className?: string;
}

function SidebarNav({ className }: SidebarNavProps) {
    const pathname = usePathname();

    const handleSignOut = async () => {
        await signOut();
    };

    return (
        <nav className={cn("space-y-1", className)}>
            {sidebarItems.map((item) => {
                const isActive = pathname === item.href;
                const Icon = item.icon;

                return (
                    <Link
                        key={item.href}
                        href={item.href}
                        className={cn(
                            "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors w-full",
                            isActive
                                ? "bg-primary/10 text-primary"
                                : "text-muted-foreground hover:bg-muted hover:text-foreground"
                        )}
                    >
                        <Icon className="h-4 w-4" />
                        <span>{item.title}</span>
                    </Link>
                );
            })}

            <div className="my-2 border-t" />

            <button
                onClick={handleSignOut}
                className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium hover:bg-primary/10 text-primary transition-colors w-full text-left"
            >
                <LogOut className="h-4 w-4" />
                <span>Sign Out</span>
            </button>
        </nav>
    );
}

export function AccountSidebar() {
    const pathname = usePathname();

    const handleSignOut = async () => {
        await signOut();
    };

    return (
        <>
            {/* Mobile View: Tabs */}
            <div className="md:hidden w-full overflow-x-auto">
                <div className="flex items-center justify-between min-w-max">
                    <div className="flex items-center space-x-1">
                        {sidebarItems.map((item) => {
                            const isActive = pathname === item.href;
                            const Icon = item.icon;
                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className={cn(
                                        "flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap",
                                        isActive
                                            ? "bg-primary/10 text-primary"
                                            : "text-muted-foreground hover:bg-muted hover:text-foreground"
                                    )}
                                >
                                    <Icon className="h-4 w-4" />
                                    <span>{item.title}</span>
                                </Link>
                            );
                        })}
                    </div>

                    <button
                        onClick={handleSignOut}
                        className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-muted-foreground hover:text-destructive hover:bg-muted transition-colors ml-4 whitespace-nowrap"
                    >
                        <LogOut className="h-4 w-4" />
                        <span className="sr-only sm:not-sr-only">Sign Out</span>
                    </button>
                </div>
            </div>

            {/* Desktop View: Sidebar */}
            <aside className="hidden md:block w-64 shrink-0">
                <div className="sticky top-24">
                    <div className="flex items-center justify-between mb-6 pb-2">
                        <h2 className="font-semibold text-lg">My Account</h2>
                    </div>
                    <SidebarNav />
                </div>
            </aside>
        </>
    );
}
