import Image from "next/image";
import Link from "next/link";

export default function ProjectHero({ project }) {
    return (
        <section className="relative min-h-svh overflow-hidden bg-background">
            <div className="pointer-events-none absolute inset-0 md:left-[36%]">
                <Image
                    src={project.image}
                    alt=""
                    fill
                    priority
                    sizes="(max-width: 787px) 100vw, 64vw"
                    className="object-cover object-center opacity-50 md:opacity-30"
                />
                <div
                    className="absolute inset-0 bg-linear-to-r from-background via-background/80 to-background/20 md:via-background/40 md:to-transparent"
                    aria-hidden="true"
                />
                <div
                    className="absolute inset-0 bg-linear-to-t from-background via-transparent to-background/50"
                    aria-hidden="true"
                />
            </div>

            <div className="relative z-10 flex min-h-svh flex-col px-3 pb-10 pt-14 md:px-[2.5vw] md:pb-[3vw] md:pt-[4vw]">
                <div className="animate-fade-up flex items-start justify-between gap-6 md:gap-[2vw]">
                    <Link
                        href="/"
                        className="text-wipe inline-flex w-fit items-center gap-2 [--wipe-base:var(--muted)] md:gap-[0.45vw]"
                    >
                        <span aria-hidden="true">←</span>
                        Back to Home
                    </Link>

                    <small className="flex items-center gap-2 font-mono text-primary md:gap-[0.5vw]">
                        <span
                            className="size-1.5 shrink-0 rounded-full bg-primary shadow-[0_0_8px_var(--primary)] md:size-[0.35vw] md:shadow-[0_0_0.4vw_var(--primary)]"
                            aria-hidden="true"
                        />
                        Available-for-work
                    </small>
                </div>

                <div className="mt-16 max-w-xl md:mt-[7vw] md:max-w-[52vw]">
                    <h5 className="animate-fade-up font-display font-semibold leading-none text-text">
                        {project.role}
                    </h5>
                    <p className="animate-fade-up mt-2 text-muted md:mt-[0.4vw]">
                        {project.index}
                    </p>

                    <h1 className="animate-fade-up-delayed mt-6 font-display leading-none font-bold text-gradient md:mt-[1.6vw] text-[28px]! md:text-[4vw]!">
                        {project.titleLines.map((line, index) => (
                            <span key={line} className="block">
                                {line}
                                {index === project.accentLine && (
                                    <span
                                        className="hero-accent-square"
                                        aria-hidden="true"
                                    />
                                )}
                            </span>
                        ))}
                    </h1>

                    <p className="animate-fade-up-delayed mt-5 font-display text-text text-[12px]! md:mt-[1.2vw]">
                        {project.subtitle}
                    </p>

                    <ul className="animate-fade-up-delayed mt-8 flex flex-wrap gap-2 md:mt-[2vw] md:gap-[0.55vw]">
                        {project.tags.map((tag) => (
                            <li
                                key={tag}
                                className="rounded-full border border-text/70 px-3 py-1 text-text md:px-[0.9vw] md:py-[0.35vw] text-[12px]! md:text-[0.75vw]!"
                            >
                                {tag}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            <p className="animate-fade-in pointer-events-none absolute right-0 bottom-[18%] z-10 hidden translate-x-[42%] rotate-90 font-mono text-[10px] tracking-[0.35em] text-text uppercase sm:block md:text-[0.7vw] md:tracking-[0.35em]">
                Aiza Shafqat 2026
            </p>
        </section>
    );
}
