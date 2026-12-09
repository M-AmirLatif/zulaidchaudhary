"use client";

import { useState } from "react";
import Image from "next/image";
import { Link } from "@/i18n/routing";
import {
  Heart,
  Droplet,
  Utensils,
  Stethoscope,
  Pill,
  ShieldCheck,
  Globe,
  Megaphone,
  FileText,
  ArrowRight,
  CheckCircle2,
  Clock,
  Lock,
  BookOpen,
  Users,
} from "lucide-react";

const GAZA_ASSISTANCE_ITEMS = [
  {
    title: "Food & Essential Ration Supplies",
    desc: "Emergency flour, dry grains, nutrition parcels, and ready-to-distribute family food kits for displaced households.",
    icon: Utensils,
  },
  {
    title: "Clean Drinking Water",
    desc: "Safe potable water bottles, water purification support, and urgent hydration relief for families lacking clean access.",
    icon: Droplet,
  },
  {
    title: "Healthcare Assistance",
    desc: "Supporting emergency trauma stabilization, maternal care, and essential clinical interventions through medical partners.",
    icon: Stethoscope,
  },
  {
    title: "Medicines & Medical Supplies",
    desc: "Essential antibiotics, sterile wound dressings, pain management, and chronic illness medication support.",
    icon: Pill,
  },
  {
    title: "Emergency Relief & Basic Necessities",
    desc: "Blankets, hygiene kits, shelter essentials, and dignity packs for displaced families facing severe shortages.",
    icon: ShieldCheck,
  },
  {
    title: "Vulnerable Families, Children & Displaced Communities",
    desc: "Prioritizing widowed mothers, orphaned children, elderly patients, and families in emergency displacement camps.",
    icon: Users,
  },
];

const ADVOCACY_PILLARS = [
  "Raising accurate, fact-based international awareness about the humanitarian crisis in Gaza.",
  "Highlighting international human rights concerns and the protection of civilians, children, and medical personnel.",
  "Publishing research briefings, legal awareness articles, and peaceful public solidarity campaigns.",
  "Advocating for unimpeded humanitarian corridors, clean water, food access, and essential medical services.",
  "Promoting lawful international solidarity, diplomatic dialogue, and responsible humanitarian action.",
];

const RELIEF_UPDATES = [
  {
    status: "Active Campaign",
    date: "Current Phase",
    title: "Gaza Humanitarian Fund & Partner Coordination",
    summary:
      "Collecting earmarked contributions for food rations, clean water, and medical relief while coordinating with vetted international humanitarian channels for compliant delivery.",
  },
  {
    status: "Ongoing Advocacy",
    date: "Continuous",
    title: "International Humanitarian Law & Civilian Protection Briefings",
    summary:
      "Publishing peaceful, sourced awareness columns and calling for uninterrupted access for ambulances, hospitals, and emergency food convoys.",
  },
  {
    status: "Transparency Protocol",
    date: "Every Dispatch",
    title: "Audit-Tracked Receipts & Partner Verification",
    summary:
      "Every contribution receives a sequential ZCF receipt number and is governed by our strict zero-fabricated-claims policy—verified dispatch reports will be published upon completion.",
  },
];

const ADVOCACY_CAMPAIGNS = [
  {
    ref: "ZCF-GAZA-01",
    type: "Humanitarian Briefing",
    title: "Protection of Hospitals, Ambulances & Essential Healthcare Access",
    summary:
      "Fact-based overview of International Humanitarian Law obligations safeguarding clinics, medical personnel, and patient access to life-saving care.",
    href: "/articles/international-humanitarian-law-health",
  },
  {
    ref: "ZCF-GAZA-02",
    type: "Awareness Campaign",
    title: "Clean Water, Food Security & Child Dignity in Crisis Zones",
    summary:
      "Highlighting the urgent need for unimpeded humanitarian corridors to deliver potable water, infant nutrition, and essential family rations.",
    href: "/our-work/human-rights",
  },
  {
    ref: "ZCF-GAZA-03",
    type: "Global Solidarity",
    title: "Peaceful Civic Advocacy & Responsible Humanitarian Action",
    summary:
      "Encouraging lawful community mobilization, verified charitable giving, and sustained international attention to civilian human rights.",
    href: "/articles",
  },
];

