import {
  Stethoscope,
  Building2,
  PawPrint,
  ShieldCheck,
  Languages,
  FileCheck,
} from "lucide-react";

const STATS = [
  {
    value: "~25–30",
    label: "Deserving Patients Treated",
    desc: "Facilitated free surgical interventions & critical diagnostics to date.",
    icon: Stethoscope,
    bgCircle: "bg-orange-100 text-orange-600",
  },
  {
    value: "1",
    label: "Charity Hospital Under Construction",
    desc: "ZCF - General and Welfare Hospital actively under construction on Dabklan Road, Shorkot.",
    icon: Building2,
    bgCircle: "bg-emerald-100 text-[#0B462B]",
  },
  {
    value: "4",
    label: "District Jhang Service Centers",
    desc: "Head Office in Shorkot alongside regional branches in Jhang, Athara Hazari & Ahmedpur Sial.",
    icon: PawPrint,
    bgCircle: "bg-emerald-100 text-[#16a34a]",
  },
  {
    value: "100 %",
    label: "Direct Clinical Transparency",
    desc: "No invented numbers—every milestone is governed by admin-verified records.",
    icon: ShieldCheck,
    bgCircle: "bg-teal-100 text-[#0B3B24]",
  },
  {
    value: "2",
    label: "Languages from Day One",
    desc: "Comprehensive English & Urdu Nastaliq RTL across all public & admin views.",
    icon: Languages,
    bgCircle: "bg-indigo-100 text-indigo-600",
  },
  {
    value: "100 %",
    label: "Immutable Audit Log",
    desc: "Every administrative action and financial update recorded with full state history.",
    icon: FileCheck,
    bgCircle: "bg-purple-100 text-purple-600",
  },
];

export function CumulativeImpactGrid() {
  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#EAF1EC] text-slate-900 border-b border-[#D2E0D6]">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#B48327] mb-2">
          Accountability &amp; Verified Milestones
        </span>

        <h2 className="font-serif font-extrabold text-2xl sm:text-4xl lg:text-[40px] text-[#143D2B] tracking-tight leading-tight text-center max-w-3xl">
          Brought Hope to Communities with Your Help
        </h2>

        <p className="mt-3 text-sm sm:text-base text-slate-600 max-w-xl text-center">
          Every counter is governed by admin-verified records. No fabricated statistics or unverified marketing figures.
        </p>

        {/* 6 Clean White Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full mt-12">
          {STATS.map((s, idx) => {
            const Icon = s.icon;
            return (
              <div
                key={idx}
                className="bg-white border border-[#D2E0D6] rounded-2xl p-7 flex flex-col items-start gap-3 shadow-sm hover:shadow-md transition-all"
              >
                <div className="w-12 h-12 rounded-xl bg-[#EDF3EE] border border-[#D2E0D6] text-[#1D5C3E] flex items-center justify-center">
                  <Icon className="w-6 h-6" />
                </div>
                <div className="text-3xl font-extrabold font-serif text-[#143D2B]">
                  {s.value}
                </div>
                <div className="font-serif font-bold text-lg text-slate-900">
                  {s.label}
                </div>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {s.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
