const LINKS = [
  { href: "#hva", label: "Hva den kan" },
  { href: "#slik", label: "Slik funker det" },
  { href: "#personvern", label: "Personvern" },
];

export function Mark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 18" className={className} aria-hidden>
      <path
        d="M10 0C4.5 0 0 3.6 0 8c0 2.5 1.4 4.7 3.6 6.2L2.8 18l4.4-2.4c.9.2 1.8.4 2.8.4 5.5 0 10-3.6 10-8S15.5 0 10 0Z"
        fill="#ffb343"
      />
    </svg>
  );
}

export function Nav() {
  return (
    <header className="pointer-events-none fixed inset-x-0 top-3 z-50 flex justify-center px-3 sm:top-4">
      <nav
        aria-label="Hovedmeny"
        className="pointer-events-auto flex h-14 w-full max-w-[640px] items-center gap-1 rounded-full bg-black py-2 pr-2 pl-5 ring-1 ring-white/8"
      >
        <a href="#top" className="press mr-auto flex items-center gap-2 rounded-full py-1 pr-2">
          <Mark className="size-[18px]" />
          <span className="text-[15px] font-medium tracking-[-0.01em]">studentchat</span>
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
