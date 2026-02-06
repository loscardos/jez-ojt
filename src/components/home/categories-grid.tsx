import Link from "next/link";
import Image from "next/image";
import type { Category } from "@/types";

interface CategoriesGridProps {
    categories?: Category[];
}

export function CategoriesGrid({ categories = [] }: CategoriesGridProps) {
    // If no categories from database, show placeholder
    const displayCategories = categories.length > 0 ? categories : [
        // Jersey on person (cropped)
        { id: "1", name: "Jerseys", slug: "jerseys", image_url: "https://images.unsplash.com/photo-1577471488278-16eec37ffcc2?q=80&w=600&auto=format&fit=crop" },
        // Running shoes on feet (side view)
        { id: "2", name: "Footwares", slug: "footwares", image_url: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?q=80&w=600&auto=format&fit=crop" },
        // Sports vest/bag close up
        { id: "3", name: "Accessories", slug: "accessories", image_url: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=600&auto=format&fit=crop" },
        // Basketball close up
        { id: "4", name: "Equipments", slug: "equipments", image_url: "https://images.unsplash.com/photo-1519861531473-920026393112?q=80&w=600&auto=format&fit=crop" },
    ];

    const jerseys = displayCategories.find(c => c.slug === "jerseys") || displayCategories[0];
    const footwares = displayCategories.find(c => c.slug === "footwares") || displayCategories[1];
    const accessories = displayCategories.find(c => c.slug === "accessories") || displayCategories[2];
    const equipments = displayCategories.find(c => c.slug === "equipments") || displayCategories[3];

    return (
        <section className="py-12 md:py-16">
            <div className="container mx-auto px-4">
                {/* Main container - light gray surface with high border-radius */}
                <div className="bg-muted/50 rounded-[2rem] md:rounded-[2.5rem] px-8 py-6 md:px-16 md:py-10">
                    <h2 className="text-2xl md:text-3xl font-bold text-center mb-8">
                        Categories
                    </h2>

                    {/* Asymmetric Bento Grid with diagonal symmetry - 3 columns on desktop */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4">
                        {/* Jerseys - 1 col on mobile, 1 col on desktop (narrow left) */}
                        <Link
                            href={`/products?category=${jerseys?.slug}`}
                            className="group relative overflow-hidden rounded-2xl bg-card h-[200px] md:h-[280px]"
                        >
                            {/* Label - high z-index, absolute position */}
                            <span className="absolute top-6 left-6 font-bold text-xl md:text-2xl z-20 text-foreground">
                                {jerseys?.name}
                            </span>
                            {/* Image with drop shadow for depth */}
                            {jerseys?.image_url && (
                                <div className="absolute bottom-0 right-0 w-full md:w-[85%] h-full z-10">
                                    <Image
                                        src={jerseys.image_url}
                                        alt={jerseys.name}
                                        fill
                                        className="object-cover object-top transition-transform duration-300 group-hover:scale-105 drop-shadow-xl"
                                    />
                                </div>
                            )}
                        </Link>

                        {/* Footwares - 1 col on mobile, 2 cols on desktop (wide right) */}
                        <Link
                            href={`/products?category=${footwares?.slug}`}
                            className="group relative overflow-hidden rounded-2xl bg-card h-[200px] md:h-[280px] col-span-1 md:col-span-2"
                        >
                            <span className="absolute top-6 left-6 font-bold text-xl md:text-2xl z-20 text-foreground">
                                {footwares?.name}
                            </span>
                            {footwares?.image_url && (
                                <div className="absolute bottom-0 right-0 w-full md:w-[70%] h-full z-10">
                                    <Image
                                        src={footwares.image_url}
                                        alt={footwares.name}
                                        fill
                                        className="object-cover object-bottom transition-transform duration-300 group-hover:scale-105 drop-shadow-xl"
                                    />
                                </div>
                            )}
                        </Link>

                        {/* Accessories - 1 col on mobile, 2 cols on desktop (wide left) - diagonal symmetry */}
                        <Link
                            href={`/products?category=${accessories?.slug}`}
                            className="group relative overflow-hidden rounded-2xl bg-card h-[200px] md:h-[280px] col-span-1 md:col-span-2"
                        >
                            <span className="absolute top-6 right-6 font-bold text-xl md:text-2xl z-20 text-foreground">
                                {accessories?.name}
                            </span>
                            {accessories?.image_url && (
                                <div className="absolute bottom-0 left-0 w-full md:w-[70%] h-full z-10">
                                    <Image
                                        src={accessories.image_url}
                                        alt={accessories.name}
                                        fill
                                        className="object-cover object-center transition-transform duration-300 group-hover:scale-105 drop-shadow-xl"
                                    />
                                </div>
                            )}
                        </Link>

                        {/* Equipments - 1 col on mobile, 1 col on desktop (narrow right) - diagonal symmetry */}
                        <Link
                            href={`/products?category=${equipments?.slug}`}
                            className="group relative overflow-hidden rounded-2xl bg-card h-[200px] md:h-[280px]"
                        >
                            <span className="absolute top-6 left-6 font-bold text-xl md:text-2xl z-20 text-foreground">
                                {equipments?.name}
                            </span>
                            {equipments?.image_url && (
                                <div className="absolute bottom-0 right-0 w-full md:w-[85%] h-full z-10">
                                    <Image
                                        src={equipments.image_url}
                                        alt={equipments.name}
                                        fill
                                        className="object-cover object-bottom transition-transform duration-300 group-hover:scale-105 drop-shadow-xl"
                                    />
                                </div>
                            )}
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}
