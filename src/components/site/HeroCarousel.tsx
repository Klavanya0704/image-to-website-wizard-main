import React, { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Play,
  ShieldCheck,
  Zap,
  Headphones,
  ChevronLeft,
  ChevronRight,
  Star,
  Cpu,
  Box,
  Plane,
  Layers,
  CheckCircle2,
  Sparkles,
  Scissors,
  Settings,
  Wrench,
  X,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

import heroInnovationImg from "@/assets/hero-emerald-innovation.jpg";
import hero3dPrintingImg from "@/assets/hero-emerald-3dprinting.jpg";
import heroLaserCuttingImg from "@/assets/hero-emerald-lasercutting.jpg";
import heroCncImg from "@/assets/hero-emerald-cnc.jpg";
import heroRoboticsImg from "@/assets/hero-emerald-robotics.jpg";
import heroDronesImg from "@/assets/hero-emerald-drones.jpg";
import heroAcrylicImg from "@/assets/hero-emerald-acrylic.jpg";
import heroDiyKitsImg from "@/assets/hero-emerald-diykits.jpg";

interface TrustItem {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
}

interface SlideData {
  id: string;
  categoryName: string;
  badge: string;
  headlinePrefix: string;
  headlineHighlight: string;
  headlineSuffix: string;
  description: string;
  primaryCtaText: string;
  primaryCtaLink: string;
  secondaryCtaText: string;
  secondaryCtaLink?: string;
  isDemoAction?: boolean;
  trustItems: TrustItem[];
  image: string;
  imageAlt: string;
  accentGradient: string;
}

const SLIDES: [SlideData, ...SlideData[]] = [
  {
    id: "innovation-essentials",
    categoryName: "Innovation & Maker Essentials",
    badge: "AICTE IDEA LAB STORE",
    headlinePrefix: "Innovate Today,",
    headlineHighlight: "Create",
    headlineSuffix: " Tomorrow",
    description:
      "Discover premium DIY kits, components and maker essentials for your next big idea.",
    primaryCtaText: "Explore Categories",
    primaryCtaLink: "/shop",
    secondaryCtaText: "Watch Demo",
    isDemoAction: true,
    trustItems: [
      { icon: ShieldCheck, label: "Premium Quality" },
      { icon: Zap, label: "Fast Delivery" },
      { icon: Headphones, label: "Lab Support" },
    ],
    image: heroInnovationImg,
    imageAlt:
      "AICTE IDEA Lab 3D printer, robotic arm, quadcopter drone, PCB board and innovation lightbulb showcase on glowing emerald platform",
    accentGradient: "from-[#F5FAF8] via-[#D8F3E6] to-[#00865B]",
  },
  {
    id: "3d-printing-prototyping",
    categoryName: "3D Printing",
    badge: "PRECISION ADDITIVE LAB",
    headlinePrefix: "Design & Print",
    headlineHighlight: "Rapid",
    headlineSuffix: " Prototypes",
    description:
      "Industrial-grade FDM & resin 3D printers, engineered filaments and precision custom fabrication parts.",
    primaryCtaText: "Shop 3D Printing",
    primaryCtaLink: "/category/3d-printing",
    secondaryCtaText: "Custom Fabrication",
    secondaryCtaLink: "/makerspace",
    trustItems: [
      { icon: Box, label: "0.1mm Precision" },
      { icon: Layers, label: "PLA, ABS & Resin" },
      { icon: ShieldCheck, label: "CAD Ready" },
    ],
    image: hero3dPrintingImg,
    imageAlt:
      "Dual-extruder 3D printer, SLA resin printer, precision filament spools and 3D printed gears on illuminated emerald podium",
    accentGradient: "from-[#F5FAF8] via-[#CFEFE0] to-[#006B4F]",
  },
  {
    id: "laser-cutting",
    categoryName: "Laser Cutting",
    badge: "PRECISION LASER LAB",
    headlinePrefix: "Precision That Brings",
    headlineHighlight: "Ideas",
    headlineSuffix: " to Life",
    description:
      "Explore precision laser cutting machines, acrylic designs, engraving materials and maker essentials.",
    primaryCtaText: "Explore Laser Cutting",
    primaryCtaLink: "/category/laser-cutting",
    secondaryCtaText: "Browse Products",
    secondaryCtaLink: "/shop",
    trustItems: [
      { icon: Scissors, label: "High Precision" },
      { icon: CheckCircle2, label: "Clean Finishing" },
      { icon: Sparkles, label: "Creative Freedom" },
    ],
    image: heroLaserCuttingImg,
    imageAlt:
      "Desktop laser cutting and engraving machine actively cutting an intricate mandala pattern on wood with laser-cut gears and emerald acrylic plaque",
    accentGradient: "from-[#F5FAF8] via-[#D6F3E6] to-[#00865B]",
  },
  {
    id: "cnc-machining",
    categoryName: "CNC Machining",
    badge: "PRECISION CNC STUDIO",
    headlinePrefix: "Engineered For",
    headlineHighlight: "Exact",
    headlineSuffix: " Tolerances",
    description:
      "Desktop CNC mills, aluminum enclosures, precision gears and hardened carbide end-mills for hardware builds.",
    primaryCtaText: "Explore CNC Machining",
    primaryCtaLink: "/category/cnc-machining",
    secondaryCtaText: "Custom Orders",
    secondaryCtaLink: "/makerspace",
    trustItems: [
      { icon: Settings, label: "Sub-mm Accuracy" },
      { icon: ShieldCheck, label: "Aluminum & Alloy" },
      { icon: Wrench, label: "Production Ready" },
    ],
    image: heroCncImg,
    imageAlt:
      "Compact desktop CNC milling machine machining an aluminum aerospace bracket alongside milled gears and carbide end-mills on glowing emerald podium",
    accentGradient: "from-[#F5FAF8] via-[#CFEFE1] to-[#006B4F]",
  },
  {
    id: "electronics-robotics",
    categoryName: "Electronics",
    badge: "EMBEDDED & ROBOTICS HUB",
    headlinePrefix: "Build Smart",
    headlineHighlight: "Connected",
    headlineSuffix: " Systems",
    description:
      "Microcontrollers, multi-layer PCB boards, sensor modules and articulated robotics actuators for innovators.",
    primaryCtaText: "Shop Electronics",
    primaryCtaLink: "/category/electronics",
    secondaryCtaText: "Browse Products",
    secondaryCtaLink: "/shop",
    trustItems: [
      { icon: Cpu, label: "ESP32 & Arduino" },
      { icon: CheckCircle2, label: "Tested Modules" },
      { icon: Headphones, label: "Full Schematics" },
    ],
    image: heroRoboticsImg,
    imageAlt:
      "Articulated robotic manipulator arm, emerald microcontroller PCBs, OLED module and servo actuators on glowing podium",
    accentGradient: "from-[#F5FAF8] via-[#D4F2E4] to-[#00865B]",
  },
  {
    id: "drones-diy-projects",
    categoryName: "Drones & Parts",
    badge: "AERIAL ENGINEERING",
    headlinePrefix: "Launch Your",
    headlineHighlight: "Next",
    headlineSuffix: " Drone Build",
    description:
      "Carbon-fiber quadcopter frames, brushless propulsion systems, flight controllers and aerial hardware.",
    primaryCtaText: "Shop Drones & Parts",
    primaryCtaLink: "/category/drones-parts",
    secondaryCtaText: "Browse Products",
    secondaryCtaLink: "/shop",
    trustItems: [
      { icon: Plane, label: "Flight Tested" },
      { icon: Zap, label: "High Efficiency" },
      { icon: ShieldCheck, label: "Fast Dispatch" },
    ],
    image: heroDronesImg,
    imageAlt:
      "Autonomous carbon-white quadcopter drone, brushless motors, flight controller PCB stack and STEM rover kit on emerald podium",
    accentGradient: "from-[#F5FAF8] via-[#C9ECE0] to-[#006B4F]",
  },
  {
    id: "acrylic-products",
    categoryName: "Acrylic Products",
    badge: "OPTICAL ACRYLIC STUDIO",
    headlinePrefix: "Crystal Clear",
    headlineHighlight: "Acrylic",
    headlineSuffix: " Creations",
    description:
      "Custom laser-cut acrylic stands, illuminated trophies, display organizers and precision optical sheets.",
    primaryCtaText: "Shop Acrylic Products",
    primaryCtaLink: "/category/acrylic-products",
    secondaryCtaText: "Browse Products",
    secondaryCtaLink: "/shop",
    trustItems: [
      { icon: Layers, label: "Optical Clarity" },
      { icon: Sparkles, label: "Edge-Lit Finish" },
      { icon: CheckCircle2, label: "Custom Sizes" },
    ],
    image: heroAcrylicImg,
    imageAlt:
      "Crystal-clear and emerald edge-lit acrylic award prism, stepped display stand, clear organizer box and translucent acrylic sheets on emerald podium",
    accentGradient: "from-[#F5FAF8] via-[#DAF4E8] to-[#00865B]",
  },
  {
    id: "diy-kits",
    categoryName: "DIY Kits",
    badge: "HANDS-ON STEM KITS",
    headlinePrefix: "Learn, Build &",
    headlineHighlight: "Innovate",
    headlineSuffix: " Faster",
    description:
      "All-in-one modular robotics, IoT and electronics starter kits curated for student makers and hackathons.",
    primaryCtaText: "Explore DIY Kits",
    primaryCtaLink: "/category/diy-kits",
    secondaryCtaText: "Browse Products",
    secondaryCtaLink: "/shop",
    trustItems: [
      { icon: Wrench, label: "All Parts Included" },
      { icon: Zap, label: "Beginner Friendly" },
      { icon: Headphones, label: "Step-by-Step Guides" },
    ],
    image: heroDiyKitsImg,
    imageAlt:
      "Open white-and-emerald modular DIY STEM robotics kit case with breadboard, jumper wires, sensors, smart robot rover and precision screwdriver",
    accentGradient: "from-[#F5FAF8] via-[#CFEFE0] to-[#006B4F]",
  },
];

const AUTOPLAY_INTERVAL_MS = 10000;

export function HeroCarousel() {
  const [currentSlideIndex, setCurrentSlideIndex] = useState<number>(0);
  const [direction, setDirection] = useState<number>(1);
  const [isDemoModalOpen, setIsDemoModalOpen] = useState<boolean>(false);
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);

  const currentSlide: SlideData = SLIDES[currentSlideIndex] ?? SLIDES[0];

  // Preload slide artwork for seamless slide transitions
  useEffect(() => {
    SLIDES.forEach((slide) => {
      const img = new Image();
      img.src = slide.image;
    });
  }, []);

  // Continuous 10-second auto-slide timer; automatically resets on any manual slide change
  useEffect(() => {
    if (isDemoModalOpen) return;
    const timer = window.setTimeout(() => {
      setDirection(1);
      setCurrentSlideIndex((prev) => (prev + 1) % SLIDES.length);
    }, AUTOPLAY_INTERVAL_MS);
    return () => window.clearTimeout(timer);
  }, [currentSlideIndex, isDemoModalOpen]);

  const handleNext = () => {
    setDirection(1);
    setCurrentSlideIndex((prev) => (prev + 1) % SLIDES.length);
  };

  const handlePrev = () => {
    setDirection(-1);
    setCurrentSlideIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  };

  const handleGoToSlide = (idx: number) => {
    if (idx === currentSlideIndex) return;
    setDirection(idx > currentSlideIndex ? 1 : -1);
    setCurrentSlideIndex(idx);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    const touch = e.touches[0];
    if (!touch) return;
    touchStartX.current = touch.clientX;
    touchStartY.current = touch.clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    const touch = e.changedTouches[0];
    if (touchStartX.current === null || touchStartY.current === null || !touch) {
      return;
    }
    const diffX = touchStartX.current - touch.clientX;
    const diffY = touchStartY.current - touch.clientY;

    if (Math.abs(diffX) > 40 && Math.abs(diffX) > Math.abs(diffY)) {
      if (diffX > 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }
    touchStartX.current = null;
    touchStartY.current = null;
  };

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? "3%" : "-3%",
      opacity: 0,
    }),
    center: {
      x: "0%",
      opacity: 1,
      transition: {
        x: { type: "tween" as const, ease: [0.22, 1, 0.36, 1] as const, duration: 0.45 },
        opacity: { duration: 0.35 },
      },
    },
    exit: (dir: number) => ({
      x: dir > 0 ? "-3%" : "3%",
      opacity: 0,
      transition: {
        x: { type: "tween" as const, ease: [0.22, 1, 0.36, 1] as const, duration: 0.35 },
        opacity: { duration: 0.28 },
      },
    }),
  };

  return (
    <>
      <section
        aria-label="AICTE IDEA Lab Innovation Showcase Carousel"
        className="relative w-full overflow-hidden bg-[#F5FAF8] border-b border-[#B9E9D5]/70 shadow-[0_8px_32px_rgba(0,107,79,0.06)] isolate"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {/* Main Hero Stage Container with Fixed Responsive Height for Smooth Crossfades */}
        <div className="relative w-full h-[615px] sm:h-[640px] md:h-[460px] lg:h-[510px] xl:h-[540px] overflow-hidden">
          <AnimatePresence initial={false} custom={direction} mode="sync">
            <motion.div
              key={currentSlide.id}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="absolute inset-0 w-full h-full flex flex-col md:flex-row items-stretch overflow-hidden"
            >
              {/* ================================================================= */}
              {/* BACKGROUND BASE GRADIENT & FUTURISTIC LAB AMBIENT GLOW            */}
              {/* ================================================================= */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${currentSlide.accentGradient} opacity-95 pointer-events-none`}
              />

              {/* Subtle Soft Mint Radial Illumination behind 3D Podium */}
              <div
                className="hidden md:block absolute right-[4%] top-1/2 -translate-y-1/2 w-[56%] h-[110%] rounded-full pointer-events-none"
                style={{
                  background:
                    "radial-gradient(circle at center, rgba(185,233,213,0.75) 0%, rgba(0,134,91,0.22) 48%, transparent 74%)",
                }}
              />

              {/* ================================================================= */}
              {/* RIGHT SHOWCASE 3D ARTWORK LAYER (TABLET & DESKTOP)                */}
              {/* ================================================================= */}
              <div className="hidden md:block absolute right-0 top-0 bottom-0 md:w-[60%] lg:w-[71%] xl:w-[70%] pointer-events-none overflow-hidden">
                <motion.img
                  src={currentSlide.image}
                  alt={currentSlide.imageAlt}
                  initial={{ scale: 1.03, opacity: 0.85 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  className="w-full h-full object-cover md:object-[78%_center] lg:object-right select-none"
                  style={{
                    WebkitMaskImage:
                      "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.45) 14%, rgba(0,0,0,1) 30%)",
                    maskImage:
                      "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.45) 14%, rgba(0,0,0,1) 30%)",
                  }}
                />
              </div>

              {/* ================================================================= */}
              {/* ORGANIC FLOWING WHITE WAVES & LAYERED EMERALD RIBBONS (SVG)       */}
              {/* ================================================================= */}
              <svg
                viewBox="0 0 1440 540"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="hidden md:block absolute inset-0 w-full h-full pointer-events-none z-10"
              >
                <defs>
                  <linearGradient
                    id={`mintCornerGrad-${currentSlide.id}`}
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#9EDEC3" stopOpacity="0.95" />
                    <stop offset="100%" stopColor="#DDF5EA" stopOpacity="0.35" />
                  </linearGradient>
                  <linearGradient
                    id={`whiteWaveGrad-${currentSlide.id}`}
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="60%"
                  >
                    <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
                    <stop offset="82%" stopColor="#FFFFFF" stopOpacity="0.98" />
                    <stop offset="100%" stopColor="#F5FAF8" stopOpacity="0.9" />
                  </linearGradient>
                  <linearGradient
                    id={`deepRibbonGrad-${currentSlide.id}`}
                    x1="0%"
                    y1="100%"
                    x2="100%"
                    y2="0%"
                  >
                    <stop offset="0%" stopColor="#006B4F" stopOpacity="1" />
                    <stop offset="55%" stopColor="#00865B" stopOpacity="0.95" />
                    <stop offset="100%" stopColor="#48B88E" stopOpacity="0.7" />
                  </linearGradient>
                  <linearGradient
                    id={`softMintRibbon-${currentSlide.id}`}
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#B9E9D5" stopOpacity="0.65" />
                    <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
                  </linearGradient>
                </defs>

                {/* Top-Left Soft Mint Curved Corner */}
                <path
                  d="M0,0 L165,0 C115,48 62,120 0,185 Z"
                  fill={`url(#mintCornerGrad-${currentSlide.id})`}
                />

                {/* Secondary Translucent Flowing White/Mint Wave (Curved Diagonal Depth) */}
                <path
                  d="M0,40 C165,10 345,-12 515,48 C645,94 720,225 645,380 C595,475 505,522 425,540 L0,540 Z"
                  fill="rgba(255, 255, 255, 0.58)"
                />

                {/* Primary Sculptural White Organic S-Curve Canvas on Left */}
                <path
                  d="M0,110 C85,42 205,10 365,28 C505,45 588,152 608,268 C628,372 572,480 468,540 L0,540 Z"
                  fill={`url(#whiteWaveGrad-${currentSlide.id})`}
                />

                {/* Flowing Translucent Mint Curve Sweeping Below */}
                <path
                  d="M210,540 C360,468 545,458 765,495 C950,526 1160,515 1440,420 L1440,540 Z"
                  fill={`url(#softMintRibbon-${currentSlide.id})`}
                />

                {/* Bottom-Left Deep Emerald Flowing Ribbon Accent */}
                <path
                  d="M0,440 C95,468 205,500 300,540 L0,540 Z"
                  fill={`url(#deepRibbonGrad-${currentSlide.id})`}
                />
                <path d="M0,488 C75,505 140,522 205,540 L0,540 Z" fill="#004D38" opacity="0.72" />

                {/* Bottom-Right Subtle White Wave Accent */}
                <path
                  d="M930,540 C1105,492 1280,485 1440,510 L1440,540 Z"
                  fill="rgba(255, 255, 255, 0.85)"
                />
              </svg>

              {/* Mobile Organic White Curved Backdrop Wave */}
              <svg
                viewBox="0 0 400 360"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="md:hidden absolute top-0 left-0 right-0 w-full h-[360px] pointer-events-none z-10"
              >
                <path
                  d="M0,0 L400,0 L400,265 C315,322 145,335 0,290 Z"
                  fill="rgba(255, 255, 255, 0.92)"
                />
                <path d="M0,0 L120,0 C82,36 42,76 0,110 Z" fill="rgba(185, 233, 213, 0.55)" />
              </svg>

              {/* Floating Translucent Geometric & Glowing Particle Accents (GPU-friendly) */}
              <div
                aria-hidden="true"
                className="hidden lg:block absolute inset-0 pointer-events-none z-10 overflow-hidden"
              >
                <div className="absolute left-[42%] top-[16%] h-4 w-4 rounded-full bg-gradient-to-br from-[#B9E9D5] to-[#00865B] shadow-[0_6px_14px_rgba(0,134,91,0.35)] animate-hero-float" />
                <div className="absolute left-[39%] bottom-[19%] h-2.5 w-2.5 rounded-full bg-[#00865B]/80 shadow-[0_0_12px_rgba(0,134,91,0.45)] animate-hero-float-reverse" />
                <div className="absolute left-[50%] top-[24%] h-14 w-14 rounded-full border border-[#00865B]/15 bg-white/20 backdrop-blur-[1px] animate-hero-product" />
                <div className="absolute right-[3%] bottom-[8%] h-5 w-5 rounded-full bg-gradient-to-br from-[#6EE7B7] to-[#006B4F] shadow-[0_8px_18px_rgba(0,107,79,0.4)] animate-hero-float" />
              </div>

              {/* ================================================================= */}
              {/* FOREGROUND CONTENT WRAPPER (ALIGNED TO SITE 1440PX GRID)          */}
              {/* ================================================================= */}
              <div className="relative z-20 mx-auto w-full max-w-[1440px] h-full px-4 sm:px-8 lg:px-14 flex flex-col md:flex-row items-center justify-between">
                {/* LEFT ZONE: HEADLINE, CTA BUTTONS & TRUST INDICATORS */}
                <div className="w-full md:w-[46%] lg:w-[45%] xl:w-[44%] pt-6 pb-3 md:py-6 md:pl-9 lg:pl-8 text-left">
                  {/* Top Badge */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 0.04 }}
                    className="inline-flex items-center gap-2 rounded-full bg-white/95 border border-[#B9E9D5] px-3 py-1 sm:px-3.5 sm:py-1.5 shadow-[0_4px_16px_rgba(0,134,91,0.08)]"
                  >
                    <span className="flex h-4 w-4 items-center justify-center rounded-full bg-amber-100">
                      <Star className="h-2.5 w-2.5 fill-amber-500 text-amber-500" />
                    </span>
                    <span className="text-[10px] sm:text-[11px] font-extrabold uppercase tracking-[0.08em] text-[#14263D]">
                      {currentSlide.badge}
                    </span>
                  </motion.div>

                  {/* Hero Heading */}
                  <motion.h1
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.36, delay: 0.1 }}
                    className="mt-3 sm:mt-4 text-[29px] sm:text-[36px] md:text-[34px] lg:text-[46px] xl:text-[52px] font-extrabold tracking-[-0.025em] leading-[1.08] text-[#14263D]"
                  >
                    <span className="block">{currentSlide.headlinePrefix}</span>
                    <span className="block">
                      <span className="text-[#00865B]">{currentSlide.headlineHighlight}</span>
                      <span>{currentSlide.headlineSuffix}</span>
                    </span>
                  </motion.h1>

                  {/* Description */}
                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, delay: 0.15 }}
                    className="mt-2.5 sm:mt-3.5 text-[13px] sm:text-[14.5px] md:text-[13.5px] lg:text-[15px] text-[#455A70] leading-relaxed font-medium max-w-[330px] lg:max-w-[430px]"
                  >
                    {currentSlide.description}
                  </motion.p>

                  {/* CTA Action Buttons */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, delay: 0.2 }}
                    className="mt-4 sm:mt-5 lg:mt-6 flex flex-wrap items-center gap-2.5 sm:gap-3"
                  >
                    <Link
                      to={currentSlide.primaryCtaLink}
                      className="group/primary inline-flex items-center justify-center gap-2 rounded-full bg-[#00865B] hover:bg-[#006B4F] text-white px-5 md:px-4.5 lg:px-6 h-10 sm:h-11 lg:h-12 text-xs lg:text-sm font-bold shadow-[0_8px_22px_rgba(0,134,91,0.28)] hover:shadow-[0_12px_28px_rgba(0,107,79,0.36)] transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
                    >
                      <span>{currentSlide.primaryCtaText}</span>
                      <ArrowRight className="h-3.5 w-3.5 lg:h-4 lg:w-4 transition-transform duration-200 group-hover/primary:translate-x-1" />
                    </Link>

                    {currentSlide.isDemoAction ? (
                      <button
                        type="button"
                        onClick={() => setIsDemoModalOpen(true)}
                        className="group/secondary inline-flex items-center justify-center gap-2 rounded-full bg-white/95 hover:bg-[#F5FAF8] text-[#14263D] border border-[#00865B]/45 hover:border-[#00865B] px-4.5 md:px-4 lg:px-6 h-10 sm:h-11 lg:h-12 text-xs lg:text-sm font-bold shadow-xs hover:shadow-md transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
                      >
                        <span className="flex h-4.5 w-4.5 lg:h-5 lg:w-5 items-center justify-center rounded-full bg-[#00865B] text-white transition-transform duration-200 group-hover/secondary:scale-110">
                          <Play className="h-2.5 w-2.5 fill-white ml-0.5" />
                        </span>
                        <span>{currentSlide.secondaryCtaText}</span>
                      </button>
                    ) : (
                      <Link
                        to={currentSlide.secondaryCtaLink ?? "/makerspace"}
                        className="group/secondary inline-flex items-center justify-center gap-2 rounded-full bg-white/95 hover:bg-[#F5FAF8] text-[#14263D] border border-[#00865B]/45 hover:border-[#00865B] px-4.5 md:px-4 lg:px-6 h-10 sm:h-11 lg:h-12 text-xs lg:text-sm font-bold shadow-xs hover:shadow-md transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
                      >
                        <span>{currentSlide.secondaryCtaText}</span>
                      </Link>
                    )}
                  </motion.div>

                  {/* Trust Indicators */}
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.32, delay: 0.25 }}
                    className="mt-4 sm:mt-5 lg:mt-7 flex flex-wrap items-center gap-x-4 lg:gap-x-5 gap-y-1.5 text-[11px] lg:text-xs font-bold text-[#14263D]/85"
                  >
                    {currentSlide.trustItems.map((item) => {
                      const Icon = item.icon;
                      return (
                        <div key={item.label} className="flex items-center gap-1.5">
                          <Icon className="h-3.5 w-3.5 lg:h-4 lg:w-4 text-[#00865B] shrink-0" />
                          <span>{item.label}</span>
                        </div>
                      );
                    })}
                  </motion.div>
                </div>

                {/* MOBILE / SMALL-SCREEN ORGANIC 3D SHOWCASE PANEL */}
                <div className="md:hidden relative w-full flex-1 min-h-[220px] mt-1 mb-10 rounded-3xl overflow-hidden shadow-[0_12px_30px_rgba(0,107,79,0.14)] bg-gradient-to-br from-[#F5FAF8] via-[#D8F3E6] to-[#00865B]/25">
                  <img
                    src={currentSlide.image}
                    alt={currentSlide.imageAlt}
                    className="w-full h-full object-cover object-right select-none"
                  />
                  {/* Soft Curved Edge Blend on Mobile */}
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background:
                        "radial-gradient(circle at 20% 20%, rgba(255,255,255,0.45) 0%, transparent 55%)",
                    }}
                  />
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* ================================================================= */}
          {/* PREVIOUS & NEXT CAROUSEL ARROWS                                   */}
          {/* ================================================================= */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous slide"
            className="hidden sm:flex absolute left-3 lg:left-5 top-1/2 -translate-y-1/2 z-30 h-9 w-9 lg:h-10 lg:w-10 items-center justify-center rounded-full bg-[#14263D]/35 hover:bg-[#00865B] text-white backdrop-blur-md border border-white/40 shadow-md transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next slide"
            className="hidden sm:flex absolute right-3 lg:right-5 top-1/2 -translate-y-1/2 z-30 h-9 w-9 lg:h-10 lg:w-10 items-center justify-center rounded-full bg-[#14263D]/35 hover:bg-[#00865B] text-white backdrop-blur-md border border-white/40 shadow-md transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          {/* ================================================================= */}
          {/* BOTTOM PAGINATION INDICATORS                                      */}
          {/* ================================================================= */}
          <div
            role="tablist"
            aria-label="Hero showcase slides"
            className="absolute bottom-3 sm:bottom-4 inset-x-0 z-30 flex items-center justify-center gap-2.5"
          >
            {SLIDES.map((slide, idx) => {
              const isActive = currentSlideIndex === idx;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Go to slide ${idx + 1}: ${slide.categoryName}`}
                  onClick={() => handleGoToSlide(idx)}
                  className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                    isActive
                      ? "w-7 bg-[#00865B] shadow-[0_0_0_3px_rgba(185,233,213,0.9)]"
                      : "w-2.5 bg-[#94A3B8]/55 hover:bg-[#00865B]/70"
                  }`}
                />
              );
            })}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* INTERACTIVE "WATCH DEMO" LAB TOUR MODAL                           */}
      {/* ================================================================= */}
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {isDemoModalOpen && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-50 flex items-center justify-center bg-[#14263D]/70 backdrop-blur-sm p-4"
                onClick={() => setIsDemoModalOpen(false)}
              >
                <motion.div
                  initial={{ scale: 0.94, opacity: 0, y: 12 }}
                  animate={{ scale: 1, opacity: 1, y: 0 }}
                  exit={{ scale: 0.94, opacity: 0, y: 12 }}
                  transition={{ duration: 0.25 }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative w-full max-w-2xl rounded-3xl bg-white border border-[#B9E9D5] shadow-2xl overflow-hidden"
                >
                  {/* Modal Header */}
                  <div className="flex items-center justify-between px-6 py-4 bg-[#F5FAF8] border-b border-[#B9E9D5]/70">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#00865B] text-white">
                        <Sparkles className="h-4 w-4" />
                      </span>
                      <div>
                        <div className="text-[10px] font-extrabold uppercase tracking-wider text-[#00865B]">
                          AICTE IDEA LAB WALKTHROUGH
                        </div>
                        <h3 className="text-base font-extrabold text-[#14263D]">
                          From Digital Concept to Physical Prototype
                        </h3>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setIsDemoModalOpen(false)}
                      aria-label="Close demo preview"
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-white border border-slate-200 text-[#14263D] hover:bg-slate-100 cursor-pointer"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  {/* Visual Showcase Preview */}
                  <div className="p-6 space-y-5">
                    <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden border border-[#B9E9D5] bg-[#F5FAF8]">
                      <img
                        src={heroInnovationImg}
                        alt="AICTE IDEA Lab Interactive Showcase"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#14263D]/90 via-[#14263D]/45 to-transparent p-4 text-white">
                        <div className="text-xs font-bold uppercase tracking-wider text-[#B9E9D5]">
                          4 Fabrication Pillars
                        </div>
                        <div className="text-sm font-semibold mt-0.5">
                          3D Printing • Laser Cutting • Embedded Electronics • Autonomous Drones
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-left">
                      <div className="rounded-xl bg-[#F5FAF8] border border-[#B9E9D5]/60 p-3">
                        <div className="text-xs font-extrabold text-[#00865B]">
                          01. Design &amp; Shop
                        </div>
                        <p className="text-xs text-[#455A70] mt-1">
                          Select verified kits, filaments, PCBs, or upload custom CAD files.
                        </p>
                      </div>
                      <div className="rounded-xl bg-[#F5FAF8] border border-[#B9E9D5]/60 p-3">
                        <div className="text-xs font-extrabold text-[#00865B]">
                          02. Lab Fabrication
                        </div>
                        <p className="text-xs text-[#455A70] mt-1">
                          Printed, laser-cut, and QA-tested inside the AICTE IDEA Lab.
                        </p>
                      </div>
                      <div className="rounded-xl bg-[#F5FAF8] border border-[#B9E9D5]/60 p-3">
                        <div className="text-xs font-extrabold text-[#00865B]">
                          03. Fast Delivery
                        </div>
                        <p className="text-xs text-[#455A70] mt-1">
                          Campus pickup or direct shipping ready for demos and hackathons.
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-end gap-3 pt-1">
                      <Link
                        to="/makerspace"
                        onClick={() => setIsDemoModalOpen(false)}
                        className="inline-flex items-center justify-center rounded-full border border-[#00865B] text-[#00865B] hover:bg-[#F5FAF8] px-5 py-2 text-xs font-bold transition-colors"
                      >
                        Visit Makerspace Studio
                      </Link>
                      <Link
                        to="/shop"
                        onClick={() => setIsDemoModalOpen(false)}
                        className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#00865B] hover:bg-[#006B4F] text-white px-5 py-2 text-xs font-bold shadow-sm transition-colors"
                      >
                        <span>Explore Store Catalog</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </>
  );
}
