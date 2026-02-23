"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import MagneticButton from "@/components/ui/MagneticButton";
import dynamic from "next/dynamic";

// Dynamically import 3D components (SSR disabled)
const SceneContainer = dynamic(() => import("@/components/three/SceneContainer"), { ssr: false });
const HeroScene = dynamic(() => import("@/components/three/HeroScene"), { ssr: false });
const FluidBackground = dynamic(() => import("@/components/sections/FluidBackground"), { ssr: false });
export default function Hero() {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Initial reveal animation sequence
    const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

    // Assuming LoadingScreen hides itself, we start slightly delayed
    tl.fromTo(
      headingRef.current,
      { y: 100, opacity: 0, clipPath: "polygon(0 0, 100% 0, 100% 0, 0 0)" },
      { y: 0, opacity: 1, clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)", duration: 1.5, delay: 0.5 }
    )
      .fromTo(
        subtitleRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 1 },
        "-=1"
      )
      .fromTo(
        ctaRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 1 },
        "-=0.8"
      );

    // Parallax effect on scroll
    gsap.to(headingRef.current, {
      y: 150,
      ease: "none",
      scrollTrigger: {
        trigger: headingRef.current,
        start: "top center",
        end: "bottom top",
        scrub: true,
      },
    });

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <section className="relative h-screen w-full overflow-hidden bg-[#050505]">
      {/* 3D Background — FluidBackground renders as z=-1 mesh inside the same Canvas */}
      <SceneContainer className="opacity-80">
        {/* <FluidBackground /> */}
        <HeroScene />
      </SceneContainer>

      {/* Foreground Content */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
        <div className="max-w-4xl">
          <p
            ref={subtitleRef}
            className="mb-4 font-sans text-sm font-semibold tracking-[0.2em] text-purple-400 uppercase opacity-0"
          >
            Digital Marketing & Technology
          </p>

          <h1
            ref={headingRef}
            className="mb-8 font-display text-5xl font-bold leading-tight tracking-tighter sm:text-7xl md:text-8xl lg:text-9xl opacity-0"
            style={{ clipPath: "polygon(0 0, 100% 0, 100% 0, 0 0)" }}
          >
            SHAPE THE{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-purple-200 to-white/50">
              FUTURE
            </span>
          </h1>

          <div ref={ctaRef} className="flex flex-col items-center justify-center gap-6 sm:flex-row opacity-0">
            <MagneticButton className="group h-14 bg-white px-8 text-black transition-all hover:bg-white/90">
              <span className="font-semibold tracking-wide">Our Services</span>
            </MagneticButton>

            <MagneticButton className="group h-14 border border-white/20 bg-white/5 backdrop-blur-md px-8 hover:bg-white/10">
              <span className="font-semibold tracking-wide">Let's Talk</span>
            </MagneticButton>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2 mix-blend-difference z-20">
        <span className="text-xs uppercase tracking-widest text-white/50">Scroll</span>
        <div className="h-12 w-[1px] bg-gradient-to-b from-white/50 to-transparent" />
      </div>
    </section>
  );
}