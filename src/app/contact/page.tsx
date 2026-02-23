"use client";

import { useState, useRef } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import MagneticButton from "@/components/ui/MagneticButton";
import dynamic from "next/dynamic";
import emailjs from "@emailjs/browser";

const SceneContainer = dynamic(() => import("@/components/three/SceneContainer"), { ssr: false });
const ContactScene = dynamic(() => import("@/components/three/ContactScene"), { ssr: false });

export default function ContactPage() {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;

    setStatus("loading");

    try {
      // Please supply these in .env based on the EmailJS account
      await emailjs.sendForm(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "service_placeholder",
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || "template_placeholder",
        formRef.current,
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || "key_placeholder"
      );

      setStatus("success");
      formRef.current.reset();

      setTimeout(() => setStatus("idle"), 5000);
    } catch (error) {
      console.error(error);
      setStatus("error");
      setTimeout(() => setStatus("idle"), 5000);
    }
  };

  return (
    <main className="min-h-screen bg-mw-dark relative overflow-hidden">
      {/* Immersive 3D Background */}
      <SceneContainer className="fixed inset-0 z-0 opacity-40">
        <ContactScene />
      </SceneContainer>

      <div className="relative z-10">
        <Navbar />

        <section className="pt-48 pb-32 px-6 flex items-center min-h-[90vh]">
          <div className="container mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">

              {/* Left text */}
              <div>
                <h1 className="font-display text-5xl md:text-7xl font-bold tracking-tighter mb-8 leading-tight">
                  Let's engineer <br />
                  <span className="text-transparent bg-clip-text bg-linear-to-r from-white via-purple-300 to-blue-500">
                    your future.
                  </span>
                </h1>
                <p className="text-xl text-white/60 mb-12 max-w-lg leading-relaxed">
                  Have a project in mind or just want to chat about the future of the web? Drop us a line.
                </p>

                <div className="flex flex-col gap-6">
                  <div className="group">
                    <span className="text-sm font-sans tracking-widest uppercase text-white/40 block mb-1">Email</span>
                    <a href="mailto:hello@markwings.co.in" className="text-2xl font-display font-semibold transition-colors hover:text-purple-400">
                      hello@markwings.co.in
                    </a>
                  </div>
                  <div className="group">
                    <span className="text-sm font-sans tracking-widest uppercase text-white/40 block mb-1">Phone</span>
                    <a href="tel:+1234567890" className="text-2xl font-display font-semibold transition-colors hover:text-purple-400">
                      +1 (234) 567-890
                    </a>
                  </div>
                </div>
              </div>

              {/* Right Form Container */}
              <div className="rounded-3xl border border-white/10 bg-white/2 backdrop-blur-xl p-8 md:p-12 relative overflow-hidden">
                {/* Glow behind form */}
                <div className="absolute top-0 right-0 w-75 h-75 bg-purple-600/20 blur-[100px] rounded-full pointer-events-none" />

                <form ref={formRef} onSubmit={handleSubmit} className="relative z-10 flex flex-col gap-8">

                  {/* Floating Label Input Group */}
                  <div className="group relative">
                    <input
                      type="text"
                      name="user_name"
                      id="name"
                      required
                      placeholder=" "
                      className="peer w-full border-b border-white/20 bg-transparent py-4 font-sans text-white focus:border-purple-500 focus:outline-none transition-colors"
                    />
                    <label
                      htmlFor="name"
                      className="absolute left-0 top-4 font-sans text-white/50 transition-all peer-focus:-top-4 peer-focus:text-xs peer-focus:text-purple-400 peer-focus:uppercase peer-focus:tracking-widest peer-valid:-top-4 peer-valid:text-xs peer-valid:uppercase peer-valid:tracking-widest"
                    >
                      Your Name
                    </label>
                  </div>

                  <div className="group relative">
                    <input
                      type="email"
                      name="user_email"
                      id="email"
                      required
                      placeholder=" "
                      className="peer w-full border-b border-white/20 bg-transparent py-4 font-sans text-white focus:border-purple-500 focus:outline-none transition-colors"
                    />
                    <label
                      htmlFor="email"
                      className="absolute left-0 top-4 font-sans text-white/50 transition-all peer-focus:-top-4 peer-focus:text-xs peer-focus:text-purple-400 peer-focus:uppercase peer-focus:tracking-widest peer-valid:-top-4 peer-valid:text-xs peer-valid:uppercase peer-valid:tracking-widest"
                    >
                      Your Email
                    </label>
                  </div>

                  <div className="group relative">
                    <textarea
                      name="message"
                      id="message"
                      required
                      rows={4}
                      placeholder=" "
                      className="peer w-full border-b border-white/20 bg-transparent py-4 font-sans text-white focus:border-purple-500 focus:outline-none transition-colors resize-none"
                    />
                    <label
                      htmlFor="message"
                      className="absolute left-0 top-4 font-sans text-white/50 transition-all peer-focus:-top-6 peer-focus:text-xs peer-focus:text-purple-400 peer-focus:uppercase peer-focus:tracking-widest peer-valid:-top-6 peer-valid:text-xs peer-valid:uppercase peer-valid:tracking-widest"
                    >
                      Tell us about your project
                    </label>
                  </div>

                  <MagneticButton
                    type="submit"
                    disabled={status === "loading"}
                    magneticStrength={0.2}
                    className="self-start mt-4 inline-flex items-center justify-center rounded-full bg-white px-10 py-4 text-black font-bold uppercase tracking-widest hover:bg-white/90 disabled:opacity-50 transition-colors"
                  >
                    {status === "loading" ? "Sending..." : "Send Message"}
                  </MagneticButton>

                  {/* Status Messages */}
                  {status === "success" && (
                    <p className="text-green-400 font-sans text-sm animate-pulse mt-2">
                      Your message has been sent successfully. We'll be in touch soon!
                    </p>
                  )}
                  {status === "error" && (
                    <p className="text-red-400 font-sans text-sm animate-pulse mt-2">
                      An error occurred. Please try again or email us directly.
                    </p>
                  )}

                </form>
              </div>

            </div>
          </div>
        </section>

        <Footer />
      </div>
    </main>
  );
}
