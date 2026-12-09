"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Link } from "@/i18n/routing";
import {
  Heart,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Sparkles,
  Plus,
  Minus,
  CheckCircle2,
} from "lucide-react";

const HERO_SLIDES = [
  {
    image: "/images/2ndimg.jpg",
    objectPosition: "28% 20%",
    badge: "HUMANITY • HOPE • JUSTICE",
    taglineUrdu: "تشخیص سے علاج تک",
    subtitleUrdu: "ہر مستحق کے ساتھ",
    titleEn: "A Little From You, A LOT FOR SOMEONE",
    subtitleEn:
      "Facilitating free clinical surgeries and medicines for approximately 25–30 destitute patients to date, with ZCF General & Welfare Hospital actively under construction in Shorkot.",
    primaryCtaText: "Support Healthcare Now",
    primaryCtaLink: "/donate",
  },
  {
    image: "/images/firstimg.jpg",
    objectPosition: "center 20%",
    badge: "SERVING HUMANITY",
    taglineUrdu: "امید اور خدمت خلق",
    subtitleUrdu: "بلا تفریق انسانیت کی خدمت",
    titleEn: "Restoring Dignity Through Compassion & Healthcare",
    subtitleEn:
      "Founded by Zulaid Chaudhary with an international humanitarian vision: free medical treatment, animal welfare, and clean water for underserved communities.",
    primaryCtaText: "Join Support Community",
    primaryCtaLink: "/get-involved",
  },
  {
    image: "/images/5th_portrait.jpg",
    objectPosition: "center 25%",
    badge: "GRASSROOTS INTERVENTION",
    taglineUrdu: "شفافیت اور دیانت داری",
    subtitleUrdu: "ہر پائی کا مکمل حساب",
    titleEn: "Real Ground Impact, 100% Verified Records",
    subtitleEn:
      "Zero administrative inflation. Direct pharmacy subsidies, ethical healthcare, and community empowerment with complete digital transparency.",
    primaryCtaText: "Explore Projects",
    primaryCtaLink: "/projects",
  },
];

const PROJECT_OPTIONS: Record<string, string[]> = {
  "Health & Free Surgeries": [
    "Free Patient Surgery & OPD Care",
    "Critical Pediatric Cardiac Subsidies",
    "Prescription Medicine & Pharmacy Pool",
  ],
  "Hospital Construction Fund": [
    "ZCF - General and Welfare Hospital Groundwork (Shorkot)",
    "Future Emergency & Clinical Zones",
    "Charity Dialysis & Diagnostic Ward",
  ],
  "Animal Welfare & Emergency Rescue": [
    "Equine & Working Donkey Mobile Clinics",
    "Stray Dog Trauma Rescue & Shelter",
    "Wildlife & Injured Bird Care",
  ],
  "Food & Monthly Ration Relief": [
    "Monthly Family Ration Bag (Deserving Widows)",
    "Emergency Food & Ration Relief Packs",
  ],
  "Clean Water & Environment": [
    "Deep Bore Community Water Well",
    "Native Tree Plantation Drives",
  ],
  "Palestine & Emergency Crises": [
    "Civilian Emergency Medical Aid",
    "Emergency Food & Clean Water Consignment",
  ],
};

const PRESET_AMOUNTS: Record<string, number[]> = {
  PKR: [2500, 5000, 10000, 25000, 50000, 100000],
  USD: [25, 50, 100, 250, 500, 1000],
  GBP: [20, 40, 80, 200, 400, 800],
  EUR: [25, 50, 100, 250, 500, 1000],
  AED: [100, 200, 400, 1000, 2000, 4000],
  CAD: [35, 70, 150, 350, 700, 1500],
};

