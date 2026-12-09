import Image from "next/image";
import { Link } from "@/i18n/routing";
import { Heart, ArrowRight, ShieldCheck, CheckCircle2, Stethoscope, Sparkles } from "lucide-react";

export function FounderLegacySection() {
  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 bg-surface-cream overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* MTJ Exact 3-Segment Horizontal Pill Banner (bg-[#EDF3EE]) */}
        <div className="bg-[#EDF3EE] border border-[#C6D8CC] border-t-4 border-t-[#B48327] rounded-3xl p-6 sm:p-10 shadow-lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Column: Heading & Badge */}
            <div className="lg:col-span-4 flex flex-col gap-3">
              <div className="inline-flex items-center gap-2 self-start bg-white/80 text-[#0B3B24] border border-[#B5CCBD] px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider shadow-sm">
                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                <span>Our Founder&apos;s Pledge</span>
              </div>

              <h2 className="font-serif font-extrabold text-2xl sm:text-3xl lg:text-4xl text-[#0B3B24] tracking-tight leading-tight">
                A Legacy of Compassion, A Future of Hope
              </h2>

              <p className="text-xs sm:text-sm text-slate-600 font-sans">
                &ldquo;Every human being deserves health, dignity, and sanctuary. Our mission is direct, verified action on the ground.&rdquo;
              </p>

              <div className="pt-2">
                <span className="font-serif font-bold text-base text-slate-900 block">Zulaid Chaudhary</span>
                <span className="text-xs text-slate-500 block">Founder & Chief Patron</span>
              </div>
            </div>

            {/* Middle Column: Core Impact Facts */}
            <div className="lg:col-span-5 flex flex-col gap-4 border-t lg:border-t-0 lg:border-s lg:border-e border-[#C6D8CC] py-4 lg:py-0 lg:px-8">
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-sans">
                Supported by a dedicated family of medical doctors in Pakistan (including supervising physicians Dr. Muhammad Khalid Abbas and Dr. Muhammad Zahid Abbas) and the United States, Zulaid Chaudhary has personally arranged and facilitated free clinical surgeries, OPD consultations, and life-saving medicines for <strong>approximately 25–30 destitute patients</strong> to date.
              </p>

              <div className="grid grid-cols-2 gap-2.5 sm:gap-3 pt-2">
                <div className="bg-white/90 rounded-xl p-3 border border-[#C6D8CC] shadow-sm min-w-0">
                  <div className="text-lg sm:text-xl font-bold font-serif text-[#16a34a]">~25–30</div>
                  <div className="text-[11px] font-semibold text-slate-600 leading-snug">Free Surgeries Arranged</div>
                </div>
                <div className="bg-white/90 rounded-xl p-3 border border-[#C6D8CC] shadow-sm min-w-0">
                  <div className="text-sm sm:text-lg lg:text-xl font-bold font-serif text-[#0B3B24] leading-tight break-words">Under Construction</div>
                  <div className="text-[11px] font-semibold text-slate-600 leading-snug mt-0.5">ZCF - General &amp; Welfare Hospital</div>
                </div>
              </div>

              <p className="text-[11px] text-slate-500 italic">
                * Zero administrative overhead deducted from direct medical sponsorships. Every case verified with full medical consent.
              </p>
            </div>

            {/* Right Column: Flush Founder Photo + Link */}
            <div className="lg:col-span-3 flex flex-col items-center gap-4">
              <div className="relative w-36 h-44 sm:w-44 sm:h-52 rounded-2xl overflow-hidden shadow-xl border-4 border-white">
                <Image
                  src="/images/firstimg.jpg"
                  alt="Zulaid Chaudhary"
                  fill
                  className="object-cover object-top hover:scale-105 transition-transform duration-500"
                />
              </div>

              <Link
                href="/about/founder"
                className="bg-[#0B3B24] hover:bg-[#072818] text-white font-bold text-xs px-5 py-2.5 rounded-full shadow transition-all hover:scale-105 flex items-center gap-1.5"
              >
                <span>Read Full Biography</span>
                <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
              </Link>
            </div>

          </div>

          {/* Prominent Founder Social Media Bar */}
          <div className="mt-7 pt-5 border-t border-[#B5CCBD] flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex flex-col gap-0.5">
              <span className="text-xs font-bold uppercase tracking-wider text-[#0B3B24]">
                Founder&apos;s Official Social Channels
              </span>
              <span className="text-[11px] text-slate-600">
                Follow Zulaid Chaudhary directly for field updates (Dedicated Foundation accounts coming soon)
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href="https://www.facebook.com/share/1Wmqhen3Z3/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1877F2] hover:bg-[#1465d1] text-white text-xs font-bold shadow-sm transition-all hover:-translate-y-0.5"
                aria-label="Founder Facebook"
              >
                <svg className="w-3.5 h-3.5 fill-current shrink-0" viewBox="0 0 24 24"><path d="M9 8H6v4h3v12h5V12h3.642L18 8h-4V6.333C14 5.374 14.5 5 15.7 5H18V0h-3.808C10.595 0 9 1.582 9 4.615V8z"/></svg>
                <span>Facebook</span>
              </a>

              <a
                href="https://www.instagram.com/zulaidchaudhary?utm_source=qr&gwpx=MW1reWM5eGN0MzlpaQ=="
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-tr from-amber-500 via-pink-500 to-purple-600 hover:brightness-105 text-white text-xs font-bold shadow-sm transition-all hover:-translate-y-0.5"
                aria-label="Founder Instagram"
              >
                <svg className="w-3.5 h-3.5 fill-current shrink-0" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                <span>Instagram</span>
              </a>

              <a
                href="https://x.com/zulaidchaudhary"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold shadow-sm transition-all hover:-translate-y-0.5"
                aria-label="Founder X (Twitter)"
              >
                <svg className="w-3.5 h-3.5 fill-current shrink-0" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
                <span>X (Twitter)</span>
              </a>

              <a
                href="https://www.linkedin.com/in/zulaid-chaudhary-2aa32b319?utm_source=share_via&utm_content=profile&utm_medium=member_android"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0A66C2] hover:bg-[#08529c] text-white text-xs font-bold shadow-sm transition-all hover:-translate-y-0.5"
                aria-label="Founder LinkedIn"
              >
                <svg className="w-3.5 h-3.5 fill-current shrink-0" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                <span>LinkedIn</span>
              </a>

              <a
                href="https://youtube.com/@teamzulaidchaudhary?si=3JzV9M0uK8btHv4U"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#CD201F] hover:bg-[#b01817] text-white text-xs font-bold shadow-sm transition-all hover:-translate-y-0.5"
                aria-label="Founder YouTube"
              >
                <svg className="w-3.5 h-3.5 fill-current shrink-0" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
                <span>YouTube</span>
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
