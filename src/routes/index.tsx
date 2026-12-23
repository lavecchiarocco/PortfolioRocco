import { Link, createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";

import { Pal } from "@/components/space/Pal";
import { Starfield } from "@/components/space/Starfield";
import { startSpaceEngine } from "@/components/space/engine";
import turnoGo from "@/assets/turnoGo.png";
import totalImport1 from "@/assets/totalimport1.png";
import jfr1 from "@/assets/jfr-1.jpg";
import jfr2 from "@/assets/jfr-2.jpg";
import jfr3 from "@/assets/jfr-3.jpg";
import jfr4 from "@/assets/jfr-4.jpg";

const MAIL =
  "mailto:roccolavecchia.rl@gmail.com?subject=Postulaci%C3%B3n%20Full%20Stack%20%E2%80%94%20Rocco%20Lavecchia";
const LINKEDIN = "https://www.linkedin.com/in/rocco-lavecchia-58089917a/";
const GITHUB = "https://github.com/lavecchiarocco";

const NAV = [
  { label: "Proyectos", href: "#proyectos" },
  { label: "Stack", href: "#habilidades" },
  { label: "Sobre mí", href: "#sobre-mi" },
  { label: "Contacto", href: "#contacto" },
];

type Project = {
  slug: string;
  name: string;
  sector: string;
  description: string;
  stack: string[];
  url: string;
  images: string[];
  tagline: string;
  plate: "blue" | "gold";
  groups: [label: string, items: string[]][];
  fact: [big: string, small: string];
};

const PROJECTS: Project[] = [
  {
    slug: "turnogo",
    name: "TurnoGo",
    sector: "SECTOR 02 · BACKEND + FRONTEND",
    description:
      "SaaS de reserva de turnos: dos clientes no pueden tomar el mismo horario. API en FastAPI con PostgreSQL, autenticación con OTP, webhooks firmados de Mercado Pago y cliente React + TypeScript. Una constraint GiST en la base garantiza la integridad y 122 tests cubren el flujo de reserva.",
    stack: ["Python", "FastAPI", "PostgreSQL", "SQLAlchemy", "React", "TypeScript", "Tailwind CSS"],
    url: "https://www.turnogo.app/",
    images: [turnoGo],
    tagline: "SaaS de reserva de turnos",
    plate: "blue",
    groups: [
      ["Backend", ["Python", "FastAPI", "PostgreSQL", "SQLAlchemy"]],
      ["Frontend", ["React", "TypeScript", "Tailwind CSS"]],
    ],
    fact: ["122", "tests"],
  },
  {
    slug: "totalimport",
    name: "TotalImport",
    sector: "SECTOR 03 · BACKEND + FRONTEND",
    description:
      "Compara en paralelo los 3 regímenes aduaneros para importar a Argentina. Motor de cálculo puro con 45 tests, alícuotas en YAML y comparativa exportable a PDF. CI/CD con GitHub Actions: si un test falla, no se publica.",
    stack: [
      "React",
      "TypeScript",
      "FastAPI",
      "Python",
      "Tailwind CSS",
      "TanStack Query",
      "Zod",
      "Recharts",
      "jsPDF",
      "GitHub Actions",
    ],
    url: "https://calculadora-impuestos.vercel.app/",
    images: [totalImport1],
    tagline: "Calculadora de importación",
    plate: "gold",
    groups: [
      ["Backend", ["FastAPI", "Python"]],
      [
        "Frontend",
        ["React", "TypeScript", "Tailwind CSS", "TanStack Query", "Zod", "Recharts", "jsPDF"],
      ],
      ["CI/CD", ["GitHub Actions"]],
    ],
    fact: ["3", "regímenes"],
  },
  {
    slug: "jfr",
    name: "JFR Tecno",
    sector: "SECTOR 04 · FRONTEND + CMS",
    description:
      "Catálogo de monitores portátiles con Sanity como CMS headless: productos y precios se actualizan sin tocar código. Fichas de producto, checkout por WhatsApp, envíos a todo el país y deploy en Vercel.",
    stack: ["Sanity", "Vercel", "WhatsApp"],
    url: "https://catalogo-jfrtecno.vercel.app/",
    images: [jfr1, jfr2, jfr3, jfr4],
    tagline: "Catálogo con CMS headless",
    plate: "blue",
    groups: [["Stack", ["Sanity", "Vercel", "WhatsApp"]]],
    fact: ["CMS", "headless"],
  },
];

const MINOR = [
  {
    kind: "WEB APP",
    name: "Epotifai",
    description:
      "App en React para agregar, buscar y reproducir canciones de YouTube. El usuario carga canciones por URL, las visualiza en una lista personalizada y lleva un conteo de reproducciones por tema.",
    stack: ["React", "JavaScript"],
    url: "https://react-project-seven-tan.vercel.app/",
  },
  {
    kind: "FRONTEND",
    name: "iTecnología",
    description:
      "Link-in-bio para una Apple Premium Store con formulario de plan de canje: valida capacidad y batería y arma el mensaje listo para WhatsApp. HTML, CSS y JavaScript vanilla, deployado en Vercel.",
    stack: ["HTML", "CSS", "JavaScript", "Vercel"],
    url: "https://itecnologia.vercel.app/",
  },
];

const BOTH = "TurnoGo · TotalImport";

const STACK: { group: string; code: string; items: [name: string, where: string][] }[] = [
  {
    group: "Backend",
    code: "B",
    items: [
      ["Python", BOTH],
      ["FastAPI", BOTH],
      ["SQLAlchemy", "TurnoGo"],
      ["Pydantic", BOTH],
      ["Alembic", "TurnoGo"],
    ],
  },
  {
    group: "Datos",
    code: "D",
    items: [
      ["PostgreSQL", "constraint GiST — TurnoGo"],
      ["SQL", "TurnoGo"],
    ],
  },
  {
    group: "Frontend",
    code: "F",
    items: [
      ["React", `${BOTH} · Epotifai`],
      ["TypeScript", BOTH],
      ["Tailwind", BOTH],
      ["TanStack Query", "TotalImport"],
      ["Vite", BOTH],
    ],
  },
  {
    group: "Herramientas",
    code: "H",
    items: [
      ["Git", ""],
      ["GitHub Actions", "CI/CD — TotalImport"],
      ["Vercel", "JFR Tecno · iTecnología"],
      ["Sanity", "JFR Tecno"],
    ],
  },
];

const FLOW = [
  ["Python · FastAPI", "API REST y reglas de negocio"],
  ["PostgreSQL", "Modelo de datos e integridad GiST"],
  ["React · TypeScript", "Interfaz y disponibilidad en vivo"],
];

const DECISIONS = [
  [
    "TurnoGo",
    "Integridad en la base",
    "En TurnoGo los turnos solapados se previenen con una constraint GiST, no solo con validación en la UI.",
  ],
  [
    "TotalImport",
    "Reglas como datos",
    "En TotalImport las alícuotas viven en YAML, separadas del código, y cada cambio pasa por los tests antes de publicarse.",
  ],
  [
    "JFR Tecno",
    "Contenido fuera del código",
    "En JFR Tecno el catálogo se actualiza desde Sanity, separando el CMS de la interfaz.",
  ],
];

/** Un punto del indicador lateral por cada sector de la página. */
const SECTOR_NAMES = [
  "Inicio",
  ...PROJECTS.map((p) => p.name),
  "Proyectos menores",
  "Stack",
  "Sobre mí",
];

export const Route = createFileRoute("/")({
  component: HomePage,
});

function HomePage() {
  const root = useRef<HTMLDivElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => (root.current ? startSpaceEngine(root.current) : undefined), []);

  return (
    <div ref={root} className="space">
      <div className="sky">
        <Starfield />
      </div>
      <canvas id="jump" className="sky" aria-hidden="true" />

      <header>
        <a href="#top">RL · Rocco Lavecchia</a>
        <button
          id="menu"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="nav"
          onClick={() => setMenuOpen((open) => !open)}
        >
          Menú
        </button>
        <nav id="nav" className={menuOpen ? "open" : undefined}>
          {NAV.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
              {item.label}
            </a>
          ))}
        </nav>
      </header>

      <div id="hud">
        {SECTOR_NAMES.map((name) => (
          <button key={name} type="button" tabIndex={-1} aria-label={name} />
        ))}
      </div>
      <button id="mode" type="button">
        Modo lectura
      </button>
      <Pal />

      <main>
        <section className="sector" id="top">
          <div className="pin">
            <div className="deep">
              <p className="label">SECTOR 01 · ARGENTINA</p>
              <h1>ROCCO</h1>
              <div className="glass tilt">
                <p className="sub">Lavecchia · Full Stack Junior · foco Backend Python</p>
                <p className="txt">
                  Construyo la API en Python con FastAPI y PostgreSQL y después la pantalla en React
                  y TypeScript. Graduado de la UTN, busco mi primera oportunidad en Argentina o
                  remoto para LatAm.
                </p>
                <p className="status">
                  <i aria-hidden="true" />
                  Busco mi primer rol
                </p>
                <div className="acts">
                  <a className="btn gold" href="#proyectos">
                    Ver proyectos
                  </a>
                  <CvLink />
                </div>
                <p className="proof">
                  <span>3 casos en producción</span>
                  <span>122 tests en TurnoGo</span>
                  <span>Graduado UTN</span>
                </p>
              </div>
            </div>
          </div>
        </section>

        <div id="crawl">
          <div id="stage">
            <div id="plane">
              <div id="roll">
                {PROJECTS.map((project, index) => (
                  <ProjectSector
                    key={project.slug}
                    project={project}
                    id={index === 0 ? "proyectos" : undefined}
                  />
                ))}

                <Sector>
                  <p className="label">SECTOR 05 · PROYECTOS MENORES</p>
                  <h2 className="head">Otras órbitas</h2>
                  <div className="minor">
                    {MINOR.map((p) => (
                      <article key={p.name} className="card">
                        <p className="label">{p.kind}</p>
                        <h3>{p.name}</h3>
                        <p>{p.description}</p>
                        <Tags items={p.stack} />
                        <a href={p.url} target="_blank" rel="noopener noreferrer">
                          Ver proyecto
                        </a>
                      </article>
                    ))}
                  </div>
                </Sector>

                <Sector id="habilidades">
                  <p className="label">SECTOR 06 · COORDENADAS DE NAVEGACIÓN</p>
                  <h2 className="head">Stack</h2>
                  <div className="route">
                    {FLOW.map(([name, role]) => (
                      <div key={name}>
                        <i aria-hidden="true" />
                        <b>{name}</b>
                        <small>{role}</small>
                      </div>
                    ))}
                  </div>
                  <div className="coords">
                    {STACK.map((g) => (
                      <div key={g.group}>
                        <h3>{g.group}</h3>
                        <ul>
                          {g.items.map(([name, where], i) => (
                            <li key={name}>
                              <code>
                                {g.code}-0{i + 1}
                              </code>
                              <div>
                                <span>{name}</span>
                                <small>{where}</small>
                              </div>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                  <p className="also">
                    <b>también uso</b> HTML · CSS · JavaScript
                  </p>
                  <p className="also">
                    <b>POST /api/turnos</b> 201 Created {"//"} solapes: 0 · constraint GiST
                  </p>
                </Sector>

                <Sector id="sobre-mi">
                  <p className="label">SECTOR 07 · DESTINO FINAL</p>
                  <h2 className="head">Sobre mí</h2>
                  <div className="dest">
                    <div>
                      <p>
                        Graduado de la Tecnicatura Universitaria en Programación (UTN). Trabajo el
                        modelo de datos y la API en Python, FastAPI y PostgreSQL, y la interfaz en
                        React y TypeScript.
                      </p>
                      <p style={{ marginTop: 12 }}>
                        Busco mi primer rol en un equipo donde pueda aportar desde el primer día y
                        seguir creciendo en backend.
                      </p>
                    </div>
                    <ul className="dec" aria-label="Cómo pienso">
                      {DECISIONS.map(([project, title, text]) => (
                        <li key={project}>
                          <small>{project}</small>
                          <b>{title}</b>
                          {text}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div id="contacto">
                    <h3>¿Necesitás backend y frontend en la misma persona?</h3>
                    <p style={{ maxWidth: "62ch", marginTop: 12 }}>
                      Soy graduado de la UTN y busco mi primer rol como Full Stack Junior, con foco
                      en backend Python. Argentina — presencial, híbrido o remoto para LatAm.
                    </p>
                    <div className="acts">
                      <a className="btn gold" href={MAIL}>
                        Escribime
                      </a>
                      <a className="btn" href={LINKEDIN} target="_blank" rel="noopener noreferrer">
                        LinkedIn
                      </a>
                      <a className="btn" href={GITHUB} target="_blank" rel="noopener noreferrer">
                        GitHub
                      </a>
                      <CvLink />
                    </div>
                    <p className="proof">roccolavecchia.rl@gmail.com</p>
                  </div>
                </Sector>
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer>
        <span>© {new Date().getFullYear()} Rocco Lavecchia</span>
        <a href="#top">Volver al sector 01</a>
      </footer>
    </div>
  );
}

function CvLink() {
  return (
    <a className="btn" href="/cv.pdf" download="CV-Rocco-Lavecchia.pdf">
      Descargar CV
    </a>
  );
}

function Sector({
  id,
  className,
  children,
}: {
  id?: string | undefined;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className={className ? `sector ${className}` : "sector"}>
      <div className="fly">{children}</div>
    </section>
  );
}

function Tags({ items }: { items: string[] }) {
  return (
    <ul className="tags">
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
}

function ProjectSector({ project, id }: { project: Project; id?: string | undefined }) {
  const gallery = project.images.length > 1;

  return (
    <Sector id={id} className="proj">
      <div className={`ficha ${project.plate}`}>
        <div className="vis">
          <div className={gallery ? "screen quad" : "screen"}>
            <div className="bar" aria-hidden="true">
              <i />
              <i />
              <i />
              <span>{new URL(project.url).host}</span>
            </div>
            {project.images.map((src, i) => (
              <img
                key={src}
                src={src}
                alt={
                  gallery
                    ? `Vista ${i + 1} del catálogo de ${project.name}`
                    : `Captura de la aplicación ${project.name}`
                }
              />
            ))}
          </div>
        </div>
        <div className="info">
          <p className="label">{project.sector}</p>
          <h2>{project.name}</h2>
          <p className="line">{project.tagline}</p>
          <p>{project.description}</p>
          {project.groups.map(([label, items]) => (
            <div className="grp" key={label}>
              <b>{label}</b>
              <Tags items={items} />
            </div>
          ))}
          <div className="foot">
            <div className="acts">
              <Link className="btn gold" to="/proyectos/$slug" params={{ slug: project.slug }}>
                Ver caso de estudio
              </Link>
              <a className="btn" href={project.url} target="_blank" rel="noopener noreferrer">
                Sitio web
              </a>
            </div>
            <div className="ring" aria-hidden="true">
              <b>{project.fact[0]}</b>
              <small>{project.fact[1]}</small>
            </div>
          </div>
        </div>
      </div>
    </Sector>
  );
}
