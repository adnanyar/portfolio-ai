import Link from "next/link";
import Image from "next/image";

export default function WhyMe() {
    return (
        <section
            id="why-me"
            className="relative bg-background px-6 py-20 md:px-[2.5vw] md:py-[6vw]"
        >
            <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between md:gap-[2vw]">
                <small className="flex items-center gap-2 font-sans font-semibold text-text md:gap-[0.45vw]">
                    <span
                        className="size-2 shrink-0 bg-primary md:size-[0.45vw]"
                        aria-hidden="true"
                    />
                    Why me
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
                        One developer, every layer.
                    </p>
                </div>
            </div>

            <h2 className="mt-12 font-display font-bold uppercase leading-[1.05] md:mt-[3.5vw]">
                <span className="block text-muted">Hiring someone</span>
                <span className="block pl-4 text-muted md:pl-[4vw]">is a risk</span>
                <span className="block pl-8 text-primary md:pl-[8vw]">
                    Here&apos;s what makes
                </span>
                <span className="block pl-4 text-text md:pl-[4vw]">
                    the risk smaller
                </span>
            </h2>

            <div className="mt-12 grid grid-cols-1 gap-4 md:mt-[4vw] md:grid-cols-4 md:grid-rows-2 md:gap-[0.8vw] md:min-h-[32vw] md:[grid-template-areas:'shipped_access_access_open'_'shipped_response_flexible_open']">
                <article className="flex flex-col items-center justify-between overflow-hidden rounded-lg bg-card bg-[url('/ship.png')] bg-cover bg-center bg-no-repeat px-6 py-12 text-center md:rounded-[0.6vw] md:px-[1.6vw] md:py-[2vw] md:[grid-area:shipped]">
                    <small className="font-sans tracking-[0.18em] text-text uppercase">
                        Adnan Yar*
                    </small>
                    <p className="mt-6 font-display text-[3.2rem] font-bold leading-none text-text md:mt-[1.6vw] md:text-[4.4vw]!">
                        30 +
                    </p>
                    <p className="mt-2 font-display font-semibold text-text md:mt-[0.4vw] md:text-[1.4vw]!">
                        Project Shipped
                    </p>
                    <span
                        className="mt-4 h-0.5 w-10 bg-primary md:mt-[1vw] md:h-[0.15vw] md:w-[2.2vw]"
                        aria-hidden="true"
                    />
                    <p className="mt-4 max-w-[16rem] text-text md:mt-[1vw] md:max-w-[12vw]">
                        Across web, SaaS, CRMs, and AI-driven products.
                    </p>
                </article>

                <article className="flex flex-col justify-between gap-8 rounded-lg bg-card p-6 md:flex-row md:items-center md:gap-[2vw] md:rounded-[0.6vw] md:p-[1.6vw] md:[grid-area:access]">
                    <div className="max-w-md md:max-w-[22vw]">
                        <h3 className="font-display font-semibold leading-tight text-text md:text-[1.7vw]!">
                            Direct Access.
                            <br />
                            Full Visibility.
                        </h3>
                        <span
                            className="mt-4 block h-0.5 w-10 bg-primary md:mt-[0.8vw] md:h-[0.15vw] md:w-[2.2vw]"
                            aria-hidden="true"
                        />
                        <p className="mt-4 text-text md:mt-[0.8vw]">
                            You always know where the project stands – no project manager
                            relaying updates secondhand.
                        </p>
                    </div>

                    <div
                        className="relative flex min-h-40 items-center justify-center md:min-h-0 md:h-full"
                        aria-hidden="true"
                    >
                        <Image src="/access.svg" alt="Why me" width={100} height={100} className="object-cover w-full h-full" />
                    </div>
                </article>

                <article className="flex flex-col justify-between rounded-lg bg-card p-6 md:rounded-[0.6vw] md:p-[1.6vw] md:[grid-area:response]">
                    <div>
                        <h3 className="font-display font-semibold text-text md:text-[1.5vw]!">
                            Response Time
                        </h3>
                        <span
                            className="mt-4 block h-0.5 w-10 bg-primary md:mt-[0.8vw] md:h-[0.15vw] md:w-[2.2vw]"
                            aria-hidden="true"
                        />
                    </div>
                    <div className="mt-8 md:mt-[1.4vw]">
                        <p className="text-text">Less Than</p>
                        <p className="mt-1 font-display text-[2.6rem] font-bold leading-none text-text md:mt-[0.3vw] md:text-[3.2vw]!">
                            24 hrs
                        </p>
                    </div>
                </article>

                <article className="flex flex-col justify-between rounded-lg bg-card p-6 md:rounded-[0.6vw] md:p-[1.6vw] md:[grid-area:flexible]">
                    <div>
                        <h3 className="font-display font-semibold text-text md:text-[1.5vw]!">
                            Flexible Engagement
                        </h3>
                        <span
                            className="mt-4 block h-0.5 w-10 bg-primary md:mt-[0.8vw] md:h-[0.15vw] md:w-[2.2vw]"
                            aria-hidden="true"
                        />
                        <p className="mt-4 text-text md:mt-[0.8vw]">
                            One-off projects or ongoing support – whatever the work actually
                            needs.
                        </p>
                    </div>
                    <Link
                        href="/#contact"
                        className="mt-8 inline-flex w-fit items-center gap-2 rounded-full border border-primary px-5 py-2 font-sans font-semibold text-primary md:mt-[1.4vw] md:gap-[0.45vw] md:px-[1.2vw] md:py-[0.45vw]"
                    >
                        <span className="text-wipe w-fit [--wipe-base:var(--primary)]">
                            Get in touch
                        </span>
                        <span aria-hidden="true">→</span>
                    </Link>
                </article>

                <article className="flex flex-col justify-between rounded-lg bg-[linear-gradient(180deg,var(--primary)_0%,#572301_100%)] p-6 text-text md:rounded-[0.6vw] md:p-[1.6vw] md:[grid-area:open]">
                    <div>
                        <p className="font-display">Available for new project</p>
                        <h2 className="my-10 font-display font-bold leading-none md:my-[2vw]">
                            Open
                        </h2>
                    </div>
                    <div>
                        <p>Currently accepting new work — let&apos;s talk.</p>
                        <Link
                            href="/#contact"
                            className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-primary px-6 py-3 font-sans font-semibold text-background md:mt-[1.4vw] md:gap-[0.55vw] md:px-[1.4vw] md:py-[0.65vw]"
                        >
                            Book a call
                            <span aria-hidden="true">→</span>
                        </Link>
                    </div>
                </article>
            </div>
        </section>
    );
}
