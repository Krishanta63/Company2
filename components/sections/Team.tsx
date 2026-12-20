
"use client";

import { useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight } from "lucide-react";

const teamMembers = [
  {
    number: "01",
    name: "Biswash Mainali",
    role: "BACKEND DEVELOPER",
    specialty: "MERN STACK DEVELOPER",
    image: "/images/team/biswashh.jpeg",
  },
  {
    number: "02",
    name: "Kiran Timinalsa",
    role: "GRAPHIC DESIGNER",
    specialty: "MOTION GRAPHICS",
    image: "/images/team/kiran.jpeg",
  },
  {
    number: "03",
    name: "Abhishek Lamichhane",
    role: "GRAPHIC DESIGNER",
    specialty: "VIDEO EDITOR",
    image: "/images/team/ab.jpeg",
  },
  {
    number: "04",
    name: "Ajay Gupta",
    role: "PROJECT MANAGER",
    specialty: "GRAPHIC DESIGNER",
    image: "/images/team/ajay.jpeg",
  },
  {
    number: "05",
    name: "Krishanta Shrestha",
    role: "FRONTEND DEVELOPER",
    specialty: "UI / UX DESIGNER",
    image: "/images/team/krishanta.jpeg",
  },
];

export default function Team() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const cards = gsap.utils.toArray<HTMLElement>(".team-card");

      gsap.from(".team-heading", {
        y: 70,
        opacity: 0,
        duration: 1,
        ease: "power4.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
      });

      gsap.from(cards, {
        y: 70,
        opacity: 0,
        stagger: 0.15,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".team-grid",
          start: "top 80%",
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="team"
      className="team-section bg-[#101010] text-white py-28 md:py-36"
    >
      <div className="container-main">

        {/* HEADER */}
        <div className="team-heading mb-16 md:mb-24">

          <div className="flex items-center gap-3 mb-8">
            <span className="w-2 h-2 rounded-full bg-[#E62929]" />
            <span className="section-label">
              05 / THE PEOPLE BEHIND THE WORK
            </span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">

            <h2 className="text-[clamp(3.5rem,8vw,8rem)] font-extrabold leading-[0.88] tracking-[-0.085em] uppercase">
              MEET THE
              <br />
              <span className="text-[#E62929]">CREATORS.</span>
            </h2>

            <p className="max-w-sm text-sm leading-8 text-[#999999]">
              Different minds, different skills, one shared vision.
              Meet the people transforming ideas into meaningful
              digital experiences.
            </p>

          </div>
        </div>

        {/* TEAM GRID */}
        <div className="team-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-14">

          {teamMembers.map((member) => (
            <article
              key={member.number}
              className="team-card group"
            >

              {/* IMAGE */}
              <div className="relative aspect-[4/5] overflow-hidden bg-[#1b1b1b]">

                <img
                  src={member.image}
                  alt={member.name}
                  className="h-full w-full object-cover grayscale transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0"
                />

                {/* Image number */}
                <span className="absolute top-5 left-5 text-xs tracking-widest text-white/70">
                  / {member.number}
                </span>

                {/* Hover accent */}
                <div className="absolute bottom-0 left-0 h-1 w-0 bg-[#E62929] transition-all duration-500 group-hover:w-full" />

                <div className="absolute bottom-5 right-5 grid h-11 w-11 place-items-center rounded-full bg-[#E62929] text-white opacity-0 transition-all duration-300 group-hover:opacity-100">
                  <ArrowUpRight size={19} />
                </div>

              </div>

              {/* INFORMATION */}
              <div className="pt-6">

                <p className="mb-3 text-[9px] font-semibold tracking-[0.2em] text-[#E62929]">
                  {member.role}
                </p>

                <h3 className="text-2xl md:text-3xl font-bold tracking-tight">
                  {member.name}
                </h3>

                <div className="mt-4 flex items-center justify-between border-t border-white/15 pt-4">

                  <span className="text-[10px] tracking-[0.15em] text-[#888888]">
                    {member.specialty}
                  </span>

                  <span className="text-xs text-[#E62929]">
                    {member.number}
                  </span>

                </div>

              </div>

            </article>
          ))}

        </div>

        {/* BOTTOM MESSAGE */}
        <div className="mt-24 border-t border-white/15 pt-8 flex flex-col md:flex-row justify-between gap-5">

          <p className="text-xs tracking-[0.15em] text-[#888888]">
            FIVE MINDS. ONE CREATIVE VISION.
          </p>

          <p className="text-xs tracking-[0.15em] text-white">
            {`BUILT TO CREATE WHAT'S NEXT. `}<span className="text-[#E62929]">↗</span>
          </p>

        </div>

      </div>
    </section>
  );
}
