"use client";

import { useState } from "react";
import { CheckCircle2, ShieldCheck } from "lucide-react";

export function SubscribeBanner() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setFirstName("");
    setLastName("");
    setEmail("");
  };

  return (
    <section className="py-16 sm:py-20 px-4 bg-[#E4EDE7] text-[#143D2B] border-t border-[#CADBD0]">
      <div className="max-w-5xl mx-auto flex flex-col items-center text-center gap-6">
        
        <div className="flex flex-col gap-2">
          <span className="text-xs uppercase tracking-widest text-[#B48327] font-bold">
            Stay Connected With Ground Realities
          </span>
          <h2 className="font-serif font-extrabold text-3xl sm:text-5xl text-[#143D2B] tracking-tight">
            SUBSCRIBE
          </h2>
          <p className="text-sm sm:text-base text-slate-600 max-w-xl mx-auto leading-relaxed font-sans">
            Sign up with your email address to receive verified clinical case updates, hospital construction milestones, and quarterly financial reports.
          </p>
        </div>

        {subscribed ? (
          <div className="bg-white border border-[#CADBD0] rounded-2xl p-4 flex items-center gap-2 text-[#143D2B] text-xs font-semibold animate-in fade-in shadow-sm">
            <CheckCircle2 className="w-5 h-5 text-[#1D5C3E]" />
            <span>Thank you for subscribing to Zulaid Chaudhary Foundation dispatches.</span>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="w-full max-w-3xl flex flex-col sm:flex-row items-center gap-3 pt-2"
          >
            <input
              type="text"
              placeholder="First Name"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              className="w-full sm:w-1/3 py-3 px-4 rounded-xl text-xs text-slate-800 bg-white border border-[#CADBD0] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1D5C3E] shadow-sm font-medium"
            />
            <input
              type="text"
              placeholder="Last Name"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              className="w-full sm:w-1/3 py-3 px-4 rounded-xl text-xs text-slate-800 bg-white border border-[#CADBD0] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1D5C3E] shadow-sm font-medium"
            />
            <input
              type="email"
              required
              placeholder="Email Address *"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full sm:w-1/3 py-3 px-4 rounded-xl text-xs text-slate-800 bg-white border border-[#CADBD0] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1D5C3E] shadow-sm font-medium"
            />
            <button
              type="submit"
              className="w-full sm:w-auto bg-[#B48327] hover:bg-[#9A6E1C] text-white font-bold py-3 px-8 rounded-xl text-xs shadow-md transition-all hover:scale-105 whitespace-nowrap"
            >
              SUBSCRIBE
            </button>
          </form>
        )}

        <div className="flex items-center gap-2 text-[11px] text-slate-600">
          <ShieldCheck className="w-3.5 h-3.5 text-[#B48327]" />
          <span>We respect your privacy. Data is strictly confidential under GDPR-aligned protocols.</span>
        </div>
      </div>
    </section>
  );
}
