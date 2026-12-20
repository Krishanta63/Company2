
"use client";

import { useRef, useState, type FormEvent, type MouseEvent } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";
import {
    ArrowDown,
    ArrowUpRight,
    Check,
    Mail,
    MapPin,
} from "lucide-react";

type FormData = {
    name: string;
    email: string;
    projectType: string;
    message: string;
};

const initialForm: FormData = {
    name: "",
    email: "",
    projectType: "",
    message: "",
};

const projectTypes = [
    "Website Development",
    "Web Application",
    "Mobile Application",
    "UI/UX Design",
    "Branding & Graphic Design",
    "Motion Graphics",
    "Something Else",
];

export default function Contact() {
    const sectionRef = useRef<HTMLElement>(null);
    const submitRef = useRef<HTMLButtonElement>(null);

    const [form, setForm] = useState<FormData>(initialForm);
    const [submitted, setSubmitted] = useState(false);
    const [error, setError] = useState("");

   
useGSAP(
  () => {
    // 1. MAIN HEADING ANIMATION
    gsap.from(".contact-heading-line", {
      yPercent: 110,
      opacity: 0,
      duration: 1.2,
      stagger: 0.2,
      ease: "power4.out",
      scrollTrigger: {
        trigger: ".contact-top",
        start: "top 80%",
        toggleActions: "play reverse play reverse",
      },
    });

    // 2. INTRO TEXT AND SCROLL LINK
    gsap.from(".contact-intro", {
      y: 50,
      opacity: 0,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".contact-intro",
        start: "top 90%",
        toggleActions: "play reverse play reverse",
      },
    });

    // 3. LEFT SIDE CONTACT INFORMATION
    const leftTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: ".contact-details",
        start: "top 80%",
        toggleActions: "play reverse play reverse",
      },
    });

    leftTimeline
      .from(".contact-side-note", {
        x: -45,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
      })
      .from(
        ".contact-info-item",
        {
          y: 30,
          opacity: 0,
          duration: 0.7,
          stagger: 0.15,
          ease: "power3.out",
        },
        "-=0.4"
      )
      .from(
        ".contact-side-footer",
        {
          y: 20,
          opacity: 0,
          duration: 0.6,
        },
        "-=0.3"
      );

    // 4. RIGHT SIDE FORM HEADING
    gsap.from(".contact-form-heading", {
      y: 35,
      opacity: 0,
      duration: 0.8,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".contact-form-wrap",
        start: "top 82%",
        toggleActions: "play reverse play reverse",
      },
    });

    // 5. FORM FIELDS REVEAL ONE BY ONE
    gsap.from(".contact-field", {
      y: 40,
      opacity: 0,
      duration: 0.75,
      stagger: 0.15,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".contact-form",
        start: "top 85%",
        toggleActions: "play reverse play reverse",
      },
    });

    // 6. SUBMIT BUTTON
    gsap.from(".contact-submit-row", {
      y: 35,
      opacity: 0,
      duration: 0.8,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".contact-submit-row",
        start: "top 95%",
        toggleActions: "play reverse play reverse",
      },
    });

    // 7. BOTTOM LINE
    gsap.from(".contact-bottom", {
      y: 30,
      opacity: 0,
      duration: 0.8,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".contact-bottom",
        start: "top 95%",
        toggleActions: "play reverse play reverse",
      },
    });
  },
  {
    scope: sectionRef,
  }
);


    const updateField = (
        field: keyof FormData,
        value: string
    ) => {
        setForm((previous) => ({
            ...previous,
            [field]: value,
        }));

        if (error) setError("");
    };

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setError("");

        if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
            setError("Please complete your name, email and message.");
            return;
        }

        const emailIsValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email);

        if (!emailIsValid) {
            setError("Please enter a valid email address.");
            return;
        }

        if (!form.projectType) {
            setError("Please select a project type.");
            return;
        }

        // Frontend demo only. No email is sent at this stage.
        setSubmitted(true);
    };

    const handleMouseMove = (
        event: MouseEvent<HTMLButtonElement>
    ) => {
        if (window.matchMedia("(hover: none)").matches) return;

        const button = submitRef.current;
        if (!button) return;

        const rect = button.getBoundingClientRect();
        const x = event.clientX - rect.left - rect.width / 2;
        const y = event.clientY - rect.top - rect.height / 2;

        gsap.to(button, {
            x: x * 0.18,
            y: y * 0.18,
            duration: 0.35,
            ease: "power3.out",
        });
    };

    const handleMouseLeave = () => {
        if (!submitRef.current) return;

        gsap.to(submitRef.current, {
            x: 0,
            y: 0,
            duration: 0.6,
            ease: "elastic.out(1, 0.35)",
        });
    };

    return (
        <section
            ref={sectionRef}
            id="contact"
            className="contact-section"
        >
            <div className="contact-inner">
                {/* Section heading */}
                <div className="contact-top">
                    <div className="section-label contact-reveal">
                        <span className="contact-label-dot" />
                        HAVE A PROJECT IN MIND?
                    </div>

                    <div className="contact-heading">
                        <div className="contact-heading-mask">
                            <h2 className="contact-heading-line">
                                LET&apos;S MAKE
                            </h2>
                        </div>

                        <div className="contact-heading-mask contact-heading-second">
                            <h2 className="contact-heading-line">
                                SOMETHING <span>GREAT.</span>
                            </h2>
                        </div>
                    </div>

                    <div className="contact-intro contact-reveal">
                        <p>
                            Have an idea, a challenge, or something exciting
                            you want to build? Let&apos;s turn it into something
                            meaningful.
                        </p>

                        <a href="#contact-form" className="contact-scroll-link">
                            START A CONVERSATION
                            <ArrowDown size={15} />
                        </a>
                    </div>
                </div>

                {/* Contact content */}
                <div className="contact-content">
                    <aside className="contact-details">
                        <div className="contact-side-note">
                            <span className="contact-side-index">01 / GET IN TOUCH</span>
                            <h3>
                                GOOD THINGS
                                <br />
                                START WITH
                                <br />
                                A <span>HELLO.</span>
                            </h3>
                            <p>
                                Tell us what you&apos;re thinking. We&apos;ll bring
                                curiosity, creativity and the right people to
                                make it happen.
                            </p>
                        </div>

                        <div className="contact-info-list contact-reveal">
                            <a
                                href="mailto:hello@KrishantaShrestha.com"
                                className="contact-info-item"
                            >
                                <span className="contact-info-icon">
                                    <Mail size={18} />
                                </span>
                                <span>
                                    <small>EMAIL US</small>
                                    <strong>hello@KrishantaShrestha.com</strong>
                                </span>
                                <ArrowUpRight size={17} className="contact-info-arrow" />
                            </a>

                            <div className="contact-info-item">
                                <span className="contact-info-icon">
                                    <MapPin size={18} />
                                </span>
                                <span>
                                    <small>LOCATION</small>
                                    <strong>Nepal · Working Worldwide</strong>
                                </span>
                            </div>
                        </div>

                        <div className="contact-side-footer contact-reveal">
                            <span>HAVE A GOOD ONE.</span>
                            <span>© {new Date().getFullYear()} — ALL RIGHTS RESERVED</span>
                        </div>
                    </aside>

                    {/* Form */}
                    <div className="contact-form-wrap contact-reveal">
                        <div className="contact-form-heading">
                            <span>02 / TELL US ABOUT IT</span>
                            <span>LET&apos;S TALK <span className="contact-star">✳</span></span>
                        </div>

                        {submitted ? (
                            <div className="contact-success">
                                <div className="contact-success-icon">
                                    <Check size={28} />
                                </div>

                                <span>MESSAGE READY</span>
                                <h3>THAT&apos;S A<br /><em>GREAT START.</em></h3>
                                <p>
                                    Thanks, {form.name.trim()}. Your form has been
                                    completed successfully. Email delivery will be
                                    connected when we integrate the backend.
                                </p>

                                <button
                                    type="button"
                                    className="contact-reset"
                                    onClick={() => {
                                        setForm(initialForm);
                                        setSubmitted(false);
                                        setError("");
                                    }}
                                >
                                    SEND ANOTHER MESSAGE
                                    <ArrowUpRight size={17} />
                                </button>
                            </div>
                        ) : (
                            <form
                                id="contact-form"
                                className="contact-form"
                                onSubmit={handleSubmit}
                                noValidate
                            >
                                <label className="contact-field">
                                    <span>01 — WHAT SHOULD WE CALL YOU?</span>
                                    <input
                                        type="text"
                                        placeholder="Your name"
                                        value={form.name}
                                        onChange={(event) =>
                                            updateField("name", event.target.value)
                                        }
                                        autoComplete="name"
                                    />
                                </label>

                                <label className="contact-field">
                                    <span>02 — WHERE CAN WE REACH YOU?</span>
                                    <input
                                        type="email"
                                        placeholder="Your email address"
                                        value={form.email}
                                        onChange={(event) =>
                                            updateField("email", event.target.value)
                                        }
                                        autoComplete="email"
                                    />
                                </label>

                                <label className="contact-field">
                                    <span>03 — WHAT DO YOU HAVE IN MIND?</span>
                                    <select
                                        value={form.projectType}
                                        onChange={(event) =>
                                            updateField("projectType", event.target.value)
                                        }
                                    >
                                        <option value="" disabled>
                                            Select a project type
                                        </option>
                                        {projectTypes.map((type) => (
                                            <option value={type} key={type}>
                                                {type}
                                            </option>
                                        ))}
                                    </select>
                                </label>

                                <label className="contact-field">
                                    <span>04 — TELL US A LITTLE MORE</span>
                                    <textarea
                                        placeholder="A few words about your project..."
                                        rows={4}
                                        value={form.message}
                                        onChange={(event) =>
                                            updateField("message", event.target.value)
                                        }
                                    />
                                </label>

                                {error && (
                                    <p className="contact-error" role="alert">
                                        {error}
                                    </p>
                                )}

                                <div className="contact-submit-row">
                                    <p>
                                        BY SENDING THIS FORM, YOU AGREE TO
                                        START A CONVERSATION WITH US.
                                    </p>

                                    <button
                                        ref={submitRef}
                                        type="submit"
                                        className="contact-submit"
                                        onMouseMove={handleMouseMove}
                                        onMouseLeave={handleMouseLeave}
                                    >
                                        <span>LET&apos;S TALK</span>
                                        <span className="contact-submit-icon">
                                            <ArrowUpRight size={21} />
                                        </span>
                                    </button>
                                </div>
                            </form>
                        )}
                    </div>
                </div>

                <div className="contact-bottom">
                    <span>HAVE AN IDEA? LET&apos;S MAKE IT REAL.</span>
                    <a href="#home">
                        BACK TO TOP <ArrowUpRight size={15} />
                    </a>
                </div>
            </div>
        </section>
    );
}
