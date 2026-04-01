"use client";

import { useEffect } from "react";
import ScrollCanvas from "@/components/ScrollCanvas";
import Particles from "@/components/Particles";
import { Playfair_Display } from "next/font/google";

const playfair = Playfair_Display({ subsets: ["latin"] });

export default function Home() {
  // Intersection Observer for fade-in and slide-up animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("opacity-100");
            entry.target.classList.add("translate-y-0");
            entry.target.classList.remove("opacity-0");
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = document.querySelectorAll(".animate-on-scroll");
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <main className="relative w-full">
      <ScrollCanvas />
      <Particles />

      {/* Spacer forcing user to scroll 4000px down to fully finish the building animation */}
      <div className="w-full pointer-events-none" style={{ height: "4000px" }} />

      {/* Actual content follows once they continue scrolling downwards */}
      <div className="relative z-10 w-full flex flex-col items-center px-6 pb-32">
        {/* HERO SECTION */}
        <section className="min-h-screen flex items-center justify-center pt-20">
          <div className="text-center relative">
            <div className="absolute inset-0 bg-primary-gold/10 blur-[100px] rounded-full -z-10" />
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-400">
              <span className="animate-on-scroll opacity-0 translate-y-8 transition-all duration-1000 inline-block">Build.</span>{" "}
              <span className="animate-on-scroll opacity-0 translate-y-8 transition-all duration-1000 delay-300 inline-block">Design.</span>{" "}
              <span className="animate-on-scroll opacity-0 translate-y-8 transition-all duration-1000 delay-[600ms] inline-block">Deliver.</span>
            </h1>
          </div>
        </section>

        {/* STORY SECTION */}
        <section className={`min-h-screen w-full max-w-5xl flex items-center justify-center py-24 ${playfair.className}`}>
          <div className="text-center relative animate-on-scroll opacity-0 translate-y-12 transition-all duration-[1200ms] ease-out">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary-gold/15 rounded-full blur-[120px] -z-10 animate-pulse-glow" />
            <h2 className="text-4xl md:text-6xl font-black mb-8 tracking-tight leading-tight uppercase"
              style={{
                color: '#FFFFFF',
                textShadow: '2px 2px 20px rgba(0,0,0,0.9), 0px 0px 40px rgba(0,0,0,1)'
              }}>
              Built on Trust
            </h2>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed font-bold tracking-wide"
              style={{
                color: '#F5F5F5',
                textShadow: '1px 1px 15px rgba(0,0,0,0.95), 0px 0px 30px rgba(0,0,0,1)'
              }}>
              Every project is crafted with precision, delivering world-class construction and real estate solutions without compromise.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
