"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const glow = glowRef.current;

    if (!cursor || !glow) return;

    // Set initial position off-screen
    gsap.set([cursor, glow], { xPercent: -50, yPercent: -50, opacity: 0 });

    const moveCursor = (e: MouseEvent) => {
      // Reveal on first move
      gsap.to([cursor, glow], { opacity: 1, duration: 0.3 });

      // Move center dot instantly
      gsap.to(cursor, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.1,
        ease: "power2.out",
      });

      // Move glow ring with slight lag
      gsap.to(glow, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.6,
        ease: "power3.out",
      });
    };

    // Hover effects for links and buttons
    const handleHoverEnter = () => {
      gsap.to(cursor, { scale: 1.5, backgroundColor: "#fff", duration: 0.3 });
      gsap.to(glow, { scale: 1.5, borderColor: "rgba(126, 34, 206, 0.5)", duration: 0.3 });
    };

    const handleHoverLeave = () => {
      gsap.to(cursor, { scale: 1, backgroundColor: "#fff", duration: 0.3 });
      gsap.to(glow, { scale: 1, borderColor: "rgba(255,255,255,0.2)", duration: 0.3 });
    };

    const addHoverListeners = () => {
      const interactables = document.querySelectorAll("a, button, input, textarea, select, .magnetic");
      interactables.forEach((el) => {
        el.addEventListener("mouseenter", handleHoverEnter);
        el.addEventListener("mouseleave", handleHoverLeave);
      });
    };

    // Setup events
    window.addEventListener("mousemove", moveCursor);

    // We add a slight delay to allow React to render the DOM first before attaching hover events
    const timeout = setTimeout(addHoverListeners, 1000);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      clearTimeout(timeout);

      const interactables = document.querySelectorAll("a, button, input, textarea, select, .magnetic");
      interactables.forEach((el) => {
        el.removeEventListener("mouseenter", handleHoverEnter);
        el.removeEventListener("mouseleave", handleHoverLeave);
      });
    };
  }, []);

  return (
    <>
      {/* Outer Glow Ring */}
      <div
        ref={glowRef}
        className="pointer-events-none fixed top-0 left-0 z-[100] h-12 w-12 rounded-full border border-white/20 bg-purple-500/10 backdrop-blur-[1px] mix-blend-screen transition-opacity duration-300"
      />

      {/* Inner Dot */}
      <div
        ref={cursorRef}
        className="pointer-events-none fixed top-0 left-0 z-[101] h-2 w-2 rounded-full bg-white mix-blend-difference transition-opacity duration-300"
      />
    </>
  );
}
