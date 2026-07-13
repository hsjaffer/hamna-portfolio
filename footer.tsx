export function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-10 sm:flex-row">
        <a
          href="#home"
          className="flex items-center gap-2 font-mono text-sm font-semibold"
        >
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-primary/15 text-primary glow-sm">
            AS
          </span>
          Aarav Sharma
        </a>
        <p className="text-center text-sm text-muted-foreground">
          {`© ${year} Aarav Sharma. Built with the MERN mindset & Next.js.`}
        </p>
        <a
          href="#contact"
          className="text-sm text-muted-foreground transition-colors hover:text-primary"
        >
          Back to top
        </a>
      </div>
    </footer>
  )
}
