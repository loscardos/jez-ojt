"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ReviewsList } from "@/components/products/reviews-list";

interface ProductTabsProps {
    description?: string;
    reviews: any[];
    productId: string;
}

export function ProductTabs({ description, reviews, productId }: ProductTabsProps) {
    return (
        <Tabs defaultValue="reviews" className="w-full">
            <div className="w-full border-b">
                <div className="flex justify-start md:justify-center min-w-max px-4 md:px-0">
                    <TabsList className="bg-transparent h-auto p-0 gap-6 md:gap-8">
                        <TabsTrigger
                            value="details"
                            className="rounded-none border-b-2 border-transparent px-2 md:px-4 py-3 md:py-4 text-sm md:text-base text-muted-foreground data-[state=active]:text-foreground data-[state=active]:shadow-none bg-transparent hover:text-foreground transition-colors"
                        >
                            Product Details
                        </TabsTrigger>
                        <TabsTrigger
                            value="reviews"
                            className="rounded-none border-b-2 border-transparent px-2 md:px-4 py-3 md:py-4 text-sm md:text-base text-muted-foreground data-[state=active]:text-foreground data-[state=active]:shadow-none bg-transparent hover:text-foreground transition-colors"
                        >
                            Rating & Reviews
                        </TabsTrigger>
                        <TabsTrigger
                            value="faqs"
                            className="rounded-none border-b-2 border-transparent px-2 md:px-4 py-3 md:py-4 text-sm md:text-base text-muted-foreground data-[state=active]:text-foreground data-[state=active]:shadow-none bg-transparent hover:text-foreground transition-colors"
                        >
                            FAQs
                        </TabsTrigger>
                    </TabsList>
                </div>
            </div>

            <TabsContent value="details" className="mt-1 md:mt-2">
                <div className="flex flex-col gap-4">
                    {/* Title */}
                    <div className="mt-1 flex items-center justify-center sm:justify-between">
                        <h3 className="text-xl font-bold flex items-center gap-2">
                            Product Details
                        </h3>
                    </div>

                    {/* Content */}
                    <div className="mt-6 border rounded-2xl p-6 md:p-8 border-dashed">
                        {description ? (
                            <p className="text-muted-foreground leading-relaxed whitespace-pre-wrap">
                                {description}
                            </p>
                        ) : (
                            <div className="text-center py-12 border rounded-2xl border-dashed">
                                <p className="text-muted-foreground italic">
                                    No description available for this product.
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            </TabsContent>
            <TabsContent value="reviews" className="mt-1 md:mt-2">
                <ReviewsList reviews={reviews} productId={productId} />
            </TabsContent>
            <TabsContent value="faqs" className="mt-1 md:mt-2">
                <div className="text-center py-12 text-muted-foreground">
                    <p>FAQs coming soon...</p>
                </div>
            </TabsContent>
        </Tabs>
    );
}
