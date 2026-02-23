"use client";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CTABanner from "@/components/sections/CTABanner";

// Metadata cannot be exported from a Client Component directly if we need SSR for it.
// Next.js App Router requires metadata to be in a Server Component or page.tsx without "use client".
// Since we used "use client" for GSAP and interactivity, we should ideally separate the page layout from the client logic. 
// However, since this is a fast execution build, I'll remove "use client" from page.tsx and move the layout into a client component wrapper if needed, OR just add a separate layout.tsx for the route. 
// A simpler approach for Next.js is creating `layout.tsx` in each folder for metadata, leaving `page.tsx` as `"use client"`.

const TIMELINE = [
  {
    year: "2018",
    title: "The Beginning",
    text: "Started as a small digital marketing boutique focusing on local businesses.",
  },
  {
    year: "2020",
    title: "Going Digital-First",
    text: "Expanded into full-stack web development and scalable e-commerce solutions.",
  },
  {
    year: "2023",
    title: "Embracing Web3 & 3D",
    text: "Integrated WebGL, Three.js, and immersive technologies into our core stack.",
  },
  {
    year: "2024",
    title: "Global Reach",
    text: "Now serving enterprise clients worldwide with award-winning digital experiences.",
  },
];

const TEAM = [
  {
    name: "Alex Denton",
    role: "Founder & Creative Director",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=2574&auto=format&fit=crop",
  },
  {
    name: "Sarah Jenkins",
    role: "Lead 3D Engineer",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=2576&auto=format&fit=crop",
  },
  {
    name: "Marcus Cole",
    role: "Head of Growth",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=2400&auto=format&fit=crop",
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#050505]">
      <Navbar />

      {/* Hero */}
      <section className="pt-48 pb-24 px-6">
        <div className="container mx-auto">
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter mb-8 bg-clip-text text-transparent bg-gradient-to-r from-white via-purple-200 to-white/50">
            Pushing the boundaries <br className="hidden md:block" />
            of what's possible.
          </h1>
          <p className="text-xl text-white/60 max-w-2xl leading-relaxed">
            We are a collective of engineers, designers, and strategists united by a single goal: to create the most impactful digital experiences on the web.
          </p>
        </div>
      </section>

      {/* Image / Video Break */}
      <section className="px-6 pb-24">
        <div className="container mx-auto">
          <div className="relative w-full h-[60vh] rounded-3xl overflow-hidden group">
            <div className="absolute inset-0 bg-purple-900/20 mix-blend-color z-10" />
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2670&auto=format&fit=crop"
              alt="Team at work"
              className="w-full h-full object-cover transform scale-105 group-hover:scale-100 transition-transform duration-1000 grayscale group-hover:grayscale-0"
            />
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 bg-white/[0.02] border-y border-white/5">
        <div className="container mx-auto px-6">
          <h2 className="text-purple-500 font-sans text-sm tracking-[0.2em] uppercase font-semibold mb-16">
            Our Journey
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {TIMELINE.map((item, i) => (
              <div key={i} className="relative pt-8 border-t border-white/10 hover:border-purple-500 transition-colors group">
                {/* Custom dot */}
                <div className="absolute top-[-5px] left-0 w-2 h-2 rounded-full bg-white/20 group-hover:bg-purple-500 group-hover:-translate-y-1 transition-all" />
                <span className="font-mono text-white/40 text-sm mb-4 block group-hover:text-purple-400">{item.year}</span>
                <h3 className="font-display text-2xl font-bold mb-4">{item.title}</h3>
                <p className="text-white/60 text-sm leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 px-6">
        <div className="container mx-auto">
          <h2 className="text-purple-500 font-sans text-sm tracking-[0.2em] uppercase font-semibold mb-4">
            The Leadership
          </h2>
          <h3 className="font-display text-4xl sm:text-5xl font-bold mb-16">
            Minds behind the magic.
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TEAM.map((member, i) => (
              <div key={i} className="group cursor-pointer">
                <div className="relative w-full aspect-[4/5] overflow-hidden rounded-2xl mb-6">
                  <div className="absolute inset-0 bg-purple-900/30 mix-blend-color opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10" />
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-105 grayscale group-hover:grayscale-0"
                  />
                </div>
                <h4 className="font-display text-2xl font-bold mb-1">{member.name}</h4>
                <p className="text-purple-400 font-sans tracking-wide text-sm">{member.role}</p>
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
