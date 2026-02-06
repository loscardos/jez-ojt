import { useState } from "react";
import { Star, Loader2, MoreHorizontal, SlidersHorizontal, ChevronDown, Check } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useAuth } from "@/components/providers/auth-context";
import { createReview } from "@/lib/api/reviews";
import { toast } from "sonner";
import type { ReviewWithUser } from "@/lib/api/reviews";

interface ReviewsListProps {
    reviews: ReviewWithUser[];
    productId: string;
}

export function ReviewsList({ reviews, productId }: ReviewsListProps) {
    const { user } = useAuth();
    const [showWriteReview, setShowWriteReview] = useState(false);
    const [rating, setRating] = useState(5);
    const [content, setContent] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    const renderStars = (rating: number, interactive = false, onSelect?: (r: number) => void) => {
        return [...Array(5)].map((_, i) => (
            <Star
                key={i}
                className={`h-4 w-4 ${i < rating ? "fill-yellow-400 text-yellow-400" : "text-gray-200"
                    } ${interactive ? "cursor-pointer hover:scale-110 transition-transform" : ""}`}
                onClick={() => interactive && onSelect?.(i + 1)}
            />
        ));
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
        });
    };

    const handleSubmitReview = async () => {
        if (!content.trim()) {
            toast.error("Please write a review");
            return;
        }

        setIsSubmitting(true);

        const result = await createReview(productId, rating, content);

        if (result.error) {
            toast.error(result.error);
        } else {
            toast.success("Review submitted!");
            setContent("");
            setRating(5);
            setShowWriteReview(false);
            // Refresh the page to show the new review
            window.location.reload();
        }

        setIsSubmitting(false);
    };

    return (
        <div className="space-y-8">
            {/* Reviews Header */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <h3 className="text-xl font-bold flex items-center gap-2">
                    All Reviews <span className="text-sm font-normal text-muted-foreground">({reviews.length})</span>
                </h3>

                <div className="flex items-center gap-3 w-full sm:w-auto">
                    <Button variant="outline" size="icon" className="h-10 w-10 rounded-full border-gray-200 bg-gray-50">
                        <SlidersHorizontal className="h-4 w-4" />
                    </Button>

                    <Button variant="outline" className="h-10 rounded-full border-gray-200 bg-gray-50 px-4 font-normal gap-2">
                        Latest <ChevronDown className="h-4 w-4" />
                    </Button>

                    <Button
                        className="h-10 rounded-full bg-primary text-white hover:bg-primary/90 px-6 ml-auto sm:ml-2"
                        onClick={() => setShowWriteReview(true)}
                    >
                        Write a Review
                    </Button>
                </div>
            </div>

            {/* Write Review Form */}
            {showWriteReview && (
                <div className="border rounded-2xl p-6 space-y-4 bg-gray-50/50">
                    <div className="flex justify-between items-center">
                        <h3 className="font-semibold text-lg">Write a Review</h3>
                        <Button variant="ghost" size="sm" onClick={() => setShowWriteReview(false)}>Cancel</Button>
                    </div>

                    <div className="space-y-4">
                        <div className="space-y-2">
                            <p className="text-sm font-medium">Your Rating</p>
                            <div className="flex gap-1">
                                {renderStars(rating, true, setRating)}
                            </div>
                        </div>

                        <div className="space-y-2">
                            <p className="text-sm font-medium">Your Review</p>
                            <Textarea
                                placeholder="Share your thoughts about this product..."
                                value={content}
                                onChange={(e) => setContent(e.target.value)}
                                rows={4}
                                className="resize-none bg-white"
                            />
                        </div>

                        <Button onClick={handleSubmitReview} disabled={isSubmitting} className="rounded-full px-8">
                            {isSubmitting ? (
                                <>
                                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                                    Submitting...
                                </>
                            ) : (
                                "Submit Review"
                            )}
                        </Button>
                    </div>
                </div>
            )}

            {/* Reviews Grid */}
            {reviews.length === 0 ? (
                <div className="text-center py-12 border rounded-2xl border-dashed">
                    <p className="text-muted-foreground">No reviews yet. Be the first to share your thoughts!</p>
                </div>
            ) : (
                <div className="grid md:grid-cols-2 gap-4">
                    {reviews.map((review) => (
                        <div key={review.id} className="border rounded-2xl p-6 space-y-4 hover:border-gray-300 transition-colors">
                            <div className="flex justify-between items-start">
                                <div className="flex gap-1 text-yellow-400">
                                    {renderStars(review.rating)}
                                </div>
                                <button className="text-gray-300 hover:text-gray-500">
                                    <MoreHorizontal className="h-5 w-5" />
                                </button>
                            </div>

                            <div className="space-y-2">
                                <div className="flex items-center gap-2">
                                    <span className="font-bold text-lg">{review.user?.name || "Anonymous"}</span>
                                    <div className="h-5 w-5 bg-green-500 rounded-full flex items-center justify-center">
                                        <Check className="h-3 w-3 text-white" strokeWidth={4} />
                                    </div>
                                </div>

                                {review.content ? (
                                    <p className="text-muted-foreground leading-relaxed text-[15px]">
                                        "{review.content}"
                                    </p>
                                ) : (
                                    <p className="text-muted-foreground italic text-sm">No comment provided.</p>
                                )}
                            </div>

                            <p className="text-muted-foreground text-sm pt-2">
                                Posted on {formatDate(review.created_at)}
                            </p>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
