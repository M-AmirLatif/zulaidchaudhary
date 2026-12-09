import Image from "next/image";
import { Link } from "@/i18n/routing";
import { ArrowRight, Heart, Stethoscope, Pill, Building2 } from "lucide-react";

const HEALTH_SUBCATEGORIES = [
  {
    id: "free-medical",
    numeral: "(ii)",
    title: "Free Medical Treatment",
    subtitle: "OPD Consultations & Pharmacy Aid",
    desc: "Zero-fee physician consultations, diagnostic tests, and essential prescription medicines arranged for deserving families across District Jhang.",
    image: "/images/programs/healthcare.jpg",
    imagePosition: "object-center",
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
    image: "/images/programs/surgeries_care.jpg",
    imagePosition: "object-top",
    href: "/our-work/medical-assistance?tab=cases",
    icon: Stethoscope,
    cta: "View Surgical Aid",
  },
];

const WELFARE_DEPARTMENTS = [
  {
    number: "03",
    departmentCode: "Department 01",
    title: "Food Security & Humanitarian Relief",
    desc: "Food and ration distribution, monthly family ration packages, and humanitarian support for poor families, widowed mothers, and vulnerable communities.",
    image: "/images/programs/food_relief.jpg",
    href: "/our-work/social-welfare",
    cta: "Explore",
  },
  {
    number: "04",
    departmentCode: "Department 02",
    title: "Animal Welfare & Protection",
    desc: "Animal healthcare, veterinary services, rescue and rehabilitation of injured animals, protection against animal cruelty, and animal rights advocacy.",
    image: "/images/animal1.jpg",
    href: "/our-work/animal-welfare",
    cta: "Explore",
  },
  {
    number: "05",
    departmentCode: "Department 03",
    title: "Climate Action & Environmental Conservation",
    desc: "Climate change awareness, tree plantation campaigns, clean environment initiatives, clean drinking water projects, water conservation, and environmental advocacy.",
    image: "/images/environment.jpg",
    href: "/our-work/environment",
    cta: "Explore",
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
            Every contribution is directed across five structured humanitarian categories in clear sequential order.
          </p>
        </div>

        <div className="w-full mt-12 flex flex-col gap-8">
          {/* Top Row: 01 (Human Rights Advocacy) + 02 (Health) in Exact Sequential Order */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* 01: Human Rights Advocacy (4 Cols) */}
            <div className="lg:col-span-4 bg-white rounded-3xl border border-[#CADBD0] overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-lg transition-all group">
              <div>
                <div className="relative h-60 lg:h-64 w-full overflow-hidden">
                  <Image
                    src="/images/programs/human_rights.jpg"
                    alt="Human Rights Advocacy"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-[#143D2B] text-white text-xs font-extrabold px-3 py-1 rounded-lg shadow">
                    01
                  </div>
                </div>

                <div className="p-6 flex flex-col gap-3">
                  <span className="text-[11px] uppercase tracking-widest font-bold text-[#B48327]">
                    Justice &amp; Legal Due Process
                  </span>
                  <h3 className="font-serif font-extrabold text-xl text-[#143D2B]">
                    01. Human Rights Advocacy
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    Defending fundamental rights, legal due process, and peaceful humanitarian advocacy within Pakistan and internationally.
                  </p>
                  <ul className="pt-2 border-t border-[#E5EDE7] flex flex-col gap-1.5 text-xs text-slate-600 font-medium">
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#B48327] shrink-0" />
                      <span>Pro-bono legal protection &amp; due process</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#B48327] shrink-0" />
                      <span>Combating bonded labor &amp; civil injustice</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#B48327] shrink-0" />
                      <span>Peaceful international &amp; Palestine solidarity</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="p-6 pt-0 flex flex-col gap-2">
                <Link
                  href="/our-work/human-rights"
                  className="w-full bg-[#143D2B] hover:bg-[#1D5C3E] text-white font-bold py-2.5 px-4 rounded-xl text-xs transition-all flex items-center justify-center gap-1.5"
                >
                  <span>Explore Human Rights</span>
                  <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
                </Link>
                <Link
                  href="/our-work/palestine-relief"
                  className="w-full bg-[#FBF4E4] hover:bg-[#F5E8C8] border border-[#E5C98B] text-[#143D2B] font-bold py-2 px-4 rounded-xl text-[11px] transition-all flex items-center justify-center gap-1.5"
                >
                  <span>Palestine Relief &amp; Advocacy</span>
                  <ArrowRight className="w-3 h-3 rtl:rotate-180" />
                </Link>
              </div>
            </div>

            {/* 02: Health & Medical Relief (8 Cols) */}
            <div className="lg:col-span-8 bg-white rounded-3xl border border-[#CADBD0] shadow-sm p-6 sm:p-7 flex flex-col justify-between gap-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#E5EDE7]">
                <div className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-xl bg-[#143D2B] text-white font-serif font-bold text-sm flex items-center justify-center shrink-0">
                    02
                  </span>
                  <div>
                    <span className="text-[11px] uppercase tracking-widest font-bold text-[#B48327] block">
                      Primary Flagship Category
                    </span>
                    <h3 className="font-serif font-extrabold text-xl sm:text-2xl text-[#143D2B]">
                      02. Health &amp; Medical Relief
                    </h3>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 self-start sm:self-auto">
                  <Link
                    href="/our-work/hospital"
                    className="inline-flex items-center gap-1.5 bg-[#EDF2EE] hover:bg-[#DDE7E0] text-[#143D2B] border border-[#CADBD0] font-bold text-xs px-3.5 py-2 rounded-full transition-colors"
                  >
                    <Building2 className="w-3.5 h-3.5 text-[#B48327]" />
                    <span>(i) Hospital Above</span>
                  </Link>
                  <Link
                    href="/donate?project=2.%20Health"
                    className="bg-[#B48327] hover:bg-[#9A6E1C] text-white font-bold text-xs px-4 py-2 rounded-full shadow-sm transition-all inline-flex items-center gap-1.5"
                  >
                    <Heart className="w-3.5 h-3.5 fill-white" />
                    <span>Support Health</span>
                  </Link>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {HEALTH_SUBCATEGORIES.map((sub) => {
                  const Icon = sub.icon;
                  return (
                    <div
                      key={sub.id}
                      className="bg-[#F6F8F6] rounded-2xl border border-[#D2E0D6] overflow-hidden flex flex-col justify-between group hover:shadow-md transition-all"
                    >
                      <div>
                        <div className="relative h-44 w-full overflow-hidden">
                          <Image
                            src={sub.image}
                            alt={sub.title}
                            fill
                            className={`object-cover ${sub.imagePosition} group-hover:scale-105 transition-transform duration-500`}
                          />
                          <div className="absolute top-3 left-3 bg-[#143D2B] text-white text-[11px] font-bold px-2.5 py-1 rounded-lg shadow">
                            {sub.numeral} {sub.title}
                          </div>
                        </div>

                        <div className="p-4 flex flex-col gap-1.5">
                          <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#B48327]">
                            <Icon className="w-3.5 h-3.5 shrink-0" />
                            <span>{sub.subtitle}</span>
                          </div>
                          <h4 className="font-serif font-bold text-base text-[#143D2B]">
                            {sub.numeral} {sub.title}
                          </h4>
                          <p className="text-xs text-slate-600 leading-relaxed">
                            {sub.desc}
                          </p>
                        </div>
                      </div>

                      <div className="px-4 pb-4">
                        <Link
                          href={sub.href}
                          className="w-full bg-white hover:bg-[#143D2B] text-[#143D2B] hover:text-white border border-[#CADBD0] font-bold py-2 px-4 rounded-xl text-xs transition-colors flex items-center justify-center gap-1.5 shadow-sm"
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
          </div>

          {/* Bottom Row: Dedicated Welfare Departments & Initiatives */}
          <div className="flex flex-col gap-5 pt-2">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-[#DDE6DF] pb-3">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#B48327] block">
                  Specialized Foundation Departments
                </span>
                <h3 className="font-serif font-extrabold text-xl sm:text-2xl text-[#143D2B]">
                  Welfare Programs &amp; Field Initiatives
                </h3>
              </div>
              <p className="text-xs text-slate-600 max-w-md">
                Operated as dedicated departments under Zulaid Chaudhary Foundation to scale targeted humanitarian, animal, and environmental relief.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {WELFARE_DEPARTMENTS.map((dept) => (
                <div
                  key={dept.number}
                  className="bg-white rounded-2xl border border-[#CADBD0] overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group"
                >
                  <div>
                    <div className="relative h-48 w-full overflow-hidden">
                      <Image
                        src={dept.image}
                        alt={dept.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-3 left-3 bg-[#143D2B] text-white text-xs font-extrabold px-3 py-1 rounded-lg shadow">
                        {dept.number}
                      </div>
                      <div className="absolute top-3 right-3 bg-white/95 backdrop-blur text-[#143D2B] text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full shadow-sm">
                        Welfare Department
                      </div>
                    </div>

                    <div className="p-5 flex flex-col gap-2">
                      <span className="text-[10px] uppercase tracking-widest font-bold text-[#B48327]">
                        {dept.departmentCode}
                      </span>
                      <h3 className="font-serif font-bold text-lg text-[#143D2B]">
                        {dept.number}. {dept.title}
                      </h3>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        {dept.desc}
                      </p>
                    </div>
                  </div>

                  <div className="p-5 pt-0">
                    <Link
                      href={dept.href}
                      className="w-full bg-[#143D2B] hover:bg-[#1D5C3E] text-white font-bold py-2.5 px-4 rounded-xl text-xs transition-all flex items-center justify-center gap-1.5"
                    >
                      <span>{dept.cta}</span>
                      <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
