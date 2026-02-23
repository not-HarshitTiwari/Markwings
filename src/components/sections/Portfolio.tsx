"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import MagneticButton from "../ui/MagneticButton";

const PROJECTS = [
  {
    title: "Aura Fintech",
    category: "Web & 3D Experience",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop",
    year: "2024",
  },
  {
    title: "Nexus Gaming",
    category: "Branding & Identity",
    image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2670&auto=format&fit=crop",
    year: "2023",
  },
  {
    title: "Vanguard Tech",
    category: "Corporate Platform",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2672&auto=format&fit=crop",
    year: "2024",
  },
];

export default function Portfolio() {
  const sectionRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Horizontal scroll for portfolio
    const pin = gsap.to(containerRef.current, {
      xPercent: -100 + (100 / PROJECTS.length), // Calculate based on number of items vs viewport
      ease: "none",
      scrollTrigger: {
        trigger: triggerRef.current,
        pin: true,
        scrub: 1,
        // The length of the horizontal scroll (1 viewport height per extra item)
        end: () => `+=${triggerRef.current?.offsetWidth}`,
      },
    });

    // Image reveal animations
    const images = Array.from(document.querySelectorAll(".portfolio-img"));
    images.forEach((img) => {
      gsap.fromTo(
        img,
        { scale: 1.2, filter: "brightness(0.5)" },
        {
          scale: 1,
          filter: "brightness(1)",
          ease: "power2.out",
          scrollTrigger: {
            trigger: img.parentElement,
            containerAnimation: pin,
            start: "left center",
            end: "right center",
            scrub: true,
          }
        }
      );
    });

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <section ref={sectionRef} className="bg-[#050505] text-white overflow-hidden relative z-10">

      {/* Intro section */}
      <div className="container mx-auto px-6 py-24 pb-12">
        <h2 className="text-purple-500 font-sans text-sm tracking-[0.2em] uppercase font-semibold mb-4">
          Selected Works
        </h2>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <h3 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight max-w-2xl">
            A showcase of digital excellence.
          </h3>
          <MagneticButton>
            <a href="/portfolio" className="underline underline-offset-8 decoration-purple-500 hover:text-purple-400 transition-colors uppercase tracking-widest text-sm font-semibold">
              View All Projects
            </a>
          </MagneticButton>
        </div>
      </div>

      {/* Horizontal Scroll Area */}
      <div ref={triggerRef} className="h-screen flex items-center bg-[#050505]">
        <div ref={containerRef} className="flex h-3/4 w-[300vw] gap-8 px-6 lg:px-24">

          {PROJECTS.map((project, i) => (
            <div key={i} className="relative w-screen sm:w-[60vw] lg:w-[45vw] h-full flex-shrink-0 group overflow-hidden rounded-2xl will-change-transform">

              <div className="absolute inset-0 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="portfolio-img absolute inset-0 w-full h-full object-cover transform origin-center transition-transform duration-1000 group-hover:scale-105"
                />
              </div>

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-500" />

              {/* Content block */}
              <div className="absolute inset-x-0 bottom-0 p-8 md:p-12 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                <div className="flex justify-between items-end">
                  <div>
                    <span className="block text-sm uppercase tracking-widest font-semibold text-purple-400 mb-3 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                      {project.category}
                    </span>
                    <h4 className="font-display text-4xl sm:text-5xl font-bold">
                      {project.title}
                    </h4>
                  </div>
                  <span className="font-sans text-lg text-white/50 tracking-widest font-light">
                    {project.year}
                  </span>
                </div>
              </div>

            </div>
          ))}

        </div>
      </div>

    </section>
  );
}
