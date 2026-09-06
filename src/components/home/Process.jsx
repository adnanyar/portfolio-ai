"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { A11y, Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

const IMAGE_BASE = "https://ik.imagekit.io/avonpbsnr/adnan%20portfolio";

const STEPS = [
    {
        title: "Discovery",
        number: "01",
        description: "Understanding the problem comes first.",
        timeframe: "3 - 5 days",
        image: `${IMAGE_BASE}/Magnifying_glass_floating_on_bac__202608292118.png`,
        points: [
            "I define the goal",
            "I clarify the scope",
            "I agree on priorities with you",
        ],
    },
    {
        title: "Plan",
        number: "02",
        description: "A clear roadmap before any code is written.",
        timeframe: "1 - 2 days",
        image: `${IMAGE_BASE}/Charcoal_compass_floating_on_bac__202608292336.png`,
        points: [
            "I choose the tech stack",
            "I set milestones",
            "I agree on a timeline with you",
        ],
    },
    {
        title: "Design",
        number: "03",
        description: "What gets designed is what gets built.",
        timeframe: "2 - 4 days",
        image: `${IMAGE_BASE}/Pen_resting_on_ruler_2K_202608292336.png`,
        points: [
            "I sketch the UI",
            "I match it to your brand",
            "I refine it with your feedback",
        ],
    },
    {
        title: "Build",
        number: "04",
        description: "Turning the design into a real, working product.",
        timeframe: "2 - 4 days",
        image: `${IMAGE_BASE}/Stack_of_building_blocks_floating_202608292336.png`,
        points: [
            "I build exactly what was designed",
            "I test at every step",
            "You get regular updates",
        ],
    },
    {
        title: "Launch/Support",
        number: "05",
        description: "Live, tested, and ready for real users.",
        timeframe: "2 - 4 days",
        image: `${IMAGE_BASE}/Paper_rocket_launching_2K_202608292336.png`,
        points: [
            "I deploy to production",
            "I test under real conditions",
            "I stay around for fixes after launch",
        ],
    },
];

export default function Process() {
    const prevRef = useRef(null);
    const nextRef = useRef(null);
    const swiperRef = useRef(null);

    useEffect(() => {
        const swiper = swiperRef.current;
        if (!swiper?.navigation) return;

        swiper.params.navigation.prevEl = prevRef.current;
        swiper.params.navigation.nextEl = nextRef.current;
        swiper.navigation.init();
        swiper.navigation.update();
    }, []);

    return (
        <section id="process" className="relative bg-background px-6 py-20 md:px-[2.5vw] md:py-[6vw]">
            <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between md:gap-[2vw]">
                <small className="flex items-center gap-2 font-sans font-semibold text-text md:gap-[0.45vw]">
                    <span
                        className="size-2 shrink-0 bg-primary md:size-[0.45vw]"
                        aria-hidden="true"
                    />
                    Process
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
                        One developer, every layer.
                    </p>
                </div>
            </div>

            <h2 className="mt-12 font-display font-bold uppercase leading-[1.05] md:mt-[3.5vw]">
                <span className="block text-muted">Before any code</span>
                <span className="block pl-4 text-muted md:pl-[4vw]">gets written,</span>
                <span className="block pl-8 text-primary md:pl-[8vw]">
                    I start with the
                </span>
                <span className="block pl-4 text-text md:pl-[4vw]">
                    right questions
                </span>
            </h2>

            <div className="mt-12 md:mt-[4vw] md:px-[8vw]">
                <Swiper
                    className="process-swiper"
                    modules={[A11y, Navigation]}
                    slidesPerView={1}
                    spaceBetween={24}
                    grabCursor
                    watchOverflow
                    breakpoints={{
                        768: {
                            slidesPerView: 3,
                            spaceBetween: 32,
                        },
                    }}
                    navigation={{
                        prevEl: prevRef.current,
                        nextEl: nextRef.current,
                    }}
                    onSwiper={(swiper) => {
                        swiperRef.current = swiper;
                    }}
                >
                    {STEPS.map((step) => (
                        <SwiperSlide key={step.number}>
                            <div className="card h-full bg-card p-6 md:p-[1.2vw] rounded-lg md:rounded-[0.4vw]">
                                <div className="flex items-center gap-2 justify-between">
                                    <h5 className="font-display font-medium">{step.title}</h5>
                                    <span className="text-primary font-semibold font-display">
                                        /{step.number}
                                    </span>
                                </div>
                                <div className="h-1 w-[4vw] bg-primary rounded-full mb-2 md:mb-[0.6vw]"></div>
                                <p>{step.description}</p>
                                <p className="mb-2 md:mb-[1.5vw]">
                                    <span className="text-muted">Timeframe</span> {step.timeframe}
                                </p>

                                <div className="relative flex justify-center aspect-square overflow-hidden md:aspect-auto">
                                    <Image
                                        src={step.image}
                                        alt={step.title}
                                        width={100}
                                        height={100}
                                        className="object-cover w-1/2"
                                    />
                                </div>

                                <ul className="mt-4 md:mt-[1.5vw] space-y-2 md:space-y-[0.2vw]">
                                    {step.points.map((point) => (
                                        <li key={point} className="flex items-center gap-2">
                                            <span className="h-1 w-4 shrink-0 bg-primary md:h-[0.2vw] md:w-[1vw] rounded-full"></span>
                                            {point}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>

                <div className="mt-6 flex items-center justify-end gap-4 md:mt-[1.5vw] md:gap-[1vw]">
                    <button
                        ref={prevRef}
                        type="button"
                        className="text-wipe w-fit cursor-pointer font-display font-medium [&.swiper-button-disabled]:pointer-events-none [&.swiper-button-disabled]:opacity-40"
                    >
                        Prev
                    </button>
                    <button
                        ref={nextRef}
                        type="button"
                        className="text-wipe w-fit cursor-pointer font-display font-medium [&.swiper-button-disabled]:pointer-events-none [&.swiper-button-disabled]:opacity-40"
                    >
                        Next
                    </button>
                </div>
            </div>

            <div className="mt-20 flex flex-col gap-10 md:mt-[6vw] md:flex-row md:items-center md:justify-between md:gap-[4vw]">
                <div>
                    <small className="font-sans tracking-[0.08em] text-muted uppercase">
                        No sales pitch. Just a conversation.
                    </small>
                    <h3 className="mt-4 font-display font-semibold leading-[1.15] text-text md:mt-[1vw] md:max-w-[35vw] md:text-[2vw]!">
                        Every project starts with a free call. No commitment, no pressure.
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
