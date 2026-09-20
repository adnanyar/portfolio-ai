import Image from "next/image";

const IMAGEKIT_HOST = "https://ik.imagekit.io/avonpbsnr/";

function walkthroughSrc(src) {
    if (!src?.startsWith(IMAGEKIT_HOST)) return src;
    return src.replace(IMAGEKIT_HOST, `${IMAGEKIT_HOST}tr:w-2000/`);
}

export default function Walkthrough({ project }) {
    const { headline, subtitle, groups } = project.walkthrough;

    return (
        <section className="relative bg-background px-3 py-20 md:px-[2.5vw] md:py-[4vw]">
            <small className="flex items-center gap-2 font-sans font-semibold text-text md:gap-[0.45vw]">
                <span
                    className="size-2 shrink-0 bg-primary md:size-[0.45vw]"
                    aria-hidden="true"
                />
                Walkthrough
            </small>

            <h2 className="mt-5 font-display font-bold uppercase leading-[1.05] md:mt-[3.5vw]">
                <span className="block text-muted">{headline[0]}</span>
                <span className="block text-primary">{headline[1]}</span>
            </h2>

            <p className="mt-5 max-w-md text-text md:mt-[1.2vw] md:max-w-[40vw]">
                {subtitle}
            </p>

            {groups.map((group) => (
                <div key={group.title} className="mt-16 md:mt-[5vw]">
                    {/* <h3 className="text-center font-display font-semibold text-text md:text-[1.9vw]!">
                        {group.title}
                    </h3> */}

                    <ul className="mt-8 grid grid-cols-1 gap-3 md:mt-[2vw] md:grid-cols-2 md:gap-[3vw]">
                        {group.images.map((src, index) => (
                            <li
                                key={`${group.title}-${index}`}
                                className="relative overflow-hidden min-h-[240px] lg:min-h-[30vw] w-full rounded-lg bg-card border border-border md:rounded-[0.6vw]"
                            >
                                {src ? (
                                    <Image
                                        src={walkthroughSrc(src)}
                                        alt=""
                                        fill
                                        sizes="(max-width: 787px) 100vw, 50vw"
                                        className="object-cover object-top max-h-[85%] rounded-[0.7vw]! max-w-[90%] m-auto"
                                    />
                                ) : (
                                    <span
                                        className="flex h-full items-center justify-center font-mono text-muted"
                                        aria-hidden="true"
                                    >
                                        Image
                                    </span>
                                )}
                            </li>
                        ))}
                    </ul>
                </div>
            ))}
        </section>
    );
}
