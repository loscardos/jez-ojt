"use client";

import { useState } from "react";
import Image from "next/image";

interface ProductImageGalleryProps {
    images: string[];
    productName: string;
}

export function ProductImageGallery({ images, productName }: ProductImageGalleryProps) {
    const [selectedIndex, setSelectedIndex] = useState(0);
    const [isZoomed, setIsZoomed] = useState(false);
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!isZoomed) return;

        const rect = e.currentTarget.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        setMousePosition({ x, y });
    };

    if (!images || images.length === 0) {
        return (
            <div className="aspect-square bg-muted rounded-xl flex items-center justify-center">
                <p className="text-muted-foreground">No Image</p>
            </div>
        );
    }

    return (
        <div className="flex gap-4">
            {/* Thumbnails - Left side (Desktop only) */}
            {images.length > 1 && (
                <div className="hidden md:flex flex-col gap-2 w-20 shrink-0">
                    {images.map((image, index) => (
                        <button
                            key={index}
                            onClick={() => setSelectedIndex(index)}
                            className={`w-20 h-20 rounded-lg overflow-hidden border-2 transition-all ${selectedIndex === index
                                    ? "border-primary ring-2 ring-primary ring-offset-2"
                                    : "border-border hover:border-primary/50"
                                }`}
                        >
                            <Image
                                src={image}
                                alt={`${productName} - ${index + 1}`}
                                width={80}
                                height={80}
                                className="w-full h-full object-cover"
                            />
                        </button>
                    ))}
                </div>
            )}

            {/* Main Image Container */}
            <div className="flex-1 space-y-4">
                {/* Main Image with Zoom */}
                <div
                    className="relative aspect-square bg-muted rounded-xl overflow-hidden cursor-zoom-in"
                    onMouseEnter={() => setIsZoomed(true)}
                    onMouseLeave={() => setIsZoomed(false)}
                    onMouseMove={handleMouseMove}
                >
                    <Image
                        src={images[selectedIndex]}
                        alt={productName}
                        fill
                        className={`object-cover transition-transform duration-200 ${isZoomed ? "scale-150" : "scale-100"
                            }`}
                        style={
                            isZoomed
                                ? {
                                    transformOrigin: `${mousePosition.x}% ${mousePosition.y}%`,
                                }
                                : undefined
                        }
                    />
                </div>

                {/* Thumbnails - Bottom (Mobile only) */}
                {images.length > 1 && (
                    <div className="flex md:hidden gap-2 overflow-x-auto pb-2">
                        {images.map((image, index) => (
                            <button
                                key={index}
                                onClick={() => setSelectedIndex(index)}
                                className={`w-16 h-16 shrink-0 rounded-lg overflow-hidden border-2 transition-all ${selectedIndex === index
                                        ? "border-primary"
                                        : "border-border"
                                    }`}
                            >
                                <Image
                                    src={image}
                                    alt={`${productName} - ${index + 1}`}
                                    width={64}
                                    height={64}
                                    className="w-full h-full object-cover"
                                />
                            </button>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
