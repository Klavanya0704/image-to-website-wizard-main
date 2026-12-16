import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useState, useEffect, useRef } from "react";
import {
  Printer,
  Scissors,
  Settings,
  Cpu,
  Plane,
  Layers,
  Bot,
  Box,
  SlidersHorizontal,
  X,
  RotateCcw,
  Search,
  Sparkles,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

import { productsQuery, normalizeCategorySlug } from "@/lib/catalog";
import { ProductCard } from "@/components/site/ProductCard";
import { CategoryHero } from "@/components/site/CategoryHero";
import { ProductGridSkeleton, EmptyState, ErrorState } from "@/components/site/States";
import { inr } from "@/lib/format";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/category/$slug")({
  loader: ({ context }) => context.queryClient.ensureQueryData(productsQuery),
  component: CategoryDetail,
});

interface CategoryMeta {
  name: string;
  description: string;
  icon: React.ComponentType<any>;
  badge: string;
}

const CATEGORY_DETAILS: Record<string, CategoryMeta> = {
  "3d-printing": {
    name: "3D Printing",
    description: "Explore precision FDM, SLA, and resin 3D-printed products and prototypes.",
    icon: Printer,
    badge: "ADDITIVE FABRICATION",
  },
  "laser-cutting": {
    name: "Laser Cutting",
    description:
      "High-precision laser cutting & engraving across natural hardwood, optical acrylic, and layered wood.",
    icon: Scissors,
    badge: "CO2 PRECISION LASER",
  },
  "cnc-machining": {
    name: "CNC Machining",
    description:
      "Precision 3-axis and 5-axis CNC machining for metal, aluminum, wood and engineering prototypes.",
    icon: Settings,
    badge: "SUBTRACTIVE MANUFACTURING",
  },
  electronics: {
    name: "Electronics",
    description:
      "Explore IoT microcontrollers, sensor modules, development boards and prototype hardware.",
    icon: Cpu,
    badge: "CIRCUIT HARDWARE",
  },
  "drones-parts": {
    name: "Drones & Parts",
    description:
      "Explore professional drone frames, motors, flight components and precision FPV parts.",
    icon: Plane,
    badge: "AEROSPACE & FPV",
  },
  "acrylic-products": {
    name: "Acrylic Products",
    description:
      "Discover crystal-clear acrylic displays, custom engraved products, signs and desktop organizers.",
    icon: Layers,
    badge: "OPTICAL ACRYLIC",
  },
  "diy-kits": {
    name: "DIY Kits",
    description:
      "Explore hands-on STEM robotics kits, IoT development modules and maker workshop packages.",
    icon: Bot,
    badge: "HANDS-ON STEM",
  },
};

