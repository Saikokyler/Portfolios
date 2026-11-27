import Header from "@/components/Header";
import Photo from "@/components/Photo";

/* ---------------------------------- datos --------------------------------- */

const features = [
  { label: "Próximo", text: "Ingresar a arquitectura en UBA." },
  { label: "Me interesa", text: "Tecnología y diseño gráfico" },
  { label: "Me gusta", text: "Explorar ideas, aprender y ejecutar" },
];

const projects = [
  {
    name: "LegalMind",
    year: "2026",
    tag: "Diseño UX/UI",
    desc: "Asistente con IA para abogados penales federales, centraliza causas, tareas y documentación clave.",
    img: "/images/pro-legalmind.png",
    alt: "Vista del panel de LegalMind en una notebook",
  },
  {
    name: "Geographie",
    year: "2024",
    tag: "Diseño UX/UI",
    desc: "Minijuegos de geografía para poner a prueba tus conocimientos sobre países, banderas y capitales.",
    img: "/images/pro-geographie.png",
    alt: "Vista del juego Geographie en una notebook",
  },
  {
    name: "Studium360",
    year: "2025",
    tag: "Frontend",
    desc: "Plataforma de estudio con IA que ayuda a la organización, resumen contenidos y genera ejercicios de práctica.",
    img: "/images/pro-studium360.png",
    alt: "Vista de la plataforma Studium360 en una notebook",
  },
  {
    name: "Lautaro Martínez",
    year: "2024",
    tag: "Diseño UX/UI",
    desc: "Diseño de una página ficticia sobre la carrera y actualidad del seleccionado argentino Lautaro Martínez.",
    img: "/images/pro-lautaro.png",
    alt: "Vista de la página sobre Lautaro Martínez",
  },
];

const contactLinks = [
  { label: "Instagram", href: "https://instagram.com/", icon: "instagram" },
  { label: "WhatsApp", href: "https://wa.me/", icon: "whatsapp" },
  { label: "Correo electrónico", href: "mailto:kupermatias@gmail.com", icon: "mail" },
] as const;

/* --------------------------------- iconos --------------------------------- */

function ArrowUpRight({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <path d="M7 17 17 7M9 7h8v8" />
    </svg>
  );
}

