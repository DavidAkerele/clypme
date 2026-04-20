import { lazy, Suspense } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";

import PartyBackground from "@/components/PartyBackground";

const GallerySection = lazy(() => import("@/components/GallerySection"));
const FeaturesSection = lazy(() => import("@/components/FeaturesSection"));
const HowItWorksSection = lazy(() => import("@/components/HowItWorksSection"));
const CTASection = lazy(() => import("@/components/CTASection"));
const Footer = lazy(() => import("@/components/Footer"));

const SectionFallback = () => <div className="h-32" aria-hidden="true" />;

const Index = () => (
  <div className="min-h-screen bg-background overflow-x-hidden relative">
    <PartyBackground />
    <Navbar />
    <HeroSection />
    <Suspense fallback={<SectionFallback />}>
      <GallerySection />
      <FeaturesSection />
      <HowItWorksSection />
      <CTASection />
      <Footer />
    </Suspense>
  </div>
);

export default Index;
