const profileRows = [
  ["Enfoque", "Diseño UX/UI y desarrollo frontend."],
  ["Formación", "Tecnología y próximo ingreso a Ciencias Físicas, UBA."],
  ["Música", "Guitarra, jazz y experiencia tocando en vivo."],
  ["Intereses", "Robótica, ciencia, filosofía y nuevas ideas."],
  ["Base", "Buenos Aires, Argentina."],
];

const projects = [
  {
    number: "01",
    symbol: "sun",
    title: "GEMM",
    description:
      "Proyecto de robótica que explora soluciones para la industria del gas, integrando tecnología, diseño y trabajo interdisciplinario.",
    tags: ["Robótica", "Automatización", "Ciencia"],
  },
  {
    number: "02",
    symbol: "clock",
    title: "Studium360",
    description:
      "Una propuesta para organizar el estudio y aprovechar mejor el tiempo con herramientas digitales e inteligencia artificial.",
    tags: ["Productividad", "UX/UI", "Educación"],
  },
  {
    number: "03",
    symbol: "quote",
    title: "Charlas y clases",
    description:
      "Divulgación y encuentros para acercar ideas de pedagogía, filosofía y tecnología de forma clara y cercana.",
    tags: ["Pedagogía", "Filosofía", "Comunicación"],
  },
  {
    number: "04",
    symbol: "quote",
    title: "Ensayos, Monografías y análisis",
    description:
      "Análisis e interpretación de obras de Borges y Silvina Ocampo, junto con ensayos y monografías sobre textos filosóficos y otros temas literarios.",
    tags: ["Literatura", "Filosofía", "Análisis"],
  },
];

const musicPlaces = [
  { title: "Auditorio de Belgrano", detail: "Buenos Aires", note: "" },
  { title: "Jazz en vivo", detail: "Escenarios y encuentros", note: "Música · comunidad" },
  { title: "Bandas y agrupaciones", detail: "Ensayos y conciertos", note: "" },
  { title: "Jam sessions", detail: "Improvisación y escucha", note: "Siempre aprendiendo ↗" },
];

const galleryColumns = [
  [
    { title: "Una página encontrada en la calle.", shape: "tall", src: "/images/pagina-calle.jpg" },
    { title: "Robótica, trabajo en equipo y curiosidad.", shape: "landscape", src: "/images/robotica.jpg" },
  ],
  [
    { title: "Un encuentro para compartir ideas.", shape: "tall", src: "/images/community-meetup.jpg" },
    { title: "Buenos Aires, reflejada en la calle.", shape: "portrait", src: "/images/reflejo-buenos-aires.jpg" },
  ],
  [
    { title: "Preparativos antes del show.", shape: "tall", src: "/images/escenario.jpg" },
    { title: "Tocando en vivo, donde todo se decide en el momento.", shape: "portrait", src: "/images/matias-jazz.jpg" },
  ],
];

function ArrowIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3 13 13 3M5 3h8v8" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  );
}

