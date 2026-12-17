import type { CaseStudy } from "./types";

export const rexia: CaseStudy = {
  slug: "rexia",
  cover: { src: "/projects/covers/rexia.webp", width: 1600, height: 900 },
  relatedService: "serviceUxUi",
  secondaryService: "serviceGraphicDesign",
  status: "ongoing-confidential",
  relatedCases: ["start-university"],
  gallery: [
    {
      src: "/projects/mockups/rexia.webp",
      width: 1600,
      height: 1000,
      alt: {
        es: "Sitio publicado de Rexia en escritorio y celular",
        en: "Rexia's published website on desktop and mobile",
      },
    },
    {
      src: "/projects/mockups/retia.webp",
      width: 1600,
      height: 1000,
      alt: {
        es: "Sitio de Retia, un producto de Rexia, en escritorio y celular",
        en: "Retia's website, a Rexia product, on desktop and mobile",
      },
    },
    {
      src: "/projects/rexia/rexia-muro.webp",
      width: 1536,
      height: 1024,
      alt: {
        es: "Logo de Rexia aplicado a la pared de una oficina",
        en: "Rexia logo applied to an office wall",
      },
    },
    {
      src: "/projects/rexia/rexia-banner.webp",
      width: 758,
      height: 1600,
      alt: {
        es: "Banner vertical de Rexia",
        en: "Rexia vertical banner",
      },
    },
    {
      src: "/projects/rexia/rexia-linkedin.webp",
      width: 1600,
      height: 271,
      alt: {
        es: "Portada de LinkedIn de Rexia",
        en: "Rexia LinkedIn cover",
      },
    },
    {
      src: "/projects/rexia/rexia-stickers.webp",
      width: 1600,
      height: 448,
      alt: {
        es: "Plancha de stickers de Rexia",
        en: "Rexia sticker sheet",
      },
    },
    {
      src: "/projects/rexia/rexia-luma.webp",
      width: 1000,
      height: 1000,
      alt: {
        es: "Pieza digital de Rexia sobre fondo negro",
        en: "Rexia digital piece on a black background",
      },
    },
    {
      src: "/projects/rexia/retia-web.webp",
      width: 1400,
      height: 1050,
      alt: {
        es: "Sitio web de Retia en una notebook",
        en: "Retia website on a laptop",
      },
    },
    {
      src: "/projects/rexia/retia-cartel.webp",
      width: 1600,
      height: 1067,
      alt: {
        es: "Cartel de Retia en la vía pública",
        en: "Retia billboard on the street",
      },
    },
    {
      src: "/projects/rexia/retia-manual.webp",
      width: 1400,
      height: 1050,
      alt: {
        es: "Manual de procedimientos con la identidad de Retia",
        en: "Procedures manual with the Retia identity",
      },
    },
    {
      src: "/projects/rexia/retia-taza.webp",
      width: 1400,
      height: 1050,
      alt: {
        es: "Tazas con el logo de Retia",
        en: "Mugs with the Retia logo",
      },
    },
    {
      src: "/projects/rexia/retia-ruta-1.webp",
      width: 1000,
      height: 750,
      alt: {
        es: "Exploración de logo de Retia: destello verde",
        en: "Retia logo exploration: green sparkle",
      },
    },
    {
      src: "/projects/rexia/retia-ruta-2.webp",
      width: 1000,
      height: 750,
      alt: {
        es: "Exploración de logo de Retia: órbita",
        en: "Retia logo exploration: orbit",
      },
    },
    {
      src: "/projects/rexia/retia-ruta-5.webp",
      width: 1000,
      height: 750,
      alt: {
        es: "Exploración de logo de Retia: pétalos en verde y amarillo",
        en: "Retia logo exploration: green and yellow petals",
      },
    },
    {
      src: "/projects/rexia/retia-ruta-7.webp",
      width: 1000,
      height: 750,
      alt: {
        es: "Exploración de logo de Retia: hélice",
        en: "Retia logo exploration: helix",
      },
    },
  ],
  es: {
    cardTitle: "Rexia: product design para un SaaS de salud",
    cardSummary:
      "Product design y UX/UI para una plataforma de inteligencia financiera en salud, más su branding y sitio web.",
    seoTitle: "Rexia: product design en SaaS de salud",
    seoDescription:
      "Caso de estudio: product design y UX/UI para Rexia, una plataforma SaaS para sistemas de salud. Gestión de convenios, autorizaciones y flujos complejos.",
    h1: "Rexia: product design y UX/UI para una plataforma de inteligencia financiera en salud",
    coverAlt: "Portada tipográfica del caso Rexia, product design para un SaaS de salud",
    meta: {
      role: "Diseñador de producto, branding y sitio web",
      platform: "SaaS para sistemas de salud",
      kind: "Product design y UX/UI",
      service: "UX/UI y producto",
    },
    links: [
      { label: "Visitar rexia.ar", href: "https://rexia.ar/" },
      {
        label: "Visitar retia.ar",
        href: "https://retia.ar/",
        note: "Sitio de Retia, un producto de Rexia.",
      },
    ],
    sections: {
      context: [
        {
          type: "p",
          text: "Rexia es una plataforma de inteligencia financiera para sistemas de salud: financiadores, obras sociales, centros médicos e instituciones que trabajan con reglas administrativas complejas.",
        },
        {
          type: "p",
          text: "Trabajo como diseñador de producto dentro del equipo. Por confidencialidad, este caso no muestra capturas ni datos internos: describe el tipo de problema y cómo lo abordo.",
        },
      ],
      challenge: [
        {
          type: "p",
          text: "Hacer comprensibles procesos con muchas reglas: qué prestaciones cubre un convenio, bajo qué condiciones, con qué aranceles y desde cuándo, y cómo se autoriza y se audita cada prestación. La interfaz tiene que ordenar esa complejidad sin esconderla.",
        },
      ],
      goals: [
        {
          type: "ul",
          items: [
            "Estructurar la información de convenios y autorizaciones para que se pueda leer y mantener.",
            "Diseñar flujos que reflejen las reglas del negocio con claridad.",
            "Dejar visibles los estados, los resultados y el historial de cada proceso.",
          ],
        },
      ],
      role: [
        {
          type: "p",
          text: "Soy responsable del diseño de producto: flujos, estructura de la información, UX y UI para procesos complejos. Trabajo de forma interdisciplinaria con producto y desarrollo, y documento las decisiones con diagramas y especificaciones.",
        },
        {
          type: "p",
          text: "También creé el branding de Rexia y su sitio web, rexia.ar. Además diseñé el sitio de Retia, un producto de Rexia, en retia.ar.",
        },
      ],
      constraints: [
        {
          type: "ul",
          items: [
            "Reglas administrativas complejas y dependientes del tipo de institución.",
            "Información sensible: no se pueden mostrar pantallas ni datos internos.",
            "Un producto en evolución, que se diseña junto con producto y desarrollo.",
          ],
        },
      ],
      process: [
        {
          type: "ol",
          items: [
            "Entender las reglas del dominio junto con producto.",
            "Mapear los flujos y la estructura de la información con diagramas funcionales.",
            "Documentar los flujos y las especificaciones de producto para el equipo de desarrollo.",
            "Diseñar la UX y la UI de cada proceso y ajustarla con el equipo.",
            "Usar herramientas de IA para explorar alternativas y documentar soluciones de diseño; las decisiones las tomo yo.",
          ],
        },
      ],
      decisions: [
        {
          type: "ul",
          items: [
            "Modelar primero el flujo y la estructura de la información, y recién después la interfaz.",
            "Tratar los estados, la trazabilidad y el historial de cambios como parte central de la experiencia, no como un agregado.",
            "Documentar cada flujo para que producto y desarrollo trabajen sobre el mismo entendimiento.",
          ],
        },
      ],
      solution: [
        {
          type: "p",
          text: "El trabajo se organiza en dos áreas funcionales del producto.",
        },
        {
          type: "ul",
          items: [
            "Gestión de convenios: prestaciones y códigos, coberturas y condiciones, aranceles, coseguros y topes, fechas de vigencia, importación vía Excel e historial de versiones y cambios.",
            "Autorizaciones: flujos de autorización, análisis de prestaciones e ítems, visualización de estados y resultados, y trazabilidad y auditoría.",
          ],
        },
      ],
      tools: [
        {
          type: "p",
          text: "Diagramas funcionales, documentación de flujos, especificaciones de producto y herramientas de IA para explorar y documentar soluciones de diseño.",
        },
        {
          type: "p",
          text: "Contexto del producto: Angular, NestJS, Prisma y Supabase en un monorepo. Es el stack del equipo de desarrollo; no es código mío.",
        },
      ],
      delivered: [
        {
          type: "ul",
          items: [
            "Flujos y estructura de información para convenios y autorizaciones.",
            "Diseño UX y UI de procesos complejos.",
            "Diagramas funcionales y documentación de flujos.",
            "Especificaciones de producto.",
          ],
        },
        {
          type: "p",
          text: "Estado actual: el trabajo de producto es en curso y confidencial, sin capturas ni datos internos. No se informan métricas.",
        },
      ],
    },
  },
  en: {
    cardTitle: "Rexia: product design for a healthcare SaaS",
    cardSummary:
      "Product design and UX/UI for a financial intelligence platform in healthcare, plus its branding and website.",
    seoTitle: "Rexia: Healthcare SaaS Product Design",
    seoDescription:
      "Case study: product design and UX/UI for Rexia, a SaaS platform for health systems. Agreement management, authorizations and complex flows.",
    h1: "Rexia: product design and UX/UI for a financial intelligence platform in healthcare",
    coverAlt: "Typographic cover of the Rexia case, product design for a healthcare SaaS",
    meta: {
      role: "Product designer, branding and website",
      platform: "SaaS for health systems",
      kind: "Product design and UX/UI",
      service: "UX/UI and product",
    },
    links: [
      { label: "Visit rexia.ar", href: "https://rexia.ar/" },
      {
        label: "Visit retia.ar",
        href: "https://retia.ar/",
        note: "Website for Retia, a Rexia product.",
      },
    ],
    sections: {
      context: [
        {
          type: "p",
          text: "Rexia is a financial intelligence platform for health systems: payers, social health insurers, medical centers and institutions that work with complex administrative rules.",
        },
        {
          type: "p",
          text: "I work as a product designer inside the team. Because of confidentiality, this case shows no screenshots or internal data: it describes the kind of problem and how I approach it.",
        },
      ],
      challenge: [
        {
          type: "p",
          text: "Make rule-heavy processes understandable: which services an agreement covers, under what conditions, at what rates and from what date, and how each service is authorized and audited. The interface has to organize that complexity without hiding it.",
        },
      ],
      goals: [
        {
          type: "ul",
          items: [
            "Structure agreement and authorization information so it can be read and maintained.",
            "Design flows that reflect the business rules clearly.",
            "Keep statuses, results and the history of each process visible.",
          ],
        },
      ],
      role: [
        {
          type: "p",
          text: "I am responsible for product design: flows, information structure, UX and UI for complex processes. I work across disciplines with product and engineering, and I document decisions with diagrams and specifications.",
        },
        {
          type: "p",
          text: "I also created Rexia's branding and its website, rexia.ar. I also designed the website for Retia, a Rexia product, at retia.ar.",
        },
      ],
      constraints: [
        {
          type: "ul",
          items: [
            "Complex administrative rules that depend on the type of institution.",
            "Sensitive information: no screens or internal data can be shown.",
            "A product that keeps evolving and is designed together with product and engineering.",
          ],
        },
      ],
      process: [
        {
          type: "ol",
          items: [
            "Understand the domain rules together with product.",
            "Map flows and information structure with functional diagrams.",
            "Document flows and product specifications for the engineering team.",
            "Design the UX and UI of each process and refine it with the team.",
            "Use AI tools to explore alternatives and document design solutions; the decisions are mine.",
          ],
        },
      ],
      decisions: [
        {
          type: "ul",
          items: [
            "Model the flow and the information structure first, and the interface after.",
            "Treat statuses, traceability and change history as a core part of the experience, not an add-on.",
            "Document each flow so product and engineering work from the same understanding.",
          ],
        },
      ],
      solution: [
        {
          type: "p",
          text: "The work is organized around two functional areas of the product.",
        },
        {
          type: "ul",
          items: [
            "Agreement management: services and codes, coverage and conditions, rates, copayments and caps, validity dates, Excel import, and version and change history.",
            "Authorizations: authorization flows, analysis of services and items, display of statuses and results, and traceability and audit.",
          ],
        },
      ],
      tools: [
        {
          type: "p",
          text: "Functional diagrams, flow documentation, product specifications and AI tools to explore and document design solutions.",
        },
        {
          type: "p",
          text: "Product context: Angular, NestJS, Prisma and Supabase in a monorepo. This is the engineering team's stack; it is not my code.",
        },
      ],
      delivered: [
        {
          type: "ul",
          items: [
            "Flows and information structure for agreements and authorizations.",
            "UX and UI design for complex processes.",
            "Functional diagrams and flow documentation.",
            "Product specifications.",
          ],
        },
        {
          type: "p",
          text: "Current status: the product work is ongoing and confidential, with no screenshots or internal data. No metrics are reported.",
        },
      ],
    },
  },
};
