import { EMAIL } from "@/data/contact";

const SOCIALS = [
    { label: "Github", href: "https://github.com/adnanyar" },
    { label: "Linkedin", href: "https://www.linkedin.com/in/adnanyar" },
    { label: "Upwork", href: "https://www.upwork.com/freelancers/adnanyar?mp_source=share" },
];

export default function Footer() {
    const year = new Date().getFullYear();

    return (
        <footer
            id="contact"
            className="relative overflow-hidden bg-background px-3 pt-0 pb-8 md:px-[2.5vw] md:pt-[6vw] md:pb-[2.5vw]"
        >
            <div
                className="animate-contact-blob pointer-events-none absolute top-[18%] left-[-10%] h-112 w-md rounded-full bg-[radial-gradient(circle,color-mix(in_oklab,var(--primary)_100%,transparent),transparent_68%)] blur-3xl md:h-[36vw] md:w-[36vw]"
                aria-hidden="true"
            />

            <div className="relative flex flex-col gap-6 md:flex-row md:items-start md:justify-between md:gap-[2vw]">
                <small className="flex items-center gap-2 font-sans font-semibold text-text md:gap-[0.45vw]">
                    <span
                        className="size-2 shrink-0 bg-primary md:size-[0.45vw]"
                        aria-hidden="true"
                    />
                    Contact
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
                        Direct line, no gatekeeping.
                    </p>
                </div>
            </div>

            <h2 className="relative mt-16 font-display font-bold uppercase leading-[1.05] md:mt-[4vw]">
                <span className="block text-primary">Got a project in mind</span>
                <span className="block text-text">Let&apos;s build it.</span>
            </h2>
            <p className="relative mt-4 text-text md:mt-[1vw]">
                Currently open for new work. Reply within 24 hours.
            </p>

            <a
                href={`mailto:${EMAIL}`}
                className="text-wipe relative mt-16 inline-block w-fit font-mono text-[1.35rem]! underline decoration-text underline-offset-[0.28em] md:mt-[5vw] md:text-[4vw]! font-medium md:underline-offset-[0.35em]"
            >
                {EMAIL}
            </a>

            <div className="relative mt-20 flex flex-col gap-6 md:mt-[6vw] md:flex-row md:items-end md:justify-between md:gap-[2vw]">
                <nav className="flex flex-wrap items-center gap-x-3 gap-y-2 md:gap-x-[0.7vw]">
                    {SOCIALS.map((social, index) => (
                        <span key={social.href} className="flex items-center gap-3 md:gap-[0.7vw]">
                            {index > 0 && (
                                <span className="text-muted" aria-hidden="true">
                                    |
                                </span>
                            )}
                            <a
                                href={social.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-wipe w-fit"
                            >
                                {social.label}
                            </a>
                        </span>
                    ))}
                </nav>

                <div className="md:text-right">
                    <p className="text-text">
                        © {year} Adnan Yar. All rights reserved.
                    </p>
                    <p className="mt-1 text-muted md:mt-[0.25vw]">
                        Designed &amp; built by me.
                    </p>
                </div>
            </div>
        </footer>
    );
}
