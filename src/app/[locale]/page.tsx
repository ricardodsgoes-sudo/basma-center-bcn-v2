import Image from "next/image";
import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";

type IconName =
  | "user"
  | "sparkle"
  | "lotus"
  | "shield"
  | "team"
  | "tech"
  | "flower"
  | "calendar"
  | "arrow"
  | "quote"
  | "star";

const navItems = ["Inicio", "Tratamientos", "Sobre nosotros", "Resultados", "Contacto"];

const floatingCards = [
  {
    icon: "user",
    title: "Valoracion personalizada",
    text: "Analizamos tu piel y disenamos tu plan ideal.",
    className: "hero-card--one",
  },
  {
    icon: "sparkle",
    title: "Resultados naturales",
    text: "Armonia, frescura y confianza duradera.",
    className: "hero-card--two",
  },
  {
    icon: "lotus",
    title: "Tratamientos faciales",
    text: "Protocolos avanzados para una piel saludable.",
    className: "hero-card--three",
  },
  {
    icon: "shield",
    title: "Seguridad medica",
    text: "Profesionales medicos y productos de calidad.",
    className: "hero-card--four",
  },
] as const;

const benefits = [
  { icon: "team", title: "Atencion", text: "personalizada" },
  { icon: "tech", title: "Tecnologia", text: "avanzada" },
  { icon: "shield", title: "Protocolos", text: "seguros" },
  { icon: "flower", title: "Ambiente", text: "exclusivo" },
] as const;

const treatments = [
  {
    name: "Dermapen personalizado",
    text: "Microagujas para estimular colageno y renovar la piel.",
    image: "/images/hero-facial.webp",
  },
  {
    name: "Hidratacion de labios",
    text: "Aporta volumen y suavidad con resultados naturales.",
    image: "/images/facial-glow.webp",
  },
  {
    name: "Dermaplaning",
    text: "Exfoliacion suave que elimina celulas muertas.",
    image: "/images/founder-mirror.webp",
  },
  {
    name: "Radiofrecuencia facial",
    text: "Estimula el colageno para una piel mas firme y luminosa.",
    image: "/images/facial-laser.webp",
  },
  {
    name: "Peeling Quimico",
    text: "Renueva tu piel eliminando celulas danadas.",
    image: "/images/facial-glow.webp",
  },
  {
    name: "Glow Up",
    text: "Consigue una piel radiante y llena de vitalidad.",
    image: "/images/about-flowerwall.webp",
  },
  {
    name: "Hidratacion Facial Profunda",
    text: "Recupera la hidratacion y mejora la calidad de tu piel.",
    image: "/images/hero-facial.webp",
  },
  {
    name: "Vitaminas NCTF de Fillmed",
    text: "Revitaliza tu piel con un coctel de antioxidantes.",
    image: "/images/corporal-meso.webp",
  },
  {
    name: "HIFU Facial Parcial",
    text: "Tratamiento localizado para reafirmar y tensar la piel.",
    image: "/images/facial-laser.webp",
  },
  {
    name: "HIFU Facial Completo",
    text: "Reafirma y redefine el rostro de forma no invasiva.",
    image: "/images/corporal-papada.webp",
  },
  {
    name: "Higiene Platinum",
    text: "Limpieza facial que incluye radiofrecuencia.",
    image: "/images/team-arc.webp",
  },
  {
    name: "Higiene Gold",
    text: "Limpieza avanzada que purifica y revitaliza.",
    image: "/images/about-bebeautiful.webp",
  },
  {
    name: "Higiene Premium",
    text: "Limpieza facial profunda personalizada.",
    image: "/images/facial-glow.webp",
  },
] as const;

const results = [
  "/images/facial-glow.webp",
  "/images/corporal-papada.webp",
  "/images/founder-mirror.webp",
  "/images/hero-facial.webp",
] as const;

const testimonials = [
  {
    quote:
      "El trato es impecable y los resultados naturales. Me siento en las mejores manos cada vez que vengo.",
    name: "Laura M.",
  },
  {
    quote:
      "Encantada con la hidratacion facial profunda, mi piel esta mas luminosa que nunca.",
    name: "Carmen G.",
  },
  {
    quote:
      "Profesionales, cercanas y con un gusto exquisito. Basma Center es mi lugar de confianza.",
    name: "Sofia R.",
  },
] as const;

