"use client";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CTABanner from "@/components/sections/CTABanner";
import dynamic from "next/dynamic";

const SceneContainer = dynamic(() => import("@/components/three/SceneContainer"), { ssr: false });
const ServiceOrb = dynamic(() => import("@/components/three/ServiceOrb"), { ssr: false });

export default function WebDevelopmentPage() {
  return (
    <main className="min-h-screen bg-[#050505]">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-48 pb-24 px-6 overflow-hidden">
        <SceneContainer className="absolute right-0 top-1/2 -translate-y-1/2 w-full md:w-1/2 h-[600px] opacity-60 pointer-events-none md:translate-x-1/4">
          <ServiceOrb color="#7e22ce" wireframe={true} />
        </SceneContainer>

        <div className="container relative z-10 mx-auto">
          <div className="max-w-3xl">
            <h2 className="text-purple-500 font-sans text-sm tracking-[0.2em] uppercase font-semibold mb-6">
              Web Development
            </h2>
            <h1 className="font-display text-5xl md:text-7xl font-bold tracking-tighter mb-8 leading-tight">
              High-performance <br /> digital architecture.
            </h1>
            <p className="text-xl text-white/60 leading-relaxed max-w-2xl mb-12">
              We engineer blazing fast, incredibly interactive corporate sites and web applications using Next.js and WebGL. Every millisecond counts.
            </p>
          </div>
        </div>
      </section>

      {/* Process Grid */}
      <section className="px-6 pb-24 relative z-10">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: "Architecture", desc: "Server-side rendering, edge caching, and scalable infrastructures designed for maximum uptime." },
              { title: "Immersive UIs", desc: "Award-winning interfaces featuring GSAP animations and Three.js 3D elements." },
              { title: "Headless CMS", desc: "Empower your marketing team with flexible content management systems like Sanity or Contentful." },
            ].map((feature, i) => (
              <div key={i} className="p-8 rounded-2xl border border-white/10 bg-white/[0.02] backdrop-blur-md">
                <div className="text-purple-500 font-mono text-sm mb-4 bg-purple-500/10 inline-block px-3 py-1 rounded-full">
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
