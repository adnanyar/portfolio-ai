const VIDEO_SRC =
  "https://ik.imagekit.io/avonpbsnr/adnan%20portfolio/Glowing_lines_forming_circuit_ne__202608262215.mp4";

export default function Hero() {
  return (
    <section className="relative min-h-svh overflow-hidden bg-background">
      <video
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
      >
        <source src={VIDEO_SRC} type="video/mp4" />
      </video>

      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle,rgba(238, 174, 202, 0) 0%, rgba(14, 12, 10, 1) 80%)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 flex min-h-svh flex-col px-6 pb-10 pt-24 md:px-[2.5vw] md:pb-[3vw] md:pt-[6vw]">
        <div className="animate-fade-up max-w-md md:max-w-[25vw]">
          <small className="mb-5 flex items-center gap-2 font-mono text-primary md:mb-[1vw] md:gap-[0.5vw]">
            <span
              className="size-1.5 shrink-0 rounded-full bg-primary shadow-[0_0_8px_var(--primary)] md:size-[0.35vw] md:shadow-[0_0_0.4vw_var(--primary)]"
              aria-hidden="true"
            />
            Available-for-work
          </small>

          <h5 className="font-display font-semibold leading-none text-text">
            Frontend Developer &amp; UI/UX Designer
          </h5>

          <ul className="mt-5 font-sans text-text md:mt-[1vw]">
            <li className="font-semibold">Based in Netherlands</li>
            <li className="font-semibold">Remote, worldwide</li>
            <li className="font-semibold">React · Next.js · Figma</li>
          </ul>
        </div>

        <div className="mt-auto pt-16 md:pt-[4vw]">
          <h1 className="animate-fade-up-delayed font-display font-bold leading-none uppercase text-gradient">
            <span className="block">
              Interfaces
              <span className="hero-accent-square" aria-hidden="true" />
            </span>
            <span className="block">Built to</span>
            <span className="block">Actually feel</span>
          </h1>
        </div>
      </div>

      <p className="animate-fade-in pointer-events-none absolute right-0 bottom-[18%] z-10 hidden translate-x-[42%] rotate-90 font-mono text-[10px] tracking-[0.35em] text-text uppercase sm:block md:text-[0.7vw] md:tracking-[0.35em]">
        Aiza Shafqat 2026
      </p>
    </section>
  );
}
