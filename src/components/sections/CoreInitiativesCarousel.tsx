import Image from "next/image";
import { Link } from "@/i18n/routing";
import { ArrowRight, Heart, Building2, Stethoscope, Pill } from "lucide-react";

const HEALTH_SUBCATEGORIES = [
  {
    id: "hospital",
    numeral: "(i)",
    title: "Hospital",
    subtitle: "ZCF - General & Welfare Hospital",
    desc: "Actively under construction opposite Govt Primary School, Dabklan Road, Tehsil Shorkot for 24/7 emergency, OPD, pharmacy & diagnostic care.",
    image: "/images/newimgofhospital.jpg",
    href: "/our-work/hospital",
    icon: Building2,
    cta: "Explore Hospital",
  },
  {
    id: "free-medical",
    numeral: "(ii)",
    title: "Free Medical Treatment",
    subtitle: "OPD Consultations & Pharmacy Aid",
    desc: "Zero-fee physician consultations, diagnostic tests, and essential prescription medicines arranged for deserving families across District Jhang.",
    image: "/images/programs/healthcare.jpg",
    href: "/our-work/medical-assistance",
    icon: Pill,
    cta: "Apply / Learn More",
  },
  {
    id: "surgeries",
    numeral: "(iii)",
    title: "Healthcare & Free Surgeries",
    subtitle: "~25–30 Patients Treated to Date",
    desc: "Direct clinical sponsorship for complex surgeries and hospital procedures supervised by Dr. Muhammad Khalid Abbas & Dr. Muhammad Zahid Abbas.",
    image: "/images/2ndimg.jpg",
    href: "/our-work/medical-assistance?tab=cases",
    icon: Stethoscope,
    cta: "View Surgical Aid",
  },
];

const CORE_CATEGORIES = [
  {
    number: "01",
    title: "Human Rights Advocacy",
    desc: "Defending fundamental rights, legal due process, and peaceful humanitarian advocacy within Pakistan and internationally.",
    image: "/images/programs/human_rights.jpg",
    href: "/our-work/human-rights",
  },
  {
    number: "03",
    title: "Food & Ration",
    desc: "Dignified monthly family ration packs (flour, lentils, cooking oil) for widowed mothers and vulnerable households.",
    image: "/images/programs/food_relief.jpg",
    href: "/our-work/social-welfare",
  },
  {
    number: "04",
    title: "Animal Care",
    desc: "Mobile veterinary care for working donkeys & draught horses, stray trauma rescue, and injured bird rehabilitation.",
    image: "/images/programs/animal_welfare.jpg",
    href: "/our-work/animal-welfare",
  },
  {
    number: "05",
    title: "Environment",
    desc: "Clean drinking water filtration, solar wells, and native tree plantation drives to safeguard rural and urban ecosystems.",
    image: "/images/programs/water_environment.jpg",
    href: "/our-work/environment",
  },
];

export function CoreInitiativesCarousel() {
  return (
    <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#F6F8F6] border-b border-[#DDE6DF]">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        {/* Section Header */}
        <div className="text-center max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#B48327] mb-2 block">
            Our Core Categories
          </span>
          <h2 className="font-serif font-extrabold text-2xl sm:text-4xl lg:text-[38px] text-[#143D2B] tracking-tight leading-tight">
            Five Pillars of Humanitarian Action
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600">
            Every contribution is directed across five structured humanitarian categories with complete accountability.
          </p>
        </div>

        {/* Category 01: Human Rights Advocacy (Featured Top Row or Grid) */}
        <div className="w-full mt-12 flex flex-col gap-8">
          {/* Category 02: HEALTH (Full Structured Hierarchy Card with i, ii, iii) */}
          <div className="bg-white rounded-3xl border border-[#CADBD0] shadow-md overflow-hidden p-6 sm:p-8 flex flex-col gap-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#E5EDE7]">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-xl bg-[#143D2B] text-white font-serif font-bold text-base flex items-center justify-center shrink-0">
                  02
                </span>
                <div>
                  <span className="text-[11px] uppercase tracking-widest font-bold text-[#B48327] block">
                    Primary Flagship Category
                  </span>
                  <h3 className="font-serif font-extrabold text-xl sm:text-2xl text-[#143D2B]">
                    Health &amp; Medical Relief
                  </h3>
                </div>
              </div>

              <Link
                href="/donate?project=2.%20Health"
                className="bg-[#B48327] hover:bg-[#9A6E1C] text-white font-bold text-xs px-5 py-2.5 rounded-full shadow-sm transition-all inline-flex items-center gap-1.5 self-start sm:self-auto"
              >
                <Heart className="w-3.5 h-3.5 fill-white" />
                <span>Support Health Programs</span>
              </Link>
            </div>

            {/* 3 Health Sub-Categories: (i), (ii), (iii) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {HEALTH_SUBCATEGORIES.map((sub) => {
                const Icon = sub.icon;
                return (
                  <div
                    key={sub.id}
                    className="bg-[#F6F8F6] rounded-2xl border border-[#D2E0D6] overflow-hidden flex flex-col justify-between group hover:shadow-md transition-all"
                  >
                    <div>
                      <div className="relative h-48 w-full overflow-hidden">
                        <Image
                          src={sub.image}
                          alt={sub.title}
                          fill
                          className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute top-3 left-3 bg-[#143D2B] text-white text-[11px] font-bold px-2.5 py-1 rounded-lg shadow">
                          {sub.numeral} {sub.title}
                        </div>
                      </div>

                      <div className="p-5 flex flex-col gap-2">
                        <div className="flex items-center gap-2 text-xs font-bold text-[#B48327]">
                          <Icon className="w-4 h-4 shrink-0" />
                          <span>{sub.subtitle}</span>
                        </div>
                        <h4 className="font-serif font-bold text-lg text-[#143D2B]">
                          {sub.numeral} {sub.title}
                        </h4>
                        <p className="text-xs text-slate-600 leading-relaxed">
                          {sub.desc}
                        </p>
                      </div>
                    </div>

                    <div className="px-5 pb-5">
                      <Link
                        href={sub.href}
                        className="w-full bg-white hover:bg-[#143D2B] text-[#143D2B] hover:text-white border border-[#CADBD0] font-bold py-2.5 px-4 rounded-xl text-xs transition-colors flex items-center justify-center gap-1.5 shadow-sm"
                      >
                        <span>{sub.cta}</span>
                        <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Categories 01, 03, 04, 05 in Clean 4-Column Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CORE_CATEGORIES.map((cat) => (
              <div
                key={cat.number}
                className="bg-white rounded-2xl border border-[#CADBD0] overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group"
              >
                <div>
                  <div className="relative h-48 w-full overflow-hidden">
                    <Image
                      src={cat.image}
                      alt={cat.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3 bg-white/95 text-[#143D2B] text-xs font-extrabold px-2.5 py-1 rounded-lg shadow">
                      {cat.number}
                    </div>
                  </div>

                  <div className="p-5 flex flex-col gap-2">
                    <h3 className="font-serif font-bold text-lg text-[#143D2B]">
                      {cat.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {cat.desc}
                    </p>
                  </div>
                </div>

                <div className="p-5 pt-0 flex flex-col gap-2">
                  <Link
                    href={cat.href}
                    className="w-full bg-[#143D2B] hover:bg-[#1D5C3E] text-white font-bold py-2.5 px-4 rounded-xl text-xs transition-all flex items-center justify-center gap-1.5"
                  >
                    <span>Explore {cat.title}</span>
                    <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
