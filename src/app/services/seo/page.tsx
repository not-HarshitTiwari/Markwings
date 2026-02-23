"use client";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CTABanner from "@/components/sections/CTABanner";
import dynamic from "next/dynamic";

const SceneContainer = dynamic(() => import("@/components/three/SceneContainer"), { ssr: false });
const ServiceOrb = dynamic(() => import("@/components/three/ServiceOrb"), { ssr: false });

export default function SEOPage() {
  return (
    <main className="min-h-screen bg-[#050505]">
      <Navbar />

      <section className="relative pt-48 pb-24 px-6 overflow-hidden">
        <SceneContainer className="absolute right-0 top-1/2 -translate-y-1/2 w-full md:w-1/2 h-[600px] opacity-60 pointer-events-none md:translate-x-1/4">
          <ServiceOrb color="#10b981" />
        </SceneContainer>

        <div className="container relative z-10 mx-auto">
          <div className="max-w-3xl">
            <h2 className="text-emerald-500 font-sans text-sm tracking-[0.2em] uppercase font-semibold mb-6">
              Search Engine Optimization
            </h2>
            <h1 className="font-display text-5xl md:text-7xl font-bold tracking-tighter mb-8 leading-tight">
              Dominate the <br /> search results.
            </h1>
            <p className="text-xl text-white/60 leading-relaxed max-w-2xl mb-12">
              We employ advanced technical SEO, content structuring, and algorithmic insights to capture high-intent traffic and cement your industry authority.
            </p>
          </div>
        </div>
      </section>

      <section className="px-6 pb-24 relative z-10">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: "Technical Audits", desc: "Core Web Vitals optimization, schema markup execution, and crawl budget management." },
              { title: "Content Architecture", desc: "Pillar pages, semantic clustering, and dynamic routing optimized for zero-click searches." },
              { title: "Authority Building", desc: "Data-driven link acquisition and digital PR strategies to drastically boost domain rating." },
            ].map((feature, i) => (
              <div key={i} className="p-8 rounded-2xl border border-white/10 bg-white/[0.02] backdrop-blur-md">
                <div className="text-emerald-500 font-mono text-sm mb-4 bg-emerald-500/10 inline-block px-3 py-1 rounded-full">
                  0{i + 1}
                </div>
                <h3 className="font-display text-2xl font-bold mb-4">{feature.title}</h3>
                <p className="text-white/60 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
      <Footer />
    </main>
  );
}
