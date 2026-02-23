"use client";

import React, { useRef, useEffect } from "react";
import gsap from "gsap";

interface MagneticButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  className?: string;
  magneticStrength?: number;
}

export default function MagneticButton({
  children,
  className = "",
  magneticStrength = 0.3, // Percentage of distance to move
  ...props
}: MagneticButtonProps) {
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const button = buttonRef.current;
    if (!button) return;

    let hoverTimeout: NodeJS.Timeout;

    const moveButton = (e: MouseEvent) => {
      const rect = button.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;

      gsap.to(button, {
        x: x * magneticStrength,
        y: y * magneticStrength,
        duration: 0.6,
        ease: "power3.out",
      });
    };

    const resetButton = () => {
      gsap.to(button, {
        x: 0,
        y: 0,
        duration: 0.6,
        ease: "elastic.out(1, 0.3)",
      });
    };

    const onMouseEnter = () => {
      clearTimeout(hoverTimeout);
      button.addEventListener("mousemove", moveButton);
    };

    const onMouseLeave = () => {
      button.removeEventListener("mousemove", moveButton);
      hoverTimeout = setTimeout(resetButton, 100);
    };

    button.addEventListener("mouseenter", onMouseEnter);
    button.addEventListener("mouseleave", onMouseLeave);

    return () => {
      button.removeEventListener("mouseenter", onMouseEnter);
      button.removeEventListener("mouseleave", onMouseLeave);
      button.removeEventListener("mousemove", moveButton);
      clearTimeout(hoverTimeout);
    };
  }, [magneticStrength]);

  return (
    <button
      ref={buttonRef}
      className={`magnetic relative inline-flex items-center justify-center overflow-hidden rounded-full font-medium transition-colors ${className}`}
      {...props}
    >
      <span className="relative z-10">{children}</span>
    </button>
  );
}
