export default function Problem({ project }) {
    const { kicker, headline, summary, details } = project.problem;

    return (
        <section className="relative bg-background px-3 py-0 md:px-[2.5vw] md:py-[6vw]">
            <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between md:gap-[2vw]">
                <small className="flex items-center gap-2 font-sans font-semibold text-text md:gap-[0.45vw]">
                    <span
                        className="size-2 shrink-0 bg-primary md:size-[0.45vw]"
                        aria-hidden="true"
                    />
                    The Problem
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
                        {kicker}
                    </p>
                </div>
            </div>

            <h2 className="mt-5 font-display font-bold uppercase leading-[1.05] md:mt-[3.5vw]">
                <span className="block text-muted">{headline[0]}</span>
                <span className="block text-primary">{headline[1]}</span>
            </h2>

            <div className="mt-7 grid grid-cols-1 items-start gap-8 md:mt-[4vw] md:grid-cols-2 md:gap-[4vw]">
                <p className="font-semibold text-text md:text-[1.4vw]! lg:max-w-[80%]">{summary}</p>

                <div className="space-y-4 leading-relaxed text-muted md:space-y-[1.1vw]">
                    {details.map((paragraph) => (
                        <p className="md:text-[1.1vw]!" key={paragraph}>{paragraph}</p>
                    ))}
                </div>
            </div>
        </section>
    );
}
