import type { CaseStudy } from "./types";

export const consultoraPrisma: CaseStudy = {
  slug: "consultora-prisma",
  cover: { src: "/projects/covers/consultora-prisma.webp", width: 1600, height: 900 },
  relatedService: "serviceWebDesign",
  secondaryService: "serviceWebDevelopment",
  status: "live",
  relatedCases: ["vivero-yvyra"],
  gallery: [
    {
      src: "/projects/mockups/consultora-prisma.webp",
      width: 1600,
      height: 1000,
      alt: {
        es: "Sitio publicado de Consultora Prisma en escritorio y celular",
        en: "Consultora Prisma's published website on desktop and mobile",
      },
    },
    {
      src: "/projects/consultora-prisma/secciones.webp",
      width: 1040,
      height: 1600,
      alt: {
        es: "Secciones del sitio de Consultora Prisma en versión móvil",
        en: "Consultora Prisma website sections on mobile",
      },
    },
    {
      src: "/projects/consultora-prisma/mobile.webp",
      width: 739,
      height: 1600,
      alt: {
        es: "Portada del sitio de Consultora Prisma en el celular",
        en: "Consultora Prisma website home screen on a phone",
      },
    },
  ],
  es: {
    cardTitle: "Consultora Prisma: sitio web de investigación social",
    cardSummary:
      "Diseño y desarrollo del sitio de una consultora de investigación social y opinión pública: servicios especializados explicados con claridad.",
    seoTitle: "Consultora Prisma: diseño y desarrollo web",
    seoDescription:
      "Caso de estudio: diseño y desarrollo web para Consultora Prisma, de investigación social y opinión pública. Contenido claro para servicios especializados.",
    h1: "Consultora Prisma: diseño y desarrollo web para una consultora de investigación social y opinión pública",
    coverAlt: "Portada tipográfica del caso Consultora Prisma, diseño y desarrollo web",
    meta: {
      role: "Diseño y desarrollo web",
      location: "La Plata, Argentina",
      platform: "Next.js",
      kind: "Sitio institucional",
      service: "Diseño y desarrollo web",
    },
    links: [
      {
        label: "Visitar el sitio",
        href: "https://www.consultoraprisma.com.ar/",
      },
    ],
    sections: {
      context: [
        {
          type: "p",
          text: "Consultora Prisma trabaja en investigación social, opinión pública, estudios electorales, estudios de mercado y análisis estratégico, con oficina en La Plata.",
        },
      ],
      challenge: [
        {
          type: "p",
          text: "Presentar servicios especializados y técnicos a quien no es del rubro, con claridad y credibilidad, en un sitio donde todo el contenido sea fácil de recorrer.",
        },
      ],
      goals: [
        {
          type: "ul",
          items: [
            "Organizar el contenido para que cada servicio se entienda rápido.",
            "Transmitir seriedad y credibilidad profesional.",
            "Ofrecer un camino claro hasta el contacto.",
          ],
        },
      ],
      role: [
        {
          type: "p",
          text: "Diseño y desarrollo web del sitio, con foco en cómo se organiza y se comunica el contenido.",
        },
      ],
      constraints: [
        {
          type: "ul",
          items: [
            "Servicios técnicos que hay que explicar sin perder precisión.",
            "Un público que mezcla clientes políticos, institucionales y de mercado.",
            "Un sitio que debe funcionar bien en celular y en escritorio.",
          ],
        },
      ],
      process: [
        {
          type: "ol",
          items: [
            "Ordenar las líneas de servicio y el resto del contenido institucional.",
            "Definir una estructura de una sola página con secciones navegables.",
            "Diseñar la interfaz y desarrollar el sitio.",
          ],
        },
      ],
      decisions: [
        {
          type: "ul",
          items: [
            "Una sola página con anclas, para recorrer todo el contenido sin cambiar de pantalla.",
            "Secciones separadas para servicios, nosotros, metodología, entregables y contacto.",
            "Un formulario de contacto protegido con reCAPTCHA.",
          ],
        },
      ],
      solution: [
        {
          type: "p",
          text: "Un sitio de una sola página con las secciones Servicios, Nosotros, Metodología, Entregables y Contacto. Los servicios se agrupan en siete líneas:",
        },
        {
          type: "ul",
          items: [
            "Política.",
            "Campaña.",
            "Testeo.",
            "Municipios.",
            "Observatorios.",
            "Tableros.",
            "Mercados.",
          ],
        },
      ],
      tools: [
        {
          type: "p",
          text: "Next.js.",
        },
      ],
      delivered: [
        {
          type: "ul",
          items: [
            "Diseño y desarrollo del sitio.",
            "Organización del contenido en cinco secciones con navegación por anclas.",
            "Presentación de siete líneas de servicio.",
            "Formulario de contacto con reCAPTCHA.",
          ],
        },
        {
          type: "p",
          text: "Estado actual: sitio publicado. No se informan métricas de tráfico, SEO ni resultados comerciales.",
        },
      ],
    },
  },
  en: {
    cardTitle: "Consultora Prisma: social research website",
    cardSummary:
      "Design and development of the site for a social research and public opinion consultancy: specialized services explained clearly.",
    seoTitle: "Consultora Prisma: Web Design and Dev",
    seoDescription:
      "Case study: web design and development for Consultora Prisma, a social research and public opinion consultancy. Clear content for specialized services.",
    h1: "Consultora Prisma: web design and development for a social research and public opinion consultancy",
    coverAlt: "Typographic cover of the Consultora Prisma case, web design and development",
    meta: {
      role: "Web design and development",
      location: "La Plata, Argentina",
      platform: "Next.js",
      kind: "Corporate website",
      service: "Web design and development",
    },
    links: [
      {
        label: "Visit the site",
        href: "https://www.consultoraprisma.com.ar/",
      },
    ],
    sections: {
      context: [
        {
          type: "p",
          text: "Consultora Prisma works in social research, public opinion, electoral studies, market research and strategic analysis, with an office in La Plata.",
        },
      ],
      challenge: [
        {
          type: "p",
          text: "Present specialized, technical services to people outside the field, with clarity and credibility, on a site where all the content is easy to move through.",
        },
      ],
      goals: [
        {
          type: "ul",
          items: [
            "Organize the content so each service is understood quickly.",
            "Convey professional seriousness and credibility.",
            "Offer a clear path to contact.",
          ],
        },
      ],
      role: [
        {
          type: "p",
          text: "Web design and development of the site, focused on how the content is organized and communicated.",
        },
      ],
      constraints: [
        {
          type: "ul",
          items: [
            "Technical services that have to be explained without losing precision.",
            "An audience that mixes political, institutional and market clients.",
            "A site that has to work well on mobile and desktop.",
          ],
        },
      ],
      process: [
        {
          type: "ol",
          items: [
            "Organize the service lines and the rest of the institutional content.",
            "Define a single-page structure with navigable sections.",
            "Design the interface and develop the site.",
          ],
        },
      ],
      decisions: [
        {
          type: "ul",
          items: [
            "A single page with anchors, so all the content can be browsed without changing screens.",
            "Separate sections for services, about us, methodology, deliverables and contact.",
            "A contact form protected with reCAPTCHA.",
          ],
        },
      ],
      solution: [
        {
          type: "p",
          text: "A single-page site with the sections Servicios, Nosotros, Metodología, Entregables and Contacto. The services are grouped into seven lines:",
        },
        {
          type: "ul",
          items: [
            "Política (Politics).",
            "Campaña (Campaign).",
            "Testeo (Testing).",
            "Municipios (Municipalities).",
            "Observatorios (Observatories).",
            "Tableros (Dashboards).",
            "Mercados (Markets).",
          ],
        },
      ],
      tools: [
        {
          type: "p",
          text: "Next.js.",
        },
      ],
      delivered: [
        {
          type: "ul",
          items: [
            "Design and development of the site.",
            "Content organized into five sections with anchor navigation.",
            "A presentation of seven service lines.",
            "A contact form with reCAPTCHA.",
          ],
        },
        {
          type: "p",
          text: "Current status: published site. No traffic, SEO or commercial results are reported.",
        },
      ],
    },
  },
};
