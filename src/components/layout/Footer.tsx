"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import MagneticButton from "../ui/MagneticButton";

const SOCIALS = [
  { name: "Twitter", href: "#" },
  { name: "LinkedIn", href: "#" },
  { name: "Instagram", href: "#" },
  { name: "Dribbble", href: "#" },
];

const LINKS = [
  { text: "About", href: "/about" },
  { text: "Services", href: "/services" },
  { text: "Work", href: "/portfolio" },
  { text: "Contact", href: "/contact" },
];

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Parallax footer reveal
    gsap.fromTo(
      footerRef.current,
      { yPercent: 50 },
      {
        yPercent: 0,
        ease: "none",
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top bottom",
          end: "bottom bottom",
          scrub: true,
        },
      }
    );

    // Stagger letters of MARKWINGS
    gsap.fromTo(
      ".footer-char",
      { y: -100, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        stagger: 0.05,
        ease: "power3.out",
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top 80%",
        },
      }
    );
  }, []);

  const logoText = "MARKWINGS".split("");

  return (
    <footer ref={footerRef} className="bg-black text-white relative z-0 pt-32 pb-8 overflow-hidden">
      <div className="container mx-auto px-6">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-24">

          <div className="lg:col-span-2">
            <h4 className="font-display tracking-tight text-3xl font-bold mb-6">
              Let's create something <br />
              <span className="text-purple-500 italic">remarkable.</span>
            </h4>
            <MagneticButton>
              <a href="mailto:hello@markwings.co.in" className="inline-block text-xl text-white/70 hover:text-white transition-colors border-b border-white/20 pb-1">
                hello@markwings.co.in
              </a>
            </MagneticButton>
          </div>

          <div>
            <h5 className="font-sans text-xs tracking-widest uppercase text-white/40 mb-6">Navigation</h5>
            <ul className="flex flex-col gap-4">
              {LINKS.map((link) => (
                <li key={link.text}>
                  <Link href={link.href} className="text-white/70 hover:text-white transition-colors hover:translate-x-2 inline-block transform duration-300">
                    {link.text}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h5 className="font-sans text-xs tracking-widest uppercase text-white/40 mb-6">Socials</h5>
            <ul className="flex flex-col gap-4">
              {SOCIALS.map((social) => (
                <li key={social.name}>
                  <a href={social.href} target="_blank" rel="noopener noreferrer" className="text-white/70 hover:text-purple-400 transition-colors inline-block group">
                    {social.name}
                    <span className="inline-block ml-2 opacity-0 -translate-x-2 transition-all group-hover:opacity-100 group-hover:translate-x-0">
                      ↗
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Massive Logo */}
        <div ref={textRef} className="w-full flex justify-between overflow-hidden leading-none pt-12 border-t border-white/10 select-none">
          {logoText.map((char, index) => (
            <span
              key={index}
              className="footer-char font-display text-[15vw] font-bold text-white/[0.03] hover:text-white/10 transition-colors duration-500"
            >
              {char}
            </span>
          ))}
        </div>

        {/* Copyright */}
        <div className="flex flex-col md:flex-row justify-between items-center mt-12 text-sm text-white/40 font-mono gap-4">
          <p>© {new Date().getFullYear()} Markwings. All Rights Reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
