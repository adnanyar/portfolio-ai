export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto w-full border-t border-border">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6 text-sm text-muted">
        <p>© {year} Adnan</p>
        <p>Built with Next.js</p>
      </div>
    </footer>
  );
}
