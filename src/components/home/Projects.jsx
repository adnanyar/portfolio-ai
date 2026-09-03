import Image from "next/image";

export default function Projects() {

    const projects = [
        {
            title: "Project 1",
            image: "https://ik.imagekit.io/avonpbsnr/adnan%20portfolio/Project-card%20(5).png",
        },
        {
            title: "Project 2",
            image: "https://ik.imagekit.io/avonpbsnr/adnan%20portfolio/Project-card%20(5).png",
        },
        {
            title: "Project 3",
            image: "https://ik.imagekit.io/avonpbsnr/adnan%20portfolio/Project-card%20(5).png",
        },
        {
            title: "Project 4",
            image: "https://ik.imagekit.io/avonpbsnr/adnan%20portfolio/Project-card%20(5).png",
        },
        {
            title: "Project 5",
            image: "https://ik.imagekit.io/avonpbsnr/adnan%20portfolio/Project-card%20(5).png",
        },
        {
            title: "Project 6",
            image: "https://ik.imagekit.io/avonpbsnr/adnan%20portfolio/Project-card%20(5).png",
        },
    ];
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
                    <span className="block">A Few things I've</span>
                    <span className="block">built</span>
                </h2>

                <p className="mt-5 max-w-md text-text md:mt-[1.2vw] md:max-w-[34vw]">
                    Four years in, thirty-plus projects shipped — the short version before
                    you keep scrolling.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                {projects.map((project) => (
                    <div key={project.title}>
                        <Image src={project.image} alt={project.title} width={1000} height={1000} />
                    </div>
                ))}
            </div>
        </section>
    );
}