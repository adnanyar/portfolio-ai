import Image from "next/image";
import Link from "next/link";
import { getProjects } from "@/data/projects";

const ROW_SIZE = 3;

const cardClassName =
    "group relative h-63 w-full min-w-0 overflow-hidden rounded-xl md:aspect-auto md:h-full md:grow md:basis-0 md:rounded-[0.6vw] md:transition-[flex-grow] md:duration-400 md:ease-[cubic-bezier(0.34,1.75,0.64,1)] md:motion-reduce:transition-none md:hover:grow-[1.5]";

function ProjectMeta({ project, alwaysVisible = false }) {
    return (
        <div
            className={`pointer-events-none absolute inset-x-0 bottom-0 bg-linear-to-t from-black/75 via-black/30 to-transparent ${
                alwaysVisible
                    ? "opacity-100"
                    : "opacity-100 transition-opacity duration-500 md:opacity-0 md:group-hover:opacity-100 md:group-focus-visible:opacity-100"
            }`}
        >
            {project.comingSoon && (
                <p className="mb-2 text-center font-mono text-[10px] uppercase tracking-[0.18em] text-primary md:mb-[0.45vw] md:text-[0.7vw]! lg:max-w-[25vw] mx-auto">
                    Under Development
                </p>
            )}
            <h3 className="font-display text-center text-base! font-semibold uppercase leading-tight text-text md:text-[1.3vw]! lg:max-w-[25vw] mx-auto">
                {project.title}
            </h3>

            <ul className="mt-2 flex flex-wrap items-center justify-center gap-1.5 md:mt-[0.45vw] md:gap-[0.35vw] lg:max-w-[25vw] mx-auto">
                {project.stack.map((tech) => (
                    <li
                        key={tech}
                        className="rounded-full border border-white/20 bg-white/10 px-2 py-0.5 font-mono text-[10px]! tracking-wide text-text md:px-[0.55vw] md:py-[0.15vw] md:text-[0.7vw]!"
                    >
                        {tech}
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default function Projects() {
    const projects = getProjects();

    const rows = Array.from(
        { length: Math.ceil(projects.length / ROW_SIZE) },
        (_, i) => projects.slice(i * ROW_SIZE, i * ROW_SIZE + ROW_SIZE),
    );

    return (
        <section id="projects" className="relative">
            <div className="mx-auto flex max-w-4xl flex-col items-center px-6 pt-10 text-center md:max-w-[56vw] md:px-[2.5vw] md:pt-[8vw]">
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
                    Responsive React and Next.js interfaces — from Figma to
                    shipped screens. The short version before you keep scrolling.
                </p>
            </div>

            <div className="mt-10 flex flex-col gap-3 px-2 md:mt-[3.5vw] md:gap-[0.45vw]">
                {rows.map((row, rowIndex) => (
                    <div
                        key={rowIndex}
                        className="flex flex-col gap-3 md:h-[22vw] md:flex-row md:gap-[0.45vw] md:transition-[height] md:duration-400 md:ease-[cubic-bezier(0.34,1.75,0.64,1)] md:motion-reduce:transition-none md:has-[:hover]:h-[30vw] md:has-focus-visible:h-[30vw]"
                    >
                        {row.map((project) =>
                            project.comingSoon ? (
                                <article
                                    key={project.slug}
                                    className={`${cardClassName} cursor-default`}
                                    aria-label={`${project.title}, under development`}
                                >
                                    <Image
                                        src={project.image}
                                        alt=""
                                        fill
                                        sizes="(max-width: 787px) 100vw, 50vw"
                                        className="object-contain opacity-45"
                                    />
                                    <ProjectMeta project={project} alwaysVisible />
                                </article>
                            ) : (
                                <Link
                                    key={project.slug}
                                    href={`/projects/${project.slug}`}
                                    className={`${cardClassName} outline-none focus-visible:ring-2 focus-visible:ring-primary md:focus-visible:grow-2`}
                                >
                                    <Image
                                        src={project.image}
                                        alt={project.title}
                                        fill
                                        sizes="(max-width: 787px) 100vw, 50vw"
                                        className="object-contain"
                                    />
                                    <ProjectMeta project={project} />
                                </Link>
                            ),
                        )}
                    </div>
                ))}
            </div>
        </section>
    );
}
