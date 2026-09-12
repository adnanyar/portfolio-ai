"use client";

import Image from "next/image";
import { useState } from "react";
import Link from "next/link";

const PORTRAIT =
    "https://ik.imagekit.io/avonpbsnr/adnan%20portfolio/image.png_2K_202609060227.jpeg";

const FAQS = [
    {
        question:
            "Can you really handle the whole project yourself — design to deployment?",
        answer:
            "Yes. Frontend, backend, database, and deployment — all handled by one person. No hand-offs between specialists, no lost context along the way.",
    },
    {
        question: "How do I know the work will actually get delivered?",
        answer:
            "I've shipped 30+ projects across web apps, SaaS, CRMs, and AI-driven products. You get direct access and regular updates throughout — not silence until the deadline.",
    },
    {
        question: "What if I don't have a clear plan yet?",
        answer:
            "That's normal. We start with a short call to turn the idea into a clear scope before any work begins.",
    },
    {
        question: "How fast do you respond once we're working together?",
        answer:
            "Under 24 hours, always. No waiting days through an account manager to get an answer.",
    },
    {
        question: "Is this a one-time build or can you support it after launch?",
        answer:
            "Whichever fits — a one-off project or ongoing support afterward. You decide based on what the work actually needs.",
    },
    {
        question: "Will I own the code and be able to maintain it later?",
        answer:
            "Yes — full ownership, clean and documented, easy for you or another developer to pick up later.",
    },
    {
        question: "What do you need from me to get started?",
        answer:
            "Just a clear idea of what you're trying to build. I'll help shape the rest on our first call.",
    },
];

export default function Faq() {
    const [openIndex, setOpenIndex] = useState(0);

    return (
        <section
            id="faq"
            className="relative bg-background px-6 py-20 md:px-[2.5vw] md:py-[6vw]"
        >
            <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between md:gap-[2vw]">
                <small className="flex items-center gap-2 font-sans font-semibold text-text md:gap-[0.45vw]">
                    <span
                        className="size-2 shrink-0 bg-primary md:size-[0.45vw]"
                        aria-hidden="true"
                    />
                    FAQs
                </small>

                <div className="md:text-right">
                    <small className="flex items-center gap-2 font-mono text-primary md:justify-end md:gap-[0.5vw]">
                        <span
                            className="size-1.5 shrink-0 rounded-full bg-primary shadow-[0_0_8px_var(--primary)] md:size-[0.35vw] md:shadow-[0_0_0.4vw_var(--primary)]"
                            aria-hidden="true"
                        />
                        Available for work
                    </small>
                    <p className="mt-1 font-semibold text-text md:mt-[0.3vw]">
                        Straight answers, no filler.
                    </p>
                </div>
            </div>

            <h2 className="font-display font-bold uppercase leading-[1.05]">
                <span className="block text-muted">What</span>
                <span className="block pl-4 text-muted md:pl-[2vw]">
                    you should know
                </span>
                <span className="block pl-8 text-primary md:pl-[4vw]">
                    before we start
                </span>
            </h2>

            <div className="mt-12 grid grid-cols-1 items-start gap-12 md:mt-[3.5vw] md:grid-cols-[2fr_3fr] md:gap-[4vw]">
                <div>

                    <div>
                        <div className="relative size-20 overflow-hidden md:size-[5.5vw]">
                            <Image
                                src={PORTRAIT}
                                alt="Adnan Yar"
                                fill
                                sizes="(max-width: 787px) 80px, 6vw"
                                className="object-cover"
                            />
                        </div>
                        <p className="mt-5 block text-muted uppercase font-display md:text-[1.4vw]!">
                            Got questions?
                        </p>
                        <p className="mt-1 font-display font-semibold uppercase text-text md:mt-[0.3vw] md:text-[1.4vw]!">
                            Ask away.
                        </p>
                        <p className="mt-3 max-w-sm text-muted md:mt-[0.7vw] md:max-w-[22vw]">
                            Here are answers to the most common questions about working with
                            me.
                        </p>
                    </div>
                </div>

                <ul className="flex flex-col gap-3 md:gap-[0.55vw]">
                    {FAQS.map((item, index) => {
                        const isOpen = openIndex === index;
                        const panelId = `faq-panel-${index}`;

                        return (
                            <li
                                key={item.question}
                                className="rounded-lg bg-card px-5 py-4 md:rounded-[0.4vw] md:px-[1.4vw] md:py-[1.1vw]"
                            >
                                <button
                                    type="button"
                                    aria-expanded={isOpen}
                                    aria-controls={panelId}
                                    onClick={() =>
                                        setOpenIndex((current) => (current === index ? -1 : index))
                                    }
                                    className="flex w-full items-start justify-between gap-4 text-left md:gap-[1vw]"
                                >
                                    <span
                                        data-active={isOpen ? "true" : undefined}
                                        className="text-wipe w-fit font-semibold text-text md:text-[1.1vw]!"
                                    >
                                        {item.question}
                                    </span>
                                    <span
                                        className={`shrink-0 font-display leading-none text-primary transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}
                                        aria-hidden="true"
                                    >
                                        +
                                    </span>
                                </button>
                                <div
                                    id={panelId}
                                    role="region"
                                    aria-hidden={!isOpen}
                                    className={`grid transition-[grid-template-rows] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                                        }`}
                                >
                                    <div className="overflow-hidden">
                                        <p className="mt-3 pr-8 text-muted md:mt-[0.7vw] md:pr-[2vw]">
                                            {item.answer}
                                        </p>
                                    </div>
                                </div>
                            </li>
                        );
                    })}
                </ul>
            </div>

            <div className="mt-20 flex flex-col gap-10 md:mt-[6vw] md:flex-row md:items-center md:justify-between md:gap-[4vw]">
                <div>
                    <small className="font-sans tracking-[0.08em] text-muted uppercase">
                        STILL HAVE QUESTIONS?
                    </small>
                    <h3 className="mt-4 font-display font-semibold leading-[1.15] text-text md:mt-[1vw] md:max-w-[35vw] md:text-[1.5vw]!">
                        If anything is unclear, we can walk through it together and figure out what makes sense for your project.
                    </h3>
                    <Link
                        href="/#contact"
                        className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-primary px-6 py-3 font-sans font-semibold text-background md:mt-[2vw] md:gap-[0.55vw] md:px-[1.6vw] md:py-[0.7vw]"
                    >
                        Book a call
                        <span aria-hidden="true">→</span>
                    </Link>
                </div>

                <div className="flex items-center gap-4 md:max-w-[22vw] md:gap-[1vw]">
                    <Image
                        src="/dp.svg"
                        alt="Adnan Yar"
                        width={74}
                        height={74}
                        className="size-16 shrink-0 rounded-full md:size-[4.2vw]"
                    />
                    <div>
                        <p className="font-display font-semibold text-text">Adnan Yar</p>
                        <p className="mt-1 text-muted md:mt-[0.25vw]">
                            You work directly with me from the first call to launch.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
