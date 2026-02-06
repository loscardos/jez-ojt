"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Search, ShoppingCart, User, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

const navItems = [
    { label: "Shop", href: "/products" },
    { label: "On Sale", href: "/products?discount=true" },
    { label: "New Arrivals", href: "/products?new=true" },
    { label: "Brands", href: "/brands" },
];

import { useCart } from "@/components/providers/cart-context";

export function Header() {
    const router = useRouter();
    const { itemCount } = useCart();
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [isBannerVisible, setIsBannerVisible] = useState(true);
    const [isBannerDismissed, setIsBannerDismissed] = useState(false);
    const [bannerOpacity, setBannerOpacity] = useState(1);
    const [searchQuery, setSearchQuery] = useState("");
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    // Height of banner for sticky behavior
    const bannerHeight = 36; // Approximate banner height
    const [isScrolledPastBanner, setIsScrolledPastBanner] = useState(false);

    // Handle scroll to fade banner and enable sticky navbar
    useEffect(() => {
        const handleScroll = () => {
            const scrollY = window.scrollY;
            const fadeEnd = bannerHeight;

            // Show fixed navbar when scrolled past banner
            setIsScrolledPastBanner(scrollY > fadeEnd);

            // Fade banner
            if (scrollY <= 0) {
                setBannerOpacity(1);
                setIsBannerVisible(true);
            } else if (scrollY >= fadeEnd) {
                setBannerOpacity(0);
                setIsBannerVisible(false);
            } else {
                const opacity = 1 - scrollY / fadeEnd;
                setBannerOpacity(opacity);
                setIsBannerVisible(true);
            }
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            router.push(`/products?q=${encodeURIComponent(searchQuery.trim())}`);
            setIsSearchOpen(false);
        }
    };

    return (
        <>
            {/* Top banner - NOT sticky, fades on scroll */}
            {!isBannerDismissed && (
                <div
                    className="bg-primary text-primary-foreground text-center py-2 text-sm relative px-10 transition-opacity duration-150"
                    style={{ opacity: bannerOpacity, visibility: isBannerVisible ? 'visible' : 'hidden' }}
                >
                    <p className="text-xs sm:text-sm">
                        Sign up and get 20% off to your first order.{" "}
                        <Link href="/register" className="underline font-semibold">
                            Sign Up Now
                        </Link>
                    </p>
                    <button
                        onClick={() => setIsBannerDismissed(true)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 hover:opacity-70 transition-opacity"
                        aria-label="Close banner"
                    >
                        <X className="h-4 w-4" />
                    </button>
                </div>
            )}

            {/* Main header - FIXED when scrolled past banner */}
            <header
                className={`w-full bg-background border-b z-50 transition-shadow duration-200 ${isScrolledPastBanner
                    ? 'fixed top-0 left-0 right-0 shadow-md'
                    : 'relative'
                    }`}
            >
                <div className="container mx-auto px-3 sm:px-4">
                    <div className="flex h-16 items-center justify-between gap-4">
                        {/* Mobile menu */}
                        <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
                            <SheetTrigger asChild className="lg:hidden">
                                <Button variant="ghost" size="icon">
                                    <Menu className="h-6 w-6" />
                                </Button>
                            </SheetTrigger>
                            <SheetContent side="left" className="w-[300px]">
                                <nav className="flex flex-col gap-4 pt-8">
                                    {navItems.map((item) => (
                                        <Link
                                            key={item.href}
                                            href={item.href}
                                            className="text-lg font-medium hover:text-primary transition-colors"
                                            onClick={() => setIsMobileMenuOpen(false)}
                                        >
                                            {item.label}
                                        </Link>
                                    ))}
                                </nav>
                            </SheetContent>
                        </Sheet>

                        {/* Logo */}
                        <Link href="/" className="flex items-center">
                            <span className="text-xl font-bold tracking-tight">
                                SNEAKERZONES.ID
                            </span>
                        </Link>

                        {/* Desktop navigation */}
                        <nav className="hidden lg:flex items-center gap-6">
                            {navItems.map((item) => (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className="text-sm font-medium hover:text-primary transition-colors"
                                >
                                    {item.label}
                                </Link>
                            ))}
                        </nav>

                        {/* Search bar - Desktop */}
                        <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-md mx-4">
                            <div className="relative w-full">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                <Input
                                    type="search"
                                    placeholder="Search for products..."
                                    className="pl-10 bg-muted/50 border-none"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                />
                            </div>
                        </form>

                        {/* Actions */}
                        <div className="flex items-center gap-2">
                            {/* Mobile search toggle */}
                            <Button
                                variant="ghost"
                                size="icon"
                                className="md:hidden"
                                onClick={() => setIsSearchOpen(!isSearchOpen)}
                            >
                                {isSearchOpen ? (
                                    <X className="h-5 w-5" />
                                ) : (
                                    <Search className="h-5 w-5" />
                                )}
                            </Button>

                            <Link href="/cart">
                                <Button variant="ghost" size="icon" className="relative">
                                    <ShoppingCart className="h-5 w-5" />
                                    {itemCount > 0 && (
                                        <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center">
                                            {itemCount}
                                        </span>
                                    )}
                                </Button>
                            </Link>

                            <Link href="/account">
                                <Button variant="ghost" size="icon" className="mr-1">
                                    <User className="h-5 w-5" />
                                </Button>
                            </Link>
                        </div>
                    </div>

                    {/* Mobile search bar */}
                    {isSearchOpen && (
                        <form onSubmit={handleSearch} className="md:hidden pb-4">
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                <Input
                                    type="search"
                                    placeholder="Search for products..."
                                    className="pl-10 bg-muted/50"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                />
                            </div>
                        </form>
                    )}
                </div>
            </header>

            {/* Spacer to prevent content jump when header becomes fixed */}
            {isScrolledPastBanner && <div className="h-16" />}
        </>
    );
}