const PRESET_AMOUNTS: Record<string, number[]> = {
  PKR: [2500, 5000, 10000, 25000, 50000],
  USD: [25, 50, 100, 250, 500],
  GBP: [20, 40, 80, 200, 400],
  EUR: [25, 50, 100, 250, 500],
};

export default function PalestineReliefPage() {
  const [currency, setCurrency] = useState<"PKR" | "USD" | "GBP" | "EUR">("PKR");
  const [amount, setAmount] = useState<number>(5000);
  const [customAmount, setCustomAmount] = useState<string>("");
  const [givingType, setGivingType] = useState<"General" | "Sadqa" | "Zakat">("General");
  const [frequency, setFrequency] = useState<"ONCE" | "MONTHLY">("ONCE");

  const effectiveAmount = customAmount ? parseFloat(customAmount) || 0 : amount;

  return (
    <div className="w-full py-14 px-4 bg-[#F6F8F6]">
      <div className="max-w-6xl mx-auto flex flex-col gap-16">
        {/* 1. Hero Header Banner */}
        <div className="flex flex-col gap-5 text-center items-center">
          <div className="inline-flex items-center gap-2 bg-[#E4EDE7] text-[#143D2B] border border-[#CADBD0] px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
            <Globe className="w-3.5 h-3.5 text-[#B48327]" />
            <span>Global Humanitarian Solidarity</span>
          </div>

          <h1 className="font-serif font-extrabold text-3xl sm:text-5xl text-[#143D2B] tracking-tight max-w-4xl leading-tight">
            Palestine Humanitarian Relief &amp; Advocacy
          </h1>

          <p className="text-base sm:text-lg text-slate-600 max-w-3xl leading-relaxed">
            Standing with the people of Gaza through practical humanitarian assistance—food, clean water, and medical relief—while raising a peaceful, lawful international voice for civilian dignity and human rights.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <a
              href="#gaza-donate"
              className="bg-[#B48327] hover:bg-[#9A6E1C] text-white font-bold px-7 py-3.5 rounded-full shadow-md transition-all hover:scale-105 inline-flex items-center gap-2 text-sm"
            >
              <Heart className="w-4 h-4 fill-white" />
              <span>Donate for Gaza Relief</span>
            </a>
            <a
              href="#gaza-advocacy"
              className="bg-white hover:bg-[#EDF2EE] text-[#143D2B] border border-[#CADBD0] font-bold px-6 py-3.5 rounded-full shadow-sm transition-all inline-flex items-center gap-2 text-sm"
            >
              <Megaphone className="w-4 h-4 text-[#B48327]" />
              <span>Awareness &amp; Advocacy</span>
            </a>
          </div>
        </div>

        {/* 2. Section 01: Gaza Humanitarian Assistance */}
        <section className="bg-white rounded-3xl border border-[#CADBD0] shadow-md overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-5 relative min-h-[320px] sm:min-h-[380px]">
              <Image
                src="/images/gaza.jpg"
                alt="Gaza Humanitarian Assistance — Clean Drinking Water and Essential Relief Distribution"
                fill
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
              <div className="absolute top-4 left-4 bg-[#143D2B] text-white text-xs font-extrabold px-3.5 py-1.5 rounded-full shadow">
                01. Gaza Humanitarian Assistance
              </div>
              <div className="absolute bottom-5 left-5 right-5 text-white">
                <span className="text-[11px] uppercase tracking-wider font-bold text-[#F3D078] block mb-1">
                  Essential Life-Saving Aid
                </span>
                <p className="font-serif font-bold text-lg sm:text-xl leading-snug">
                  Clean Water, Food Rations &amp; Medical Supplies for Displaced Families
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between gap-6">
              <div className="flex flex-col gap-3">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#B48327]">
                  Section 01 • Direct Humanitarian Relief
                </span>
                <h2 className="font-serif font-extrabold text-2xl sm:text-3xl text-[#143D2B]">
                  01. Gaza Humanitarian Assistance
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Focused on collecting earmarked donations and working through vetted, reliable humanitarian partners and channels to deliver urgent assistance to families, children, and displaced communities in Gaza:
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {GAZA_ASSISTANCE_ITEMS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="p-4 rounded-2xl bg-[#F6F8F6] border border-[#D2E0D6] flex items-start gap-3"
                    >
                      <div className="w-9 h-9 rounded-xl bg-white border border-[#CADBD0] text-[#143D2B] flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <h3 className="font-serif font-bold text-sm text-[#143D2B]">
                          {item.title}
                        </h3>
                        <p className="text-xs text-slate-600 leading-relaxed mt-1">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* 3. Section 02: Gaza Awareness & International Advocacy */}
        <section id="gaza-advocacy" className="bg-white rounded-3xl border border-[#CADBD0] shadow-md overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between gap-6 order-2 lg:order-1">
              <div className="flex flex-col gap-3">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#B48327]">
                  Section 02 • International Voice &amp; Rights
                </span>
                <h2 className="font-serif font-extrabold text-2xl sm:text-3xl text-[#143D2B]">
                  02. Gaza Awareness &amp; International Advocacy
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Alongside physical relief, Zulaid Chaudhary Foundation is committed to peaceful, lawful, and fact-based international advocacy defending human dignity, civilian protection, and uninterrupted humanitarian access.
                </p>
              </div>

              <ul className="flex flex-col gap-3">
                {ADVOCACY_PILLARS.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 p-3.5 rounded-2xl bg-[#F6F8F6] border border-[#D2E0D6] text-xs sm:text-sm text-slate-700 font-medium"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#1D5C3E] shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href="/articles"
                  className="bg-[#143D2B] hover:bg-[#1D5C3E] text-white font-bold text-xs sm:text-sm px-6 py-3 rounded-full shadow-sm transition-all inline-flex items-center gap-2"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>Read Advocacy Articles</span>
                </Link>
                <Link
                  href="/our-work/human-rights"
                  className="bg-[#EDF2EE] hover:bg-[#DDE7E0] text-[#143D2B] border border-[#CADBD0] font-bold text-xs sm:text-sm px-6 py-3 rounded-full transition-all inline-flex items-center gap-1.5"
                >
                  <span>Human Rights Program</span>
                  <ArrowRight className="w-4 h-4 rtl:rotate-180" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 relative min-h-[320px] sm:min-h-[380px] order-1 lg:order-2">
              <Image
                src="/images/gaza1.jpg"
                alt="Global Movement to Gaza — Peaceful International Humanitarian Solidarity"
                fill
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
              <div className="absolute top-4 left-4 bg-[#B48327] text-white text-xs font-extrabold px-3.5 py-1.5 rounded-full shadow">
                02. Awareness &amp; Advocacy
              </div>
              <div className="absolute bottom-5 left-5 right-5 text-white">
                <span className="text-[11px] uppercase tracking-wider font-bold text-[#F3D078] block mb-1">
                  Peaceful Global Solidarity
                </span>
                <p className="font-serif font-bold text-lg sm:text-xl leading-snug">
                  Advocating for Civilian Protection &amp; Humanitarian Corridors
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Dedicated Gaza Donation Section */}
        <section
          id="gaza-donate"
          className="bg-[#EDF2EE] rounded-3xl border border-[#CADBD0] border-t-4 border-t-[#B48327] p-6 sm:p-10 shadow-lg"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left: Visual Ration Delivery Image */}
            <div className="lg:col-span-5 flex flex-col gap-4">
              <div className="relative h-72 sm:h-80 rounded-2xl overflow-hidden shadow-md border-4 border-white">
                <Image
                  src="/images/gaza3.jpg"
                  alt="Delivering Food Supplies and Ration Packs to Displaced Families"
                  fill
                  className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="text-[10px] uppercase tracking-widest font-bold text-[#F3D078] block">
                    Dedicated Earmarked Fund
                  </span>
                  <p className="font-serif font-bold text-base sm:text-lg">
                    Gaza Food, Water &amp; Medical Aid
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-4 border border-[#CADBD0] text-xs text-slate-600 flex flex-col gap-1">
                <span className="font-bold text-[#143D2B]">Direct Verification &amp; JazzCash Desk:</span>
                <span>WhatsApp / JazzCash: <strong className="font-mono text-[#143D2B]">0301-6242067</strong> (Zulaid Chaudhary)</span>
                <span>Official Helpline: <strong className="font-mono text-[#143D2B]">0302-1102682</strong></span>
              </div>
            </div>

            {/* Right: Clear & Secure Donation Selector */}
            <div className="lg:col-span-7 bg-white rounded-2xl border border-[#CADBD0] p-6 sm:p-8 shadow-sm flex flex-col gap-5">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#B48327]">
                  Support Gaza Relief
                </span>
                <h2 className="font-serif font-extrabold text-2xl sm:text-3xl text-[#143D2B] mt-1">
                  Donate to Gaza Humanitarian Assistance
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed">
                  Select your contribution amount and proceed through our receipt-tracked donation portal.
                </p>
              </div>

              {/* Frequency & Category */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div>
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block mb-1">
                    Frequency
                  </label>
                  <select
                    value={frequency}
                    onChange={(e: any) => setFrequency(e.target.value)}
                    className="w-full bg-[#F6F8F6] text-slate-800 font-bold py-2.5 px-3 rounded-xl border border-[#CADBD0] focus:outline-none"
                  >
                    <option value="ONCE">Give Once</option>
                    <option value="MONTHLY">Give Monthly</option>
                  </select>
                </div>

                <div>
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block mb-1">
                    Category
                  </label>
                  <select
                    value={givingType}
                    onChange={(e: any) => setGivingType(e.target.value)}
                    className="w-full bg-[#F6F8F6] text-slate-800 font-bold py-2.5 px-3 rounded-xl border border-[#CADBD0] focus:outline-none"
                  >
                    <option value="General">General</option>
                    <option value="Sadqa">Sadqa</option>
                    <option value="Zakat">Zakat</option>
                  </select>
                </div>

                <div>
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block mb-1">
                    Currency
                  </label>
                  <select
                    value={currency}
                    onChange={(e: any) => {
                      const c = e.target.value;
                      setCurrency(c);
                      setAmount(PRESET_AMOUNTS[c][1]);
                      setCustomAmount("");
                    }}
                    className="w-full bg-[#F6F8F6] text-slate-800 font-bold py-2.5 px-3 rounded-xl border border-[#CADBD0] focus:outline-none"
                  >
                    {(["PKR", "USD", "GBP", "EUR"] as const).map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Preset Buttons */}
              <div className="flex flex-wrap gap-2">
                {PRESET_AMOUNTS[currency].map((val) => {
                  const active = !customAmount && amount === val;
                  return (
                    <button
                      key={val}
                      type="button"
                      onClick={() => {
                        setAmount(val);
                        setCustomAmount("");
                      }}
                      className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                        active
                          ? "bg-[#143D2B] text-white shadow"
                          : "bg-[#F6F8F6] text-slate-700 border border-[#CADBD0] hover:bg-[#EDF2EE]"
                      }`}
                    >
                      {currency} {val.toLocaleString()}
                    </button>
                  );
                })}
              </div>

              {/* Custom Amount + Proceed Button */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
                <input
                  type="number"
                  placeholder={`Other Amount (${currency})`}
                  value={customAmount}
                  onChange={(e) => setCustomAmount(e.target.value)}
                  className="w-full sm:w-48 bg-[#F6F8F6] text-xs font-bold text-slate-800 py-3 px-3.5 rounded-xl border border-[#CADBD0] focus:outline-none focus:ring-2 focus:ring-[#143D2B]"
                />
                <Link
                  href={`/donate?amount=${effectiveAmount}&currency=${currency}&project=${encodeURIComponent(
                    "Palestine Humanitarian Relief & Advocacy"
                  )}&type=${givingType}&freq=${frequency}`}
                  className="flex-1 bg-[#B48327] hover:bg-[#9A6E1C] text-white font-extrabold py-3 px-6 rounded-xl text-sm shadow-md transition-all flex items-center justify-center gap-2"
                >
                  <Heart className="w-4 h-4 fill-white" />
                  <span>Proceed to Donate ({currency} {effectiveAmount.toLocaleString()})</span>
                </Link>
              </div>

              <div className="flex items-center gap-2 text-[11px] text-slate-500 pt-1">
                <Lock className="w-3.5 h-3.5 text-[#1D5C3E] shrink-0" />
                <span>Every contribution generates a unique ZCF tracking receipt. Online card payments are currently in compliant sandbox mode; direct JazzCash/verification is active.</span>
              </div>
            </div>
          </div>
        </section>

        {/* 5. How Donations Are Collected, Allocated & Delivered */}
        <section className="flex flex-col gap-8">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#B48327]">
              Transparency &amp; Accountability
            </span>
            <h2 className="font-serif font-extrabold text-2xl sm:text-3xl text-[#143D2B] mt-1">
              How Donations Are Collected, Allocated &amp; Delivered
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl border border-[#CADBD0] p-6 shadow-sm flex flex-col gap-3">
              <span className="w-9 h-9 rounded-xl bg-[#143D2B] text-white font-serif font-bold text-sm flex items-center justify-center">
                01
              </span>
              <h3 className="font-serif font-bold text-lg text-[#143D2B]">
                Earmarked Collection &amp; Receipting
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Contributions designated for Palestine/Gaza are logged separately in our ledger, issuing a verifiable receipt code (<code className="font-mono text-[#143D2B]">ZCF-REC-...</code>) for full donor auditability.
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-[#CADBD0] p-6 shadow-sm flex flex-col gap-3">
              <span className="w-9 h-9 rounded-xl bg-[#143D2B] text-white font-serif font-bold text-sm flex items-center justify-center">
                02
              </span>
              <h3 className="font-serif font-bold text-lg text-[#143D2B]">
                Partner Vetting &amp; Needs Allocation
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Funds are allocated strictly toward high-priority essentials—food parcels, clean drinking water, medicines, and medical supplies—coordinated through vetted humanitarian partners.
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-[#CADBD0] p-6 shadow-sm flex flex-col gap-3">
              <span className="w-9 h-9 rounded-xl bg-[#143D2B] text-white font-serif font-bold text-sm flex items-center justify-center">
                03
              </span>
              <h3 className="font-serif font-bold text-lg text-[#143D2B]">
                Verified Delivery &amp; Public Reporting
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Only confirmed, documented relief dispatches are published as verified milestones on our Transparency Ledger—zero invented statistics or unverified claims.
              </p>
            </div>
          </div>
        </section>

        {/* 6. Regular Updates: Relief Activities & Verified Progress */}
        <section className="bg-white rounded-3xl border border-[#CADBD0] p-6 sm:p-10 shadow-sm flex flex-col gap-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E5EDE7] pb-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#B48327]">
                Field &amp; Operational Log
              </span>
              <h2 className="font-serif font-extrabold text-2xl sm:text-3xl text-[#143D2B]">
                Relief Updates &amp; Verified Progress
              </h2>
            </div>
            <Link
              href="/transparency"
              className="text-xs font-bold text-[#143D2B] hover:text-[#B48327] inline-flex items-center gap-1"
            >
              <span>View Transparency Ledger</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {RELIEF_UPDATES.map((upd) => (
              <div
                key={upd.title}
                className="p-5 rounded-2xl bg-[#F6F8F6] border border-[#D2E0D6] flex flex-col gap-2.5"
              >
                <div className="flex items-center justify-between text-[11px] font-bold">
                  <span className="bg-[#E4EDE7] text-[#143D2B] px-2.5 py-0.5 rounded-full">
                    {upd.status}
                  </span>
                  <span className="text-slate-500 inline-flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {upd.date}
                  </span>
                </div>
                <h3 className="font-serif font-bold text-base text-[#143D2B]">
                  {upd.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {upd.summary}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 7. Advocacy Articles, Reports & Campaigns */}
        <section className="flex flex-col gap-8">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#B48327]">
              Publications &amp; Awareness
            </span>
            <h2 className="font-serif font-extrabold text-2xl sm:text-3xl text-[#143D2B] mt-1">
              Advocacy Articles, Reports &amp; Campaigns
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ADVOCACY_CAMPAIGNS.map((item) => (
              <div
                key={item.ref}
                className="bg-white rounded-2xl border border-[#CADBD0] p-6 shadow-sm flex flex-col justify-between gap-4 hover:shadow-md transition-shadow"
              >
                <div className="flex flex-col gap-2.5">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-mono font-bold text-[#B48327]">{item.ref}</span>
                    <span className="bg-[#EDF2EE] text-[#143D2B] font-bold px-2.5 py-0.5 rounded-full">
                      {item.type}
                    </span>
                  </div>
                  <h3 className="font-serif font-bold text-lg text-[#143D2B] leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {item.summary}
                  </p>
                </div>

                <Link
                  href={item.href}
                  className="text-xs font-bold text-[#143D2B] hover:text-[#B48327] inline-flex items-center gap-1 pt-2 border-t border-[#E5EDE7]"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>Read Briefing / Explore</span>
                  <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
                </Link>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
