import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";

export function HeroSection() {
    return (
        <section className="relative w-full overflow-hidden bg-muted/30 h-auto min-h-[600px] lg:min-h-[500px]">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="/images/heros/hero-1.png"
                    alt="Hero Kicks"
                    fill
                    className="object-cover hidden md:block"
                    priority
                />
                <Image
                    src="/images/heros/hero-1-mobile.png"
                    alt="Hero Kicks"
                    fill
                    className="object-cover block md:hidden"
                    priority
                />
            </div>

            <div className="container mx-auto px-4 relative z-10 h-full flex flex-col justify-center">
                <div className="grid lg:grid-cols-2 gap-8 items-center py-12 lg:py-20">
                    {/* Content */}
                    <div className="space-y-6">
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                            THE ULTIMATE
                            <br />
                            KICKS FOR YOUR
                            <br />
                            DAILY ROTATION
                        </h1>
                        <p className="text-muted-foreground max-w-md">
                            Meticulously curated sneakers designed for those who value style
                            and substance. Discover the collection that redefines your look.
                        </p>
                        <Link href="/products">
                            <Button size="lg" className="rounded-full px-8">
                                Shop Now
                            </Button>
                        </Link>

                        {/* Stats */}
                        <div className="grid grid-cols-3 gap-4 pt-4 md:flex md:gap-12">
                            <div>
                                <p className="text-2xl md:text-3xl font-bold">200+</p>
                                <p className="text-xs md:text-sm text-muted-foreground">Brands</p>
                            </div>
                            <div>
                                <p className="text-2xl md:text-3xl font-bold">2,000+</p>
                                <p className="text-xs md:text-sm text-muted-foreground">
                                    High-Quality Products
                                </p>
                            </div>
                            <div>
                                <p className="text-2xl md:text-3xl font-bold">30,000+</p>
                                <p className="text-xs md:text-sm text-muted-foreground">Happy Customers</p>
                            </div>
                        </div>
                    </div>

                    {/* Empty column to maintain grid layout (pushes content to left) */}
                    <div className="hidden lg:block"></div>
                </div>
            </div>
        </section>
    );
}
