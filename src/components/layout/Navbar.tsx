"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import MagneticButton from "@/components/ui/MagneticButton";

const NAV_LINKS = [
  { name: "Services", href: "/services" },
  { name: "Work", href: "/portfolio" },
  { name: "About", href: "/about" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ease-out-expo ${scrolled ? "py-4 bg-black/50 backdrop-blur-lg border-b border-white/10" : "py-8 bg-transparent"
          }`}
      >
        <div className="container mx-auto px-6 flex items-center justify-between">
          <Link href="/" className="relative z-50 flex items-center gap-2 group">
            <div className="font-display text-xl font-bold tracking-tight">
              MARK<span className="text-purple-500 transition-colors group-hover:text-blue-500">WINGS</span>
            </div>
            <div className="w-2 h-2 rounded-full bg-purple-500 group-hover:bg-blue-500 transition-colors" />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => {
              const isActive = pathname.startsWith(link.href);
              return (
                <MagneticButton key={link.name} className="py-2" magneticStrength={0.2}>
                  <Link
                    href={link.href}
                    className={`text-sm tracking-wide transition-colors ${isActive ? "text-white font-medium" : "text-white/60 hover:text-white"
                      }`}
                  >
                    {link.name}
                  </Link>
                </MagneticButton>
              );
            })}

            <MagneticButton magneticStrength={0.3}>
              <Link
                href="/contact"
                className="relative overflow-hidden rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-black transition-transform hover:scale-105"
              >
                Let's Talk
              </Link>
            </MagneticButton>
          </nav>

          {/* Mobile Toggle */}
          <button
            className="md:hidden relative z-50 w-8 h-8 flex flex-col items-center justify-center gap-1.5 focus:outline-none"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <span
              className={`w-6 h-[2px] bg-white transition-all duration-300 ${mobileMenuOpen ? "rotate-45 translate-y-[8px]" : ""
                }`}
            />
            <span
              className={`w-6 h-[2px] bg-white transition-all duration-300 ${mobileMenuOpen ? "opacity-0" : ""
                }`}
            />
            <span
              className={`w-6 h-[2px] bg-white transition-all duration-300 ${mobileMenuOpen ? "-rotate-45 -translate-y-[8px]" : ""
                }`}
            />
          </button>
        </div>
      </header>

      {/* Mobile Menu Content */}
      <div
        className={`fixed inset-0 z-40 bg-black/95 backdrop-blur-xl transition-all duration-500 flex flex-col items-center justify-center md:hidden ${mobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
          }`}
      >
        <nav className="flex flex-col items-center gap-8">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="font-display text-4xl font-semibold tracking-tight text-white/80 hover:text-white transition-colors"
            >
              {link.name}
            </Link>
          ))}
          <Link
            href="/contact"
            onClick={() => setMobileMenuOpen(false)}
            className="mt-8 font-display text-4xl font-semibold tracking-tight text-purple-400"
          >
            Let's Talk
          </Link>
        </nav>
      </div>
    </>
  );
}
