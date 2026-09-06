import Image from "next/image";

const ROW_SIZE = 3;

export default function Projects() {
    const projects = [
        {
            title: "Project 1",
            image:
                "https://ik.imagekit.io/avonpbsnr/adnan%20portfolio/Project-card%20(5).png",
            stack: ["Next.js", "TypeScript", "Tailwind"],
        },
        {
            title: "Project 2",
            image:
                "https://ik.imagekit.io/avonpbsnr/adnan%20portfolio/Project-card%20(5).png",
            stack: ["React", "Node.js", "MongoDB"],
        },
        {
            title: "Project 3",
            image:
                "https://ik.imagekit.io/avonpbsnr/adnan%20portfolio/Project-card%20(5).png",
            stack: ["Next.js", "Prisma", "PostgreSQL"],
        },
        {
            title: "Project 4",
            image:
                "https://ik.imagekit.io/avonpbsnr/adnan%20portfolio/Project-card%20(5).png",
            stack: ["Vue", "Nuxt", "Supabase"],
        },
        {
            title: "Project 5",
            image:
                "https://ik.imagekit.io/avonpbsnr/adnan%20portfolio/Project-card%20(5).png",
            stack: ["React", "Firebase", "GSAP"],
        },
        {
            title: "Project 6",
            image:
                "https://ik.imagekit.io/avonpbsnr/adnan%20portfolio/Project-card%20(5).png",
            stack: ["Next.js", "Stripe", "Redis"],
        },
    ];

    const rows = Array.from(
        { length: Math.ceil(projects.length / ROW_SIZE) },
        (_, i) => projects.slice(i * ROW_SIZE, i * ROW_SIZE + ROW_SIZE),
    );

    return (
        <section id="projects" className="relative">
            <div className="mx-auto flex max-w-4xl flex-col items-center px-6 pt-20 text-center md:max-w-[56vw] md:px-[2.5vw] md:pt-[8vw]">
                <small className="mb-5 flex items-center gap-2 font-sans text-text md:mb-[1.2vw] md:gap-[0.45vw]">
                    <span
                        className="size-2 shrink-0 bg-text md:size-[0.45vw]"
                        aria-hidden="true"
                    />
                    Selected Projects
                </small>

                <h2 className="font-display font-semibold uppercase leading-none text-text">
                    <span className="block">A Few things I&apos;ve</span>
                    <span className="block">built</span>
                </h2>

                <p className="mt-5 max-w-md text-text md:mt-[1.2vw] md:max-w-[34vw]">
                    Four years in, thirty-plus projects shipped — the short version before
                    you keep scrolling.
                </p>
            </div>

            <div className="mt-10 flex flex-col gap-3 px-4 pb-16 md:mt-[3.5vw] md:gap-[0.45vw] md:px-[1.5vw] md:pb-[6vw]">
                {rows.map((row, rowIndex) => (
                    <div
                        key={rowIndex}
                        className="flex flex-col gap-3 md:h-[22vw] md:flex-row md:gap-[0.45vw] md:transition-[height] md:duration-500 md:ease-[cubic-bezier(0.22,1,0.36,1)] md:motion-reduce:transition-none md:has-[:hover]:h-[30vw] md:has-focus-visible:h-[30vw]"
                    >
                        {row.map((project) => (
                            <article
                                key={project.title}
                                tabIndex={0}
                                className="group relative aspect-4/5 w-full min-w-0 overflow-hidden rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-primary md:aspect-auto md:h-full md:grow md:basis-0 md:rounded-[0.6vw] md:transition-[flex-grow] md:duration-500 md:ease-[cubic-bezier(0.22,1,0.36,1)] md:motion-reduce:transition-none md:hover:grow-[1.5] md:focus-visible:grow-[2]"
                            >
                                <Image
                                    src={project.image}
                                    alt={project.title}
                                    fill
                                    sizes="(max-width: 787px) 100vw, 50vw"
                                    className="object-fit"
                                />

                                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-linear-to-t from-black/75 via-black/30 to-transparent px-4 pb-4 pt-16 opacity-100 transition-opacity duration-500 md:px-[1.2vw] md:pb-[1.2vw] md:pt-[4vw] md:opacity-0 md:group-hover:opacity-100 md:group-focus-visible:opacity-100">
                                    <h3 className="font-display text-center text-base font-semibold uppercase leading-tight text-text md:text-[1.3vw]">
                                        {project.title}
                                    </h3>

                                    <ul className="mt-2 flex flex-wrap items-center justify-center gap-1.5 md:mt-[0.45vw] md:gap-[0.35vw]">
                                        {project.stack.map((tech) => (
                                            <li
                                                key={tech}
                                                className="rounded-full border border-white/20 bg-white/10 px-2 py-0.5 font-mono text-[10px] tracking-wide text-text md:px-[0.55vw] md:py-[0.15vw] md:text-[0.7vw]!"
                                            >
                                                {tech}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </article>
                        ))}
                    </div>
                ))}
            </div>
        </section>
    );
}
