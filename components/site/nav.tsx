const LINKS = [
  { href: "#hva", label: "Hva den kan" },
  { href: "#hvorfor", label: "Hvorfor ikke ChatGPT" },
  { href: "#personvern", label: "Kom i gang" },
];

/** The wordmark is just type; the amber period is the only accent. */
export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={`font-display font-semibold tracking-[-0.02em] ${className ?? ""}`}>
      studentchat<span className="text-primary">.</span>
    </span>
  );
}

export function Nav() {
  return (
    <header className="pointer-events-none fixed inset-x-0 top-3 z-50 flex justify-center px-3 sm:top-4">
      <nav
        aria-label="Hovedmeny"
        className="pointer-events-auto flex h-14 w-full max-w-[640px] items-center gap-1 rounded-full bg-black py-2 pr-2 pl-5 ring-1 ring-white/8"
      >
        <a href="#top" aria-label="studentchat, til toppen" className="press mr-auto rounded-full py-1 pr-2">
          <Wordmark className="text-[17px]" />
        </a>
        {LINKS.map((l) => (
          <a
            key={l.href}
            href={l.href}
            className="press hidden rounded-full px-3 py-2 text-[14px] font-medium text-[#a8a8b4] hover:bg-white/6 hover:text-foreground md:block"
          >
            {l.label}
          </a>
        ))}
        <a
          href="#venteliste"
          className="press ml-1 rounded-full bg-primary px-4 py-2 text-[14px] font-medium text-primary-foreground hover:bg-[#ffc266]"
        >
          Venteliste
        </a>
      </nav>
    </header>
  );
}