function ContactIcon({ name, className = "" }: { name: string; className?: string }) {
  const common = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.8",
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className,
    "aria-hidden": true,
  };
  if (name === "instagram") {
    return (
      <svg {...common}>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.2" cy="6.8" r="0.4" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  if (name === "whatsapp") {
    return (
      <svg {...common}>
        <path d="M21 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20l1.2-5.2A8.5 8.5 0 1 1 21 11.5Z" />
        <path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-1.8-1-.9.7a4 4 0 0 1-2-2l.7-.9-1-1.8L9 9.5Z" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <rect x="3" y="5" width="18" height="14" rx="3" />
      <path d="m3.5 7 8.5 6 8.5-6" />
    </svg>
  );
}

/* --------------------------------- botones -------------------------------- */

function Button({
  href,
  children,
  small = false,
  outline = false,
}: {
  href: string;
  children: React.ReactNode;
  small?: boolean;
  outline?: boolean;
}) {
  const base = `inline-flex items-center gap-2 rounded-lg font-semibold transition-colors ${
    small ? "px-3 py-1.5 text-[11.5px]" : "px-5 py-2.5 text-sm"
  }`;
  const style = outline
    ? "border border-accent/60 bg-white text-accent hover:bg-accent hover:text-white"
    : "bg-accent text-white hover:bg-accent-dark";
  return (
    <a href={href} className={`${base} ${style}`}>
      {children} <span aria-hidden>→</span>
    </a>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-4xl font-bold leading-[1.1] tracking-tight text-ink md:text-[44px]">
      {children}
    </h2>
  );
}

/* ---------------------------------- página -------------------------------- */

export default function Home() {
  return (
    <div className="flex flex-col">
      <Header />

      <main className="mx-auto w-full max-w-[1080px] px-6">
        {/* ------------------------------- Inicio ------------------------------ */}
        <section id="inicio" className="grid items-center gap-10 pt-6 pb-20 md:grid-cols-[1fr_1.1fr] md:gap-14">
          <div>
            <h1 className="text-[44px] font-extrabold uppercase leading-[1.05] tracking-tight text-ink md:text-[52px]">
              Matias
              <br />
              Kuperman
            </h1>
            <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-body">
              Un espacio personal donde comparto proyectos e intereses: Racing,
              la tecnología, los viajes, la buena comida y los videojuegos.
            </p>
            <div className="mt-7">
              <Button href="#proyectos">Ver proyectos</Button>
            </div>
          </div>

          <div className="grid grid-cols-5 gap-3">
            <Photo
              src="/images/hero-1.jpg"
              alt="Notebook con planos y café"
              className="col-span-3 h-44 rounded-lg md:h-48"
            />
            <Photo
              src="/images/hero-2.jpg"
              alt="Ala de avión sobre montañas"
              className="col-span-2 h-44 rounded-lg md:h-48"
            />
            <Photo
              src="/images/hero-3.jpg"
              alt="Bandera en la tribuna del estadio"
              className="col-span-2 h-44 rounded-lg md:h-48"
            />
            <Photo
              src="/images/hero-4.jpg"
              alt="Dashboard del proyecto en una notebook"
              className="col-span-3 h-44 rounded-lg md:h-48"
            />
          </div>
        </section>

        {/* ------------------------------ Sobre mi ----------------------------- */}
        <section id="sobre-mi" className="scroll-mt-20 pb-4">
          <div className="grid gap-10 md:grid-cols-2 md:gap-14">
            <div className="flex flex-col gap-3">
              <Photo
                src="/images/sobre-1.jpg"
                alt="Fachada de la Facultad de Arquitectura, Diseño y Urbanismo de la UBA"
                className="h-48 rounded-lg md:h-52"
              />
              <div className="grid grid-cols-2 gap-3">
                <Photo
                  src="/images/sobre-2.jpg"
                  alt="Planos y croquis de arquitectura"
                  className="h-40 rounded-lg"
                />
                <Photo
                  src="/images/sobre-3.jpg"
                  alt="Notebook sobre un escritorio junto a una taza de café"
                  className="h-40 rounded-lg"
                />
              </div>
            </div>

            <div className="md:pt-2">
              <SectionTitle>
                Estoy explorando
                <br />
                mi propio
                <br />
                camino.
              </SectionTitle>
              <p className="mt-6 max-w-md text-[15px] leading-relaxed text-body">
                Estoy terminando el colegio y próximamente voy a estudiar
                arquitectura en la UBA. También me interesa el diseño gráfico y
                la tecnología.
              </p>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 border-t border-line pt-6 sm:grid-cols-3 sm:divide-x sm:divide-line">
            {features.map((f, i) => (
              <div key={f.label} className={i === 0 ? "sm:pr-6" : "sm:px-6"}>
                <p className="text-sm font-bold text-ink">{f.label}</p>
                <p className="mt-1 text-sm text-body">{f.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ------------------------------ Proyectos ---------------------------- */}
        <section id="proyectos" className="scroll-mt-20 pt-16">
          <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
            <SectionTitle>Cosas que fui creando.</SectionTitle>
            <p className="max-w-xs text-[13px] leading-relaxed text-body md:text-right">
              Seleccioné algunos proyectos académicos que combinan diseño,
              tecnología e intereses personales.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {projects.map((p) => (
              <article
                key={p.name}
                className="flex gap-4 rounded-card border border-line bg-white p-4 transition-shadow hover:shadow-md"
              >
                <Photo
                  src={p.img}
                  alt={p.alt}
                  className="h-[150px] w-[42%] shrink-0 rounded-md"
                />
                <div className="flex min-w-0 flex-1 flex-col">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-[17px] font-bold leading-tight text-ink">
                      {p.name}
                    </h3>
                    <span className="text-[13px] font-bold text-accent">
                      {p.year}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs font-semibold text-accent">
                    {p.tag}
                  </p>
                  <p className="mt-2 text-[12.5px] leading-relaxed text-body">
                    {p.desc}
                  </p>
                  <div className="mt-auto pt-3">
                    <Button href="#contacto" small outline>
                      Ver proyectos
                    </Button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ------------------------------- Pasión ------------------------------ */}
        <section id="pasion" className="scroll-mt-20 grid gap-10 pt-24 md:grid-cols-[1fr_1.05fr] md:gap-14">
          <div className="order-2 md:order-1">
            <SectionTitle>
              Racing Club de
              <br />
              Avellaneda.
            </SectionTitle>
            <p className="mt-6 max-w-md text-[15px] leading-relaxed text-body">
              El fútbol siempre fue parte de mi vida: amigos, recuerdos y
              decisiones en Avellaneda. El jugador a quien más admiro es Lautaro,
              una fuente permanente de inspiración, compartida con los que me
              heredaron la pasión: mi papá y mi tío. Es tanto el fanatismo que
              arme en el Excel, archivando cada partido visto en cancha.
            </p>
            <div className="mt-7">
              <Button href="#contacto">Excel</Button>
            </div>
          </div>

          <div className="order-1 md:order-2">
            <div className="grid grid-cols-3 gap-3">
              <Photo
                src="/images/racing-1.jpg"
                alt="Hincha de Racing en la tribuna"
                className="h-40 rounded-lg"
              />
              <Photo
                src="/images/racing-2.jpg"
                alt="Hinchas celebrando en el estadio"
                className="h-40 rounded-lg"
              />
              <Photo
                src="/images/racing-3.jpg"
                alt="Jugadores de la selección argentina"
                className="h-40 rounded-lg"
              />
            </div>
            <Photo
              src="/images/racing-4.jpg"
              alt="Bebé con la camiseta de Racing"
              className="mt-3 h-64 w-full rounded-lg md:w-3/4"
            />
          </div>
        </section>

        {/* ------------------------------- Viajes ------------------------------ */}
        <section id="viajes" className="scroll-mt-20 grid gap-10 pt-24 md:grid-cols-[1.05fr_1fr] md:gap-14">
          <div>
            <Photo
              src="/images/viaje-1.jpg"
              alt="Grupo de amigos en la nieve"
              className="h-72 w-full rounded-lg md:w-4/5"
            />
            <div className="mt-3 grid grid-cols-3 gap-3 md:w-4/5">
              <Photo
                src="/images/viaje-2.jpg"
                alt="Calle europea con banderas"
                className="h-40 rounded-lg"
              />
              <Photo
                src="/images/viaje-3.jpg"
                alt="Coliseo de Roma"
                className="h-40 rounded-lg"
              />
              <Photo
                src="/images/viaje-4.jpg"
                alt="Tranvía en la ciudad"
                className="h-40 rounded-lg"
              />
            </div>
          </div>

          <div className="md:pt-2">
            <SectionTitle>
              Viajar también
              <br />
              es una forma
              <br />
              de mirar.
            </SectionTitle>
            <p className="mt-6 max-w-md text-[15px] leading-relaxed text-body">
              Descubrir ciudades, culturas y gastronomías con emoción, siempre
              con las ganas de divertirse y aprender.
            </p>
            <div className="mt-7">
              <Button href="#contacto">Mapa</Button>
            </div>
          </div>
        </section>

        {/* ---------------------------- Tiempo libre --------------------------- */}
        <section id="tiempo-libre" className="scroll-mt-20 grid gap-10 pt-24 md:grid-cols-[1fr_1.05fr] md:gap-14">
          <div className="md:pt-2">
            <SectionTitle>
              Siepre hay
              <br />
              lugar para
              <br />
              desconectar.
            </SectionTitle>
            <p className="mt-6 max-w-md text-[15px] leading-relaxed text-body">
              Disfruto mucho de los videojuegos, desde juegos relacionados al
              fútbol como FIFA o Rocket League, juegos de disparos como
              Fortnite o CTA, hasta juegos como Minecraft.
            </p>
          </div>

          <div>
            <Photo
              src="/images/games-1.jpg"
              alt="Partida de FIFA 21 entre PSG y Dortmund"
              className="h-72 w-full rounded-lg"
            />
            <div className="mt-3 grid grid-cols-4 gap-3">
              <Photo
                src="/images/games-2.jpg"
                alt="Escena de un juego de mundo abierto"
                className="h-24 rounded-lg"
              />
              <Photo
                src="/images/games-3.jpg"
                alt="Escena de un juego de carreras"
                className="h-24 rounded-lg"
              />
              <Photo
                src="/images/games-4.jpg"
                alt="Escena de un juego de vuelo"
                className="h-24 rounded-lg"
              />
              <Photo
                src="/images/games-5.jpg"
                alt="Paisaje de un juego de aventura"
                className="h-24 rounded-lg"
              />
            </div>
          </div>
        </section>

        {/* ------------------------------ Contacto ----------------------------- */}
        <section id="contacto" className="scroll-mt-20 grid gap-10 pt-24 pb-6 md:grid-cols-2 md:gap-14">
          <div>
            <SectionTitle>¿Hablamos?</SectionTitle>
            <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-body">
              Si tenés una idea o simplemente querés charlar, escribime.
            </p>
            <div className="mt-7">
              <Button href="mailto:kupermatias@gmail.com">kupermatias@gmail.com</Button>
            </div>
          </div>

          <div className="flex flex-col justify-center">
            {contactLinks.map((c) => (
              <a
                key={c.label}
                href={c.href}
                target={c.href.startsWith("http") ? "_blank" : undefined}
                rel={c.href.startsWith("http") ? "noreferrer" : undefined}
                className="group flex items-center justify-between gap-4 border-b border-line py-4 transition-colors hover:text-accent"
              >
                <span className="flex items-center gap-3 text-[15px] font-semibold text-ink group-hover:text-accent">
                  <ContactIcon name={c.icon} className="h-5 w-5 text-accent" />
                  {c.label}
                </span>
                <ArrowUpRight className="h-4 w-4 text-ink transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
              </a>
            ))}
          </div>
        </section>
      </main>

      {/* -------------------------------- Volver ------------------------------- */}
      <footer className="mx-auto w-full max-w-[1080px] px-6 pb-10">
        <a
          href="#inicio"
          className="inline-flex items-center gap-2 text-sm font-semibold text-ink transition-colors hover:text-accent"
        >
          <span aria-hidden>↑</span> Volver
        </a>
      </footer>
    </div>
  );
}