function Icon({ name }: { name: IconName }) {
  const paths: Record<IconName, React.ReactNode> = {
    user: (
      <>
        <circle cx="12" cy="8" r="3.2" />
        <path d="M5.8 20c.9-3.3 3-5 6.2-5s5.3 1.7 6.2 5" />
      </>
    ),
    sparkle: (
      <>
        <path d="M12 3l1.7 5.2L19 10l-5.3 1.8L12 17l-1.7-5.2L5 10l5.3-1.8L12 3z" />
        <path d="M18.5 15.5l.7 2.1 2.1.7-2.1.7-.7 2.1-.7-2.1-2.1-.7 2.1-.7.7-2.1z" />
      </>
    ),
    lotus: (
      <>
        <path d="M12 19c-3.8-2.1-5.9-5-6.2-8.8 3.4.5 5.5 2.4 6.2 5.6.7-3.2 2.8-5.1 6.2-5.6-.3 3.8-2.4 6.7-6.2 8.8z" />
        <path d="M12 15.8C9.7 13.3 9.7 10.3 12 7c2.3 3.3 2.3 6.3 0 8.8z" />
        <path d="M4 15.5c2.1 2.4 4.8 3.6 8 3.6s5.9-1.2 8-3.6" />
      </>
    ),
    shield: (
      <>
        <path d="M12 3.5l6.5 2.6v5.1c0 4-2.2 7.1-6.5 9.3-4.3-2.2-6.5-5.3-6.5-9.3V6.1L12 3.5z" />
        <path d="M9.3 12.1l1.8 1.8 3.8-4" />
      </>
    ),
    team: (
      <>
        <circle cx="8.3" cy="8.2" r="2.6" />
        <circle cx="16.2" cy="9.2" r="2.2" />
        <path d="M3.7 19c.6-3.4 2.2-5.1 4.8-5.1 2.5 0 4.1 1.7 4.7 5.1" />
        <path d="M13.5 18.5c.4-2.4 1.7-3.6 3.7-3.6 1.8 0 3 1.2 3.5 3.6" />
      </>
    ),
    tech: (
      <>
        <path d="M4 12h16" />
        <path d="M12 4v16" />
        <circle cx="12" cy="12" r="3" />
        <circle cx="5" cy="12" r="1.5" />
        <circle cx="19" cy="12" r="1.5" />
        <circle cx="12" cy="5" r="1.5" />
        <circle cx="12" cy="19" r="1.5" />
      </>
    ),
    flower: (
      <>
        <circle cx="12" cy="12" r="1.8" />
        <path d="M12 3.7c1.7 2.1 1.7 3.9 0 5.5-1.7-1.6-1.7-3.4 0-5.5z" />
        <path d="M12 20.3c-1.7-2.1-1.7-3.9 0-5.5 1.7 1.6 1.7 3.4 0 5.5z" />
        <path d="M3.7 12c2.1-1.7 3.9-1.7 5.5 0-1.6 1.7-3.4 1.7-5.5 0z" />
        <path d="M20.3 12c-2.1 1.7-3.9 1.7-5.5 0 1.6-1.7 3.4-1.7 5.5 0z" />
      </>
    ),
    calendar: (
      <>
        <path d="M7 3v4M17 3v4M4.5 8h15" />
        <rect x="4.5" y="5.5" width="15" height="15" rx="2" />
      </>
    ),
    arrow: <path d="M5 12h14M14 6l6 6-6 6" />,
    quote: <path d="M8.8 7C6.9 8.4 6 10 6 12v4h5v-5H8.3c.1-1.1.9-2.1 2.3-3L8.8 7zm8 0C14.9 8.4 14 10 14 12v4h5v-5h-2.7c.1-1.1.9-2.1 2.3-3L16.8 7z" />,
    star: <path d="M12 3.7l2.4 4.9 5.4.8-3.9 3.8.9 5.4-4.8-2.6-4.8 2.6.9-5.4-3.9-3.8 5.4-.8L12 3.7z" />,
  };

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      {paths[name]}
    </svg>
  );
}

