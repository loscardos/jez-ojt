import { Metadata } from "next";
import Image from "next/image";
import { Award, Users, Truck, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
    title: "About Us | SNEAKERZONE.ID",
    description: "Learn more about SNEAKERZONE.ID - Premium Sports Footwear",
};

const stats = [
    { label: "Brands", value: "200+" },
    { label: "Products", value: "2,000+" },
    { label: "Customers", value: "30,000+" },
    { label: "Years", value: "5+" },
];

const features = [
    {
        icon: Award,
        title: "100% Authentic",
        description: "Every product is guaranteed authentic with official brand warranty.",
    },
    {
        icon: Users,
        title: "Expert Team",
        description: "Our team of sneaker enthusiasts is here to help you find the perfect pair.",
    },
    {
        icon: Truck,
        title: "Fast Delivery",
        description: "Free shipping across Indonesia for orders over Rp 500,000.",
    },
    {
        icon: ShieldCheck,
        title: "Secure Shopping",
        description: "Shop with confidence with our secure payment and buyer protection.",
    },
];

export default function AboutPage() {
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
                        <a href="/" className="hover:text-foreground transition-colors">
                            Home
                        </a>
                        <span>/</span>
                        <span className="text-foreground font-medium">About Us</span>
                    </nav>

                    <div className="space-y-6">
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                            PREMIUM
                            <br />
                            SPORTS FOOTWEAR
                            <br />
                            DESTINATION
                        </h1>
                        <p className="text-muted-foreground max-w-md text-lg">
                            We are Indonesia&apos;s premier destination for authentic premium sports footwear.
                            Founded by sneaker enthusiasts, for sneaker enthusiasts.
                        </p>
                    </div>
                </div>
            </section>

            <div className="container mx-auto px-4 py-16">
                {/* Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-24">
                    {stats.map((stat) => (
                        <div key={stat.label} className="text-center p-6 bg-muted/50 rounded-2xl hover:bg-primary/5 transition-colors duration-300">
                            <p className="text-4xl font-bold text-primary mb-2">{stat.value}</p>
                            <p className="text-muted-foreground font-medium">{stat.label}</p>
                        </div>
                    ))}
                </div>

                {/* Story Section */}
                <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center mb-24">
                    <div className="relative aspect-square rounded-3xl overflow-hidden bg-muted/50 flex items-center justify-center group">
                        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                        <span className="text-muted-foreground font-medium z-10">Store Image</span>
                    </div>
                    <div>
                        <h2 className="text-3xl md:text-4xl font-bold mb-6">Our Story</h2>
                        <div className="space-y-4 text-muted-foreground text-lg leading-relaxed">
                            <p>
                                SNEAKERZONE.ID started in 2019 with a simple mission: to bring the best
                                authentic sneakers to Indonesian enthusiasts. What began as a small
                                passion project has grown into one of the most trusted names in the
                                Indonesian sneaker community.
                            </p>
                            <p>
                                We partner directly with official distributors and authorized retailers
                                to ensure every pair that reaches our customers is 100% authentic. No
                                fakes, no compromises.
                            </p>
                            <p>
                                Our team consists of dedicated sneaker lovers who understand the
                                importance of quality, authenticity, and customer satisfaction.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Features */}
                <div className="mb-24">
                    <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Why Choose Us</h2>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {features.map((feature, index) => (
                            <div
                                key={feature.title}
                                className="p-8 bg-background border rounded-3xl text-center hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                            >
                                <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                                    <feature.icon className="w-7 h-7 text-primary" />
                                </div>
                                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* CTA */}
                <div className="relative overflow-hidden rounded-3xl bg-primary text-primary-foreground p-12 lg:p-20 text-center">
                    {/* Decorative pattern */}
                    <div className="absolute inset-0 opacity-10">
                        <div className="absolute top-0 left-0 w-full h-full"
                            style={{
                                backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 1px)`,
                                backgroundSize: '32px 32px'
                            }}
                        />
                    </div>

                    <div className="relative z-10 max-w-2xl mx-auto">
                        <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to find your perfect pair?</h2>
                        <p className="text-primary-foreground/90 text-lg mb-10">
                            Browse our collection of authentic premium sneakers and elevate your style today.
                        </p>
                        <a
                            href="/products"
                            className="inline-flex items-center gap-2 bg-background text-foreground px-8 py-4 rounded-full font-bold hover:bg-background/90 transition-all shadow-lg hover:shadow-xl hover:-translate-y-1"
                        >
                            Shop Now
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}
