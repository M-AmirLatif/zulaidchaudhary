import { Link } from "@/i18n/routing";
import {
  ShieldCheck,
  Search,
  Lock,
  FileText,
  HeartHandshake,
  MapPin,
  Phone,
  Mail,
} from "lucide-react";

export function Footer() {
  return (
    <footer className="w-full bg-[#062114] text-emerald-100/90 border-t-4 border-[#C89B3C]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        {/* Main 4-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/15">
          
          {/* Column 1: Brand & Socials (4 Cols) */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-[#C89B3C] text-[#062114] flex items-center justify-center font-serif font-extrabold text-xl shadow">
                ZCF
              </div>
              <div className="flex flex-col">
                <span className="font-serif font-extrabold text-lg text-white">
                  Zulaid Chaudhary Foundation
                </span>
                <span className="text-[11px] text-[#F3D078] font-semibold tracking-wide">
                  Humanity • Healthcare • Hope • Justice
                </span>
              </div>
            </Link>

            <p className="text-xs text-emerald-100/80 leading-relaxed font-sans">
              An emerging international humanitarian organization founded by Zulaid Chaudhary, dedicated to free surgical healthcare access, construction of ZCF - General and Welfare Hospital in Shorkot, community relief across District Jhang, working animal equine care, and lawful human rights advocacy.
            </p>

            {/* Founder Official Contact & JazzCash Quick Strip */}
            <div className="p-3.5 rounded-2xl bg-[#0B2E1D] border border-[#1A4D33] shadow-sm flex flex-col gap-1.5 text-xs">
              <span className="font-bold text-[11px] uppercase tracking-wider text-[#F3D078]">
                Founder Official Desk
              </span>
              <div className="flex flex-col gap-1 text-[11px] text-emerald-100/90">
                <a href="mailto:zulaidchaudharyfoundation@gmail.com" className="hover:text-[#F3D078] font-mono break-all">
                  ✉️ zulaidchaudharyfoundation@gmail.com
                </a>
                <a href="https://wa.me/923016242067" target="_blank" rel="noopener noreferrer" className="hover:text-[#F3D078] font-mono">
                  📞 Founder / WhatsApp: +92 301 6242067
                </a>
                <a href="tel:+923021102682" className="hover:text-[#F3D078] font-mono">
                  ☎️ Official Helpline: 0302-1102682
                </a>
                <span className="text-[#F3D078] font-semibold font-mono bg-[#C89B3C]/15 px-2 py-0.5 rounded border border-[#C89B3C]/30 self-start">
                  JazzCash: 0301-6242067 (Zulaid Chaudhary)
                </span>
              </div>
            </div>

            {/* Live Case & Application Tracking Quick CTA */}
            <div className="mt-2 p-3 rounded-2xl bg-[#0B2E1D] border border-[#1A4D33] shadow-sm flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <Search className="w-4 h-4 text-[#F3D078] shrink-0" />
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-white">Track Case or Application</span>
                  <span className="text-[10px] text-emerald-100/70">Real-time status across all foundation modules</span>
                </div>
              </div>
              <Link
                href="/track"
                className="px-3.5 py-1.5 rounded-full bg-[#C89B3C] text-[#062114] font-bold text-xs hover:bg-[#F3D078] transition-colors whitespace-nowrap shadow-sm"
              >
                Track Now
              </Link>
            </div>

            {/* Founder Social Media Circular Links */}
            <div className="flex flex-col gap-1.5 pt-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                Founder&apos;s Official Social Channels (Foundation accounts coming soon)
              </span>
              <div className="flex items-center gap-2">
                <a
                  href="https://www.facebook.com/share/1Wmqhen3Z3/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-[#1877F2] text-white flex items-center justify-center hover:scale-110 transition-transform shadow-sm"
                  aria-label="Founder Facebook (Zulaid Chaudhary)"
                  title="Facebook: Zulaid Chaudhary"
                >
                  <span className="font-bold text-xs">f</span>
                </a>
                <a
                  href="https://www.instagram.com/zulaidchaudhary?utm_source=qr&gwpx=MW1reWM5eGN0MzlpaQ=="
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-gradient-to-tr from-amber-500 via-pink-500 to-purple-600 text-white flex items-center justify-center hover:scale-110 transition-transform shadow-sm"
                  aria-label="Founder Instagram (Zulaidchaudhary)"
                  title="Instagram: Zulaidchaudhary"
                >
                  <span className="font-bold text-xs">ig</span>
                </a>
                <a
                  href="https://x.com/zulaidchaudhary"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-slate-900 text-white flex items-center justify-center hover:scale-110 transition-transform shadow-sm"
                  aria-label="Founder X / Twitter (Zulaidchaudhary)"
                  title="X / Twitter: Zulaidchaudhary"
                >
                  <span className="font-bold text-xs">X</span>
                </a>
                <a
                  href="https://youtube.com/@teamzulaidchaudhary?si=3JzV9M0uK8btHv4U"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-[#CD201F] text-white flex items-center justify-center hover:scale-110 transition-transform shadow-sm"
                  aria-label="Founder YouTube (Team Zulaid Chaudhary)"
                  title="YouTube: Team Zulaid Chaudhary"
                >
                  <span className="font-bold text-xs">yt</span>
                </a>
                <a
                  href="https://www.linkedin.com/in/zulaid-chaudhary-2aa32b319?utm_source=share_via&utm_content=profile&utm_medium=member_android"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-[#0A66C2] text-white flex items-center justify-center hover:scale-110 transition-transform shadow-sm"
                  aria-label="Founder LinkedIn (Zulaid Chaudhary)"
                  title="LinkedIn: Zulaid Chaudhary"
                >
                  <span className="font-bold text-xs">in</span>
                </a>
                <a
                  href="https://wa.me/923016242067"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-[#25D366] text-white flex items-center justify-center hover:scale-110 transition-transform shadow-sm"
                  aria-label="WhatsApp"
                  title="WhatsApp: 0301-6242067"
                >
                  <span className="font-bold text-xs">wa</span>
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: Legal & Institutional Policies (3 Cols) */}
          <div className="lg:col-span-3 flex flex-col gap-3">
            <h4 className="font-serif font-bold text-sm text-[#F3D078] uppercase tracking-wider">
              Legal &amp; Transparency
            </h4>
            
            <div className="space-y-3 text-xs text-emerald-100/80 font-sans">
              <div className="bg-[#0B2E1D] p-3 rounded-2xl border border-[#1A4D33] shadow-sm flex flex-col gap-1">
                <span className="font-bold text-white flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#F3D078]" />
                  <span>Legal Status Notice</span>
                </span>
                <span className="text-[11px] text-emerald-100/75">
                  Registration in progress under Companies Act. Groundwork established for full regulatory compliance.
                </span>
              </div>

              <div className="flex flex-col gap-2 pt-1 font-medium">
                <Link href="/policies/privacy" className="flex items-center gap-1.5 hover:text-[#F3D078] transition-colors">
                  <Lock className="w-3.5 h-3.5 text-[#F3D078] shrink-0" />
                  <span>Patient Privacy &amp; Data Protection</span>
                </Link>
                <Link href="/policies/terms" className="flex items-center gap-1.5 hover:text-[#F3D078] transition-colors">
                  <FileText className="w-3.5 h-3.5 text-[#F3D078] shrink-0" />
                  <span>Terms of Service &amp; Legal Jurisdiction</span>
                </Link>
                <Link href="/policies/donation-policy" className="flex items-center gap-1.5 hover:text-[#F3D078] transition-colors">
                  <FileText className="w-3.5 h-3.5 text-[#F3D078] shrink-0" />
                  <span>Donation, Receipt &amp; Refund Policy</span>
                </Link>
                <Link href="/policies/volunteer-code-of-conduct" className="flex items-center gap-1.5 hover:text-[#F3D078] transition-colors">
                  <HeartHandshake className="w-3.5 h-3.5 text-[#F3D078] shrink-0" />
                  <span>Volunteer Code of Conduct</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Column 3: Giving & Core Initiatives (3 Cols) */}
          <div className="lg:col-span-3 flex flex-col gap-3">
            <h4 className="font-serif font-bold text-sm text-[#F3D078] uppercase tracking-wider">
              Humanitarian Programs
            </h4>
            <ul className="flex flex-col gap-2.5 text-xs font-semibold text-emerald-100/85">
              <li>
                <Link href="/our-work/medical-assistance" className="hover:text-[#F3D078] transition-colors">
                  🏥 Free Medical Treatment &amp; Surgery
                </Link>
              </li>
              <li>
                <Link href="/our-work/hospital" className="hover:text-[#F3D078] transition-colors">
                  🏗️ Charity Hospital Under Construction
                </Link>
              </li>
              <li>
                <Link href="/our-work/animal-welfare" className="hover:text-[#F3D078] transition-colors">
                  🐾 Animal Welfare &amp; Equine Rescue
                </Link>
              </li>
              <li>
                <Link href="/our-work/social-welfare" className="hover:text-[#F3D078] transition-colors">
                  🌾 Food &amp; Monthly Ration Distribution
                </Link>
              </li>
              <li>
                <Link href="/our-work/environment" className="hover:text-[#F3D078] transition-colors">
                  🌱 Clean Water Wells &amp; Tree Plantation
                </Link>
              </li>
              <li>
                <Link href="/our-work/human-rights" className="hover:text-[#F3D078] transition-colors">
                  ⚖️ Human Rights &amp; Palestine Advocacy
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Quick Navigation (2 Cols) */}
          <div className="lg:col-span-2 flex flex-col gap-3">
            <h4 className="font-serif font-bold text-sm text-[#F3D078] uppercase tracking-wider">
              Quick Links
            </h4>
            <ul className="flex flex-col gap-2.5 text-xs font-semibold text-emerald-100/85">
              <li><Link href="/" className="hover:text-[#F3D078] transition-colors">Home</Link></li>
              <li><Link href="/about" className="hover:text-[#F3D078] transition-colors">About Us</Link></li>
              <li><Link href="/about/founder" className="hover:text-[#F3D078] transition-colors">Founder Profile</Link></li>
              <li><Link href="/articles" className="hover:text-[#F3D078] transition-colors">Founder&apos;s Columns</Link></li>
              <li><Link href="/transparency" className="hover:text-[#F3D078] transition-colors">Transparency Ledger</Link></li>
              <li><Link href="/get-involved" className="hover:text-[#F3D078] transition-colors">Volunteer With Us</Link></li>
              <li><Link href="/track" className="hover:text-[#F3D078] transition-colors">Status Tracker</Link></li>
              <li><Link href="/contact" className="hover:text-[#F3D078] transition-colors">Contact &amp; Complaints</Link></li>
            </ul>
          </div>

        </div>

        {/* Full-Width Multi-City Regional Directory */}
        <div className="py-10 border-b border-white/15">
          <div className="text-center mb-6">
            <h4 className="font-serif font-bold text-sm text-[#F3D078] uppercase tracking-wider">
              Main Secretariat &amp; Regional Branches
            </h4>
            <p className="text-[11px] text-emerald-100/75 mt-1">
              Serving District Jhang communities through direct clinical, humanitarian, and emergency relief operations.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-xs text-emerald-100/85">
            {/* Shorkot - Main Branch & Head Office */}
            <div className="bg-[#0B2E1D] p-4 rounded-2xl border border-[#C89B3C]/60 shadow-sm flex flex-col gap-1.5 relative overflow-hidden">
              <span className="text-[9px] uppercase font-bold tracking-widest bg-[#C89B3C] text-[#062114] px-2 py-0.5 rounded-full self-start">
                Head Office &amp; Hospital Site
              </span>
              <span className="font-serif font-bold text-white text-sm mt-1">
                Shorkot (Main Branch)
              </span>
              <p className="text-[11px] leading-relaxed text-emerald-100/75">
                Opposite Govt Primary School, Dabklan Road, Tehsil Shorkot, District Jhang
              </p>
              <div className="mt-auto pt-2 border-t border-white/10 flex flex-col gap-0.5 text-[11px] font-mono text-[#F3D078]">
                <span>WhatsApp: 0301-6242067</span>
                <span className="text-[10px] text-emerald-300 font-sans font-semibold">ZCF - General and Welfare Hospital</span>
              </div>
            </div>

            {/* Jhang */}
            <div className="bg-[#0B2E1D] p-4 rounded-2xl border border-[#1A4D33] shadow-sm flex flex-col gap-1.5">
              <span className="text-[9px] uppercase font-bold tracking-widest bg-white/10 text-[#F3D078] px-2 py-0.5 rounded-full self-start">
                Regional Center
              </span>
              <span className="font-serif font-bold text-white text-sm mt-1">
                Jhang Branch
              </span>
              <p className="text-[11px] leading-relaxed text-emerald-100/75">
                District Headquarters Public Welfare &amp; Healthcare Liaison, Jhang, Punjab
              </p>
              <div className="mt-auto pt-2 border-t border-white/10 text-[11px] font-mono text-[#F3D078]">
                <span>Contact: 0301-6242067</span>
              </div>
            </div>

            {/* Athara Hazari */}
            <div className="bg-[#0B2E1D] p-4 rounded-2xl border border-[#1A4D33] shadow-sm flex flex-col gap-1.5">
              <span className="text-[9px] uppercase font-bold tracking-widest bg-white/10 text-[#F3D078] px-2 py-0.5 rounded-full self-start">
                Regional Center
              </span>
              <span className="font-serif font-bold text-white text-sm mt-1">
                Athara Hazari Branch
              </span>
              <p className="text-[11px] leading-relaxed text-emerald-100/75">
                Community Outreach &amp; Family Assistance Liaison, Tehsil Athara Hazari, District Jhang
              </p>
              <div className="mt-auto pt-2 border-t border-white/10 text-[11px] font-mono text-[#F3D078]">
                <span>Contact: 0301-6242067</span>
              </div>
            </div>

            {/* Ahmedpur Sial */}
            <div className="bg-[#0B2E1D] p-4 rounded-2xl border border-[#1A4D33] shadow-sm flex flex-col gap-1.5">
              <span className="text-[9px] uppercase font-bold tracking-widest bg-white/10 text-[#F3D078] px-2 py-0.5 rounded-full self-start">
                Regional Center
              </span>
              <span className="font-serif font-bold text-white text-sm mt-1">
                Ahmedpur Sial Branch
              </span>
              <p className="text-[11px] leading-relaxed text-emerald-100/75">
                Welfare &amp; Emergency Relief Desk, Tehsil Ahmedpur Sial, District Jhang
              </p>
              <div className="mt-auto pt-2 border-t border-white/10 text-[11px] font-mono text-[#F3D078]">
                <span>Contact: 0301-6242067</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Payment Methods Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-emerald-100/70 text-center md:text-start">
          <div>
            © {new Date().getFullYear()} Zulaid Chaudhary Foundation. All rights reserved.
          </div>

          <div className="flex flex-wrap items-center justify-center md:justify-end gap-2">
            <span className="text-[11px] font-medium text-emerald-100/70 w-full sm:w-auto">Payment Gateways (Test Mode):</span>
            <span className="font-mono text-[10px] bg-[#0B2E1D] border border-[#1A4D33] px-2.5 py-0.5 rounded text-emerald-100 shadow-sm whitespace-nowrap">
              VISA
            </span>
            <span className="font-mono text-[10px] bg-[#0B2E1D] border border-[#1A4D33] px-2.5 py-0.5 rounded text-emerald-100 shadow-sm whitespace-nowrap">
              Mastercard
            </span>
            <span className="font-mono text-[10px] bg-[#0B2E1D] border border-[#1A4D33] px-2.5 py-0.5 rounded text-emerald-100 shadow-sm whitespace-nowrap">
              Meezan Bank
            </span>
            <span className="font-mono text-[10px] bg-[#0B2E1D] border border-[#1A4D33] px-2.5 py-0.5 rounded text-emerald-100 shadow-sm whitespace-nowrap">
              JazzCash
            </span>
            <span className="font-mono text-[10px] bg-[#0B2E1D] border border-[#1A4D33] px-2.5 py-0.5 rounded text-emerald-100 shadow-sm whitespace-nowrap">
              Easypaisa
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
}