function CategoryDetail() {
  const params = Route.useParams() as Record<string, string | undefined>;

  // Parse current URL slug (e.g. "3d-printing")
  const currentCategory = normalizeCategorySlug(params["category"] || params["slug"] || "3d-printing");

  // Load products query
  const { data: allProducts = [], isLoading, error, refetch } = useQuery(productsQuery);

  const category = CATEGORY_DETAILS[currentCategory] || {
    name: currentCategory
      .split("-")
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(" "),
    description: "Explore our collection of innovative products and fabrication designs.",
    icon: Box,
    badge: "IDEA Lab",
  };

  // Exact match filter: ONLY products whose categorySlug exactly matches currentCategory
  const categoryProducts = allProducts.filter(
    (item) => item.categorySlug === currentCategory
  );

  const maxPriceLimit =
    categoryProducts.length > 0
      ? Math.max(...categoryProducts.map((p) => p.discount_price ?? p.price))
      : 10000;

  // States for filter conditions
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [selectedAvailability, setSelectedAvailability] = useState<string>("all");
  const [minRating, setMinRating] = useState<number>(0);
  const [maxPrice, setMaxPrice] = useState<number>(maxPriceLimit);
  const [sortBy, setSortBy] = useState<string>("featured");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState<boolean>(false);

  // Reset filter inputs and update price slider when category changes
  useEffect(() => {
    if (categoryProducts.length > 0) {
      const prices = categoryProducts.map((p) => p.discount_price ?? p.price);
      const max = Math.max(...prices);
      setMaxPrice(max);
    } else {
      setMaxPrice(10000);
    }
    setSearchTerm("");
    setSelectedAvailability("all");
    setMinRating(0);
    setSortBy("featured");
    setMobileFiltersOpen(false);
  }, [currentCategory, allProducts.length]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#F0F6FC] dark:bg-background">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-8 py-8">
          <div className="animate-pulse space-y-4 mb-8">
            <div className="h-8 w-48 bg-muted rounded"></div>
            <div className="h-4 w-96 bg-muted rounded"></div>
          </div>
          <ProductGridSkeleton count={8} />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[#F0F6FC] dark:bg-background">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-8 py-12">
          <ErrorState
            message="There was an error loading the product catalog. Please try again."
            onRetry={() => refetch()}
          />
        </div>
      </div>
    );
  }

  // Filter products by user inputs
  const filteredProducts = categoryProducts.filter((product) => {
    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase();
      const matchName = product.name.toLowerCase().includes(term);
      const matchDesc = product.description?.toLowerCase().includes(term) || false;
      const matchSub = product.subcategory?.toLowerCase().includes(term) || false;
      if (!matchName && !matchDesc && !matchSub) return false;
    }

    if (selectedAvailability === "in-stock" && (product.stock ?? 0) <= 0) {
      return false;
    }

    if (minRating > 0 && (product.rating ?? 0) < minRating) {
      return false;
    }

    const effectivePrice = product.discount_price ?? product.price;
    if (effectivePrice > maxPrice) {
      return false;
    }

    return true;
  });

  // Sort products
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    const priceA = a.discount_price ?? a.price;
    const priceB = b.discount_price ?? b.price;

    switch (sortBy) {
      case "price-asc":
        return priceA - priceB;
      case "price-desc":
        return priceB - priceA;
      case "rating-desc":
        return (b.rating ?? 0) - (a.rating ?? 0);
      case "newest": {
        const timeA = a.created_at ? new Date(a.created_at).getTime() : 0;
        const timeB = b.created_at ? new Date(b.created_at).getTime() : 0;
        return (isNaN(timeB) ? 0 : timeB) - (isNaN(timeA) ? 0 : timeA);
      }
      case "featured":
      default:
        if (a.featured && !b.featured) return -1;
        if (!a.featured && b.featured) return 1;
        return (b.rating ?? 0) - (a.rating ?? 0);
    }
  });

  const handleResetFilters = () => {
    setSearchTerm("");
    setSelectedAvailability("all");
    setMinRating(0);
    setMaxPrice(maxPriceLimit);
    setSortBy("featured");
  };

  const IconComp = category.icon;

  return (
    <motion.div
      key={currentCategory}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="min-h-screen bg-[#F0F6FC] dark:bg-background pb-16"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 pt-5 sm:pt-6 pb-4">
        {/* Rich Animated Category Hero Banner */}
        <CategoryHero
          slug={currentCategory}
          category={category}
          productCount={categoryProducts.length}
        />

        {/* Filter and Sort Toolbar */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-600 dark:text-slate-400">
            <span>Showing</span>
            <span className="font-bold text-[#102A43] dark:text-white">{sortedProducts.length}</span>
            <span>of {categoryProducts.length} products</span>
          </div>

          <div className="flex items-center gap-3">
            <label htmlFor="sort-select" className="text-xs text-slate-500 font-medium">
              Sort By:
            </label>
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-card px-3.5 py-2 text-xs font-bold text-slate-800 dark:text-slate-200 focus:border-[#1560BD] hover:border-blue-400 focus:outline-none cursor-pointer shadow-2xs transition-colors"
            >
              <option value="featured">Featured First</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating-desc">Highest Rated</option>
              <option value="newest">Newest Additions</option>
            </select>
          </div>
        </div>

        {/* Category Page Main Layout: Left Sidebar + Right Grid */}
        {categoryProducts.length === 0 ? (
          <EmptyState
            title={`No products in ${category.name}`}
            description="We are currently preparing new authentic makerspace prototypes for this category."
            actionLabel="Explore All Products"
            actionTo="/shop"
          />
        ) : (
          <div className="flex flex-col lg:flex-row gap-8 items-start">
            {/* Left Filter Sidebar with entrance animation */}
            <motion.aside
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
              className="hidden lg:block w-[280px] shrink-0 sticky top-32 rounded-3xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-card p-5 shadow-xs"
            >
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800 mb-5">
                <span className="text-xs font-bold uppercase tracking-wider text-[#102A43] dark:text-white flex items-center gap-1.5">
                  <SlidersHorizontal className="h-3.5 w-3.5 text-[#1560BD]" /> Filters
                </span>
                <motion.button
                  whileHover={{ y: -2, scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleResetFilters}
                  className="text-[11px] font-bold text-[#1560BD] hover:underline cursor-pointer flex items-center gap-1"
                >
                  <RotateCcw className="h-3 w-3" /> Reset
                </motion.button>
              </div>

              <div className="space-y-5">
                {/* Search */}
                <div>
                  <label className="text-[11px] font-bold uppercase tracking-wider text-[#52667A] dark:text-slate-400 block mb-2">
                    Search in {category.name}
                  </label>
                  <div className="relative">
                    <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-400" />
                    <input
                      type="text"
                      placeholder="Filter title or spec..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-card pl-8.5 pr-3 py-2 text-xs font-medium text-slate-800 dark:text-slate-200 placeholder:text-slate-400 focus:border-[#1560BD] hover:border-slate-300 focus:bg-white dark:bg-[#142F4A] focus:outline-none transition-all"
                    />
                  </div>
                </div>

                <div className="border-b border-slate-100 dark:border-slate-800" />

                {/* Price Range Slider */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-[11px] font-bold uppercase tracking-wider text-[#52667A] dark:text-slate-400">
                      Max Price
                    </label>
                    <span className="text-xs font-black text-[#1560BD] bg-blue-50 dark:bg-blue-950/60 px-2 py-0.5 rounded-full border border-blue-100 dark:border-blue-900">
                      {inr(maxPrice)}
                    </span>
                  </div>
                  <input
                    type="range"
                    min="100"
                    max={maxPriceLimit > 100 ? maxPriceLimit : 2499}
                    step="50"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(Number(e.target.value))}
                    className="w-full accent-[#1560BD] cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] font-semibold text-slate-400 mt-1">
                    <span>{inr(100)}</span>
                    <span>{inr(maxPriceLimit > 100 ? maxPriceLimit : 2499)}</span>
                  </div>
                </div>

                <div className="border-b border-slate-100 dark:border-slate-800" />

                {/* Availability */}
                <div>
                  <label className="text-[11px] font-bold uppercase tracking-wider text-[#52667A] dark:text-slate-400 block mb-2.5">
                    Availability
                  </label>
                  <label className="flex items-center gap-2.5 cursor-pointer group hover:translate-x-0.5 transition-transform">
                    <input
                      type="checkbox"
                      checked={selectedAvailability === "in-stock"}
                      onChange={(e) =>
                        setSelectedAvailability(e.target.checked ? "in-stock" : "all")
                      }
                      className="h-4 w-4 rounded border-slate-300 text-[#1560BD] focus:ring-[#1560BD] accent-[#1560BD] cursor-pointer group-hover:scale-105 transition-transform"
                    />
                    <span className="text-xs font-semibold text-slate-700 dark:text-slate-300 select-none group-hover:text-[#1560BD] transition-colors">
                      In Stock Only
                    </span>
                  </label>
                </div>

                <div className="border-b border-slate-100 dark:border-slate-800" />

                {/* Rating Filter */}
                <div>
                  <label className="text-[11px] font-bold uppercase tracking-wider text-[#52667A] dark:text-slate-400 block mb-2">
                    Minimum Rating
                  </label>
                  <select
                    value={minRating}
                    onChange={(e) => setMinRating(Number(e.target.value))}
                    aria-label="Filter by minimum rating"
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-card px-3 py-2 text-xs font-semibold text-slate-800 dark:text-slate-200 focus:border-[#1560BD] hover:border-slate-400 focus:outline-none cursor-pointer transition-colors"
                  >
                    <option value="0">All Ratings</option>
                    <option value="4">4★ &amp; Above</option>
                    <option value="3">3★ &amp; Above</option>
                    <option value="2">2★ &amp; Above</option>
                  </select>
                </div>
              </div>
            </motion.aside>

            {/* Right Product Grid with AnimatePresence */}
            <div className="flex-1 min-w-0">
              {/* Mobile Filter Toggle Button */}
              <div className="flex lg:hidden items-center justify-between pb-4 mb-4 border-b border-slate-200 dark:border-slate-800">
                <span className="text-xs font-semibold text-[#52667A] dark:text-[#B7C9DA]">
                  {sortedProducts.length} Products
                </span>
                <button
                  onClick={() => setMobileFiltersOpen(true)}
                  className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white dark:bg-[#142F4A] px-3.5 py-2 text-xs font-bold text-[#102A43] dark:text-[#F0F6FC] shadow-2xs cursor-pointer hover:border-blue-400 transition-colors"
                >
                  <SlidersHorizontal className="h-3.5 w-3.5" /> Filters
                </button>
              </div>

              {sortedProducts.length === 0 ? (
                <EmptyState
                  title="No matching products found"
                  description="Try adjusting your search query, price limit, or rating filter."
                  actionLabel="Clear All Filters"
                  onAction={handleResetFilters}
                />
              ) : (
                <div className="grid gap-4 sm:gap-5 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
                  <AnimatePresence mode="popLayout">
                    {sortedProducts.map((product, idx) => (
                      <ProductCard key={product.id} product={product} index={idx} />
                    ))}
                  </AnimatePresence>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Mobile Filters Drawer Modal */}
      <AnimatePresence>
        {mobileFiltersOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex lg:hidden bg-background/80 backdrop-blur-sm"
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 250 }}
              className="ml-auto w-full max-w-xs bg-white dark:bg-card border-l border-slate-200 dark:border-slate-800 p-6 shadow-2xl flex flex-col justify-between h-full"
            >
              <div className="space-y-6">
                <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-foreground">
                    Filters
                  </h3>
                  <button
                    onClick={() => setMobileFiltersOpen(false)}
                    className="rounded-lg p-1.5 text-muted-foreground hover:bg-muted cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                {/* Price slider */}
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-muted-foreground">Max Price:</span>
                    <span className="font-bold text-[#1560BD]">{inr(maxPrice)}</span>
                  </div>
                  <input
                    type="range"
                    min="100"
                    max={maxPriceLimit > 100 ? maxPriceLimit : 2499}
                    step="50"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(Number(e.target.value))}
                    className="w-full accent-[#1560BD]"
                  />
                </div>

                {/* Availability */}
                <div className="space-y-2">
                  <label className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground block">
                    Availability
                  </label>
                  <div className="flex items-center gap-2.5">
                    <input
                      type="checkbox"
                      id="in-stock-only-mobile"
                      checked={selectedAvailability === "in-stock"}
                      onChange={(e) => setSelectedAvailability(e.target.checked ? "in-stock" : "all")}
                      className="h-4 w-4 rounded border-border text-primary focus:ring-primary accent-[#1560BD] cursor-pointer"
                    />
                    <label
                      htmlFor="in-stock-only-mobile"
                      className="text-xs font-semibold text-foreground/80 cursor-pointer select-none"
                    >
                      In Stock Only
                    </label>
                  </div>
                </div>

                {/* Rating */}
                <div className="space-y-2">
                  <label className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground block">
                    Minimum Rating
                  </label>
                  <select
                    value={minRating}
                    onChange={(e) => setMinRating(Number(e.target.value))}
                    aria-label="Filter by minimum rating (mobile)"
                    className="w-full rounded-xl border border-border bg-background px-3 py-2 text-xs font-semibold focus:border-primary focus:outline-none cursor-pointer"
                  >
                    <option value="0">All Ratings</option>
                    <option value="4">4★ &amp; Above</option>
                    <option value="3">3★ &amp; Above</option>
                    <option value="2">2★ &amp; Above</option>
                  </select>
                </div>
              </div>

              <div className="pt-6 border-t border-border flex gap-3">
                <Button
                  variant="outline"
                  className="flex-1 font-semibold text-xs py-2.5 cursor-pointer rounded-xl"
                  onClick={() => {
                    handleResetFilters();
                    setMobileFiltersOpen(false);
                  }}
                >
                  Clear All
                </Button>
                <Button
                  onClick={() => setMobileFiltersOpen(false)}
                  className="flex-1 bg-[#1560BD] hover:bg-[#0F4C9A] text-white font-bold text-xs py-2.5 cursor-pointer rounded-xl"
                >
                  Apply
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