export function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Quick Donation Matrix state (Exact MTJ 8 Parameters)
  const [frequency, setFrequency] = useState<"ONCE" | "MONTHLY">("ONCE");
  const [givingType, setGivingType] = useState<"General" | "Sadqa" | "Zakat">("General");
  const [selectedProject, setSelectedProject] = useState("Health & Free Surgeries");
  const [selectedSubProject, setSelectedSubProject] = useState(
    PROJECT_OPTIONS["Health & Free Surgeries"][0]
  );
  const [currency, setCurrency] = useState<"PKR" | "USD" | "GBP" | "EUR" | "AED" | "CAD">("PKR");
  const [amount, setAmount] = useState<number>(10000);
  const [customAmount, setCustomAmount] = useState<string>("");

  // Slide autoplay
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  const handleProjectChange = (proj: string) => {
    setSelectedProject(proj);
    if (PROJECT_OPTIONS[proj]) {
      setSelectedSubProject(PROJECT_OPTIONS[proj][0]);
    }
  };

  const effectiveAmount = customAmount ? parseFloat(customAmount) || 0 : amount;

  const current = HERO_SLIDES[currentSlide];

  return (
    <section className="relative w-full bg-gradient-to-br from-[#E9F1EC] via-[#F2F6F3] to-[#F6F8F6] text-slate-900 pt-8 pb-16 lg:pb-20 overflow-hidden border-b border-[#D5E2D9]">
      {/* 1. Original ZCF Soft-Sage Editorial Hero */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">

          {/* Left Column: Editorial Headline, Mission & CTAs */}
          <div className="lg:col-span-7 flex flex-col justify-center text-start order-2 lg:order-1">
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 self-start bg-white/90 border border-[#C8D8CE] text-[#143D2B] px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-5 shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-[#B48327]" />
              <span>{current.badge}</span>
            </div>

            {/* Bold English Headline */}
            <h1 className="font-serif font-extrabold text-3xl sm:text-4xl lg:text-5xl text-[#143D2B] leading-[1.15] tracking-tight">
              {current.titleEn}
            </h1>

            {/* Dignified Subtitle */}
            <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed font-sans max-w-2xl">
              {current.subtitleEn}
            </p>

            {/* Nastaliq Urdu Calligraphy Accent */}
            <div className="mt-5 p-4 rounded-2xl bg-white/85 border border-[#D2E0D6] shadow-sm" dir="rtl">
              <div className="font-urdu text-xl sm:text-2xl font-bold text-[#143D2B] leading-[1.75]">
                {current.taglineUrdu}
              </div>
              <div className="font-urdu text-base sm:text-xl font-medium text-[#1D5C3E] leading-[1.75] mt-2">
                {current.subtitleUrdu}
              </div>
            </div>

            {/* Verified Trust Badges */}
            <div className="flex flex-wrap items-center gap-4 mt-6 pt-5 border-t border-[#D2E0D6]">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-[#1D5C3E]" />
                <span>100% Direct Medical Care</span>
              </div>
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-[#1D5C3E]" />
                <span>Audit-Tracked Subsidies</span>
              </div>
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-[#1D5C3E]" />
                <span>Animal Trauma Rescue</span>
              </div>
            </div>

            {/* Quick Action CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 mt-6">
              <Link
                href={current.primaryCtaLink}
                className="bg-[#B48327] hover:bg-[#9A6E1C] text-white font-extrabold px-6 sm:px-8 py-3.5 rounded-xl shadow-md transition-all hover:scale-105 flex items-center gap-2 text-sm"
              >
                <Heart className="w-4 h-4 fill-white" />
                <span>{current.primaryCtaText}</span>
              </Link>
              <Link
                href="/projects"
                className="bg-white hover:bg-[#EDF2EE] border border-[#C2D4C8] text-[#143D2B] font-semibold px-6 py-3.5 rounded-xl shadow-sm transition-all text-sm"
              >
                View Live Projects
              </Link>
            </div>
          </div>

          {/* Right Column: Framed Founder Portrait & Slider Controls */}
          <div className="lg:col-span-5 relative order-1 lg:order-2">
            <div className="relative w-full h-[320px] sm:h-[400px] lg:h-[460px] rounded-2xl overflow-hidden shadow-xl border-4 border-white">
              <Image
                src={current.image}
                alt={current.titleEn}
                fill
                priority
                className="object-cover transition-transform duration-1000 ease-out hover:scale-105"
                style={{ objectPosition: (current as any).objectPosition || "center 20%" }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />

              {/* Bottom Photo Caption */}
              <div className="absolute bottom-4 start-4 end-4 text-white">
                <p className="text-[11px] uppercase tracking-widest text-[#F3D078] font-bold">Founder &amp; Patron</p>
                <p className="text-base sm:text-lg font-bold font-serif">Zulaid Chaudhary</p>
                <p className="text-[11px] text-zinc-200">~25–30 Free Patient Surgeries • ZCF - General &amp; Welfare Hospital</p>
              </div>
            </div>

            {/* Slider Controls */}
            <div className="flex items-center justify-between mt-4 px-1">
              <div className="flex items-center gap-2">
                {HERO_SLIDES.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentSlide(idx)}
                    aria-label={`Slide ${idx + 1}`}
                    className={`h-2 rounded-full transition-all ${
                      idx === currentSlide ? "w-8 bg-[#1D5C3E]" : "w-2.5 bg-slate-300 hover:bg-slate-400"
                    }`}
                  />
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() =>
                    setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
                  }
                  className="w-9 h-9 rounded-full bg-white border border-[#C8D8CE] text-[#143D2B] hover:bg-[#1D5C3E] hover:text-white flex items-center justify-center transition-all shadow-sm"
                  aria-label="Previous slide"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={() =>
                    setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length)
                  }
                  className="w-9 h-9 rounded-full bg-white border border-[#C8D8CE] text-[#143D2B] hover:bg-[#1D5C3E] hover:text-white flex items-center justify-center transition-all shadow-sm"
                  aria-label="Next slide"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* 2. Elevated White Quick Contribution Card (Gold Top Accent) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 relative z-30">
        <div className="bg-white text-slate-900 rounded-2xl border border-[#D2E0D6] border-t-4 border-t-[#B48327] p-6 sm:p-8 shadow-lg">
          
          {/* Top Row: Heading + 4 Dropdowns */}
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 pb-4 border-b border-slate-200">
            
            {/* Title */}
            <div className="flex flex-col shrink-0">
              <span className="text-[10px] uppercase tracking-widest font-bold text-[#B48327]">
                Direct Contribution
              </span>
              <span className="font-serif font-extrabold text-2xl sm:text-3xl text-[#0B3B24] tracking-tight">
                Donate Now
              </span>
            </div>

            {/* 4 Form Selectors */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 w-full lg:w-auto lg:flex-1 lg:justify-end">
              
              {/* Frequency */}
              <div>
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block mb-1">
                  Frequency
                </label>
                <select
                  value={frequency}
                  onChange={(e: any) => setFrequency(e.target.value)}
                  className="w-full bg-white text-slate-800 text-xs font-bold py-2 px-3 rounded-lg border border-[#badfc4] focus:outline-none focus:ring-2 focus:ring-[#16a34a]"
                >
                  <option value="ONCE">Give Once</option>
                  <option value="MONTHLY">Give Monthly</option>
                </select>
              </div>

              {/* Category */}
              <div>
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block mb-1">
                  Category
                </label>
                <select
                  value={givingType}
                  onChange={(e: any) => setGivingType(e.target.value)}
                  className="w-full bg-white text-slate-800 text-xs font-bold py-2 px-3 rounded-lg border border-[#badfc4] focus:outline-none focus:ring-2 focus:ring-[#16a34a]"
                >
                  <option value="General">General</option>
                  <option value="Sadqa">Sadqa</option>
                  <option value="Zakat">Zakat</option>
                </select>
              </div>

              {/* Projects */}
              <div>
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block mb-1">
                  Projects
                </label>
                <select
                  value={selectedProject}
                  onChange={(e) => handleProjectChange(e.target.value)}
                  className="w-full bg-white text-slate-800 text-xs font-bold py-2 px-3 rounded-lg border border-[#badfc4] focus:outline-none focus:ring-2 focus:ring-[#16a34a]"
                >
                  {Object.keys(PROJECT_OPTIONS).map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </select>
              </div>

              {/* Sub Project */}
              <div>
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block mb-1">
                  Sub Project
                </label>
                <select
                  value={selectedSubProject}
                  onChange={(e) => setSelectedSubProject(e.target.value)}
                  className="w-full bg-white text-slate-800 text-xs font-bold py-2 px-3 rounded-lg border border-[#badfc4] focus:outline-none focus:ring-2 focus:ring-[#16a34a]"
                >
                  {PROJECT_OPTIONS[selectedProject]?.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

            </div>

          </div>

          {/* Bottom Row: Currency, Stepper, Custom Input, and RED Donate Button */}
          <div className="pt-4 flex flex-col md:flex-row items-center justify-between gap-4">
            
            {/* Currency selector & Presets */}
            <div className="flex flex-wrap items-center gap-2.5 w-full md:w-auto">
              
              {/* Currency Selector */}
              <div className="flex items-center gap-1.5 bg-white border border-[#badfc4] rounded-lg px-2.5 py-1.5">
                <span className="text-[11px] font-bold text-slate-500 uppercase">Currency:</span>
                <select
                  value={currency}
                  onChange={(e: any) => {
                    const c = e.target.value;
                    setCurrency(c);
                    setAmount(PRESET_AMOUNTS[c][2]);
                    setCustomAmount("");
                  }}
                  className="bg-transparent text-xs font-bold text-slate-800 focus:outline-none cursor-pointer"
                >
                  {(["PKR", "USD", "GBP", "EUR", "AED", "CAD"] as const).map((curr) => (
                    <option key={curr} value={curr}>
                      {curr}
                    </option>
                  ))}
                </select>
              </div>

              {/* Stepper Amount [-] PKR 10,000 [+] */}
              <div className="flex items-center bg-white border border-[#badfc4] rounded-lg p-1">
                <button
                  type="button"
                  onClick={() => {
                    const presets = PRESET_AMOUNTS[currency];
                    const currentIndex = presets.indexOf(amount);
                    if (currentIndex > 0) {
                      setAmount(presets[currentIndex - 1]);
                      setCustomAmount("");
                    } else if (amount > 500) {
                      setAmount(Math.max(500, amount - 1000));
                      setCustomAmount("");
                    }
                  }}
                  className="w-7 h-7 rounded bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-700 font-bold transition-all"
                  aria-label="Decrease amount"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="px-4 font-bold text-sm text-[#0B3B24]">
                  {currency} {effectiveAmount.toLocaleString()}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    const presets = PRESET_AMOUNTS[currency];
                    const currentIndex = presets.indexOf(amount);
                    if (currentIndex >= 0 && currentIndex < presets.length - 1) {
                      setAmount(presets[currentIndex + 1]);
                      setCustomAmount("");
                    } else {
                      setAmount(amount + 5000);
                      setCustomAmount("");
                    }
                  }}
                  className="w-7 h-7 rounded bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-700 font-bold transition-all"
                  aria-label="Increase amount"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Quick Presets */}
              <div className="hidden xl:flex items-center gap-1.5">
                {PRESET_AMOUNTS[currency].slice(0, 4).map((val) => {
                  const active = !customAmount && amount === val;
                  return (
                    <button
                      key={val}
                      type="button"
                      onClick={() => {
                        setAmount(val);
                        setCustomAmount("");
                      }}
                      className={`px-2.5 py-1 rounded-md text-xs font-bold transition-all ${
                        active
                          ? "bg-[#16a34a] text-white shadow"
                          : "bg-white text-slate-700 border border-[#badfc4] hover:bg-emerald-50"
                      }`}
                    >
                      {val.toLocaleString()}
                    </button>
                  );
                })}
              </div>

            </div>

            {/* Custom Amount + Donate Button */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full md:w-auto justify-end">
              <input
                type="number"
                placeholder={`Other Amount (${currency})`}
                value={customAmount}
                onChange={(e) => setCustomAmount(e.target.value)}
                className="w-full sm:w-48 bg-white text-xs font-bold text-slate-800 py-3 px-3.5 rounded-lg border border-[#badfc4] focus:outline-none focus:ring-2 focus:ring-[#16a34a] [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
              />

              <Link
                href={`/donate?amount=${effectiveAmount}&currency=${currency}&project=${encodeURIComponent(
                  selectedProject
                )}&type=${givingType}&freq=${frequency}`}
                className="bg-[#B48327] hover:bg-[#9A6E1C] text-white font-extrabold px-8 py-3 rounded-xl text-sm sm:text-base shadow-lg transition-all hover:scale-105 flex items-center justify-center gap-2 whitespace-nowrap shrink-0"
              >
                <Heart className="w-4 h-4 fill-white" />
                <span>Donate</span>
              </Link>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
