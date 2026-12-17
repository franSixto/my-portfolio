import type { CaseStudy } from "./types";

export const sixtickers: CaseStudy = {
  slug: "sixtickers",
  cover: { src: "/projects/covers/sixtickers.webp", width: 1600, height: 900 },
  relatedService: "serviceUxUi",
  status: "live",
  gallery: [
    {
      src: "/projects/sixtickers/six-home.webp",
      width: 1600,
      height: 1000,
      alt: {
        es: "Inicio de Sixtickers",
        en: "Sixtickers home screen",
      },
    },
    {
      src: "/projects/sixtickers/six-sobre.webp",
      width: 1600,
      height: 1000,
      alt: {
        es: "Sobre holográfico cerrado",
        en: "Closed holographic pack",
      },
    },
    {
      src: "/projects/sixtickers/six-reinos.webp",
      width: 1600,
      height: 1000,
      alt: {
        es: "Atlas de los reinos",
        en: "Atlas of the kingdoms",
      },
    },
    {
      src: "/projects/sixtickers/six-jugar.webp",
      width: 1600,
      height: 1000,
      alt: {
        es: "Mapa de la campaña",
        en: "Campaign map",
      },
    },
    {
      src: "/projects/sixtickers/tapete-mapa.webp",
      width: 1400,
      height: 875,
      alt: {
        es: "El Reino Dorado sobre el tapete",
        en: "The Golden Kingdom on the tabletop",
      },
    },
    {
      src: "/projects/sixtickers/tapete-batalla.webp",
      width: 1400,
      height: 875,
      alt: {
        es: "Batalla en el Reino de Fuego",
        en: "Battle in the Fire Kingdom",
      },
    },
    {
      src: "/projects/sixtickers/tapete-sobre.webp",
      width: 1400,
      height: 875,
      alt: {
        es: "Cartas reveladas de un sobre",
        en: "Cards revealed from a pack",
      },
    },
    {
      src: "/projects/sixtickers/tapete-carta.webp",
      width: 1400,
      height: 875,
      alt: {
        es: "Carta holográfica de Pyrion",
        en: "Holographic card of Pyrion",
      },
    },
    {
      src: "/projects/sixtickers/six-dorso.webp",
      width: 560,
      height: 823,
      alt: {
        es: "Dorso de las cartas de Sixtickers",
        en: "Back of the Sixtickers cards",
      },
    },
    {
      src: "/projects/sixtickers/st-dragon-emperador-cosmico.webp",
      width: 560,
      height: 560,
      alt: {
        es: "Criatura de Sixtickers: dragón emperador cósmico",
        en: "Sixtickers creature: cosmic emperor dragon",
      },
    },
    {
      src: "/projects/sixtickers/st-canguro-boxeador-combate.webp",
      width: 560,
      height: 560,
      alt: {
        es: "Criatura de Sixtickers: canguro boxeador combate",
        en: "Sixtickers creature: combat boxing kangaroo",
      },
    },
    {
      src: "/projects/sixtickers/st-gato-angelical.webp",
      width: 560,
      height: 560,
      alt: {
        es: "Criatura de Sixtickers: gato angelical",
        en: "Sixtickers creature: angelic cat",
      },
    },
    {
      src: "/projects/sixtickers/st-mariposa-cosmica-estelar.webp",
      width: 560,
      height: 560,
      alt: {
        es: "Criatura de Sixtickers: mariposa cósmica estelar",
        en: "Sixtickers creature: stellar cosmic butterfly",
      },
    },
    {
      src: "/projects/sixtickers/st-croco-pulpo.webp",
      width: 560,
      height: 560,
      alt: {
        es: "Criatura de Sixtickers: croco pulpo",
        en: "Sixtickers creature: croc octopus",
      },
    },
    {
      src: "/projects/sixtickers/st-tortuga-karateca.webp",
      width: 560,
      height: 560,
      alt: {
        es: "Criatura de Sixtickers: tortuga karateca",
        en: "Sixtickers creature: karate turtle",
      },
    },
    {
      src: "/projects/sixtickers/st-oso-guerrero-boreal.webp",
      width: 560,
      height: 560,
      alt: {
        es: "Criatura de Sixtickers: oso guerrero boreal",
        en: "Sixtickers creature: boreal warrior bear",
      },
    },
    {
      src: "/projects/sixtickers/st-pulpo-gigante-mecanico.webp",
      width: 560,
      height: 560,
      alt: {
        es: "Criatura de Sixtickers: pulpo gigante mecánico",
        en: "Sixtickers creature: giant mechanical octopus",
      },
    },
  ],
  es: {
    cardTitle: "Sixtickers: un juego de cartas que se juega en el navegador",
    cardSummary:
      "Proyecto personal: 104 bestias, trece reinos, sobres holográficos y una campaña contra el Señor del Reino Sombrío. Diseño, mundo, interfaz y código.",
    seoTitle: "Sixtickers: juego de cartas web",
    seoDescription:
      "Caso de estudio: Sixtickers, juego de cartas propio con 104 bestias y trece reinos. Diseño, mundo, interfaz y código; ilustración y video con IA.",
    h1: "Sixtickers: diseño, mundo, interfaz y código de un juego de cartas que se juega en el navegador",
    coverAlt: "Portada tipográfica del caso Sixtickers, un juego de cartas propio",
    meta: {
      role: "Diseño, mundo, interfaz y código",
      platform: "Navegador",
      kind: "Proyecto personal",
      service: "Diseño de juego y de producto",
    },
    links: [{ label: "Jugar a Sixtickers", href: "https://sixtickers.vercel.app" }],
    sections: {
      context: [
        {
          type: "p",
          text: "Sixtickers es un juego de cartas que se juega en el navegador: 104 bestias, trece reinos, sobres holográficos y una campaña contra el Señor del Reino Sombrío. Es un proyecto personal, y el diseño, el mundo, la interfaz y el código son míos. La ilustración y el video están asistidos con IA.",
        },
        {
          type: "p",
          text: "El Tapete de los Reinos es un prototipo en 3D de la campaña: cada reino es un diorama de cartón apoyado sobre una mesa de juego.",
        },
      ],
      challenge: [
        {
          type: "p",
          text: "Que un mismo proyecto reuniera un mundo, sus criaturas y una interfaz para jugarlo, y que todo se sintiera parte del mismo juego.",
        },
      ],
      role: [
        {
          type: "p",
          text: "Todo el proyecto: el diseño del juego, la construcción del mundo, la interfaz y el código. La ilustración y el video se hicieron con asistencia de IA.",
        },
      ],
      constraints: [
        {
          type: "ul",
          items: [
            "Un juego pensado para jugarse en el navegador.",
            "Ilustración y video asistidos con IA.",
          ],
        },
      ],
      process: [
        {
          type: "p",
          text: "Las piezas de la galería siguen el recorrido de quien juega: el inicio, el sobre holográfico que se abre, el atlas de los reinos y el mapa de la campaña. El Tapete de los Reinos lleva esa campaña a un prototipo en 3D.",
        },
      ],
      decisions: [
        {
          type: "ul",
          items: [
            "Un mundo de 104 bestias repartidas en trece reinos.",
            "Sobres holográficos como forma de revelar las cartas.",
            "Una campaña con un antagonista: el Señor del Reino Sombrío.",
            "En el prototipo en 3D, cada reino como un diorama de cartón sobre una mesa de juego.",
          ],
        },
      ],
      solution: [
        {
          type: "ul",
          items: [
            "Un juego de cartas que se juega en el navegador.",
            "104 bestias y trece reinos.",
            "Sobres holográficos y un dorso de carta propio.",
            "Un mapa de campaña y un atlas de los reinos.",
            "El Tapete de los Reinos, un prototipo en 3D de la campaña.",
          ],
        },
      ],
      tools: [
        {
          type: "p",
          text: "Código propio para el juego y la interfaz; ilustración y video asistidos con IA.",
        },
      ],
      delivered: [
        {
          type: "ul",
          items: [
            "El juego, con su mundo, su interfaz y su código.",
            "Las 104 bestias y los trece reinos.",
            "El prototipo en 3D del Tapete de los Reinos.",
          ],
        },
        {
          type: "p",
          text: "Estado actual: juego publicado y disponible en línea. No se informan métricas de uso.",
        },
      ],
    },
  },
  en: {
    cardTitle: "Sixtickers: a card game played in the browser",
    cardSummary:
      "A personal project: 104 beasts, thirteen kingdoms, holographic packs and a campaign against the Lord of the Shadow Kingdom. Design, world, interface and code.",
    seoTitle: "Sixtickers: a browser card game",
    seoDescription:
      "Case study: Sixtickers, my own card game with 104 beasts and thirteen kingdoms. Design, world, interface and code; AI-assisted art and video.",
    h1: "Sixtickers: design, world, interface and code of a card game played in the browser",
    coverAlt: "Typographic cover of the Sixtickers case, an own card game",
    meta: {
      role: "Design, world, interface and code",
      platform: "Browser",
      kind: "Personal project",
      service: "Game and product design",
    },
    links: [{ label: "Play Sixtickers", href: "https://sixtickers.vercel.app" }],
    sections: {
      context: [
        {
          type: "p",
          text: "Sixtickers is a card game played in the browser: 104 beasts, thirteen kingdoms, holographic packs and a campaign against the Lord of the Shadow Kingdom. It is a personal project, and the design, the world, the interface and the code are mine. The illustration and the video are AI-assisted.",
        },
        {
          type: "p",
          text: "The Tapete de los Reinos (the Kingdoms' Tabletop) is a 3D prototype of the campaign: each kingdom is a cardboard diorama resting on a game table.",
        },
      ],
      challenge: [
        {
          type: "p",
          text: "To bring a world, its creatures and an interface to play it into a single project, and make it all feel like part of the same game.",
        },
      ],
      role: [
        {
          type: "p",
          text: "The whole project: game design, world building, the interface and the code. The illustration and the video were made with AI assistance.",
        },
      ],
      constraints: [
        {
          type: "ul",
          items: [
            "A game meant to be played in the browser.",
            "AI-assisted illustration and video.",
          ],
        },
      ],
      process: [
        {
          type: "p",
          text: "The pieces in the gallery follow the player's path: the home screen, the holographic pack being opened, the atlas of the kingdoms and the campaign map. The Tapete de los Reinos takes that campaign into a 3D prototype.",
        },
      ],
      decisions: [
        {
          type: "ul",
          items: [
            "A world of 104 beasts spread across thirteen kingdoms.",
            "Holographic packs as the way to reveal the cards.",
            "A campaign with an antagonist: the Lord of the Shadow Kingdom.",
            "In the 3D prototype, each kingdom as a cardboard diorama on a game table.",
          ],
        },
      ],
      solution: [
        {
          type: "ul",
          items: [
            "A card game played in the browser.",
            "104 beasts and thirteen kingdoms.",
            "Holographic packs and a card back of its own.",
            "A campaign map and an atlas of the kingdoms.",
            "The Tapete de los Reinos, a 3D prototype of the campaign.",
          ],
        },
      ],
      tools: [
        {
          type: "p",
          text: "Custom code for the game and the interface; AI-assisted illustration and video.",
        },
      ],
      delivered: [
        {
          type: "ul",
          items: [
            "The game, with its world, its interface and its code.",
            "The 104 beasts and the thirteen kingdoms.",
            "The 3D prototype of the Tapete de los Reinos.",
          ],
        },
        {
          type: "p",
          text: "Current status: game published and available online. No usage metrics are reported.",
        },
      ],
    },
  },
};
