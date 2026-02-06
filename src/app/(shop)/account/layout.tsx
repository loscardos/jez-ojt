import type { Metadata } from "next";
import Link from "next/link";
import { AccountSidebar } from "@/components/account/account-sidebar";

export const metadata: Metadata = {
    title: "My Account | Jezz",
    description: "Manage your account and view orders",
};

export default function AccountLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="container mx-auto px-4 py-8 min-h-[calc(100vh-120px)] pb-20">
            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
                <Link href="/" className="hover:text-foreground">
                    Home
                </Link>
                <span>/</span>
                <span className="text-foreground">My Account</span>
            </nav>

            <div className="flex flex-col md:flex-row gap-8">
                <AccountSidebar />
                <main className="flex-1">
                    {children}
                </main>
            </div>
        </div>
    );
}
