"use client";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CTABanner from "@/components/sections/CTABanner";
import { useState } from "react";
import gsap from "gsap";

const PORTFOLIO_ITEMS = [
  {
    id: 1,
    title: "Aura Fintech",
    category: "Web Development",
    tags: ["Next.js", "WebGL", "GSAP"],
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop",
  },
  {
    id: 2,
    title: "Nexus Gaming",
    category: "Branding",
    tags: ["Identity", "3D Motion", "UI/UX"],
    image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2670&auto=format&fit=crop",
  },
  {
    id: 3,
    title: "Vanguard Tech",
    category: "Web Development",
    tags: ["React", "Tailwind", "Corporate"],
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2672&auto=format&fit=crop",
  },
  {
    id: 4,
    title: "EcoFuture App",
    category: "Digital Marketing",
    tags: ["SEO", "Campaigns", "Ads"],
    image: "https://images.unsplash.com/photo-1497436072909-60f360e1d4b0?q=80&w=2560&auto=format&fit=crop",
  },
  {
    id: 5,
    title: "Stellar Cosmetics",
    category: "Branding",
    tags: ["E-Commerce", "Shopify", "Design"],
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?q=80&w=2000&auto=format&fit=crop",
  },
  {
    id: 6,
    title: "Zenith Architecture",
    category: "Web Development",
    tags: ["Three.js", "Portfolio", "Animations"],
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2670&auto=format&fit=crop",
  },
];

const CATEGORIES = ["All", "Web Development", "Branding", "Digital Marketing"];

export default function PortfolioPage() {
  const [activeTab, setActiveTab] = useState("All");

  const filteredItems = activeTab === "All"
    ? PORTFOLIO_ITEMS
    : PORTFOLIO_ITEMS.filter(item => item.category === activeTab);

  // Animation when tab changes
  const handleTabChange = (category: string) => {
    setActiveTab(category);
    gsap.fromTo(
      ".portfolio-card",
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.5, stagger: 0.1, ease: "power2.out" }
    );
  };

  return (
    <main className="min-h-screen bg-[#050505]">
      <Navbar />

      <section className="pt-48 pb-12 px-6">
        <div className="container mx-auto">
          <h1 className="font-display text-5xl md:text-7xl font-bold tracking-tighter mb-8 bg-clip-text text-transparent bg-gradient-to-r from-white via-purple-200 to-white/50">
            Selected Works
          </h1>
          <p className="text-xl text-white/60 max-w-2xl mb-12">
            A curated collection of digital experiences, branding systems, and marketing campaigns that have driven measurable success for our clients.
          </p>

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-4 mb-16">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => handleTabChange(cat)}
                className={`px-6 py-2 rounded-full border transition-all text-sm uppercase tracking-widest font-semibold ${activeTab === cat
                    ? "border-purple-500 bg-purple-500/10 text-white"
                    : "border-white/10 text-white/50 hover:border-white/30 hover:text-white"
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 min-h-[60vh]">
            {filteredItems.map(item => (
              <div key={item.id} className="portfolio-card group cursor-pointer block">
                <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden mb-6">
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-purple-900/40 mix-blend-color z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transform transition-transform duration-1000 group-hover:scale-105"
                  />
                  {/* Floating Action Button */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-16 h-16 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center opacity-0 scale-50 group-hover:opacity-100 group-hover:scale-100 transition-all duration-500 ease-out border border-white/20">
                    <span className="transform -rotate-45 block">→</span>
                  </div>
                </div>

                <h3 className="font-display text-3xl font-bold mb-3 group-hover:text-purple-400 transition-colors">
                  {item.title}
                </h3>

                <div className="flex gap-3">
                  {item.tags.map((tag, i) => (
                    <span key={i} className="text-xs uppercase tracking-widest font-semibold text-white/40">
                      {tag}
                      {i < item.tags.length - 1 && <span className="mx-2 opacity-50">•</span>}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      <CTABanner />
      <Footer />
    </main>
  );
}
