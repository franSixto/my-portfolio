import type { Locale } from "@/i18n/routes";
import type { CtaCopy, PageSeo } from "./types";

export type ProjectsContent = {
  seo: PageSeo;
  h1: string;
  intro: string;
  /** Shown when the list has no entries. */
  empty: string;
  cta: Omit<CtaCopy, "text">;
};

export const projectsContent: Record<Locale, ProjectsContent> = {
  es: {
    seo: {
      title: "Proyectos de diseño UX/UI y producto",
      description:
        "Casos de diseño UX/UI y de producto, diseño web y gráfico: plataformas educativas, SaaS de salud, un juego de cartas, señalética y carteles.",
    },
    h1: "Proyectos y casos de estudio",
    intro:
      "Productos digitales, sitios web y diseño gráfico, para clientes y en proyectos propios. En cada caso cuento el contexto, mi rol, las decisiones que tomé y qué se entregó.",
    empty: "No hay proyectos disponibles en este momento.",
    cta: { heading: "¿Tenés un proyecto parecido?", button: "Contame tu proyecto" },
  },
  en: {
    seo: {
      title: "UX/UI & Product Design Projects",
      description:
        "UX/UI, product, web and graphic design case studies: education platforms, health SaaS, a card game, signage and posters.",
    },
    h1: "Projects and case studies",
    intro:
      "Digital products, websites and graphic design, for clients and in my own projects. Each case covers the context, my role, the decisions I made and what was delivered.",
    empty: "No projects available right now.",
    cta: { heading: "Working on something similar?", button: "Tell me about your project" },
  },
};
