import Image from "next/image";

const PORTRAIT =
    "https://ik.imagekit.io/avonpbsnr/adnan%20portfolio/image.png_2K_202609060227.jpeg";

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
                        The person behind the code.
                    </p>
                </div>
            </div>

            <div className="mt-12 grid grid-cols-1 items-start gap-10 md:mt-[3.5vw] md:grid-cols-2 md:gap-[4vw]">
                <div>
                    <h2 className="font-display font-bold uppercase leading-[1.05]">
                        <span className="block text-text">Hey, I am</span>
                        <span className="block text-primary">
                            Adnan Yar
                            <span className="hero-accent-square" aria-hidden="true" />
                        </span>
                    </h2>

                    <div className="mt-8 space-y-4 leading-relaxed text-text md:mt-[2vw] md:max-w-[40vw] md:space-y-[1.1vw]">
                        <p>
                            I&apos;m a full-stack developer &amp; Software Engineer with 4+
                            years of experience and 30+ shipped projects. Everything from
                            small brand sites to full SaaS platforms.
                        </p>
                        <p>
                            I like working across the whole stack because it means I can
                            solve the actual problem, not just the piece someone assigned me.
                            I&apos;ve built exam systems, payroll platforms, CRMs, animated
                            marketing sites, and AI-powered tools — and I pick up new tools
                            fast when a project needs them.
                        </p>
                        <p>
                            Outside of client work, I&apos;m usually breaking my own code on
                            purpose, just to understand it better.
                        </p>
                    </div>

                    <p className="mt-6 font-mono text-primary md:mt-[1.6vw]">
                        // compiled over 4+ years, 30+ projects
                    </p>

                    <a
                        href="/Adnan_Yar_Full_Stack_Engineer.pdf"
                        download="Adnan_Yar_Full_Stack_Engineer.pdf"
                        className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-primary px-6 py-3 font-sans font-semibold text-background md:mt-[2vw] md:gap-[0.55vw] md:px-[1.6vw] md:py-[0.7vw]"
                    >
                        Download My Resume
                        <span aria-hidden="true">→</span>
                    </a>
                </div>

                <div className="relative aspect-square overflow-hidden">
                    <Image
                        src={PORTRAIT}
                        alt="Adnan Yar"
                        fill
                        sizes="(max-width: 787px) 100vw, 50vw"
                        className="object-cover"
                    />
                </div>
            </div>
        </section>
    );
}
