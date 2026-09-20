import Image from "next/image";

export default function Overview({ project }) {
    return (
        <section className="bg-background">
            {project.overview.image && (
                <div className="relative h-[50vh] md:h-[120vh]">
                    <Image
                        src={project.overview.image}
                        alt=""
                        fill
                        sizes="100vw"
                        className="object-cover"
                    />
                </div>
            )}

            <div className="flex flex-col items-center justify-center px-3 py-20 text-center md:px-[2.5vw] md:py-[8vw]">
                <h2 className=" lg:max-w-[80%] font-display font-semibold uppercase leading-none text-muted">
                    {project.overview.heading}
                </h2>
                <h3 className="mx-auto mt-6 max-w-md font-sans font-normal leading-relaxed text-text md:mt-[1.6vw] md:max-w-[90%] text-[12px]! lg:text-[2.2vw]!">
                    {project.overview.body}
                </h3>
            </div>
        </section>
    );
}
