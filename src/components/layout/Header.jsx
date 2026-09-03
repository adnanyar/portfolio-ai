import Link from "next/link";

const navLinks = [
  { href: "/#projects", label: "Projects" },
  { href: "/#about", label: "About" },
  { href: "/#lab", label: "Lab" },
  { href: "/#contact", label: "Contact" },
];

export default function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-background">
      <div className="flex h-12 items-center justify-between px-6 md:h-[4.5vw] md:px-[2.5vw]">
        <Link
          href="/"
          className="flex items-start gap-2 font-mono text-sm uppercase tracking-[0.08em] text-text md:gap-[0.5vw] md:text-[1vw]"
        >
          Adnan Yar
          <span
            className="size-1.5 shrink-0 bg-text md:size-[0.35vw]"
            aria-hidden="true"
          />
        </Link>
        <nav className="flex items-center gap-6 font-sans text-sm text-text md:gap-[7vw] md:text-[1vw]">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-primary"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
