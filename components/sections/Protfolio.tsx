
"use client";

import { useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight } from "lucide-react";
import { Project } from "@/data/projects";
import { TransitionLink } from "@/components/animations/PageTransition";
import { projects } from "@/data/projects";


export default function Portfolio() {
    const sectionRef = useRef<HTMLElement>(null);
    const trackRef = useRef<HTMLDivElement>(null);
    const progressRef = useRef<HTMLDivElement>(null);

    useGSAP(
        () => {
            const section = sectionRef.current;
            const track = trackRef.current;
            const progress = progressRef.current;

            if (!section || !track) return;

            const mm = gsap.matchMedia();

            // DESKTOP: HORIZONTAL PINNED SCROLL
            mm.add("(min-width: 769px)", () => {
                const getDistance = () =>
                    Math.max(0, track.scrollWidth - window.innerWidth);

                const horizontalTween = gsap.to(track, {
                    x: () => -getDistance(),
                    ease: "none",
                    scrollTrigger: {
                        trigger: section,
                        start: "top top",
                        end: () => `+=${getDistance()}`,
                        scrub: 1,
                        pin: true,
                        anticipatePin: 1,
                        invalidateOnRefresh: true,

                        onUpdate: (self) => {
                            if (progress) {
                                gsap.set(progress, {
                                    scaleX: self.progress,
                                });
                            }
                        },
                    },
                });
                // Image parallax
                const cards = gsap.utils.toArray<HTMLElement>(
                    ".project-card"
                );

                cards.forEach((card) => {
                    const image = card.querySelector<HTMLElement>(
                        ".project-image-inner"
                    );

                    if (!image) return;

                    gsap.to(image, {
                        xPercent: 12,
                        ease: "none",
                        scrollTrigger: {
                            trigger: card,
                            containerAnimation: horizontalTween,
                            start: "left right",
                            end: "right left",
                            scrub: true,
                        },
                    });
                });


                return () => {
                    horizontalTween.scrollTrigger?.kill();
                    horizontalTween.kill();
                };
            });

            // MOBILE: VERTICAL REVEALS
            mm.add("(max-width: 768px)", () => {
                const cards = gsap.utils.toArray<HTMLElement>(
                    ".project-card"
                );

                cards.forEach((card) => {
                    gsap.from(card, {
                        y: 60,
                        opacity: 0,
                        duration: 0.8,
                        ease: "power3.out",
                        scrollTrigger: {
                            trigger: card,
                            start: "top 85%",
                            toggleActions: "play none none reverse",
                        },
                    });
                });
            });

            return () => mm.revert();
        },
        { scope: sectionRef }
    );

    return (
        <section
            ref={sectionRef}
            id="work"
            className="portfolio-section relative bg-[#111111] text-[#F5F5F5]"
        >
            {/* SECTION HEADER */}
            <div className="portfolio-header container-main flex flex-col md:flex-row md:items-end justify-between gap-8 pt-28 md:pt-24 pb-12">

                <div>
                    <div className="flex items-center gap-3 mb-7">
                        <span className="w-2 h-2 rounded-full bg-[#E62929]" />

                        <p className="section-label">
                            03 / SELECTED WORK
                        </p>
                    </div>

                    <h2 className="text-[clamp(3.5rem,9vw,8rem)] leading-[0.85] font-extrabold tracking-[-0.085em]">
                        SELECTED
                        <br />
                        <span className="text-[#E62929]">
                            WORKS.
                        </span>
                    </h2>
                </div>

                <div className="max-w-xs">
                    <p className="text-sm leading-7 text-[#999999]">
                        A collection of digital ideas, creative experiments
                        and experiences built through design and technology.
                    </p>

                    <p className="section-label mt-5">
                        06 / PROJECT CONCEPTS
                    </p>
                </div>

            </div>

            {/* DESKTOP HORIZONTAL TRACK / MOBILE VERTICAL LIST */}
            <div
                ref={trackRef}
                className="portfolio-track flex flex-col md:flex-row"
            >

                {projects.map((project) => (
                    <article
                        key={project.number}
                        className="project-card shrink-0"
                    >

                        {/* IMAGE */}

                        <TransitionLink
                            href={`/work/${project.slug}`}
                            label={project.title}
                            className="project-image group relative block overflow-hidden"
                        >
                            <div
                                className="project-image-inner absolute inset-0 bg-cover bg-center"
                                style={{
                                    backgroundImage: `url("${project.image}")`,
                                }}
                            />

                            <div className="absolute inset-0 bg-black/10 transition-colors duration-500 group-hover:bg-black/0" />

                            <div className="absolute top-5 left-5 flex items-center gap-3">
                                <span className="project-image-number text-xs font-medium">
                                    {project.number}
                                </span>

                                <span className="text-[9px] uppercase tracking-[0.2em]">
                                    CREATIVE PROJECT
                                </span>
                            </div>

                            <div className="absolute bottom-5 right-5 w-12 h-12 rounded-full bg-[#E62929] text-[#080808] flex items-center justify-center transition-transform duration-500 group-hover:rotate-45">
                                <ArrowUpRight size={22} />
                            </div>
                        </TransitionLink>


                        {/* PROJECT DETAILS */}
                        <div className="project-info pt-6">

                            <div className="flex justify-between items-center gap-4">
                                <p className="text-[9px] uppercase tracking-[0.17em] text-[#E62929]">
                                    {project.category}
                                </p>

                                <span className="text-[10px] text-[#999999]">
                                    {project.year}
                                </span>
                            </div>

                            <h3 className="text-2xl md:text-3xl font-bold tracking-[-0.06em] mt-4">
                                {project.title}
                            </h3>

                            <p className="text-sm leading-7 text-[#999999] mt-3 max-w-sm">
                                {project.description}
                            </p>

                        </div>

                    </article>
                ))}

                {/* FINAL CARD */}
                <div className="portfolio-end-card shrink-0 flex flex-col justify-center items-start bg-[#E62929] text-[#080808]">

                    <span className="text-xs uppercase tracking-[0.2em]">
                        HAVE AN IDEA?
                    </span>

                    <h3 className="text-[clamp(3rem,6vw,6rem)] font-extrabold tracking-[-0.09em] leading-[0.9] mt-8">
                        {`LET'S`}
                        <br />
                        CREATE
                        <br />
                        NEXT.
                    </h3>

                    <a
                        href="#contact"
                        className="mt-12 flex items-center gap-5 border-b border-[#080808]/40 pb-4 text-xs uppercase tracking-[0.15em] group"
                    >
                        Start a project

                        <ArrowUpRight
                            size={20}
                            className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                        />
                    </a>

                </div>

            </div>

            {/* FOOTER / PROGRESS */}
            <div className="portfolio-footer container-main py-8">

                <div className="portfolio-progress h-[2px] bg-white/10 overflow-hidden">
                    <div
                        ref={progressRef}
                        className="h-full w-full bg-[#E62929] origin-left scale-x-0"
                    />
                </div>

                <div className="flex justify-between items-center mt-5">
                    <p className="section-label">
                        A FEW IDEAS OF WHAT WE CAN CREATE
                    </p>

                    <p className="section-label hidden md:block">
                        SCROLL TO EXPLORE →
                    </p>

                    <p className="section-label md:hidden">
                        06 PROJECTS
                    </p>
                </div>

            </div>

        </section>
    );
}
