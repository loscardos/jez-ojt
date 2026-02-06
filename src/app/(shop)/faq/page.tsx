"use client";

import { useState } from "react";
import { Metadata } from "next";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const faqs = [
    {
        category: "Orders & Shipping",
        questions: [
            {
                question: "How long does shipping take?",
                answer: "Standard shipping takes 3-5 business days for major cities in Java and 5-7 business days for other areas. Express shipping (1-2 business days) is available for select locations.",
            },
            {
                question: "Do you offer free shipping?",
                answer: "Yes! We offer free standard shipping for all orders over Rp 500,000. Orders below this amount have a flat shipping rate of Rp 25,000.",
            },
            {
                question: "Can I track my order?",
                answer: "Absolutely! Once your order is shipped, you will receive an email with a tracking number. You can also track your order in your account dashboard.",
            },
            {
                question: "Do you ship internationally?",
                answer: "Currently, we only ship within Indonesia. We are working on expanding to international shipping in the near future.",
            },
        ],
    },
    {
        category: "Returns & Exchanges",
        questions: [
            {
                question: "What is your return policy?",
                answer: "We accept returns within 14 days of delivery for unworn items in original packaging. Items must have all tags attached and be in resalable condition.",
            },
            {
                question: "How do I exchange for a different size?",
                answer: "Contact our customer service team within 14 days of delivery. We'll arrange a pickup and send your new size once the original item is received and inspected.",
            },
            {
                question: "Who pays for return shipping?",
                answer: "If the return is due to a defect or our error, we cover the shipping cost. For size exchanges or change of mind, shipping costs are the customer's responsibility.",
            },
        ],
    },
    {
        category: "Products & Authenticity",
        questions: [
            {
                question: "Are all products authentic?",
                answer: "Yes, 100%! We only source from official distributors and authorized retailers. Every product comes with proof of authenticity and brand warranty.",
            },
            {
                question: "Do products come with original box?",
                answer: "Yes, all products are shipped in their original brand packaging with all accessories, tags, and documentation included.",
            },
            {
                question: "What if I receive a defective product?",
                answer: "Contact us immediately with photos of the defect. We will arrange a free return and send you a replacement or full refund.",
            },
        ],
    },
    {
        category: "Payment & Security",
        questions: [
            {
                question: "What payment methods do you accept?",
                answer: "We accept bank transfers (BCA, Mandiri, BNI, BRI), credit/debit cards, GoPay, OVO, DANA, and ShopeePay.",
            },
            {
                question: "Is my payment information secure?",
                answer: "Absolutely. We use industry-standard SSL encryption and never store your full card details on our servers.",
            },
            {
                question: "Can I pay in installments?",
                answer: "Yes! We offer 0% installment plans for 3, 6, and 12 months on select credit cards for purchases over Rp 1,000,000.",
            },
        ],
    },
];

function FAQItem({ question, answer }: { question: string; answer: string }) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="border-b last:border-b-0">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex items-center justify-between py-4 text-left hover:text-primary transition-colors"
            >
                <span className="font-medium pr-4">{question}</span>
                <ChevronDown
                    className={cn(
                        "h-5 w-5 shrink-0 transition-transform",
                        isOpen && "rotate-180"
                    )}
                />
            </button>
            <div
                className={cn(
                    "overflow-hidden transition-all",
                    isOpen ? "max-h-96 pb-4" : "max-h-0"
                )}
            >
                <p className="text-muted-foreground">{answer}</p>
            </div>
        </div>
    );
}

export default function FAQPage() {
    return (
        <div className="container mx-auto px-4 py-12">
            {/* Hero */}
            <div className="text-center max-w-3xl mx-auto mb-12">
                <h1 className="text-4xl font-bold mb-4">Frequently Asked Questions</h1>
                <p className="text-lg text-muted-foreground">
                    Find answers to common questions about orders, shipping, returns, and more.
                </p>
            </div>

            {/* FAQ Categories */}
            <div className="max-w-3xl mx-auto space-y-8">
                {faqs.map((category) => (
                    <div key={category.category} className="bg-background border rounded-2xl p-6">
                        <h2 className="text-xl font-bold mb-4">{category.category}</h2>
                        <div>
                            {category.questions.map((faq) => (
                                <FAQItem
                                    key={faq.question}
                                    question={faq.question}
                                    answer={faq.answer}
                                />
                            ))}
                        </div>
                    </div>
                ))}
            </div>

            {/* Contact CTA */}
            <div className="max-w-3xl mx-auto mt-12 text-center bg-muted/50 rounded-2xl p-8">
                <h2 className="text-xl font-bold mb-2">Still have questions?</h2>
                <p className="text-muted-foreground mb-4">
                    Our customer support team is here to help.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <a
                        href="mailto:support@sneakerzone.id"
                        className="inline-block bg-primary text-primary-foreground px-6 py-3 rounded-full font-medium hover:bg-primary/90 transition-colors"
                    >
                        Email Us
                    </a>
                    <a
                        href="https://wa.me/6281234567890"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block bg-background border px-6 py-3 rounded-full font-medium hover:bg-muted transition-colors"
                    >
                        WhatsApp
                    </a>
                </div>
            </div>
        </div>
    );
}
