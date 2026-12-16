import { useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import {
  ArrowRight,
  ShieldCheck,
  CreditCard,
  Truck,
  Clock,
  Box,
  Scissors,
  Settings,
  Cpu,
  Plane,
  Layers,
  Gift,
  Star,
  Zap,
  ShoppingCart,
  GraduationCap,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Headphones,
  CheckCircle2,
  Lock,
  Compass,
  Award,
  Users,
} from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "sonner";

import { productsQuery } from "@/lib/catalog";
import { ProductCard } from "@/components/site/ProductCard";
import { HeroCarousel } from "@/components/site/HeroCarousel";
import { StudentOfferBanner } from "@/components/site/StudentOfferBanner";
import { useStore } from "@/lib/store";
import { inr, safeCopyText } from "@/lib/format";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ACTE IDEA LAB – Where Ideas Become Reality" },
      {
        name: "description",
        content:
          "High-quality 3D printed, laser cut, CNC machined products and electronics for innovators, makers, and creators.",
      },
      { property: "og:title", content: "ACTE IDEA LAB – Where Ideas Become Reality" },
      {
        property: "og:description",
        content:
          "High-quality 3D printed, laser cut, CNC machined products and electronics for innovators, makers, and creators.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const categories = [
  {
    name: "3D Printing",
    icon: Box,
    bg: "bg-[#E8F1FA]",
    iconColor: "text-[#1560BD]",
    slug: "3d-printing",
  },
  {
    name: "Laser Cutting",
    icon: Scissors,
    bg: "bg-[#FFF4DC]",
    iconColor: "text-[#D98A10]",
    slug: "laser-cutting",
  },
  {
    name: "CNC Machining",
    icon: Settings,
    bg: "bg-[#E8F1FA]",
    iconColor: "text-[#0F4C9A]",
    slug: "cnc-machining",
  },
  {
    name: "Electronics",
    icon: Cpu,
    bg: "bg-[#E8F1FA]",
    iconColor: "text-[#1560BD]",
    slug: "electronics",
  },
  {
    name: "Drones & Parts",
    icon: Plane,
    bg: "bg-[#E8F1FA]",
    iconColor: "text-[#2F7AD4]",
    slug: "drones-parts",
  },
  {
    name: "Acrylic Products",
    icon: Layers,
    bg: "bg-[#F0F6FC]",
    iconColor: "text-[#102A43]",
    slug: "acrylic-products",
  },
  {
    name: "DIY Kits",
    icon: Gift,
    bg: "bg-[#FFF4DC]",
    iconColor: "text-[#D98A10]",
    slug: "diy-kits",
  },
];

function Index() {
  const { data: allProducts = [] } = useQuery(productsQuery);
  const featuredProducts = allProducts.slice(0, 8);
  const popular3d = allProducts.filter((p) => p.categorySlug === "3d-printing").slice(0, 4);
  const popularLaser = allProducts.filter((p) => p.categorySlug === "laser-cutting").slice(0, 4);

  return (
    <div className="bg-background pb-16">
      {/* 1. Centered Hero Carousel + 2. Student Offer Banner (Main Background) */}
      <div className="bg-background pb-10 sm:pb-12 space-y-8 sm:space-y-10">
        <HeroCarousel />
        <StudentOfferBanner />
      </div>

      {/* 3. Category Grid Section (Secondary Section Background) */}
      <div className="bg-section border-y border-border py-10 sm:py-14">
        <section id="categories" className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex items-end justify-between">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-primary">
                Fabrication Capabilities
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-foreground tracking-tight">
                Explore Our Makerspace Categories
              </h2>
            </div>
            <Link
              to="/shop"
              className="text-xs sm:text-sm font-bold text-primary hover:underline flex items-center gap-1"
            >
              View All <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-3.5 sm:gap-4">
            {categories.map((cat, idx) => {
              const Icon = cat.icon;
              return (
                <Link
                  key={cat.slug}
                  to="/category/$slug"
                  params={{ slug: cat.slug }}
                  className="group"
                >
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.04, duration: 0.3 }}
                    whileHover={{ y: -6, scale: 1.02 }}
                    className="flex flex-col items-center justify-center p-4 sm:p-5 rounded-2xl border border-border bg-card shadow-xs hover:shadow-lg hover:border-primary/60 transition-all duration-300 text-center cursor-pointer h-full"
                  >
                    <div
                      className={`flex h-13 w-13 items-center justify-center rounded-2xl ${cat.bg} dark:bg-[#193B5B] ${cat.iconColor} dark:text-[#F5A623] mb-3 group-hover:scale-110 transition-transform duration-300 shadow-inner`}
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="text-xs sm:text-sm font-extrabold text-foreground group-hover:text-primary transition-colors leading-tight">
                      {cat.name}
                    </span>
                  </motion.div>
                </Link>
              );
            })}
          </div>
        </section>
      </div>

      {/* 4. Featured Products Section (Main Background) */}
      <div className="bg-background py-10 sm:py-14">
        <section className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex items-end justify-between">
            <div>
              <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-primary">
                <Sparkles className="h-4 w-4 text-[#F5A623]" /> Fresh From The Lab
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-foreground tracking-tight">
                Featured Lab Innovations
              </h2>
            </div>
            <Link
              to="/shop"
              className="text-xs sm:text-sm font-bold text-primary hover:underline flex items-center gap-1"
            >
              Shop All ({allProducts.length}) <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-4 sm:gap-5 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
            {featuredProducts.map((product, idx) => (
              <ProductCard key={product.id} product={product} index={idx} />
            ))}
          </div>
        </section>
      </div>

      {/* 5. 3D Printing & Laser Cutting Highlights (Secondary Section Background) */}
      <div className="bg-section border-y border-border py-10 sm:py-14">
        <section className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Authentic 3D Printing Section */}
          <div>
            <div className="mb-6 flex items-end justify-between">
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-[#1560BD]">
                  Additive Manufacturing
                </div>
                <h3 className="text-xl sm:text-2xl font-black text-[#102A43] dark:text-white">
                  3D Printed Designs &amp; Prototypes
                </h3>
              </div>
              <Link
                to="/category/$slug"
                params={{ slug: "3d-printing" }}
                className="text-xs sm:text-sm font-bold text-[#1560BD] hover:underline flex items-center gap-1"
              >
                Explore 3D Printing (
                {allProducts.filter((p) => p.categorySlug === "3d-printing").length}){" "}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid gap-4 sm:gap-5 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
              {popular3d.map((product, idx) => (
                <ProductCard key={product.id} product={product} index={idx} />
              ))}
            </div>
          </div>

          {/* Authentic Laser Cutting Section */}
          <div>
            <div className="mb-6 flex items-end justify-between">
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-[#D98A10]">
                  CO2 Precision Cutting
                </div>
                <h3 className="text-xl sm:text-2xl font-black text-[#102A43] dark:text-white">
                  Laser Cut &amp; Engraved Creations
                </h3>
              </div>
              <Link
                to="/category/$slug"
                params={{ slug: "laser-cutting" }}
                className="text-xs sm:text-sm font-bold text-[#1560BD] hover:underline flex items-center gap-1"
              >
                Explore Laser Cutting (
                {allProducts.filter((p) => p.categorySlug === "laser-cutting").length}){" "}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid gap-4 sm:gap-5 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
              {popularLaser.map((product, idx) => (
                <ProductCard key={product.id} product={product} index={idx} />
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* 6. Statistics Strip & 7. Bottom CTA Card (Main Background) */}
      <div className="bg-background pt-10 sm:pt-14 space-y-10 sm:space-y-12">
        <section className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl bg-card border border-border p-6 sm:p-8 shadow-xs"
          >
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 divide-y sm:divide-y-0 sm:divide-x divide-border">
              <div className="flex flex-col items-center justify-center text-center pt-2 sm:pt-0">
                <span className="text-3xl sm:text-4xl font-black text-primary tracking-tight">
                  500+
                </span>
                <span className="text-xs sm:text-sm font-bold text-muted-foreground mt-1">
                  Prototypes Fabricated
                </span>
              </div>

              <div className="flex flex-col items-center justify-center text-center pt-4 sm:pt-0 sm:pl-6">
                <span className="text-3xl sm:text-4xl font-black text-primary tracking-tight">
                  3,500+
                </span>
                <span className="text-xs sm:text-sm font-bold text-muted-foreground mt-1">
                  Student Innovators
                </span>
              </div>

              <div className="flex flex-col items-center justify-center text-center pt-4 sm:pt-0 sm:pl-6">
                <span className="text-3xl sm:text-4xl font-black text-primary tracking-tight">
                  114
                </span>
                <span className="text-xs sm:text-sm font-bold text-muted-foreground mt-1">
                  Verified Products
                </span>
              </div>

              <div className="flex flex-col items-center justify-center text-center pt-4 sm:pt-0 sm:pl-6">
                <span className="text-3xl sm:text-4xl font-black text-primary tracking-tight">
                  100%
                </span>
                <span className="text-xs sm:text-sm font-bold text-muted-foreground mt-1">
                  AICTE IDEA Lab Certified
                </span>
              </div>
            </div>
          </motion.div>
        </section>

        {/* 7. Bottom CTA Card */}
        <section className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl bg-card border border-border p-6 sm:p-10 lg:p-12 shadow-xs"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6 space-y-3 text-center lg:text-left">
                <h3 className="text-2xl sm:text-3xl lg:text-4xl font-black text-foreground tracking-tight">
                  Have a Custom Idea? <span className="text-primary">We Make It Real.</span>
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground font-medium max-w-lg leading-relaxed">
                  Upload your CAD model or sketch. Our engineers and makerspace machinery will
                  fabricate it to exact tolerances.
                </p>
                <div className="pt-2">
                  <Link
                    to="/makerspace"
                    className="inline-flex items-center gap-2 rounded-full bg-[#F5A623] hover:bg-[#D98A10] text-[#102A43] px-6 py-3 text-xs font-extrabold shadow-sm transition-all"
                  >
                    Launch Makerspace Studio <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6 grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 text-center">
                <div className="flex flex-col items-center space-y-1.5">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-section dark:bg-[#193B5B] text-primary">
                    <Compass className="h-5 w-5" />
                  </div>
                  <span className="text-xs font-bold text-foreground">Custom CAD</span>
                  <span className="text-[10px] text-muted-foreground font-medium">
                    3D &amp; Vector
                  </span>
                </div>

                <div className="flex flex-col items-center space-y-1.5">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-section dark:bg-[#193B5B] text-primary">
                    <Users className="h-5 w-5" />
                  </div>
                  <span className="text-xs font-bold text-foreground">Lab Engineers</span>
                  <span className="text-[10px] text-muted-foreground font-medium">
                    Expert guidance
                  </span>
                </div>

                <div className="flex flex-col items-center space-y-1.5">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-section dark:bg-[#193B5B] text-primary">
                    <Award className="h-5 w-5" />
                  </div>
                  <span className="text-xs font-bold text-foreground">Lab Verified</span>
                  <span className="text-[10px] text-muted-foreground font-medium">
                    Quality check
                  </span>
                </div>

                <div className="flex flex-col items-center space-y-1.5">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-section dark:bg-[#193B5B] text-primary">
                    <Truck className="h-5 w-5" />
                  </div>
                  <span className="text-xs font-bold text-foreground">Fast Dispatch</span>
                  <span className="text-[10px] text-muted-foreground font-medium">
                    Direct shipping
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </section>
      </div>
    </div>
  );
}
