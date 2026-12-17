import type { CaseStudy } from "./types";

export const deepCreekSolutions: CaseStudy = {
  slug: "deep-creek-solutions",
  cover: { src: "/projects/covers/deep-creek-solutions.webp", width: 1600, height: 900 },
  gallery: [
    {
      src: "/projects/deep-creek-solutions.webp",
      width: 1600,
      height: 900,
      alt: {
        es: "Pantallas de productos diseñados en Deep Creek Solutions",
        en: "Screens from products designed at Deep Creek Solutions",
      },
    },
    {
      src: "/projects/deep-creek-solutions/retia-clinical.webp",
      width: 1600,
      height: 1600,
      alt: {
        es: "Retia Clinical en notebook y celular",
        en: "Retia Clinical on a laptop and a phone",
      },
    },
    {
      src: "/projects/deep-creek-solutions/retia-papeleria.webp",
      width: 1600,
      height: 1371,
      alt: {
        es: "Papelería con la identidad de Retia Health",
        en: "Stationery with the Retia Health identity",
      },
    },
    {
      src: "/projects/deep-creek-solutions/login-notebook-verde.webp",
      width: 1440,
      height: 1080,
      alt: {
        es: "Pantalla de ingreso de la aplicación en una notebook sobre fondo verde",
        en: "Application sign-in screen on a laptop over a green background",
      },
    },
    {
      src: "/projects/deep-creek-solutions/login-notebook-oscura.webp",
      width: 1440,
      height: 960,
      alt: {
        es: "Pantalla de ingreso de la aplicación en una notebook vista desde arriba",
        en: "Application sign-in screen on a laptop seen from above",
      },
    },
  ],
  logo: { src: "/projects/logo-deep-creek.png", width: 392, height: 100 },
  relatedService: "serviceUxUi",
  secondaryService: "serviceAiMvp",
  es: {
    cardTitle: "Deep Creek Solutions: productos SaaS de salud y estética",
    cardSummary:
      "Diseño de producto para plataformas de salud como Red Sanitaria y Retia Health, un odontograma interactivo y una app para profesionales de estética.",
    seoTitle: "Deep Creek: diseño de SaaS de salud",
    seoDescription:
      "Caso de estudio: diseño de producto UX/UI para SaaS de salud y estética en Deep Creek Solutions. Odontograma interactivo, flujos y prototipos.",
    h1: "Deep Creek Solutions: diseño de producto para SaaS de salud y estética",
    coverAlt: "Portada tipográfica del caso Deep Creek Solutions, productos SaaS de salud y estética",
    logoAlt: "Logo de Deep Creek Solutions",
    meta: {
      role: "Diseñador de producto UX/UI",
      years: "2020 – 2022",
      service: "UX/UI y producto",
    },
    sections: {
      context: [
        {
          type: "p",
          text: "Deep Creek Solutions desarrolla plataformas SaaS y aplicaciones web para distintas industrias. Trabajé en dos líneas: tecnología para el sector de la estética y productos de salud como Red Sanitaria y Retia Health, usados por hospitales, clínicas y consultorios odontológicos.",
        },
      ],
      challenge: [
        {
          type: "p",
          text: "Productos con mucha lógica de negocio, varios tipos de usuario y datos sensibles. En salud, había que mejorar plataformas que ya estaban en uso sin frenar el trabajo de quienes las usaban todos los días. En estética, había que diseñar desde cero un sistema de alquiler de equipos y una app para que las profesionales gestionaran su negocio.",
        },
      ],
      role: [
        {
          type: "p",
          text: "Diseñador de producto UX/UI. Diseñé flujos de usuario, wireframes, prototipos interactivos e interfaces en Figma, e implementé componentes de UI reutilizables. Trabajé con product owners, especialistas en salud y el área comercial. Fui el primer perfil dedicado a UX/UI en la empresa.",
        },
      ],
      constraints: [
        {
          type: "ul",
          items: [
            "Plataformas de salud en uso: los cambios tenían que convivir con lo existente.",
            "Usuarios con roles distintos: hospitales, clínicas y consultorios.",
            "Información clínica y de facturación, que exige cuidado en cómo se muestra y se carga.",
          ],
        },
      ],
      process: [
        {
          type: "ol",
          items: [
            "Entender cada flujo con product owners y especialistas del dominio.",
            "Mapear flujos de usuario y prototipar en Figma.",
            "Iterar en ciclos cortos con el equipo, según prácticas ágiles.",
            "Llevar lo que se repetía a componentes reutilizables para que los productos escalaran.",
          ],
        },
      ],
      decisions: [
        {
          type: "ul",
          items: [
            "Pasar el registro dental a un odontograma interactivo, una herramienta visual que los dentistas reconocen, en lugar de cargarlo como datos sueltos.",
            "Componentes de UI reutilizables compartidos entre productos, para no rediseñar lo mismo en cada uno.",
            "Para ideas nuevas, MVPs tempranos que se pudieran mostrar antes de invertir en el desarrollo completo.",
          ],
        },
      ],
      solution: [
        {
          type: "ul",
          items: [
            "Salud: mejoras de UX/UI y nuevas herramientas dentro de Red Sanitaria y Retia Health, incluido un odontograma interactivo para el registro dental y flujos de facturación automatizados.",
            "Estética: una plataforma de alquiler de equipos y una app para que las esteticistas gestionen reservas, clientes y pagos.",
            "Incubadora interna: presentaciones y MVPs tempranos para nuevas ideas de negocio, como herramientas para la venta de autos.",
          ],
        },
      ],
      tools: [
        { type: "p", text: "Figma, HTML, CSS, JavaScript, Adobe Creative Suite, Notion." },
      ],
      delivered: [
        {
          type: "ul",
          items: [
            "Odontograma interactivo para consultorios odontológicos.",
            "Mejoras de UX/UI y nuevas herramientas en dos plataformas de salud.",
            "Flujos e interfaces de una plataforma de alquiler y de una app para profesionales de estética.",
            "Componentes de UI reutilizables.",
            "MVPs tempranos para la incubadora interna.",
          ],
        },
      ],
    },
  },
  en: {
    cardTitle: "Deep Creek Solutions: health and beauty SaaS products",
    cardSummary:
      "Product design for health platforms such as Red Sanitaria and Retia Health, an interactive dental chart and an app for beauty professionals.",
    seoTitle: "Deep Creek: Health SaaS Product Design",
    seoDescription:
      "Case study: UX/UI product design for health and beauty SaaS at Deep Creek Solutions. An interactive dental chart, user flows and prototypes.",
    h1: "Deep Creek Solutions: product design for health and beauty SaaS",
    coverAlt: "Typographic cover of the Deep Creek Solutions case, health and aesthetics SaaS products",
    logoAlt: "Deep Creek Solutions logo",
    meta: {
      role: "UX/UI Product Designer",
      years: "2020 – 2022",
      service: "UX/UI and product",
    },
    sections: {
      context: [
        {
          type: "p",
          text: "Deep Creek Solutions builds SaaS platforms and web applications for different industries. I worked on two lines: technology for the beauty sector, and health products such as Red Sanitaria and Retia Health, used by hospitals, clinics and dental practices.",
        },
      ],
      challenge: [
        {
          type: "p",
          text: "Products with heavy business logic, several user types and sensitive data. In health, platforms already in use had to be improved without disrupting the people who relied on them every day. In beauty, an equipment rental system and an app for professionals to run their business had to be designed from scratch.",
        },
      ],
      role: [
        {
          type: "p",
          text: "UX/UI Product Designer. I designed user flows, wireframes, interactive prototypes and interfaces in Figma, and implemented reusable UI components. I worked with product owners, health specialists and the sales team. I was the company's first dedicated UX/UI designer.",
        },
      ],
      constraints: [
        {
          type: "ul",
          items: [
            "Health platforms in production: changes had to coexist with what was already there.",
            "Users with different roles: hospitals, clinics and dental practices.",
            "Clinical and billing information, which requires care in how it's displayed and entered.",
          ],
        },
      ],
      process: [
        {
          type: "ol",
          items: [
            "Understand each flow with product owners and domain specialists.",
            "Map user flows and prototype in Figma.",
            "Iterate in short cycles with the team, following agile practices.",
            "Turn repeated patterns into reusable components so products could scale.",
          ],
        },
      ],
      decisions: [
        {
          type: "ul",
          items: [
            "Move dental records to an interactive dental chart (odontogram), a visual tool dentists already know, instead of loose data entry.",
            "Reusable UI components shared across products, so the same thing wasn't redesigned for each one.",
            "For new ideas, early MVPs that could be shown before investing in full development.",
          ],
        },
      ],
      solution: [
        {
          type: "ul",
          items: [
            "Health: UX/UI improvements and new tools inside Red Sanitaria and Retia Health, including an interactive dental chart and automated billing flows.",
            "Beauty: an equipment rental platform and an app for estheticians to manage bookings, clients and payments.",
            "Internal incubator: pitch materials and early MVPs for new business ideas, such as car sales tools.",
          ],
        },
      ],
      tools: [
        { type: "p", text: "Figma, HTML, CSS, JavaScript, Adobe Creative Suite, Notion." },
      ],
      delivered: [
        {
          type: "ul",
          items: [
            "An interactive dental chart for dental practices.",
            "UX/UI improvements and new tools on two health platforms.",
            "Flows and interfaces for a rental platform and an app for beauty professionals.",
            "Reusable UI components.",
            "Early MVPs for the internal incubator.",
          ],
        },
      ],
    },
  },
};
