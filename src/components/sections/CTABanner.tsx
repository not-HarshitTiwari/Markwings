"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import MagneticButton from "../ui/MagneticButton";

export default function CTABanner() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const radialRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Reveal text
    gsap.fromTo(
      contentRef.current?.children || [],
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: contentRef.current,
          start: "top 80%",
        },
      }
    );

    // Pulse effect on radial background
    gsap.to(radialRef.current, {
      scale: 1.1,
      opacity: 0.8,
      duration: 3,
      yoyo: true,
      repeat: -1,
      ease: "sine.inOut",
    });
  }, []);

  return (
    <section ref={sectionRef} className="relative py-32 bg-[#050505] overflow-hidden border-t border-white/5 z-10">

      {/* Animated Glowing Radial */}
      <div
        ref={radialRef}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-gradient-to-r from-purple-600/20 to-blue-600/20 blur-[100px] pointer-events-none opacity-50"
      />

      <div className="container relative mx-auto px-6 text-center">
        <div ref={contentRef} className="max-w-4xl mx-auto flex flex-col items-center">

          <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight mb-8">
            Ready to <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-500">transform</span> <br />
            your digital presence?
          </h2>

          <p className="text-xl text-white/60 mb-12 max-w-2xl">
            Let's build something extraordinary together. Whether it's a sleek corporate site, a 3D brand experience, or a performance-driven campaign.
          </p>

          <MagneticButton magneticStrength={0.5}>
            <a
              href="/contact"
              className="group relative flex items-center justify-center gap-4 rounded-full bg-white px-10 py-5 text-black overflow-hidden font-bold tracking-wide uppercase shadow-[0_0_40px_rgba(126,34,206,0.5)] transition-shadow hover:shadow-[0_0_60px_rgba(126,34,206,0.8)]"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-purple-200 to-white opacity-0 transition-opacity group-hover:opacity-100" />
              <span className="relative z-10">Start a Project</span>
              <svg className="relative z-10 transform transition-transform group-hover:translate-x-1" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </a>
          </MagneticButton>

        </div>
      </div>
    </section>
  );
}
