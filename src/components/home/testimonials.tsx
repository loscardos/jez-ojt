"use client";

import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import useEmblaCarousel from "embla-carousel-react";
import { useCallback } from "react";

const testimonials = [
    {
        id: "1",
        name: "Choirul Sam",
        avatar: "",
        rating: 5,
        content:
            "Incredible selection of running gear and the staff actually knows their stuff. Found the perfect trail shoes in minutes. My new go-to spot for all things fitness!",
        verified: true,
    },
    {
        id: "2",
        name: "Alex K.",
        avatar: "",
        rating: 5,
        content:
            "The team helped me pick out a tennis racket based on my swing style. You just don't get this kind of personalized service at big box retailers. Highly recommend!",
        verified: true,
    },
    {
        id: "3",
        name: "James L.",
        avatar: "",
        rating: 5,
        content:
            "Top-tier brands and a solid clearance section. I picked up some high-quality compression gear that has held up through months of heavy training. Great value.",
        verified: true,
    },
    {
        id: "4",
        name: "Choirul Sam",
        avatar: "",
        rating: 5,
        content:
            "Incredible selection of running gear and the staff actually knows their stuff. Found the perfect trail shoes in minutes. My new go-to spot for all things fitness!",
        verified: true,
    },
    {
        id: "5",
        name: "Alex K.",
        avatar: "",
        rating: 5,
        content:
            "The team helped me pick out a tennis racket based on my swing style. You just don't get this kind of personalized service at big box retailers. Highly recommend!",
        verified: true,
    },
    {
        id: "6",
        name: "James L.",
        avatar: "",
        rating: 5,
        content:
            "Top-tier brands and a solid clearance section. I picked up some high-quality compression gear that has held up through months of heavy training. Great value.",
        verified: true,
    },
];

export function Testimonials() {
    const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "start" });

    const scrollPrev = useCallback(() => {
        if (emblaApi) emblaApi.scrollPrev();
    }, [emblaApi]);

    const scrollNext = useCallback(() => {
        if (emblaApi) emblaApi.scrollNext();
    }, [emblaApi]);

    return (
        <section className="py-12 md:py-16">
            <div className="container mx-auto px-4">
                <div className="flex items-center justify-between mb-8">
                    <h2 className="text-2xl md:text-3xl font-bold">OUR HAPPY CUSTOMERS</h2>
                    <div className="flex gap-2">
                        <Button
                            variant="outline"
                            size="icon"
                            className="rounded-full"
                            onClick={scrollPrev}
                        >
                            <ChevronLeft className="h-4 w-4" />
                        </Button>
                        <Button
                            variant="outline"
                            size="icon"
                            className="rounded-full"
                            onClick={scrollNext}
                        >
                            <ChevronRight className="h-4 w-4" />
                        </Button>
                    </div>
                </div>

                <div className="overflow-hidden" ref={emblaRef}>
                    <div className="flex -ml-6">
                        {testimonials.map((testimonial) => (
                            <div key={testimonial.id} className="flex-[0_0_100%] md:flex-[0_0_33.333333%] pl-6 bg-transparent min-w-0">
                                <Card
                                    className="border-2 hover:border-primary/50 transition-colors h-full"
                                >
                                    <CardContent className="pt-6">
                                        {/* Rating */}
                                        <div className="flex gap-1 mb-4">
                                            {[...Array(5)].map((_, i) => (
                                                <Star
                                                    key={i}
                                                    className={`h-4 w-4 ${i < testimonial.rating
                                                        ? "fill-yellow-400 text-yellow-400"
                                                        : "text-muted"
                                                        }`}
                                                />
                                            ))}
                                        </div>

                                        {/* Author */}
                                        <div className="flex items-center gap-2 mb-3">
                                            <Avatar className="h-8 w-8">
                                                <AvatarImage src={testimonial.avatar} />
                                                <AvatarFallback>
                                                    {testimonial.name.charAt(0)}
                                                </AvatarFallback>
                                            </Avatar>
                                            <span className="font-semibold">{testimonial.name}</span>
                                            {testimonial.verified && (
                                                <svg
                                                    className="h-4 w-4 text-green-500"
                                                    fill="currentColor"
                                                    viewBox="0 0 20 20"
                                                >
                                                    <path
                                                        fillRule="evenodd"
                                                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                                                        clipRule="evenodd"
                                                    />
                                                </svg>
                                            )}
                                        </div>

                                        {/* Content */}
                                        <p className="text-muted-foreground text-sm leading-relaxed">
                                            &ldquo;{testimonial.content}&rdquo;
                                        </p>
                                    </CardContent>
                                </Card>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
