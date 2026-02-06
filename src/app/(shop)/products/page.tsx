"use client";

import { useState, useEffect, useCallback, useRef, useMemo } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import { Search, SlidersHorizontal, X, Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ProductCard } from "@/components/products/product-card";
import { ProductGridSkeleton } from "@/components/ui/skeletons";
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { createClient } from "@/lib/supabase/client";
import type { Product, Category, Brand } from "@/types";

const ITEMS_PER_PAGE = 12;

// Available colors for filter
const AVAILABLE_COLORS = [
    { name: "Black", hex: "#000000" },
    { name: "White", hex: "#FFFFFF" },
    { name: "Red", hex: "#DC143C" },
    { name: "Blue", hex: "#4A90D9" },
    { name: "Green", hex: "#39FF14" },
    { name: "Orange", hex: "#FF6B35" },
    { name: "Teal", hex: "#20B2AA" },
    { name: "Gold", hex: "#FFD700" },
];

// Available sizes for filter
const AVAILABLE_SIZES = [36, 37, 38, 39, 40, 41, 42];

interface ProductForCard {
    id: string;
    name: string;
    slug: string;
    price: number;
    originalPrice: number | null;
    discountPercentage: number | null;
    image: string;
    rating: number;
    reviewCount: number;
}



export default function ProductsPage() {
    const router = useRouter();
    const searchParams = useSearchParams();

    // State
    const [products, setProducts] = useState<ProductForCard[]>([]);
    const [categories, setCategories] = useState<Category[]>([]);
    const [brands, setBrands] = useState<Brand[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isLoadingMore, setIsLoadingMore] = useState(false);
    const [hasMore, setHasMore] = useState(true);
    const [page, setPage] = useState(0);

    // Filters
    const [searchQuery, setSearchQuery] = useState(searchParams.get("q") || "");
    const [selectedCategory, setSelectedCategory] = useState(searchParams.get("category") || "");
    const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
    const [selectedColors, setSelectedColors] = useState<string[]>([]);
    const [selectedSizes, setSelectedSizes] = useState<number[]>([]);
    const [priceRange, setPriceRange] = useState([0, 2000000]);
    const [displayPriceRange, setDisplayPriceRange] = useState([0, 2000000]);
    const [sortBy, setSortBy] = useState(searchParams.get("sort") || "popular");

    // Special filters from nav links
    const isOnSale = searchParams.get("discount") === "true";
    const isNewArrivals = searchParams.get("new") === "true";

    // Handle price commit - only triggers when user releases slider
    const handlePriceCommit = (value: number[]) => {
        setPriceRange(value);
    };

    const observerRef = useRef<HTMLDivElement>(null);
    const supabase = createClient();

    // Transform product for display
    const transformProduct = (product: Product): ProductForCard => ({
        id: product.id,
        name: product.name,
        slug: product.slug,
        price: product.price,
        originalPrice: product.original_price,
        discountPercentage: product.discount_percentage,
        image: product.images?.[0] || "/images/products/placeholder.png",
        rating: product.avg_rating,
        reviewCount: product.review_count,
    });

    // Fetch categories and brands
    const [isLoadingFilters, setIsLoadingFilters] = useState(true);

    useEffect(() => {
        async function fetchFilters() {
            setIsLoadingFilters(true);
            const [categoriesRes, brandsRes] = await Promise.all([
                supabase.from("categories").select("*").order("name"),
                supabase.from("brands").select("*").order("name"),
            ]);
            setCategories(categoriesRes.data || []);
            setBrands(brandsRes.data || []);
            setIsLoadingFilters(false);
        }
        fetchFilters();
    }, []);

    // Fetch products
    const fetchProducts = useCallback(async (reset = false) => {
        const currentPage = reset ? 0 : page;

        if (reset) {
            setIsLoading(true);
            setPage(0);
        } else {
            setIsLoadingMore(true);
        }

        let query = supabase
            .from("products")
            .select("*", { count: "exact" });

        // Search
        if (searchQuery) {
            query = query.ilike("name", `%${searchQuery}%`);
        }

        // Category filter
        if (selectedCategory) {
            const { data: category } = await supabase
                .from("categories")
                .select("id")
                .eq("slug", selectedCategory)
                .single() as { data: { id: string } | null };
            if (category) {
                query = query.eq("category_id", category.id);
            }
        }

        // Brand filter
        if (selectedBrands.length > 0) {
            query = query.in("brand_id", selectedBrands);
        }

        // Color and Size filter - query variants to get matching product IDs
        if (selectedColors.length > 0 || selectedSizes.length > 0) {
            let variantQuery = supabase
                .from("product_variants")
                .select("product_id");

            if (selectedColors.length > 0) {
                variantQuery = variantQuery.in("color", selectedColors);
            }

            if (selectedSizes.length > 0) {
                variantQuery = variantQuery.in("size", selectedSizes);
            }

            const { data: variants } = await variantQuery as { data: { product_id: string }[] | null };

            if (variants && variants.length > 0) {
                const productIds = [...new Set(variants.map(v => v.product_id))];
                query = query.in("id", productIds);
            } else {
                // No matching variants, return empty
                setProducts([]);
                setHasMore(false);
                setIsLoading(false);
                setIsLoadingMore(false);
                return;
            }
        }

        // Price filter
        query = query.gte("price", priceRange[0]).lte("price", priceRange[1]);

        // On Sale filter - products with discount
        if (isOnSale) {
            query = query.gt("discount_percentage", 0);
        }

        // New Arrivals filter - products created in last 30 days
        if (isNewArrivals) {
            const thirtyDaysAgo = new Date();
            thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
            query = query.gte("created_at", thirtyDaysAgo.toISOString());
        }

        // Sorting
        switch (sortBy) {
            case "newest":
                query = query.order("created_at", { ascending: false });
                break;
            case "price-low":
                query = query.order("price", { ascending: true });
                break;
            case "price-high":
                query = query.order("price", { ascending: false });
                break;
            case "popular":
            default:
                query = query.order("review_count", { ascending: false });
                break;
        }

        // Pagination
        const from = currentPage * ITEMS_PER_PAGE;
        const to = from + ITEMS_PER_PAGE - 1;
        query = query.range(from, to);

        const { data, count, error } = await query;

        if (error) {
            console.error("Error fetching products:", error);
            setIsLoading(false);
            setIsLoadingMore(false);
            return;
        }

        const transformedProducts = (data || []).map(transformProduct);

        if (reset) {
            setProducts(transformedProducts);
        } else {
            setProducts((prev) => [...prev, ...transformedProducts]);
        }

        setHasMore((count || 0) > (currentPage + 1) * ITEMS_PER_PAGE);
        setIsLoading(false);
        setIsLoadingMore(false);
    }, [searchQuery, selectedCategory, selectedBrands, selectedColors, selectedSizes, priceRange, sortBy, page, isOnSale, isNewArrivals]);

    // Initial load and filter changes
    useEffect(() => {
        fetchProducts(true);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [searchQuery, selectedCategory, selectedBrands, selectedColors, selectedSizes, priceRange, sortBy]);

    // Load more when scrolling
    useEffect(() => {
        if (page > 0) {
            fetchProducts(false);
        }
    }, [page]);

    // Infinite scroll observer
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0].isIntersecting && hasMore && !isLoadingMore && !isLoading) {
                    setPage((prev) => prev + 1);
                }
            },
            { threshold: 0.1 }
        );

        if (observerRef.current) {
            observer.observe(observerRef.current);
        }

        return () => observer.disconnect();
    }, [hasMore, isLoadingMore, isLoading]);

    // Update URL params
    const updateUrlParams = (key: string, value: string) => {
        const params = new URLSearchParams(searchParams.toString());
        if (value) {
            params.set(key, value);
        } else {
            params.delete(key);
        }
        router.push(`/products?${params.toString()}`, { scroll: false });
    };

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        updateUrlParams("q", searchQuery);
    };

    const handleCategoryChange = (category: string) => {
        setSelectedCategory(category);
        updateUrlParams("category", category);
    };

    const handleSortChange = (sort: string) => {
        setSortBy(sort);
        updateUrlParams("sort", sort);
    };

    const toggleBrand = (brandId: string) => {
        setSelectedBrands((prev) =>
            prev.includes(brandId)
                ? prev.filter((id) => id !== brandId)
                : [...prev, brandId]
        );
    };

    const toggleColor = (colorName: string) => {
        setSelectedColors((prev) =>
            prev.includes(colorName)
                ? prev.filter((c) => c !== colorName)
                : [...prev, colorName]
        );
    };

    const toggleSize = (size: number) => {
        setSelectedSizes((prev) =>
            prev.includes(size)
                ? prev.filter((s) => s !== size)
                : [...prev, size]
        );
    };

    const clearFilters = () => {
        setSearchQuery("");
        setSelectedCategory("");
        setSelectedBrands([]);
        setSelectedColors([]);
        setSelectedSizes([]);
        setPriceRange([0, 2000000]);
        setDisplayPriceRange([0, 2000000]);
        setSortBy("popular");
        router.push("/products", { scroll: false });
    };

    const hasActiveFilters = searchQuery || selectedCategory || selectedBrands.length > 0 || selectedColors.length > 0 || selectedSizes.length > 0 || priceRange[0] > 0 || priceRange[1] < 2000000;

    const activeFilterCount = useMemo(() => {
        let count = 0;
        if (selectedCategory) count++;
        if (selectedBrands.length > 0) count += selectedBrands.length;
        if (selectedColors.length > 0) count += selectedColors.length;
        if (selectedSizes.length > 0) count += selectedSizes.length;
        if (priceRange[0] > 0 || priceRange[1] < 2000000) count++;
        return count;
    }, [selectedCategory, selectedBrands, selectedColors, selectedSizes, priceRange]);

    const formatPrice = (price: number) => {
        return new Intl.NumberFormat("id-ID", {
            style: "currency",
            currency: "IDR",
            minimumFractionDigits: 0,
            maximumFractionDigits: 0,
        }).format(price);
    };

    // Filter Skeleton
    const FilterSkeleton = () => (
        <div className="space-y-4 animate-pulse">
            {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="space-y-2">
                    <div className="h-5 bg-muted rounded w-24" />
                    <div className="space-y-1">
                        {[1, 2, 3].map((j) => (
                            <div key={j} className="h-8 bg-muted rounded" />
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );

    // Filter Sidebar Content
    const FilterContent = () => {
        if (isLoadingFilters) {
            return <FilterSkeleton />;
        }

        return (
            <Accordion type="multiple" defaultValue={["categories", "brands", "colors", "sizes", "price"]} className="w-full">
                {/* Categories */}
                <AccordionItem value="categories">
                    <AccordionTrigger className="text-sm font-semibold hover:no-underline">
                        Categories
                    </AccordionTrigger>
                    <AccordionContent>
                        <div className="space-y-1">
                            <button
                                onClick={() => handleCategoryChange("")}
                                className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${!selectedCategory
                                    ? "bg-primary/10 text-primary font-medium"
                                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                                    }`}
                            >
                                All Categories
                            </button>
                            {categories.map((category) => (
                                <button
                                    key={category.id}
                                    onClick={() => handleCategoryChange(category.slug)}
                                    className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${selectedCategory === category.slug
                                        ? "bg-primary/10 text-primary font-medium"
                                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                                        }`}
                                >
                                    {category.name}
                                </button>
                            ))}
                        </div>
                    </AccordionContent>
                </AccordionItem>

                {/* Brands */}
                <AccordionItem value="brands">
                    <AccordionTrigger className="text-sm font-semibold hover:no-underline">
                        Brands
                    </AccordionTrigger>
                    <AccordionContent>
                        <div className="space-y-2">
                            {brands.map((brand) => (
                                <label
                                    key={brand.id}
                                    className="flex items-center gap-3 cursor-pointer group"
                                >
                                    <Checkbox
                                        checked={selectedBrands.includes(brand.id)}
                                        onCheckedChange={() => toggleBrand(brand.id)}
                                        className="data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                                    />
                                    <span className={`text-sm transition-colors ${selectedBrands.includes(brand.id)
                                        ? "text-foreground font-medium"
                                        : "text-muted-foreground group-hover:text-foreground"
                                        }`}>
                                        {brand.name}
                                    </span>
                                </label>
                            ))}
                        </div>
                    </AccordionContent>
                </AccordionItem>

                {/* Colors */}
                <AccordionItem value="colors">
                    <AccordionTrigger className="text-sm font-semibold hover:no-underline">
                        Colors
                    </AccordionTrigger>
                    <AccordionContent>
                        <div className="flex flex-wrap gap-3 p-1">
                            {AVAILABLE_COLORS.map((color) => (
                                <button
                                    key={color.name}
                                    onClick={() => toggleColor(color.name)}
                                    className={`w-8 h-8 rounded-full border-2 transition-all ${selectedColors.includes(color.name)
                                        ? "border-primary ring-2 ring-primary ring-offset-2"
                                        : "border-border hover:border-muted-foreground"
                                        }`}
                                    style={{ backgroundColor: color.hex }}
                                    title={color.name}
                                />
                            ))}
                        </div>
                    </AccordionContent>
                </AccordionItem>

                {/* Sizes */}
                <AccordionItem value="sizes">
                    <AccordionTrigger className="text-sm font-semibold hover:no-underline">
                        Sizes
                    </AccordionTrigger>
                    <AccordionContent>
                        <div className="flex flex-wrap gap-2">
                            {AVAILABLE_SIZES.map((size) => (
                                <button
                                    key={size}
                                    onClick={() => toggleSize(size)}
                                    className={`min-w-[40px] h-10 px-3 rounded-lg border text-sm font-medium transition-all ${selectedSizes.includes(size)
                                        ? "bg-primary text-primary-foreground border-primary"
                                        : "border-border text-muted-foreground hover:border-foreground hover:text-foreground"
                                        }`}
                                >
                                    {size}
                                </button>
                            ))}
                        </div>
                    </AccordionContent>
                </AccordionItem>

                {/* Price Range */}
                <AccordionItem value="price">
                    <AccordionTrigger className="text-sm font-semibold hover:no-underline">
                        Price Range
                    </AccordionTrigger>
                    <AccordionContent>
                        <div className="pt-4 pb-2 px-2">
                            <Slider
                                value={displayPriceRange}
                                onValueChange={setDisplayPriceRange}
                                onValueCommit={(value: number[]) => setPriceRange(value)}
                                min={0}
                                max={2000000}
                                step={50000}
                                className="cursor-pointer"
                            />
                            <div className="flex justify-between text-sm mt-3">
                                <span className="text-muted-foreground">{formatPrice(displayPriceRange[0])}</span>
                                <span className="text-muted-foreground">{formatPrice(displayPriceRange[1])}</span>
                            </div>
                        </div>
                    </AccordionContent>
                </AccordionItem>
            </Accordion>
        );
    };

    return (
        <div className="container mx-auto px-4 py-8">
            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
                <Link href="/" className="hover:text-foreground">
                    Home
                </Link>
                <span>/</span>
                <span className="text-foreground">Products</span>
                {selectedCategory && (
                    <>
                        <span>/</span>
                        <span className="text-foreground capitalize">{selectedCategory}</span>
                    </>
                )}
            </nav>

            <div className="flex flex-col md:flex-row gap-8">
                {/* Desktop Sidebar */}
                <aside className="hidden md:block w-64 shrink-0">
                    <div className="sticky top-24">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="font-semibold text-lg">Filters</h2>
                            {hasActiveFilters && (
                                <button
                                    onClick={clearFilters}
                                    className="text-sm text-muted-foreground hover:text-destructive transition-colors"
                                >
                                    Clear all
                                </button>
                            )}
                        </div>
                        <FilterContent />
                    </div>
                </aside>

                {/* Main Content */}
                <main className="flex-1">
                    {/* Header */}
                    <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center mb-6">
                        <h1 className="text-2xl font-bold">
                            {isOnSale ? (
                                "On Sale"
                            ) : isNewArrivals ? (
                                "New Arrivals"
                            ) : selectedCategory ? (
                                <span className="capitalize">{selectedCategory}</span>
                            ) : (
                                "All Products"
                            )}
                        </h1>

                        <div className="flex gap-2 w-full sm:w-auto">
                            {/* Search */}
                            <form onSubmit={handleSearch} className="flex-1 sm:w-64">
                                <div className="relative">
                                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                    <Input
                                        placeholder="Search products..."
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                        className="pl-9 pr-8"
                                    />
                                    {searchQuery && (
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setSearchQuery("");
                                                updateUrlParams("q", "");
                                            }}
                                            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                                        >
                                            <X className="h-4 w-4" />
                                        </button>
                                    )}
                                </div>
                            </form>

                            {/* Sort */}
                            <Select value={sortBy} onValueChange={handleSortChange}>
                                <SelectTrigger className="w-[140px]">
                                    <SelectValue placeholder="Sort by" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="popular">Popular</SelectItem>
                                    <SelectItem value="newest">Newest</SelectItem>
                                    <SelectItem value="price-low">Price: Low</SelectItem>
                                    <SelectItem value="price-high">Price: High</SelectItem>
                                </SelectContent>
                            </Select>

                            {/* Mobile Filter Button */}
                            <Sheet>
                                <SheetTrigger asChild>
                                    <Button variant="outline" size="icon" className="md:hidden relative">
                                        <SlidersHorizontal className="h-4 w-4" />
                                        {activeFilterCount > 0 && (
                                            <span className="absolute -top-1 -right-1 w-5 h-5 bg-primary text-primary-foreground text-xs rounded-full flex items-center justify-center">
                                                {activeFilterCount}
                                            </span>
                                        )}
                                    </Button>
                                </SheetTrigger>
                                <SheetContent side="right" className="w-[320px] overflow-y-auto">
                                    <SheetHeader>
                                        <div className="flex items-center justify-between">
                                            <SheetTitle>Filters</SheetTitle>
                                            {hasActiveFilters && (
                                                <button
                                                    onClick={clearFilters}
                                                    className="text-sm text-muted-foreground hover:text-destructive transition-colors"
                                                >
                                                    Clear all
                                                </button>
                                            )}
                                        </div>
                                    </SheetHeader>
                                    <div className="mt-6 pb-8">
                                        <FilterContent />
                                    </div>
                                </SheetContent>
                            </Sheet>
                        </div>
                    </div>

                    {/* Active Filters */}
                    {hasActiveFilters && (
                        <div className="flex flex-wrap gap-2 mb-6">
                            {searchQuery && (
                                <span className="inline-flex items-center gap-1 px-3 py-1 bg-muted rounded-full text-sm">
                                    Search: {searchQuery}
                                    <button onClick={() => { setSearchQuery(""); updateUrlParams("q", ""); }}>
                                        <X className="h-3 w-3" />
                                    </button>
                                </span>
                            )}
                            {selectedCategory && (
                                <span className="inline-flex items-center gap-1 px-3 py-1 bg-muted rounded-full text-sm capitalize">
                                    {selectedCategory}
                                    <button onClick={() => handleCategoryChange("")}>
                                        <X className="h-3 w-3" />
                                    </button>
                                </span>
                            )}
                            {selectedBrands.length > 0 && (
                                <span className="inline-flex items-center gap-1 px-3 py-1 bg-muted rounded-full text-sm">
                                    {selectedBrands.length} brand(s)
                                    <button onClick={() => setSelectedBrands([])}>
                                        <X className="h-3 w-3" />
                                    </button>
                                </span>
                            )}
                            {selectedColors.length > 0 && (
                                <span className="inline-flex items-center gap-1 px-3 py-1 bg-muted rounded-full text-sm">
                                    {selectedColors.length} color(s)
                                    <button onClick={() => setSelectedColors([])}>
                                        <X className="h-3 w-3" />
                                    </button>
                                </span>
                            )}
                            {selectedSizes.length > 0 && (
                                <span className="inline-flex items-center gap-1 px-3 py-1 bg-muted rounded-full text-sm">
                                    {selectedSizes.length} size(s)
                                    <button onClick={() => setSelectedSizes([])}>
                                        <X className="h-3 w-3" />
                                    </button>
                                </span>
                            )}
                        </div>
                    )}

                    {/* Products Grid */}
                    {isLoading ? (
                        <ProductGridSkeleton count={8} />
                    ) : products.length === 0 ? (
                        <div className="text-center py-16">
                            <p className="text-muted-foreground mb-4">No products found</p>
                            <Button variant="outline" onClick={clearFilters}>
                                Clear Filters
                            </Button>
                        </div>
                    ) : (
                        <>
                            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
                                {products.map((product) => (
                                    <ProductCard key={product.id} product={product} />
                                ))}
                            </div>

                            {/* Infinite Scroll Trigger */}
                            <div ref={observerRef} className="flex justify-center py-8">
                                {isLoadingMore && (
                                    <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
                                )}
                                {!hasMore && products.length > 0 && (
                                    <p className="text-muted-foreground text-sm">
                                        You&apos;ve reached the end
                                    </p>
                                )}
                            </div>
                        </>
                    )}
                </main>
            </div>
        </div>
    );
}
