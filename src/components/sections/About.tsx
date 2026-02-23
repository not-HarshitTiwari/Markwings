"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import dynamic from "next/dynamic";
import MagneticButton from "../ui/MagneticButton";

const SceneContainer = dynamic(() => import("@/components/three/SceneContainer"), { ssr: false });
const FloatingIcons = dynamic(() => import("@/components/three/FloatingIcons"), { ssr: false });

const STATS = [
  { value: "50+", label: "Projects Delivered" },
  { value: "99%", label: "Client Satisfaction" },
  { value: "5+", label: "Years Experience" },
];

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Parallax and entrance animations
    const ctx = gsap.context(() => {
      // Text reveal
      const revealElements = textRef.current ? Array.from(textRef.current.querySelectorAll(".reveal-text")) : [];
      gsap.fromTo(
        revealElements,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: textRef.current,
            start: "top 80%",
          },
        }
      );

      // Stats reveal
      gsap.fromTo(
        statsRef.current?.children || [],
        { scale: 0.8, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: statsRef.current,
            start: "top 85%",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative min-h-[90vh] w-full bg-[#050505] py-24 flex items-center overflow-hidden">
      {/* 3D Canvas Background for Floating Icons */}
      <SceneContainer className="absolute right-0 top-0 h-full w-full opacity-60 pointer-events-none md:w-1/2 md:translate-x-1/4">
        <FloatingIcons />
      </SceneContainer>

      <div className="container relative z-10 mx-auto px-6">
        <div className="grid grid-cols-1 gap-16 md:grid-cols-2 lg:gap-24">

          {/* Left Content */}
          <div ref={textRef} className="flex flex-col justify-center max-w-xl">
            <h2 className="reveal-text text-purple-500 font-sans text-sm tracking-[0.2em] uppercase font-semibold mb-4">
              About Markwings
            </h2>

            <h3 className="reveal-text font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-8">
              We engineer digital <span className="text-white/50 italic">experiences</span> that drive growth.
            </h3>

            <p className="reveal-text text-lg text-white/60 mb-10 leading-relaxed">
              Markwings is a premium digital agency specializing in high-performance web development, immersive 3D experiences, and data-driven marketing. We blend cutting-edge technology with cinematic design to elevate your brand.
            </p>

            <div className="reveal-text">
              <MagneticButton>
                <a href="/about" className="inline-flex items-center gap-3 border border-white/20 rounded-full px-8 py-4 hover:bg-white hover:text-black transition-colors">
                  <span className="font-semibold tracking-wide">Our Story</span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </a>
              </MagneticButton>
            </div>
          </div>

          {/* Right Content / Stats */}
          <div className="flex flex-col items-center justify-center md:items-end">
            <div ref={statsRef} className="grid grid-cols-2 gap-8 sm:grid-cols-1 w-full max-w-sm">
              {STATS.map((stat, i) => (
                <div key={i} className="flex flex-col gap-2 p-6 rounded-2xl border border-white/5 bg-white/[0.02] backdrop-blur-sm">
                  <span className="font-display text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-blue-400">
                    {stat.value}
                  </span>
                  <span className="text-sm text-white/50 uppercase tracking-widest font-semibold">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
