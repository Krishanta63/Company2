
"use client";
import { gsap } from "@/lib/gsap";
import { useGSAP } from "@gsap/react";
import Link from "next/link";
import CustomCursor from "@/components/ui/CustomCursor";
import { useRef, useState } from "react";
import PreLoader from "@/components/layout/PreLoader";
import Navbar from "@/components/layout/Navbar";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import Portfolio from "@/components/sections/Protfolio";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/layout/Footer";
import MagneticButton from "@/components/ui/MagneticButton";
import { ArrowUpRight } from "lucide-react";
import HeroVisual from "@/components/sections/HeroVisual";
import Team from "@/components/sections/Team";
export default function Home() {
  const container = useRef<HTMLDivElement>(null);
  const [isLoading, setIsLoading] = useState(true);

  useGSAP(
    () => {
      const intro = gsap.timeline({
        defaults: {
          ease: "power4.out",
        },
      });

      intro
        .from(".nav-item", {
          y: -25,
          opacity: 0,
          duration: 1,
          stagger: 0.12,
        })
        .from(
          ".hero-line-inner",
          {
            yPercent: 110,
            rotate: 5,
            duration: 1.3,
            stagger: 0.15,
          },
          "-=0.5"
        )
        .from(
          ".hero-description, .hero-actions",
          {
            y: 30,
            opacity: 0,
            duration: 0.9,
            stagger: 0.2,
          },
          "-=0.7"
        )
        .from(
          ".hero-identity",
          {
            scale: 0.7,
            opacity: 0,
            duration: 1.4,
            ease: "power3.out",
          },
          "-=1"
        )
        .from(
          ".hero-bottom",
          {
            y: 20,
            opacity: 0,
            duration: 0.8,
          },
          "-=0.5"
        );

      // Floating visual animation
      // Creative workspace floating animations
      gsap.to(".hero-browser", {
        y: -15,
        rotate: -2,
        duration: 3.5,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
      });

      gsap.to(".hero-phone", {
        y: 18,
        rotate: 5,
        duration: 4,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
      });

      gsap.to(".hero-design-card", {
        y: -12,
        rotate: 8,
        duration: 3,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
      });

      gsap.to(".hero-orbit", {
        rotate: 360,
        duration: 20,
        ease: "none",
        repeat: -1,
      });

    },
    { scope: container }
  );

  return (
    <main ref={container} className="min-h-screen overflow-hidden">
      {isLoading && (
        <PreLoader onComplete={() => setIsLoading(false)} />
      )}
      <CustomCursor />

      {/* BACKGROUND */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="hero-grid absolute inset-0 opacity-60" />
      </div>

      {/* NAVIGATION */}
      <Navbar />



      <section
        id="home"
        className="relative min-h-[calc(100svh-90px)] flex flex-col justify-center overflow-hidden"
      >
        <div className="container-main relative z-10 grid grid-cols-1 lg:grid-cols-[1.35fr_0.65fr] items-center gap-6 pt-12 pb-16 md:pt-16">

          {/* LEFT CONTENT */}
          <div className="relative z-10 min-w-0">

            <div className="section-label mb-8 flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              INDEPENDENT DIGITAL CREATIVE STUDIO
            </div>

            <h1 className="hero-title font-black uppercase leading-[0.88] tracking-[-0.07em]">
              {/* First line */}
              <span className="flex items-center gap-3 whitespace-nowrap">
                <span className="text-white">THINK</span>
                <span className="text-[#E62929]">DIFFERENT.</span>
              </span>

              {/* Second line */}
              <span className="mt-2 flex items-center whitespace-nowrap">
                <span className="text-outline">BUILD</span>
                <span className="ml-3 text-white">BETTER.</span>
              </span>
            </h1>

            <div className="mt-10">

              <p className="hero-description text-sm md:text-base">
                We transform ambitious ideas into powerful digital experiences.
                From websites and applications to branding and motion —
                we create things that move businesses forward.
              </p>

              {/* BUTTONS UNDER DESCRIPTION */}
              <div className="hero-actions flex flex-wrap items-center gap-5 mt-8">

                <MagneticButton href="#work" className="button-primary">
                  EXPLORE OUR WORK
                  <span>
                    <ArrowUpRight
                      size={18}
                      className="transition-transform duration-300 group-hover:rotate-45"
                    />
                  </span>
                </MagneticButton>

                <a
                  href="#about"
                  className="text-xs uppercase tracking-widest text-[#999999] hover:text-white transition-colors"
                >
                  Discover our studio ↓
                </a>

              </div>
            </div>
          </div>

          {/* RIGHT VISUAL */}
          <div className="relative z-0 hidden lg:flex items-center justify-center min-w-0">
            <HeroVisual />
          </div>

        </div>

        {/* BOTTOM INFORMATION */}
        <div className="hero-bottom container-main relative z-10 mt-auto pb-8">

          <div className="border-t border-white/10 pt-5 flex flex-col md:flex-row justify-between gap-4 text-[10px] uppercase tracking-[0.2em] text-[#999999]">

            <span>DESIGN × TECHNOLOGY × CREATIVITY</span>
            <span>SCROLL TO EXPLORE ↓</span>
            <span>AVAILABLE FOR PROJECTS ↗</span>

          </div>

        </div>
      </section>

      <About />
      <Services />
      <Portfolio />
      <Team />
      <Contact />
      <Footer />

    </main>
  );
}
