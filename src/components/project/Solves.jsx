export default function Solves({ project }) {
    const { headline, items } = project.solves;

    return (
        <section className="relative bg-background px-6 py-20 md:px-[2.5vw] md:py-[6vw]">
            <small className="flex items-center gap-2 font-sans font-semibold text-text md:gap-[0.45vw]">
                <span
                    className="size-2 shrink-0 bg-primary md:size-[0.45vw]"
                    aria-hidden="true"
                />
                What it solves
            </small>

            <h2 className="mt-12 font-display font-bold uppercase leading-[1.05] md:mt-[3.5vw]">
                <span className="block text-muted">{headline[0]}</span>
                <span className="block text-primary">{headline[1]}</span>
            </h2>

            <ul
                className={`mt-12 grid grid-cols-1 gap-3 md:mt-[4vw] md:gap-[0.6vw] ${items.length === 5 ? "md:grid-cols-5" : items.length === 4 ? "md:grid-cols-4" : "md:grid-cols-3"}`}
            >
                {items.map((item, index) => (
                    <li
                        key={item.title}
                        className="relative min-h-52 overflow-hidden rounded-lg bg-card p-6 md:min-h-[22vw] md:rounded-[0.6vw] md:p-[1.4vw]"
                    >
                        <h4 className="relative z-10 font-display font-semibold leading-tight text-text md:text-[1vw]!">
                            {item.title}
                        </h4>
                        <p className="relative z-10 mt-3 text-muted md:mt-[2vw] leading-tight">
                            {item.description}
                        </p>
                        <span
                            className="pointer-events-none absolute right-3 bottom-0 font-display text-[5.5rem] font-bold leading-none text-text/8 md:right-[0.5vw] md:text-[8vw]"
                            aria-hidden="true"
                        >
                            {index + 1}
                        </span>
                    </li>
                ))}
            </ul>
        </section>
    );
}
