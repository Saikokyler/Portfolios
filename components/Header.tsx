const links = [
  { label: "Inicio", href: "#inicio", active: true },
  { label: "Sobre mi", href: "#sobre-mi" },
  { label: "Proyectos", href: "#proyectos" },
  { label: "Pasión", href: "#pasion" },
  { label: "Viajes", href: "#viajes" },
  { label: "Tiempo libre", href: "#tiempo-libre" },
  { label: "Contacto", href: "#contacto" },
];

export default function Header() {
  return (
    <header className="mx-auto flex w-full max-w-[1080px] items-center justify-between px-6 py-5">
      <a href="#inicio" className="flex items-center gap-3">
        <span className="flex h-8 w-8 items-center justify-center bg-ink text-[13px] font-bold tracking-tight text-white">
          MK
        </span>
        <span className="text-sm font-medium text-ink">Matias Kuperman</span>
      </a>

      <nav className="hidden items-center gap-6 text-[13px] md:flex">
        {links.map((l) =>
          l.active ? (
            <a
              key={l.href}
              href={l.href}
              className="font-medium text-accent underline underline-offset-[6px]"
            >
              {l.label}
            </a>
          ) : (
            <a
              key={l.href}
              href={l.href}
              className="text-ink/80 transition-colors hover:text-accent"
            >
              {l.label}
            </a>
          )
        )}
      </nav>
    </header>
  );
}
