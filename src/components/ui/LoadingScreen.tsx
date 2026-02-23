"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export default function LoadingScreen({ onComplete }: { onComplete?: () => void }) {
  const [progress, setProgress] = useState(0);
  const screenRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Disable scrolling while loading
    document.body.style.overflow = "hidden";

    // Simulate loading progress
    let currentProgress = 0;
    const interval = setInterval(() => {
      currentProgress += Math.random() * 10;
      if (currentProgress > 100) currentProgress = 100;
      setProgress(Math.floor(currentProgress));

      if (currentProgress === 100) {
        clearInterval(interval);

        // Start exit animation
        const tl = gsap.timeline({
          onComplete: () => {
            document.body.style.overflow = "";
            if (onComplete) onComplete();
            if (screenRef.current) screenRef.current.style.display = "none";
          },
        });

        tl.to([textRef.current, logoRef.current], {
          y: -50,
          opacity: 0,
          duration: 0.6,
          ease: "power3.inOut",
        })
          .to(
            screenRef.current,
            {
              yPercent: -100,
              duration: 1,
              ease: "power4.inOut",
            },
            "-=0.2"
          );
      }
    }, 150);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div
      ref={screenRef}
      className="fixed inset-0 z-[999] flex flex-col items-center justify-center bg-[#050505] text-white"
    >
      <div
        ref={logoRef}
        className="text-4xl md:text-6xl font-display font-bold mb-8 tracking-tighter"
      >
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-blue-500">MARK</span>
        WINGS
      </div>

      <div
        ref={textRef}
        className="flex flex-col items-center gap-4"
      >
        <div className="w-64 h-[1px] bg-white/10 relative overflow-hidden">
          <div
            className="absolute top-0 left-0 h-full bg-gradient-to-r from-purple-500 to-blue-500 transition-all duration-200 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="font-sans text-sm tracking-widest text-[#a3a3a3]">
          {progress.toString().padStart(3, "0")} %
        </div>
      </div>
    </div>
  );
}