function ReservationButton({ light = false }: { light?: boolean }) {
  return (
    <a className={light ? "btn btn--light" : "btn"} href="#contacto">
      Reserva tu cita <Icon name="calendar" />
    </a>
  );
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return (
    <>
      <header className="site-header">
        <a className="brand" href="#inicio" aria-label="Basma Center">
          <Image src="/logo.svg" alt="Basma Center" width={146} height={88} priority />
        </a>
        <nav aria-label="Principal">
          {navItems.map((item) => (
            <a key={item} href={`#${item.toLowerCase().replaceAll(" ", "-")}`}>
              {item}
            </a>
          ))}
        </nav>
        <ReservationButton />
      </header>

      <main>
        <section id="inicio" className="hero">
          <div className="hero-arch" />
          <div className="hero-copy">
            <div className="hero-text">
              <span className="pill">Clinica de medicina estetica en Barcelona</span>
              <h1>
                Belleza natural,
                <br />
                <em>cuidado</em> experto
              </h1>
              <p>Tratamientos personalizados que realzan tu belleza con resultados naturales y armoniosos.</p>
              <div className="hero-actions">
                <ReservationButton />
                <a className="btn btn--outline" href="#tratamientos">
                  Descubre tratamientos
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="benefits" aria-label="Beneficios" data-animate>
          {benefits.map((item) => (
            <div className="benefit" key={`${item.title}-${item.text}`}>
              <Icon name={item.icon} />
              <p>
                <strong>{item.title}</strong>
                <span>{item.text}</span>
              </p>
            </div>
          ))}
        </section>

        <section id="tratamientos" className="treatments-section">
          <div className="section-heading" data-animate>
            <span>Tratamientos</span>
            <h2>Descubre nuestros tratamientos faciales</h2>
          </div>
          <div className="treatment-grid">
            {treatments.map((treatment, index) => (
              <article
                className="treatment-card"
                key={treatment.name}
                data-animate
                data-delay={String(Math.min(index * 55, 330))}
              >
                <div className="treatment-media">
                  <Image src={treatment.image} alt="" fill sizes="(max-width: 640px) 50vw, (max-width: 780px) 33vw, 270px" />
                </div>
                <span className="treatment-icon">
                  <Icon name="flower" />
                </span>
                <h3>{treatment.name}</h3>
                <p>{treatment.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="sobre-nosotros" className="about-section">
          <div className="about-copy" data-animate>
            <span>Sobre Basma Center</span>
            <h2>Medicina estetica que cuida de ti</h2>
            <p>
              En Basma Center combinamos experiencia medica, tecnologia de ultima generacion y una vision
              personalizada para ayudarte a sentirte bien por dentro y por fuera.
            </p>
            <p>
              Creemos en la belleza natural, en resultados sutiles y en el cuidado de la piel a largo plazo.
            </p>
            <a className="btn" href="#contacto">
              Conoce nuestra clinica <Icon name="arrow" />
            </a>
          </div>
          <div className="about-gallery" data-animate data-delay="120">
            <div>
              <Image src="/images/about-bebeautiful.webp" alt="" fill sizes="(max-width: 640px) 100vw, 380px" />
            </div>
            <div>
              <Image src="/images/about-flowerwall.webp" alt="" fill sizes="(max-width: 640px) 100vw, 330px" />
            </div>
            <div>
              <Image src="/images/clinic-exterior.webp" alt="" fill sizes="(max-width: 640px) 100vw, 260px" />
            </div>
          </div>
        </section>

        <section id="resultados" className="results-section">
          <h2 data-animate>Resultados reales</h2>
          <div className="results-carousel">
            <button aria-label="Anterior">‹</button>
            {results.map((src, index) => (
              <article
                className="result-card"
                key={src}
                data-animate
                data-delay={String(index * 80)}
              >
                <Image src={src} alt={`Resultado ${index + 1}`} fill sizes="(max-width: 780px) 50vw, 260px" />
                <span />
              </article>
            ))}
            <button aria-label="Siguiente">›</button>
          </div>
          <p>Los resultados pueden variar segun cada persona. Consulta a nuestro equipo medico.</p>
        </section>

        <section className="testimonials-section">
          <h2 data-animate>Lo que opinan nuestras pacientes</h2>
          <div className="testimonial-grid">
            {testimonials.map((item, index) => (
              <article className="testimonial-card" key={item.name} data-animate data-delay={String(index * 90)}>
                <Icon name="quote" />
                <p>{item.quote}</p>
                <div>
                  <span className="stars">
                    {Array.from({ length: 5 }).map((_, index) => (
                      <Icon name="star" key={index} />
                    ))}
                  </span>
                  <strong>{item.name}</strong>
                </div>
              </article>
            ))}
          </div>
          <div className="dots" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
        </section>

        <section id="contacto" className="final-cta">
          <div data-animate>
            <h2>Tu mejor version empieza aqui</h2>
            <p>Reserva tu cita y dejanos cuidar de ti.</p>
          </div>
          <div data-animate data-delay="120">
            <ReservationButton light />
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-brand">
          <Image src="/logo.svg" alt="Basma Center" width={132} height={80} />
          <p>Medicina estetica en Barcelona. Tratamientos personalizados para realzar tu belleza natural.</p>
        </div>
        <div>
          <h3>Navegacion</h3>
          <a href="#inicio">Inicio</a>
          <a href="#tratamientos">Tratamientos</a>
          <a href="#sobre-nosotros">Sobre nosotros</a>
          <a href="#resultados">Resultados</a>
        </div>
        <div>
          <h3>Informacion</h3>
          <a href="#contacto">Preguntas frecuentes</a>
          <a href="#contacto">Politica de privacidad</a>
          <a href="#contacto">Aviso legal</a>
          <a href="#contacto">Politica de cookies</a>
        </div>
        <div>
          <h3>Contacto</h3>
          <p>Barcelona, Espana</p>
          <p>+34 000 000 000</p>
          <p>hola@basmacenter.es</p>
          <div className="socials">
            <span>in</span>
            <span>f</span>
            <span>ig</span>
          </div>
        </div>
        <small>© 2026 Basma Center. Todos los derechos reservados.</small>
      </footer>
    </>
  );
}
