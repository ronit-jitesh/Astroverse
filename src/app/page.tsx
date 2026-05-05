import { Header } from "@/components/astro/Header";
import { Footer } from "@/components/astro/Footer";
import { Hero } from "@/components/landing/Hero";
import { GitaSection } from "@/components/landing/GitaSection";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { WhatYouGet } from "@/components/landing/WhatYouGet";
import { EarlyAdopter } from "@/components/landing/EarlyAdopter";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <GitaSection />
        <HowItWorks />
        <WhatYouGet />
        <EarlyAdopter />
      </main>
      <Footer />
    </>
  );
}
