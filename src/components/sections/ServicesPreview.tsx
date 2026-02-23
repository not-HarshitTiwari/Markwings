"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import GlassCard from "../ui/GlassCard";
import MagneticButton from "../ui/MagneticButton";

const SERVICES = [
  {
    title: "Digital Marketing",
    desc: "Data-driven campaigns, SEO, and social media strategies that guarantee ROI.",
    href: "/services/digital-marketing",
    glowColor: "rgba(59, 130, 246, 0.4)", // blue
  },
  {
    title: "Web Development",
    desc: "Performant, accessible, and cinematic web experiences built with Next.js & WebGL.",
    href: "/services/web-development",
    glowColor: "rgba(126, 34, 206, 0.4)", // purple
  },
  {
    title: "Branding",
    desc: "Identity design, 3D assets, and visual systems that make your brand unmistakable.",
    href: "/services/branding",
    glowColor: "rgba(236, 72, 153, 0.4)", // pink
  },
  {
    title: "SEO Optimization",
    desc: "Technical SEO and content strategies to dominate search engine rankings.",
    href: "/services/seo",
    glowColor: "rgba(16, 185, 129, 0.4)", // emerald
  },
];

export default function ServicesPreview() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header reveal
      gsap.fromTo(
        headerRef.current?.children || [],
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: headerRef.current,
            start: "top 80%",
          },
        }
      );

      // Cards stagger reveal
      gsap.fromTo(
        gridRef.current?.children || [],
        { y: 100, opacity: 0, scale: 0.9 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 1,
          stagger: 0.15,
          ease: "power2.out",
          scrollTrigger: {
            trigger: gridRef.current,
            start: "top 85%",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 bg-[#050505] relative z-10">
      <div className="container mx-auto px-6">

        {/* Header */}
        <div ref={headerRef} className="mb-20 text-center max-w-3xl mx-auto">
          <h2 className="text-blue-500 font-sans text-sm tracking-[0.2em] uppercase font-semibold mb-4">
            Our Expertise
          </h2>
          <h3 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
            Services that redefine the <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">standard.</span>
          </h3>
          <p className="text-white/60 text-lg">
            We offer end-to-end solutions combining robust engineering with breathtaking design.
          </p>
        </div>

        {/* Grid */}
        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {SERVICES.map((srv, i) => (
            <GlassCard key={i} glowColor={srv.glowColor} className="h-full group cursor-pointer">
              <a href={srv.href} className="flex flex-col h-full p-8 lg:p-12">
                <div className="flex-grow">
                  <h4 className="font-display text-2xl sm:text-3xl font-bold mb-4 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-white/50 transition-all">
                    {srv.title}
                  </h4>
                  <p className="text-white/60 leading-relaxed mb-8 group-hover:text-white/80 transition-colors">
                    {srv.desc}
                  </p>
                </div>

                <div className="flex justify-between items-center mt-auto border-t border-white/10 pt-6 group-hover:border-white/20 transition-colors">
                  <span className="text-sm font-semibold tracking-wide uppercase text-white/50 group-hover:text-white transition-colors">
                    Explore Service
                  </span>
                  <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center bg-white/5 group-hover:bg-white group-hover:text-black transition-all transform group-hover:-rotate-45">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </div>
                </div>
              </a>
            </GlassCard>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-20 flex justify-center">
          <MagneticButton>
            <a href="/services" className="inline-flex items-center gap-2 px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full transition-colors text-sm uppercase tracking-widest font-semibold focus:outline-none">
              View All Services
            </a>
          </MagneticButton>
        </div>

      </div>
    </section>
  );
}
