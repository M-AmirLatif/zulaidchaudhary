import Image from "next/image";
import { Link } from "@/i18n/routing";
import { Building2, MapPin, Stethoscope, ArrowRight, Heart, Phone, Clock } from "lucide-react";

export function HospitalFeatureSection() {
  return (
    <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 bg-surface-cream border-b border-slate-200/70">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-3xl border border-emerald-200/80 shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Left: Architectural Elevation Image */}
          <div className="lg:col-span-5 relative min-h-[340px] sm:min-h-[420px] bg-slate-900">
            <Image
              src="/images/hospitalimg.jpg"
              alt="ZCF - General and Welfare Hospital, Opposite Govt Primary School, Dabklan Road, Tehsil Shorkot"
              fill
              className="object-contain sm:object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent pointer-events-none" />
            <div className="absolute top-4 left-4">
              <span className="inline-flex items-center gap-1.5 bg-amber-500 text-white text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow">
                <Clock className="w-3.5 h-3.5" />
                <span>Actively Under Construction</span>
              </span>
            </div>
            <div className="absolute bottom-4 left-4 right-4 text-white">
              <span className="text-[10px] uppercase tracking-widest font-bold text-emerald-300 block">
                Flagship Healthcare Project
              </span>
              <h3 className="font-serif font-bold text-lg sm:text-xl text-white">
                ZCF - General and Welfare Hospital
              </h3>
            </div>
          </div>

          {/* Right: Key Details, Address & CTAs */}
          <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between gap-6">
            <div className="flex flex-col gap-4">
              <div className="inline-flex items-center gap-2 self-start bg-emerald-50 text-emerald-800 border border-emerald-200 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
                <Building2 className="w-3.5 h-3.5 text-emerald-700" />
                <span>Permanent Charitable Hospital</span>
              </div>

              <h2 className="font-serif font-extrabold text-2xl sm:text-3xl lg:text-4xl text-primary-900 tracking-tight leading-tight">
                ZCF - General and Welfare Hospital
              </h2>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Building a permanent sanctuary of free healthcare in Tehsil Shorkot so no deserving patient is turned away due to poverty—serving families across <strong>Shorkot, Jhang, Athara Hazari, and Ahmedpur Sial</strong>.
              </p>

              {/* Key Info Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 text-xs">
                <div className="bg-surface-cream rounded-2xl p-4 border border-slate-200/80 flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#0B3B24] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-500 block tracking-wider">
                      Permanent Hospital Address
                    </span>
                    <span className="font-semibold text-slate-800 leading-snug block mt-0.5">
                      Opposite Govt Primary School, Dabklan Road, Tehsil Shorkot, District Jhang
                    </span>
                  </div>
                </div>

                <div className="bg-surface-cream rounded-2xl p-4 border border-slate-200/80 flex items-start gap-3">
                  <Stethoscope className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-500 block tracking-wider">
                      Supervising Physicians
                    </span>
                    <span className="font-semibold text-slate-800 block mt-0.5">
                      Dr. Muhammad Khalid Abbas
                    </span>
                    <span className="font-semibold text-slate-800 block">
                      Dr. Muhammad Zahid Abbas
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Actions & Direct Contact */}
            <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/donate?project=Hospital%20Construction%20Fund"
                  className="bg-[#B48327] hover:bg-[#9A6E1C] text-white font-bold text-xs sm:text-sm px-5 py-3 rounded-full shadow-md transition-all hover:scale-105 inline-flex items-center gap-2"
                >
                  <Heart className="w-4 h-4 fill-white" />
                  <span>Support Hospital Construction</span>
                </Link>

                <Link
                  href="/our-work/hospital"
                  className="bg-[#0B3B24] hover:bg-[#072818] text-white font-bold text-xs sm:text-sm px-5 py-3 rounded-full shadow-sm transition-all inline-flex items-center gap-1.5"
                >
                  <span>Hospital Details</span>
                  <ArrowRight className="w-4 h-4 rtl:rotate-180" />
                </Link>
              </div>

              <a
                href="tel:+923021102682"
                className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-emerald-700 hover:text-emerald-900"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Helpline: 0302-1102682</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
