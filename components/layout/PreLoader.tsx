
"use client";

import { useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useGSAP } from "@gsap/react";

interface PreloaderProps {
  onComplete: () => void;
}

export default function Preloader({ onComplete }: PreloaderProps) {
  const container = useRef<HTMLDivElement>(null);
  const counter = useRef<HTMLSpanElement>(null);
  const progress = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const counterValue = { value: 0 };

      const tl = gsap.timeline({
        defaults: {
          ease: "power3.out",
        },
        onComplete,
      });

      // Initial states
      gsap.set(".preloader-logo", {
        y: 40,
        opacity: 0,
      });

      gsap.set(".preloader-caption", {
        y: 15,
        opacity: 0,
      });

      gsap.set(progress.current, {
        scaleX: 0,
        transformOrigin: "left center",
      });

      // Logo entrance
      tl.to(".preloader-logo", {
        y: 0,
        opacity: 1,
        duration: 0.8,
      });

      // Caption entrance
      tl.to(
        ".preloader-caption",
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
        },
        "-=0.3"
      );

      // Percentage counter
      tl.to(
        counterValue,
        {
          value: 100,
          duration: 2,
          ease: "power2.inOut",
          onUpdate: () => {
            if (counter.current) {
              counter.current.textContent = `${Math.round(
                counterValue.value
              )}`;
            }
          },
        },
        "-=0.1"
      );

      // Progress line
      tl.to(
        progress.current,
        {
          scaleX: 1,
          duration: 2,
          ease: "power2.inOut",
        },
        "<"
      );

      // Small pause before exit
      tl.to({}, { duration: 0.3 });

      // Curtain reveal
      tl.to(container.current, {
        yPercent: -100,
        duration: 1.1,
        ease: "power4.inOut",
      });
    },
    {
      scope: container,
    }
  );

  return (
    <div
      ref={container}
      className="preloader fixed inset-0 z-[10000] flex items-center justify-center"
      aria-label="Loading website"
      role="status"
    >
      <div className="w-full max-w-md px-8">

        {/* LOGO */}
        <div className="preloader-logo text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tighter">
            STUDIO<span className="text-accent">.</span>
          </h1>
        </div>

        {/* CAPTION */}
        <div className="preloader-caption mt-3 text-center">
          <p className="text-[9px] uppercase tracking-[0.35em] text-[#999999]">
            Creative Technology Studio
          </p>
        </div>

        {/* PROGRESS */}
        <div className="mt-16">

          <div className="h-[2px] w-full bg-white/10 overflow-hidden">
            <div
              ref={progress}
              className="h-full w-full bg-[#E62929]"
            />
          </div>

          <div className="mt-4 flex items-end justify-between">

            <div>
              <p className="text-[9px] uppercase tracking-[0.2em] text-[#999999]">
                Building experiences
              </p>
            </div>

            <div className="flex items-start text-[#E62929]">
              <span
                ref={counter}
                className="text-4xl font-bold tracking-tighter tabular-nums"
              >
                0
              </span>
              <span className="text-sm mt-1 ml-1">%</span>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
