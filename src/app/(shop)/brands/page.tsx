import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { getBrands } from "@/lib/api/brands";

export default async function BrandsPage() {
    const brands = [
        { id: "1", name: "910 Nineten", logo_url: "/images/brands/910.png" },
        { id: "2", name: "Mills", logo_url: "/images/brands/mills.png" },
        { id: "3", name: "Asics", logo_url: "/images/brands/asics.png" },
        { id: "4", name: "OrtusEight", logo_url: "/images/brands/ortuseight.png" },
        { id: "5", name: "Specs", logo_url: "/images/brands/specs.png" },
    ];

    return (
        <div className="min-h-screen">
            {/* Hero Section */}
            <section className="relative bg-gradient-to-br from-primary/10 via-background to-primary/5 py-12 lg:py-20 min-h-[400px] lg:min-h-[580px] flex items-center overflow-hidden">
                {/* Decorative elements */}
                <div className="absolute inset-0 overflow-hidden">
                    <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/10 rounded-full blur-3xl" />
                    <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-primary/5 rounded-full blur-3xl" />
                </div>

                <div className="container mx-auto px-4 relative">
                    {/* Breadcrumb */}
                    <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
                        <Link href="/" className="hover:text-foreground transition-colors">
                            Home
                        </Link>
                        <span>/</span>
                        <span className="text-foreground font-medium">Brands</span>
                    </nav>

                    <div className="space-y-6">
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                            DISCOVER OUR
                            <br />
                            PREMIUM PARTNER
                            <br />
                            BRANDS
                        </h1>
                        <p className="text-muted-foreground max-w-md">
                            We partner with the world&apos;s leading sports footwear brands to bring you
                            the finest collection of sneakers, designed for performance and style.
                        </p>
                    </div>
                </div>
            </section>

            {/* Brands Grid */}
            <section className="container mx-auto px-4 py-16">
                {brands.length === 0 ? (
                    <div className="text-center py-16">
                        <p className="text-muted-foreground">No brands available</p>
                    </div>
                ) : (
                    <>
                        <div className="flex items-center justify-between mb-10">
                            <div>
                                <h2 className="text-2xl font-bold mb-2">All Brands</h2>
                                <p className="text-muted-foreground">
                                    {brands.length} partner brand{brands.length > 1 ? "s" : ""} available
                                </p>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                            {brands.map((brand, index) => (
                                <Link
                                    key={brand.id}
                                    href={`/products?brand=${brand.id}`}
                                    className="group relative flex flex-col items-center p-8 rounded-3xl border bg-card hover:bg-gradient-to-br hover:from-primary/5 hover:to-transparent hover:border-primary/20 transition-all duration-500 hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-2"
                                    style={{
                                        animationDelay: `${index * 50}ms`,
                                    }}
                                >
                                    {/* Hover glow effect */}
                                    <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                                    {/* Logo container */}
                                    <div className="relative w-28 h-28 mb-6 flex items-center justify-center">
                                        <div className="absolute inset-0 rounded-full bg-primary/60 group-hover:bg-primary transition-colors duration-500 shadow-md" />
                                        {brand.logo_url ? (
                                            <Image
                                                src={brand.logo_url}
                                                alt={brand.name}
                                                width={80}
                                                height={80}
                                                className="relative object-contain brightness-0 invert group-hover:scale-110 transition-transform duration-500"
                                            />
                                        ) : (
                                            <div className="relative w-20 h-20 rounded-full bg-primary/60 flex items-center justify-center">
                                                <span className="text-3xl font-bold text-primary-foreground">
                                                    {brand.name.charAt(0)}
                                                </span>
                                            </div>
                                        )}
                                    </div>

                                    {/* Brand name */}
                                    <h3 className="relative font-semibold text-lg text-center text-foreground group-hover:text-primary transition-colors duration-300 mb-2">
                                        {brand.name}
                                    </h3>

                                    {/* View products link */}
                                    <span className="relative flex items-center gap-1 text-sm text-muted-foreground group-hover:text-primary transition-all duration-300">
                                        View Products
                                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                                    </span>
                                </Link>
                            ))}
                        </div>
                    </>
                )}
            </section>

            {/* CTA Section */}
            <section className="container mx-auto px-4 pb-16">
                <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-primary to-primary/80 p-8 md:p-12 lg:p-16">
                    {/* Decorative pattern */}
                    <div className="absolute inset-0 opacity-10">
                        <div className="absolute top-0 left-0 w-full h-full"
                            style={{
                                backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 1px)`,
                                backgroundSize: '32px 32px'
                            }}
                        />
                    </div>

                    <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
                        <div className="text-center md:text-left">
                            <h3 className="text-2xl md:text-3xl font-bold text-primary-foreground mb-2">
                                Can&apos;t Find Your Brand?
                            </h3>
                            <p className="text-primary-foreground/80 max-w-md">
                                Browse our complete collection. We&apos;re constantly adding new brands and products.
                            </p>
                        </div>
                        <Link
                            href="/products"
                            className="inline-flex items-center gap-2 px-8 py-4 bg-background text-foreground rounded-full font-semibold hover:bg-background/90 transition-colors shadow-lg"
                        >
                            Shop All Products
                            <ArrowRight className="w-5 h-5" />
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
