import { Hero } from "@/components/sections/Hero";
import { FounderLegacySection } from "@/components/sections/FounderLegacySection";
import { HospitalFeatureSection } from "@/components/sections/HospitalFeatureSection";
import { CoreInitiativesCarousel } from "@/components/sections/CoreInitiativesCarousel";
import { CumulativeImpactGrid } from "@/components/sections/CumulativeImpactGrid";
import { RealPeopleStories } from "@/components/sections/RealPeopleStories";
import { OtherWaysToDonate } from "@/components/sections/OtherWaysToDonate";
import { SubscribeBanner } from "@/components/sections/SubscribeBanner";

export default function HomePage() {
  return (
    <div className="w-full flex flex-col bg-surface-cream">
      {/* 1. Hero & Quick Donation Box */}
      <Hero />

      {/* 2. Founder's Pledge, Verified Facts & Official Social Channels */}
      <FounderLegacySection />

      {/* 3. Flagship Project: ZCF - General and Welfare Hospital */}
      <HospitalFeatureSection />

      {/* 4. Our Core Programs (Single Clean Entry Point) */}
      <CoreInitiativesCarousel />

      {/* 4. Real People: Real Impact (Verified Patient Videos) */}
      <RealPeopleStories />

      {/* 5. Documented Foundation Facts & Accountability */}
      <CumulativeImpactGrid />

      {/* 6. Direct Ways to Support & Contact */}
      <OtherWaysToDonate />

      {/* 7. Newsletter Subscription */}
      <SubscribeBanner />
    </div>
  );
}
