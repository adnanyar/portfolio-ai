import Image from "next/image";

export default function Architecture({ project }) {
    const { headline, image } = project.architecture;

    return (
        <section className="relative bg-background px-3 py-0 md:px-[2.5vw]">
            <small className="flex items-center gap-2 font-sans font-semibold text-text md:gap-[0.45vw]">
                <span
                    className="size-2 shrink-0 bg-primary md:size-[0.45vw]"
                    aria-hidden="true"
                />
                Architecture
            </small>

            <h2 className="mt-5 font-display font-bold uppercase leading-[1.05] md:mt-[3.5vw]">
                <span className="block text-muted">{headline[0]}</span>
                <span className="block text-primary">{headline[1]}</span>
            </h2>

            <div className="relative mt-5 h-67 md:h-screen overflow-hidden">
                {image ? (
                    <Image
                        src={image}
                        alt=""
                        fill
                        sizes="100vw"
                        className="object-cover md:object-contain"
                    />
                ) : (
                    <div
                        className="flex h-full items-center justify-center bg-card"
                        aria-hidden="true"
                    >
                        <span className="font-mono text-muted">Diagram</span>
                    </div>
                )}
            </div>
        </section>
    );
}
