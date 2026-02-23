"use client";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CTABanner from "@/components/sections/CTABanner";
import GlassCard from "@/components/ui/GlassCard";
import Link from "next/link";

const SERVICES_FULL = [
  {
    title: "Digital Marketing",
    desc: "Comprehensive digital strategies including SEM, Social Media, Email Marketing, and Conversion Rate Optimization. We rely on data, not guesswork.",
    link: "/services/digital-marketing",
    icon: "📈",
    glow: "rgba(59, 130, 246, 0.4)",
  },
  {
    title: "Web Development",
    desc: "From corporate sites to complex web applications. We build with Next.js, React, and Three.js to deliver blazing fast, highly interactive experiences.",
    link: "/services/web-development",
    icon: "💻",
    glow: "rgba(126, 34, 206, 0.4)",
  },
  {
    title: "3D & Branding",
    desc: "Elevate your brand with custom WebGL experiences, 3D product configurations, and complete visual identity systems that stand out.",
    link: "/services/branding",
    icon: "✨",
    glow: "rgba(236, 72, 153, 0.4)",
  },
  {
    title: "SEO Optimization",
    desc: "Technical SEO audits, content strategy, and link building. We ensure your business is found by the people who matter most.",
    link: "/services/seo",
    icon: "🔍",
    glow: "rgba(16, 185, 129, 0.4)",
  },
];

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-[#050505]">
      <Navbar />

      {/* Hero */}
      <section className="pt-48 pb-24 px-6">
        <div className="container mx-auto max-w-4xl text-center">
          <h1 className="font-display text-5xl md:text-7xl font-bold tracking-tighter mb-8">
            Capabilities that <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500">
              drive results.
            </span>
          </h1>
          <p className="text-xl text-white/60 leading-relaxed mx-auto max-w-2xl">
            We don't just build websites or run ads. We engineer comprehensive digital ecosystems designed to accelerate your growth.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="px-6 pb-32">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {SERVICES_FULL.map((service, i) => (
              <GlassCard key={i} glowColor={service.glow} className="h-full">
                <div className="p-12 h-full flex flex-col">
                  <div className="text-4xl mb-8 bg-white/5 w-16 h-16 flex items-center justify-center rounded-2xl border border-white/10">
                    {service.icon}
                  </div>
                  <h3 className="font-display text-3xl font-bold mb-4">{service.title}</h3>
                  <p className="text-white/60 mb-12 flex-grow text-lg leading-relaxed">
                    {service.desc}
                  </p>

                  <Link
                    href={service.link}
                    className="inline-flex items-center gap-2 group text-sm font-bold tracking-widest uppercase text-white/50 hover:text-white transition-colors"
                  >
                    Learn More
                    <span className="transform transition-transform group-hover:translate-x-2">→</span>
                  </Link>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
      <Footer />
    </main>
  );
}
