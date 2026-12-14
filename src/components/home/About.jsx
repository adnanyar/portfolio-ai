export default function About() {
    return (
        <section
            id="about"
            className="relative bg-background px-3 py-20 md:px-[2.5vw] md:py-[6vw]"
        >
            <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between md:gap-[2vw]">
                <small className="flex items-center gap-2 font-sans font-semibold text-text md:gap-[0.45vw]">
                    <span
                        className="size-2 shrink-0 bg-primary md:size-[0.45vw]"
                        aria-hidden="true"
                    />
                    About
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
                        The person behind the pixels.
                    </p>
                </div>
            </div>

            <div className="mt-12 md:mt-[3.5vw] md:max-w-[48vw]">
                <h2 className="font-display font-bold uppercase leading-[1.05]">
                    <span className="block text-text">Hey, I am</span>
                    <span className="block text-primary">
                        Aiza Shafqat
                        <span className="hero-accent-square" aria-hidden="true" />
                    </span>
                </h2>

                <div className="mt-8 space-y-4 leading-relaxed text-text md:mt-[2vw] md:space-y-[1.1vw]">
                    <p>
                        I&apos;m a Frontend Developer with hands-on experience building
                        responsive, accessible web applications in React, Next.js,
                        JavaScript, HTML5, and CSS3 — backed by a strong UI/UX background
                        in Figma and design systems.
                    </p>
                    <p>
                        I translate wireframes and high-fidelity prototypes into clean,
                        reusable components, integrate REST APIs, and optimize client-side
                        performance. From ChatterLabHub CRM to AI product UI, I combine
                        Computer Science fundamentals with end-to-end product thinking.
                    </p>
                    <p>
                        I collaborate closely with engineering and design teams to ship
                        intuitive, user-centered web products — and keep iterating until
                        the interface feels right.
                    </p>
                </div>

                <p className="mt-6 font-mono text-primary md:mt-[1.6vw]">
                    // React · Next.js · Figma · accessible UI
                </p>

                <a
                    href="/Aiza_Shafqat_Resume.pdf"
                    download="Aiza_Shafqat_Resume.pdf"
                    className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-primary px-6 py-3 font-sans font-semibold text-background md:mt-[2vw] md:gap-[0.55vw] md:px-[1.6vw] md:py-[0.7vw]"
                >
                    Download My Resume
                    <span aria-hidden="true">→</span>
                </a>
            </div>
        </section>
    );
}