function ProjectMark({ type }: { type: string }) {
  if (type === "quote") return <span className="project-quote" aria-hidden>“</span>;
  if (type === "clock") {
    return (
      <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <circle cx="16" cy="16" r="12.5" />
        <path d="M16 8v8l5 3" />
      </svg>
    );
  }
  if (type === "window") {
    return (
      <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <rect x="4" y="5" width="24" height="22" />
        <path d="M4 11h24M10 5v6" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M16 2v28M2 16h28M6.1 6.1l19.8 19.8m0-19.8L6.1 25.9" />
      <circle cx="16" cy="16" r="5" />
    </svg>
  );
}

function Photo({
  label,
  src,
  className = "",
  dark = false,
  imgClassName = "",
}: {
  label: string;
  src?: string;
  className?: string;
  dark?: boolean;
  imgClassName?: string;
}) {
  return (
    <div
      className={`photo-placeholder ${dark ? "photo-placeholder-dark" : ""} ${src ? "" : "photo-placeholder-empty"} ${className}`}
      role="img"
      aria-label={label}
    >
      {src && <img src={src} alt={label} loading="lazy" decoding="async" className={imgClassName} />}
    </div>
  );
}

export default function Home() {
  return (
    <main id="top" className="tenenbaum-page">
      <header className="topbar">
        <a className="monogram" href="#top" aria-label="Matías Tenenbaum, inicio">MT<span>.</span></a>
        <nav aria-label="Navegación principal" className="topnav">
          <a href="#sobre-mi">Sobre mí</a>
          <a href="#trabajo">Trabajo</a>
          <a href="#musica">Música</a>
          <a href="#galeria">Galería</a>
          <a className="nav-contact" href="#contacto">Contacto</a>
        </nav>
      </header>

      <div className="page-shell">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow">Portfolio · 2025</p>
            <h1 id="hero-title">Matías<br /><em>Tenenbaum</em></h1>
            <p className="hero-role">Diseño UX/UI, Frontend, Música y Ciencia</p>
            <p className="hero-intro">
              Diseño y desarrollo experiencias digitales claras, útiles y cuidadas.
              Me interesa conectar tecnología, ciencia y creatividad para resolver problemas reales.
            </p>
            <div className="hero-actions">
              <a className="button button-accent" href="#trabajo">Ver trabajo <span>→</span></a>
              <a className="button button-outline" href="#contacto">Hablemos</a>
            </div>
          </div>
          <div className="hero-portrait-wrap">
            <Photo label="Matías tocando jazz en vivo" src="/images/matias-jazz.jpg" className="hero-portrait" imgClassName="hero-photo" />
            <div className="image-caption hero-caption">
              <span>24° 32′ · 54° 40′</span><span>Buenos Aires</span>
            </div>
          </div>
        </section>

        <div className="interests" aria-label="Intereses">
          <span>UX/UI</span><span>Frontend</span><span>Robótica</span>
          <span>Física</span><span>Jazz</span><span>Filosofía</span>
        </div>

        <section id="sobre-mi" className="about section-anchor">
          <p className="eyebrow section-kicker">01 — Sobre mí</p>
          <div className="about-copy-grid">
            <div className="about-statement">
              <h2>
                Soy diseñador UX/UI y desarrollador frontend con formación en
                tecnología. Próximamente voy a estudiar Ciencias Físicas y, en
                paralelo, sigo creciendo como músico de jazz. Me gusta combinar
                análisis, sensibilidad visual y curiosidad para crear productos
                digitales claros y útiles.
              </h2>
            </div>
            <dl className="profile-list">
              {profileRows.map(([term, definition]) => (
                <div className="profile-row" key={term}>
                  <dt>{term}</dt><dd>{definition}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="intro-photos">
            <figure>
              <Photo label="Libros junto al teclado y una taza de café" src="/images/libros-y-cafe.jpg" />
              <figcaption>Libros, café y un rato para leer.</figcaption>
            </figure>
            <figure>
              <Photo label="Interior de una librería" src="/images/libreria.jpg" />
              <figcaption>Una librería para quedarse un rato más.</figcaption>
            </figure>
            <figure>
              <Photo label="El seminario de Lacan, libro de filosofía" src="/images/lacan.jpg" />
              <figcaption>Notas al margen. Leídas.</figcaption>
            </figure>
          </div>
        </section>

        <section id="trabajo" className="work section-anchor">
          <p className="eyebrow section-kicker">02 — Trabajo seleccionado</p>
          <h2 className="section-title">Proyectos donde el diseño, el<br className="desktop-break" /> código y la ciencia se cruzan.</h2>
          <div className="project-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <div className="project-card-top">
                  <span className="project-number">{project.number}</span>
                  <ProjectMark type={project.symbol} />
                </div>
                <div className="project-card-copy">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                </div>
                <ul className="tag-list">
                  {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </section>
      </div>

      <section id="musica" className="music section-anchor">
        <div className="music-inner">
          <div className="music-main">
            <p className="eyebrow section-kicker">03 — Música</p>
            <h2 className="section-title">Jazz en vivo.</h2>
            <p className="music-description">
              La música es otra forma de pensar y trabajar en equipo. Toco jazz,
              estudio, ensayo y disfruto cada oportunidad de compartirlo en vivo.
            </p>
            <Photo label="Banda de jazz tocando en un bar de Buenos Aires" src="/images/show-jazz.jpg" className="music-photo" dark imgClassName="music-photo-image" />
          </div>
          <div className="music-list" aria-label="Lugares y encuentros musicales">
            {musicPlaces.map((place) => (
              <article className="music-place" key={place.title}>
                <div><h3>{place.title}</h3><p>{place.detail}</p></div>
                {place.note && <span>{place.note}</span>}
              </article>
            ))}
          </div>
        </div>
      </section>

      <div className="page-shell">
        <section id="galeria" className="gallery section-anchor">
          <p className="eyebrow section-kicker">04 — Galería</p>
          <h2 className="section-title">Entre escenarios, libros<br className="desktop-break" /> y proyectos.</h2>
          <div className="gallery-grid">
            {galleryColumns.map((column, columnIndex) => (
              <div className="gallery-column" key={columnIndex}>
                {column.map((item, itemIndex) => {
                  const figureNumber = itemIndex * galleryColumns.length + columnIndex + 1;
                  return (
                    <figure className={`gallery-item gallery-${item.shape}`} key={figureNumber}>
                      <Photo label={item.title ? `Fotografía: ${item.title}` : "Espacio reservado para una fotografía"} src={item.src} />
                      {item.src && <figcaption><span>Fig. {figureNumber} · </span>{item.title}</figcaption>}
                    </figure>
                  );
                })}
              </div>
            ))}
          </div>
        </section>

        <section id="contacto" className="contact section-anchor">
          <p className="eyebrow section-kicker">05 — Contacto</p>
          <h2>Hablemos<span>.</span></h2>
          <a className="email-link" href="mailto:matiten888@gmail.com">matiten888@gmail.com</a>
          <div className="contact-meta">
            <a href="https://www.instagram.com/matitenen_/" target="_blank" rel="noreferrer">@matitenen_</a>
            <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">LinkedIn</a>
            <span>Buenos Aires, Argentina</span>
            <a href="https://github.com/Saikokyler" target="_blank" rel="noreferrer">GitHub</a>
            <a className="contact-arrow" href="mailto:matiten888@gmail.com" aria-label="Enviar correo"><ArrowIcon /></a>
          </div>
        </section>
      </div>

      <footer className="footer">
        <span>© 2025 Matías Tenenbaum · Buenos Aires</span>
        <a href="#top">34° 35′ · 58° 26′</a>
      </footer>
    </main>
  );
}
