"use client";

import Image from "next/image";
import { useRef, useEffect, useState } from "react";
import {
    Carousel,
    CarouselContent,
    CarouselItem,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";

const brands = [
    { name: "910 Nineten", logo: "/images/brands/910.png" },
    { name: "Mills", logo: "/images/brands/mills.png" },
    { name: "Asics", logo: "/images/brands/asics.png" },
    { name: "OrtuSeven", logo: "/images/brands/ortuseight.png" },
    { name: "Specs", logo: "/images/brands/specs.png" },
];

export function BrandsCarousel() {
    const [mounted, setMounted] = useState(false);
    const plugin = useRef(
        Autoplay({ delay: 2000, stopOnInteraction: true })
    );

    useEffect(() => {
        setMounted(true);
    }, []);

    // Prevent hydration mismatch by rendering a static version on server
    if (!mounted) {
        return (
            <section className="bg-primary py-4">
                <div className="container mx-auto px-4">
                    <div className="flex justify-between items-center opacity-0">
                        {/* Placeholder for server render */}
                        Loading brands...
                    </div>
                </div>
            </section>
        );
    }

    return (
        <section className="bg-primary py-4">
            <div className="container mx-auto px-4">
                <Carousel
                    opts={{
                        align: "center",
                        loop: true,
                    }}
                    plugins={[plugin.current]}
                    className="w-full"
                >
                    <CarouselContent className="-ml-4 md:-ml-8 flex items-center">
                        {brands.map((brand, index) => (
                            <CarouselItem
                                key={index}
                                className="pl-4 md:pl-8 basis-1/3 md:basis-1/4 lg:basis-1/5"
                            >
                                <div className="flex items-center justify-center p-4 grayscale hover:grayscale-0 transition-all duration-300 hover:scale-110">
                                    <div className="relative h-12 w-full max-w-[120px] md:h-16 md:max-w-[160px]">
                                        <Image
                                            src={brand.logo}
                                            alt={brand.name}
                                            fill
                                            className="object-contain brightness-0 invert"
                                        />
                                    </div>
                                </div>
                            </CarouselItem>
                        ))}
                    </CarouselContent>
                </Carousel>
            </div>
        </section>
    );
}
