import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { CheckCircle2, ShieldCheck, Heart, Building2, ArrowRight, Mail, Phone, Smartphone } from "lucide-react";

export default function FounderPage() {
  const t = useTranslations("founder");
  const tCommon = useTranslations("common");

  return (
    <div className="w-full py-16 px-4 bg-surface-cream">
      <div className="max-w-5xl mx-auto flex flex-col gap-14">
        {/* Header */}
        <div className="flex flex-col gap-4 text-center items-center">
          <div className="inline-flex items-center gap-2 bg-primary-100 text-primary-900 border border-primary-600/20 px-3.5 py-1.5 rounded-full text-xs font-semibold">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Leadership & Vision</span>
          </div>
          <h1 className="font-serif font-bold text-3xl sm:text-5xl text-primary-900 tracking-tight">
            {t("title")}
          </h1>
          <p className="text-base sm:text-lg text-charcoal-muted max-w-2xl leading-relaxed">
            {t("subtitle")}
          </p>
        </div>

        {/* Section 1: Grassroots Reality (3rdimg.jpg) + Narrative */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center bg-surface-card rounded-3xl border border-zinc-200 p-6 sm:p-10 shadow-sm">
          <div className="md:col-span-5 relative aspect-[3/4] rounded-2xl overflow-hidden shadow-md">
            <Image
              src="/images/3rdimg.jpg"
              alt="Zulaid Chaudhary in community streetscape of Pakistan"
              fill
              className="object-cover object-bottom"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary-900/60 via-transparent to-transparent" />
            <div className="absolute bottom-3 inset-x-3 text-surface-cream text-xs font-medium">
              Ground-level community presence in Pakistan
            </div>
          </div>

          <div className="md:col-span-7 flex flex-col gap-4 text-charcoal-muted text-sm sm:text-base leading-relaxed">
            <h2 className="font-serif font-bold text-2xl text-primary-900">
              Roots in Compassion & Healthcare Access
            </h2>
            <p>{t("bio1")}</p>
            <p>{t("bio2")}</p>
          </div>
        </div>

        {/* Verified Facts Card */}
        <div className="bg-primary-900 text-surface-cream rounded-3xl p-8 sm:p-10 flex flex-col gap-6 shadow-xl">
          <h2 className="font-serif font-bold text-2xl text-accent-gold border-b border-primary-800 pb-4">
            {t("verifiedFactsTitle")}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="flex items-start gap-3 bg-primary-800/50 p-4 rounded-xl border border-primary-700">
              <CheckCircle2 className="w-5 h-5 text-status-green shrink-0 mt-0.5" />
              <span className="text-xs sm:text-sm text-zinc-200">{t("fact1")}</span>
            </div>

            <div className="flex items-start gap-3 bg-primary-800/50 p-4 rounded-xl border border-primary-700">
              <Building2 className="w-5 h-5 text-accent-gold shrink-0 mt-0.5" />
              <span className="text-xs sm:text-sm text-zinc-200">{t("fact2")}</span>
            </div>

            <div className="flex items-start gap-3 bg-primary-800/50 p-4 rounded-xl border border-primary-700">
              <Heart className="w-5 h-5 text-red-300 shrink-0 mt-0.5" />
              <span className="text-xs sm:text-sm text-zinc-200">{t("fact3")}</span>
            </div>
          </div>
        </div>

        {/* Section 2: Formal Governance & Vision (4th.jpg) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center bg-surface-card rounded-3xl border border-zinc-200 p-6 sm:p-10 shadow-sm">
          <div className="md:col-span-7 flex flex-col gap-4 text-charcoal-muted text-sm sm:text-base leading-relaxed order-2 md:order-1">
            <h2 className="font-serif font-bold text-2xl text-primary-900">
              Expanding Humanitarian Responsibility
            </h2>
            <p>{t("bio3")}</p>

            <div className="pt-4 flex flex-wrap items-center gap-4">
              <Link
                href="/our-work/hospital"
                className="inline-flex items-center gap-2 bg-primary-900 hover:bg-primary-800 text-surface-cream font-semibold px-5 py-2.5 rounded-xl text-xs sm:text-sm shadow transition-colors"
              >
                <span>Track Hospital Project</span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180" />
              </Link>

              <Link
                href="/about/governance"
                className="inline-flex items-center gap-2 bg-surface-muted hover:bg-zinc-200 text-charcoal font-semibold px-5 py-2.5 rounded-xl text-xs sm:text-sm border border-zinc-300 transition-colors"
              >
                <span>Governance & Transparency</span>
              </Link>
            </div>
          </div>

          <div className="md:col-span-5 relative aspect-[1/1] rounded-2xl overflow-hidden shadow-md order-1 md:order-2">
            <Image
              src="/images/4th.jpg"
              alt="Zulaid Chaudhary, founder official portrait"
              fill
              className="object-cover object-[center_top]"
            />
          </div>
        </div>

        {/* Section 3: Official Founder Desk & Direct Channels */}
        <div className="bg-primary-950 text-surface-cream rounded-3xl p-8 sm:p-10 shadow-lg flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <span className="text-xs uppercase font-bold tracking-widest text-accent-gold">
              Direct Contact &amp; Giving
            </span>
            <h2 className="font-serif font-bold text-2xl sm:text-3xl text-surface-cream">
              Founder&apos;s Secretariat &amp; Official Accounts
            </h2>
            <p className="text-xs sm:text-sm text-zinc-300 max-w-2xl leading-relaxed">
              Connect directly with founder Zulaid Chaudhary for patient sponsorships, community initiatives, or institutional partnerships.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
            {/* Phone & WhatsApp */}
            <div className="bg-primary-900/80 border border-primary-800 p-5 rounded-2xl flex flex-col gap-2">
              <div className="w-10 h-10 rounded-xl bg-primary-800 text-accent-gold flex items-center justify-center">
                <Phone className="w-5 h-5" />
              </div>
              <span className="text-xs text-zinc-400 font-medium">Direct Phone &amp; WhatsApp</span>
              <a
                href="https://wa.me/923016242067"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono font-bold text-sm sm:text-base text-surface-cream hover:text-accent-gold transition-colors"
              >
                +92 301 6242067
              </a>
              <span className="text-[11px] text-zinc-400 font-mono">0301-6242067</span>
              <a
                href="tel:+923021102682"
                className="text-[11px] text-emerald-300 hover:text-accent-gold font-mono mt-1"
              >
                Helpline: 0302-1102682
              </a>
            </div>

            {/* JazzCash Account */}
            <div className="bg-primary-900/80 border border-primary-800 p-5 rounded-2xl flex flex-col gap-2">
              <div className="w-10 h-10 rounded-xl bg-rose-950 text-rose-400 border border-rose-800 flex items-center justify-center">
                <Smartphone className="w-5 h-5" />
              </div>
              <span className="text-xs text-zinc-400 font-medium">Official JazzCash Account</span>
              <span className="font-mono font-bold text-sm sm:text-base text-rose-300">
                0301-6242067
              </span>
              <span className="text-[11px] text-zinc-300">
                Title: <strong className="text-white">Zulaid Chaudhary</strong>
              </span>
            </div>

            {/* Official Gmail */}
            <div className="bg-primary-900/80 border border-primary-800 p-5 rounded-2xl flex flex-col gap-2">
              <div className="w-10 h-10 rounded-xl bg-primary-800 text-sky-400 flex items-center justify-center">
                <Mail className="w-5 h-5" />
              </div>
              <span className="text-xs text-zinc-400 font-medium">Official Founder Email</span>
              <a
                href="mailto:zulaidchaudharyfoundation@gmail.com"
                className="font-mono font-medium text-xs sm:text-sm text-surface-cream hover:text-sky-300 transition-colors break-all"
              >
                zulaidchaudharyfoundation@gmail.com
              </a>
              <span className="text-[11px] text-zinc-400">Official Correspondence Desk</span>
            </div>
          </div>

          {/* Founder Social Accounts */}
          <div className="pt-4 border-t border-primary-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
            <span className="text-zinc-400 font-medium">
              Founder&apos;s Official Social Channels <span className="text-zinc-500">(Foundation accounts will be added soon)</span>:
            </span>
            <div className="flex flex-wrap items-center gap-2">
              <a href="https://www.facebook.com/share/1Wmqhen3Z3/" target="_blank" rel="noopener noreferrer" className="px-3 py-1.5 rounded-full bg-primary-900 border border-primary-700 hover:border-accent-gold text-zinc-200 hover:text-accent-gold transition-colors">
                Facebook
              </a>
              <a href="https://www.instagram.com/zulaidchaudhary?utm_source=qr&gwpx=MW1reWM5eGN0MzlpaQ==" target="_blank" rel="noopener noreferrer" className="px-3 py-1.5 rounded-full bg-primary-900 border border-primary-700 hover:border-accent-gold text-zinc-200 hover:text-accent-gold transition-colors">
                Instagram
              </a>
              <a href="https://x.com/zulaidchaudhary" target="_blank" rel="noopener noreferrer" className="px-3 py-1.5 rounded-full bg-primary-900 border border-primary-700 hover:border-accent-gold text-zinc-200 hover:text-accent-gold transition-colors">
                X (Twitter)
              </a>
              <a href="https://www.linkedin.com/in/zulaid-chaudhary-2aa32b319?utm_source=share_via&utm_content=profile&utm_medium=member_android" target="_blank" rel="noopener noreferrer" className="px-3 py-1.5 rounded-full bg-primary-900 border border-primary-700 hover:border-accent-gold text-zinc-200 hover:text-accent-gold transition-colors">
                LinkedIn
              </a>
              <a href="https://youtube.com/@teamzulaidchaudhary?si=3JzV9M0uK8btHv4U" target="_blank" rel="noopener noreferrer" className="px-3 py-1.5 rounded-full bg-primary-900 border border-primary-700 hover:border-accent-gold text-zinc-200 hover:text-accent-gold transition-colors">
                YouTube
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
