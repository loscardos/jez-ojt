import Link from "next/link";
import { Facebook, Instagram, Twitter, Github } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const footerLinks = {
    company: [
        { key: 1, label: "About", href: "/about" },
        { key: 2, label: "Features", href: "/faq" },
        { key: 3, label: "Works", href: "/faq" },
        { key: 4, label: "Career", href: "/faq" },
    ],
    help: [
        { key: 1, label: "Customer Support", href: "/faq" },
        { key: 2, label: "Delivery Details", href: "/faq" },
        { key: 3, label: "Terms & Conditions", href: "/faq" },
        { key: 4, label: "Privacy Policy", href: "/faq" },
    ],
    faq: [
        { key: 1, label: "Account", href: "/account" },
        { key: 2, label: "Manage Deliveries", href: "/faq" },
        { key: 3, label: "Orders", href: "/faq" },
        { key: 4, label: "Payments", href: "/faq" },
    ],
};

const paymentMethods = [
    { name: "Visa", image: "/images/footers/visa.png" },
    { name: "Mastercard", image: "/images/footers/master-card.png" },
    { name: "PayPal", image: "/images/footers/paypal.png" },
    { name: "Apple Pay", image: "/images/footers/apple-pay.png" },
    { name: "Google Pay", image: "/images/footers/google-pay.png" },
];

export function Footer() {
    return (
        <footer className="bg-muted/30">
            {/* Newsletter section */}
            <div className="bg-primary text-primary-foreground">
                <div className="container mx-auto px-4 py-8 md:py-12">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                        <h2 className="text-2xl md:text-3xl font-bold max-w-md text-center md:text-left">
                            STAY UP TO DATE ABOUT OUR LATEST OFFERS
                        </h2>
                        <div className="flex flex-col gap-3 w-full max-w-md">
                            <div className="relative">
                                <Input
                                    type="email"
                                    placeholder="Enter your email address"
                                    className="bg-white text-foreground pl-10"
                                />
                                <svg
                                    className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                                    />
                                </svg>
                            </div>
                            <Button variant="secondary" className="w-full">
                                Subscribe to Newsletter
                            </Button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main footer */}
            <div className="container mx-auto px-4 py-12">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    {/* Brand info */}
                    <div className="col-span-2 md:col-span-1">
                        <Link href="/" className="inline-block mb-4">
                            <span className="text-xl font-bold">SNEAKERZONE.ID</span>
                        </Link>
                        <p className="text-muted-foreground text-sm mb-6">
                            Meticulously curated sneakers designed for those who value style
                            and substance.
                        </p>
                        <div className="flex gap-3">
                            <Link
                                href="#"
                                className="h-8 w-8 rounded-full border flex items-center justify-center hover:bg-foreground hover:text-background transition-colors"
                            >
                                <Twitter className="h-4 w-4" />
                            </Link>
                            <Link
                                href="#"
                                className="h-8 w-8 rounded-full border flex items-center justify-center hover:bg-foreground hover:text-background transition-colors"
                            >
                                <Facebook className="h-4 w-4" />
                            </Link>
                            <Link
                                href="#"
                                className="h-8 w-8 rounded-full border flex items-center justify-center hover:bg-foreground hover:text-background transition-colors"
                            >
                                <Instagram className="h-4 w-4" />
                            </Link>
                            <Link
                                href="#"
                                className="h-8 w-8 rounded-full border flex items-center justify-center hover:bg-foreground hover:text-background transition-colors"
                            >
                                <Github className="h-4 w-4" />
                            </Link>
                        </div>
                    </div>

                    {/* Company links */}
                    <div>
                        <h3 className="font-semibold mb-4">COMPANY</h3>
                        <ul className="space-y-3">
                            {footerLinks.company.map((link) => (
                                <li key={link.key}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Help links */}
                    <div>
                        <h3 className="font-semibold mb-4">HELP</h3>
                        <ul className="space-y-3">
                            {footerLinks.help.map((link) => (
                                <li key={link.key}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* FAQ links */}
                    <div>
                        <h3 className="font-semibold mb-4">FAQ</h3>
                        <ul className="space-y-3">
                            {footerLinks.faq.map((link) => (
                                <li key={link.key}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Copyright & Payments */}
                <div className="border-t mt-10 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-sm text-muted-foreground text-center md:text-left">
                        Sneakerzone.id © 2000-2026. All Rights Reserved.
                    </p>
                    <div className="flex flex-nowrap gap-2 justify-center md:justify-end overflow-x-auto pb-1">
                        {paymentMethods.map((method) => (
                            <div
                                key={method.name}
                                className="h-6 md:h-8 bg-white rounded border flex items-center justify-center px-2 overflow-hidden"
                            >
                                <img
                                    src={method.image}
                                    alt={method.name}
                                    className="h-full w-auto object-contain"
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
}
