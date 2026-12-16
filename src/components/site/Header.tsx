import React, { useState } from "react";
import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import {
  Search,
  User,
  ShoppingCart,
  Menu,
  ChevronDown,
  Heart,
  LogOut,
  LayoutDashboard,
  X,
  Sun,
  Moon,
  Printer,
  Scissors,
  Cog,
  Cpu,
  Plane,
  Layers,
  Gift,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

import { useStore, useAuth } from "@/lib/store";
import { Logo } from "@/components/site/Logo";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

const MAIN_NAV_LINKS = [
  { name: "Home", to: "/" },
  { name: "Shop", to: "/shop" },
  { name: "About Us", to: "/about" },
  { name: "Services", to: "/services" },
  { name: "Bulk Orders", to: "/bulk-orders" },
  { name: "Contact Us", to: "/contact" },
];

const CATEGORIES = [
  {
    id: "3d-printing",
    name: "3D Printing",
    slug: "3d-printing",
    icon: Printer,
  },
  {
    id: "laser-cutting",
    name: "Laser Cutting",
    slug: "laser-cutting",
    icon: Scissors,
  },
  {
    id: "cnc-machining",
    name: "CNC Machining",
    slug: "cnc-machining",
    icon: Cog,
  },
  {
    id: "electronics",
    name: "Electronics",
    slug: "electronics",
    icon: Cpu,
  },
  {
    id: "drones-parts",
    name: "Drones & Parts",
    slug: "drones-parts",
    icon: Plane,
  },
  {
    id: "acrylic-products",
    name: "Acrylic Products",
    slug: "acrylic-products",
    icon: Layers,
  },
  {
    id: "diy-kits",
    name: "DIY Kits",
    slug: "diy-kits",
    icon: Gift,
  },
];

const MOBILE_NAV_LINKS = [
  { name: "Home", to: "/" },
  { name: "Shop", to: "/shop" },
  { name: "Makerspace", to: "/makerspace" },
  { name: "3D Printing", to: "/category/3d-printing" },
  { name: "Laser Cutting", to: "/category/laser-cutting" },
  { name: "CNC Machining", to: "/category/cnc-machining" },
  { name: "Electronics", to: "/category/electronics" },
  { name: "Drones & Parts", to: "/category/drones-parts" },
  { name: "Acrylic Products", to: "/category/acrylic-products" },
  { name: "DIY Kits", to: "/category/diy-kits" },
  { name: "About Us", to: "/about" },
  { name: "Services", to: "/services" },
  { name: "Bulk Orders", to: "/bulk-orders" },
  { name: "Contact Us", to: "/contact" },
];

export function Header() {
  const { cartCount, wishlist, theme, toggleTheme } = useStore();
  const wishlistCount = Array.isArray(wishlist) ? wishlist.length : 0;
  const { user, isAdmin, displayName, signOut } = useAuth();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchFocused, setSearchFocused] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  const pathname = useRouterState({ select: (s) => s.location.pathname });

  const selectedCategoryLabel =
    selectedCategory === "all"
      ? "All Categories"
      : (CATEGORIES.find((c) => c.slug === selectedCategory)?.name ?? "All Categories");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = searchTerm.trim();
    if (selectedCategory !== "all" && !trimmed) {
      navigate({ to: "/category/$slug", params: { slug: selectedCategory } });
      return;
    }
    if (trimmed) {
      navigate({
        to: "/shop",
        search: { q: trimmed },
      });
    } else {
      navigate({ to: "/shop" });
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white dark:bg-[#102A43] border-b border-[#D6E2EE] dark:border-[#294660] shadow-[0_2px_12px_rgba(16,42,67,0.06)] dark:shadow-[0_4px_20px_rgba(2,8,18,0.45)] transition-colors">
      {/* =========================================================================
          ROW 1 — COMPACT ANNOUNCEMENT BAR
         ========================================================================= */}
      <div className="relative overflow-hidden w-full bg-gradient-to-r from-[#0F4C9A] via-[#1560BD] to-[#2F7AD4] text-white">
        {/* Subtle luminous light sweep highlights */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 35% 180% at 50% 0%, rgba(160,220,255,0.42) 0%, transparent 70%), radial-gradient(ellipse 25% 140% at 15% 50%, rgba(255,255,255,0.14) 0%, transparent 70%)",
          }}
        />
        <div className="relative z-10 mx-auto flex max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-10 h-9 text-[11px] sm:text-xs font-medium">
          <div className="flex items-center gap-2 truncate">
            <Sun className="h-3.5 w-3.5 text-[#FFE0A3] shrink-0" />
            <span className="truncate">Welcome to AICTE IDEA Lab — Innovation Meets Creation</span>
          </div>
          <div className="hidden sm:flex items-center gap-3 shrink-0 font-semibold text-white/95">
            <Link to="/track-order" className="hover:text-[#FFE0A3] transition-colors">
              Track Order
            </Link>
            <span className="text-white/45">|</span>
            <Link to="/contact" className="hover:text-[#FFE0A3] transition-colors">
              Support
            </Link>
          </div>
        </div>
      </div>

      {/* =========================================================================
          ROW 2 — MAIN HEADER (Logo | Search with Categories | Account, Wishlist, Cart)
         ========================================================================= */}
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-2 sm:gap-4 lg:gap-8 px-3 sm:px-6 lg:px-10 h-[72px] sm:h-[80px] bg-white dark:bg-[#102A43]">
        {/* Mobile Hamburger + Logo */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <div className="flex items-center md:hidden">
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-10 w-10 text-[#102A43] dark:text-white"
                >
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">Toggle menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-[300px] p-0 flex flex-col bg-card">
                <div className="border-b border-border p-5 flex items-center justify-between">
                  <Logo />
                  <SheetTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-9 w-9">
                      <X className="h-5 w-5" />
                    </Button>
                  </SheetTrigger>
                </div>
                <nav className="flex-1 overflow-y-auto px-5 py-4 space-y-1">
                  {MOBILE_NAV_LINKS.map((link) => (
                    <Link
                      key={link.name}
                      to={link.to}
                      onClick={() => setMobileOpen(false)}
                      className="block py-2.5 px-3 text-sm font-semibold rounded-lg text-[#52667A] hover:text-[#1560BD] hover:bg-[#F0F6FC] transition-all"
                      activeProps={{ className: "text-[#1560BD] bg-[#E8F1FA] font-bold" }}
                    >
                      {link.name}
                    </Link>
                  ))}
                </nav>
              </SheetContent>
            </Sheet>
          </div>

          <Logo />
        </div>

        {/* Search Input Container */}
        <form
          onSubmit={handleSearch}
          className={`hidden md:flex relative flex-1 max-w-[680px] items-center rounded-full h-[46px] transition-all duration-200 ${
            searchFocused
              ? "bg-white dark:bg-[#193B5B] border-2 border-[#1560BD] dark:border-[#4B91E8] shadow-[0_4px_18px_rgba(21,96,189,0.12)]"
              : "bg-[#F8FBFE] dark:bg-[#142F4A] border border-[#CBD8E6] dark:border-[#294660] hover:border-[#2F7AD4] dark:hover:border-[#4B91E8]"
          }`}
        >
          {/* All Categories Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                type="button"
                className="flex items-center gap-1.5 pl-4 pr-3 h-full text-xs lg:text-[13px] font-semibold text-[#102A43] dark:text-white whitespace-nowrap hover:text-[#1560BD] dark:hover:text-[#FFE0A3] transition-colors cursor-pointer shrink-0"
              >
                <span>{selectedCategoryLabel}</span>
                <ChevronDown className="h-3.5 w-3.5 text-[#52667A] dark:text-slate-300" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-48">
              <DropdownMenuItem
                onClick={() => setSelectedCategory("all")}
                className="cursor-pointer font-semibold"
              >
                All Categories
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              {CATEGORIES.map((cat) => (
                <DropdownMenuItem
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.slug)}
                  className="cursor-pointer"
                >
                  {cat.name}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Thin Vertical Divider */}
          <span className="h-5 w-px bg-[#D6E2EE] dark:bg-white/20 shrink-0" />

          {/* Search Icon + Input */}
          <Search className="h-4 w-4 text-[#1560BD] dark:text-slate-300 ml-3 shrink-0 pointer-events-none" />
          <input
            type="search"
            placeholder="Search for products, materials, specs..."
            value={searchTerm}
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="flex-1 h-full bg-transparent pl-2.5 pr-12 text-xs lg:text-[13.5px] font-medium text-[#102A43] dark:text-white placeholder:text-[#64748B] dark:placeholder:text-slate-300/80 outline-none"
          />

          {/* Circular Gold Search Button */}
          <button
            type="submit"
            aria-label="Search"
            className="h-9 w-9 rounded-full bg-[#F5A623] hover:bg-[#D98A10] text-white absolute right-1 top-1/2 -translate-y-1/2 transition-colors cursor-pointer flex items-center justify-center shadow-sm"
          >
            <Search className="h-4 w-4" />
          </button>
        </form>

        {/* Right: Theme Toggle | My Account | Wishlist | My Cart */}
        <div className="flex items-center gap-1 sm:gap-3 lg:gap-4 pr-1 sm:pr-0 shrink-0">
          {/* Global Light / Dark Theme Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-[#D6E2EE] dark:border-[#294660] bg-[#F0F6FC] dark:bg-[#193B5B] text-[#102A43] dark:text-[#F5A623] hover:border-[#1560BD] dark:hover:border-[#F5A623] hover:bg-[#E8F1FA] dark:hover:bg-[#1F4970] transition-all cursor-pointer shrink-0"
          >
            {theme === "dark" ? <Sun className="h-4.5 w-4.5" /> : <Moon className="h-4.5 w-4.5" />}
          </button>
          {/* Account Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                type="button"
                className="flex items-center gap-2 px-2 py-1.5 rounded-xl text-left text-[#102A43] dark:text-white hover:bg-[#F0F6FC] dark:hover:bg-white/10 transition-colors cursor-pointer"
              >
                <User className="h-5.5 w-5.5 text-[#1560BD] dark:text-[#FFE0A3] shrink-0" />
                <div className="hidden lg:flex flex-col leading-tight">
                  <span className="text-[12px] font-extrabold text-[#102A43] dark:text-white">
                    {user ? `Hi, ${displayName.split(" ")[0]}` : "My Account"}
                  </span>
                  <span className="text-[10.5px] font-medium text-[#52667A] dark:text-slate-300 flex items-center gap-0.5">
                    {user ? "Manage Account" : "Login & Signup"}
                    <ChevronDown className="h-3 w-3" />
                  </span>
                </div>
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56 mt-2">
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              {user ? (
                <>
                  {isAdmin && (
                    <>
                      <DropdownMenuItem asChild>
                        <Link
                          to="/admin"
                          className="flex items-center gap-2 font-semibold text-[#1560BD]"
                        >
                          <LayoutDashboard className="h-4 w-4" /> Admin Dashboard
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                    </>
                  )}
                  <DropdownMenuItem asChild>
                    <Link to="/account">Dashboard</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link to="/account/profile">My Profile</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link to="/account/orders">My Orders</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link to="/account/addresses">Saved Addresses</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link to="/wishlist">Wishlist</Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    onClick={() => signOut()}
                    className="text-destructive font-semibold cursor-pointer"
                  >
                    <LogOut className="mr-2 h-4 w-4" /> Logout
                  </DropdownMenuItem>
                </>
              ) : (
                <>
                  <DropdownMenuItem asChild>
                    <Link to="/login" className="font-bold text-[#1560BD]">
                      Login
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link to="/signup">New Customer? Sign Up</Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link to="/track-order">Track Order</Link>
                  </DropdownMenuItem>
                </>
              )}
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Wishlist */}
          <Link
            to="/wishlist"
            className="relative flex flex-col items-center justify-center px-2 py-1 rounded-xl text-[#102A43] dark:text-white hover:text-[#1560BD] dark:hover:text-[#FFE0A3] hover:bg-[#F0F6FC] dark:hover:bg-white/10 transition-colors"
            title="Wishlist"
          >
            <div className="relative">
              <Heart className="h-5.5 w-5.5" />
              <span className="absolute -top-2 -right-2.5 flex h-4.5 min-w-[18px] px-1 items-center justify-center rounded-full bg-[#F5A623] text-[10px] font-extrabold text-[#102A43] shadow-xs">
                {wishlistCount}
              </span>
            </div>
          </Link>

          {/* Cart */}
          <Link
            to="/cart"
            className="relative flex flex-col items-center justify-center px-2 py-1 rounded-xl text-[#102A43] dark:text-white hover:text-[#1560BD] dark:hover:text-[#FFE0A3] hover:bg-[#F0F6FC] dark:hover:bg-white/10 transition-colors"
            title="My Cart"
          >
            <div className="relative">
              <ShoppingCart className="h-5.5 w-5.5" />
              <AnimatePresence mode="wait">
                <motion.span
                  key={cartCount}
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.5, opacity: 0 }}
                  transition={{ type: "spring", stiffness: 550, damping: 22 }}
                  className="absolute -top-2 -right-2.5 flex h-4.5 min-w-[18px] px-1 items-center justify-center rounded-full bg-[#F5A623] text-[10px] font-extrabold text-[#102A43] shadow-xs"
                >
                  {cartCount}
                </motion.span>
              </AnimatePresence>
            </div>
            <span className="hidden sm:block text-[10px] font-bold mt-0.5 leading-none">
              My Cart
            </span>
          </Link>
        </div>
      </div>

      {/* =========================================================================
          ROW 3 — MAIN NAVIGATION (Centered | Gold Active Underline)
         ========================================================================= */}
      <nav
        aria-label="Primary navigation"
        className="hidden md:block w-full bg-white dark:bg-[#071525] border-t border-b border-[#D6E2EE] dark:border-[#294660]"
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-center gap-8 lg:gap-11 h-[44px] px-6">
          {MAIN_NAV_LINKS.map((link) => {
            const isActive = link.to === "/" ? pathname === "/" : pathname.startsWith(link.to);
            return (
              <Link
                key={link.name}
                to={link.to}
                className={`relative h-full flex items-center text-[13px] lg:text-[13.5px] font-bold transition-colors whitespace-nowrap ${
                  isActive
                    ? "text-[#D98A10] dark:text-[#F5A623]"
                    : "text-[#102A43] dark:text-slate-100 hover:text-[#1560BD] dark:hover:text-[#FFE0A3]"
                }`}
              >
                <span>{link.name}</span>
                {isActive && (
                  <motion.span
                    layoutId="activeMainNavUnderline"
                    transition={{ type: "spring", stiffness: 450, damping: 32 }}
                    className="absolute bottom-0 inset-x-0 h-[2.5px] rounded-full bg-[#F5A623]"
                  />
                )}
              </Link>
            );
          })}
        </div>
      </nav>

      {/* =========================================================================
          ROW 4 — CATEGORY NAVIGATION (Icon Above Label + Vertical Separators)
         ========================================================================= */}
      <div className="w-full bg-white dark:bg-[#102A43] border-t md:border-t-0 border-[#D6E2EE] dark:border-[#294660]">
        <div className="mx-auto max-w-[1440px] overflow-x-auto no-scrollbar">
          <div className="grid grid-flow-col auto-cols-[minmax(108px,1fr)] md:grid-cols-7 items-center divide-x divide-[#D6E2EE] dark:divide-[#294660] py-2.5 sm:py-3">
            {CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              const isCatActive = pathname.startsWith(`/category/${cat.slug}`);
              return (
                <Link
                  key={cat.id}
                  to="/category/$slug"
                  params={{ slug: cat.slug }}
                  className={`group flex flex-col items-center justify-center gap-1.5 px-2 py-1 text-center transition-colors ${
                    isCatActive
                      ? "text-[#1560BD] dark:text-[#FFE0A3]"
                      : "text-[#102A43] dark:text-slate-100 hover:text-[#1560BD] dark:hover:text-[#FFE0A3]"
                  }`}
                >
                  <Icon
                    className={`h-6 w-6 sm:h-[26px] sm:w-[26px] stroke-[1.6] transition-transform duration-200 group-hover:-translate-y-0.5 ${
                      isCatActive
                        ? "text-[#1560BD] dark:text-[#F5A623]"
                        : "text-[#1560BD] dark:text-[#93C5FD] group-hover:text-[#F5A623]"
                    }`}
                  />
                  <span className="text-[11px] sm:text-[12.5px] font-bold leading-tight whitespace-nowrap">
                    {cat.name}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </header>
  );
}
