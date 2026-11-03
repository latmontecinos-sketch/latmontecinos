import { both, type T } from "./ui";

export type Link = { label: T; href: string };

export type Project = {
  name: string;
  summary: T;
  tags: string[];
  status?: T;
  links: Link[];
  /** Está desplegado y se puede abrir hoy (cuenta para la cifra del hero). */
  live?: boolean;
  /** Captura del producto en vivo; solo la lleva el proyecto destacado. */
  image?: { src: string; alt: T; width: number; height: number };
  /** Problema, dificultad y uso real: lo que un revisor lee para juzgar criterio. */
  caseStudy?: { heading: T; body: T }[];
};

export type CommunityItem = {
  title: T;
  org: T;
  period: T;
  detail: T;
  href?: string;
};

/** La URL pública del sitio: la usan metadata, sitemap y robots. */
export const SITE_URL = "https://latmontecinos.vercel.app";

export const profile = {
  name: "Alejandro Tintaya Montecinos",
  role: {
    es: "Desarrollo web · blockchain e IA aplicada",
    en: "Web development · blockchain and applied AI",
  } satisfies T,
  location: both("La Paz, Bolivia"),
  tagline: {
    es: "Construyo sitios y herramientas web, bots de Telegram e integraciones con APIs. También exploro blockchain e inteligencia artificial a través de proyectos propios y colaborativos.",
    en: "I build websites, web tools, Telegram bots and API integrations. I also explore blockchain and AI through personal and collaborative projects.",
  } satisfies T,
  email: "latmontecinos@gmail.com",
};

export const socials = {
  github: "https://github.com/latmontecinos-sketch",
  linkedin:
    "https://www.linkedin.com/in/alejandro-tintaya-montecinos-381ba2235/",
  x: "https://x.com/AlexCriptoPro",
  youtube: "https://www.youtube.com/@AlexCriptomonedas",
  telegramChannel: "https://t.me/AlexCriptoAnuncios",
  // Contacto directo por WhatsApp (+591 73259109): wa.me pide el numero con
  // codigo de pais, sin "+" ni espacios.
  whatsapp: "https://wa.me/59173259109",
};

/**
 * Los dos atajos del final de Contacto. Cada uno abre WhatsApp con el mensaje
 * ya escrito (`?text=` de wa.me), asi quien llega no tiene que pensar como
 * empezar y el ya sabe de que va antes de responder.
 */
export const contactIntents: { label: T; message: T }[] = [
  {
    label: { es: "Quiero trabajar contigo", en: "I want to work with you" },
    message: {
      es: "Hola Alejandro, vi tu portafolio y estoy interesado en trabajar contigo.",
      en: "Hi Alejandro, I saw your portfolio and I'm interested in working with you.",
    },
  },
  {
    label: { es: "Quiero que desarrolles para mí", en: "I want you to build for me" },
    message: {
      es: "Hola Alejandro, vi tu portafolio y quiero que desarrolles un proyecto para mí.",
      en: "Hi Alejandro, I saw your portfolio and I'd like you to build a project for me.",
    },
  },
];

export const about: T = {
  es: `Trabajo con React, Next.js y Node.js en sitios, herramientas de consulta y automatizaciones. Parte de estos proyectos nace de necesidades que encuentro en el uso de cripto y DeFi y en mi trabajo con comunidades.

En 2026 completé el programa de builders de Stellar Elite Bolivia. Trabajé en prototipos sobre Stellar y participé con mi equipo en Kosmovia. Sigo aprendiendo sobre Stellar y Soroban a partir de esas experiencias.

Me apoyo en herramientas de IA para escribir y revisar código. Mi trabajo incluye definir qué construir, integrar las piezas y comprobar el resultado. Algunos experimentos con bots, análisis de mercados e IA siguen siendo privados y están en exploración.

Soy parte del core team de Ethereum Bolivia desde 2023. También comparto contenido educativo y doy talleres y charlas sobre DeFi e IA aplicada.`,
  en: `I work with React, Next.js and Node.js on websites, data tools and automation. Some projects come from needs I encounter while using crypto and DeFi and working with communities.

In 2026 I completed the Stellar Elite Bolivia builder program. I worked on Stellar prototypes and contributed to Kosmovia with my team. I continue learning about Stellar and Soroban through those experiences.

I use AI tools to help write and review code. My work includes deciding what to build, connecting the pieces and checking the result. Some experiments with bots, market analysis and AI remain private and exploratory.

I've been part of the Ethereum Bolivia core team since 2023. I also share educational content and give workshops and talks on DeFi and applied AI.`,
};

export const projects: Project[] = [
  {
    name: "Aexbitrage",
    status: { es: "Demo temporalmente pausada", en: "Demo temporarily paused" },
    summary: {
      es: "Herramienta para comparar comisiones, slippage y funding entre exchanges de futuros perpetuos. La captura y el repositorio público muestran el proyecto mientras la demo está temporalmente pausada.",
      en: "A tool for comparing fees, slippage and funding across perpetual futures exchanges. The screenshot and public repository document the project while the demo is temporarily paused.",
    },
    tags: ["TypeScript", "Next.js", "Tailwind"],
    image: {
      src: "/aexbitrage.png",
      alt: {
        es: "Captura de Aexbitrage: comparación de comisiones, slippage y funding.",
        en: "Aexbitrage screenshot: comparison of fees, slippage and funding.",
      },
      width: 1280,
      height: 800,
    },
    caseStudy: [
      {
        heading: { es: "Por qué existe", en: "Why it exists" },
        body: {
          es: "Operando me topé con una necesidad concreta: saber dónde convenía entrar de verdad, contando comisión, slippage y funding, no solo la comisión que cada exchange publica. No encontré con qué hacerlo rápido, así que lo construí — primero para mí, después para la comunidad de Telegram con la que ya venía siguiendo estos temas.",
          en: "Trading, I ran into a concrete need: knowing where it actually pays to enter once you count fees, slippage and funding — not just the fee each exchange advertises. I couldn't find a quick way to do it, so I built one: first for myself, then for the Telegram community I'd already been following these markets with.",
        },
      },
      {
        heading: { es: "Lo más difícil", en: "The hard part" },
        body: {
          es: "Integrar fuentes con APIs, formatos y límites distintos, y normalizar sus datos para poder compararlos. El proyecto me permitió practicar integración de servicios y tratamiento de errores.",
          en: "Integrating sources with different APIs, formats and limits, and normalizing their data for comparison. The project gave me practice in service integration and error handling.",
        },
      },
      {
        heading: { es: "En qué quedó", en: "Where it stands" },
        body: {
          es: "El código público y una captura permiten revisar el trabajo. La demo está temporalmente pausada; no presento el proyecto como un servicio disponible mientras siga así.",
          en: "The public code and a screenshot let visitors review the work. The demo is temporarily paused, so it is not presented as an available service while that remains the case.",
        },
      },
    ],
    links: [
      {
        label: { es: "Ver captura", en: "View screenshot" },
        href: "/aexbitrage.png",
      },
      {
        label: both("GitHub"),
        href: "https://github.com/latmontecinos-sketch/aexbitrage",
      },
    ],
  },
  {
    name: "Ímpetu",
    live: true,
    status: { es: "Web publicada", en: "Published website" },
    summary: {
      es: "Sitio de productos de proteína vegetal con catálogo, recetas, calculadora de proteína e información de entregas. Los pedidos se coordinan por WhatsApp.",
      en: "A plant-protein product website with a catalog, recipes, a protein calculator and delivery information. Orders are arranged through WhatsApp.",
    },
    tags: ["Next.js", "React", "Catálogo"],
    links: [{ label: { es: "Ver sitio", en: "View website" }, href: "https://impetu-proteina-bol.vercel.app" }],
  },
  {
    name: "AexApuntes",
    live: true,
    summary: {
      es: "Convierte videos y transcripciones en apuntes de estudio con IA, exportables a HTML y PDF. Funciona en el navegador con las claves de API de cada usuario y los límites del servicio que utilice.",
      en: "Turns videos and transcripts into AI-assisted study notes with HTML and PDF export. It runs in the browser using each user's API keys, subject to their service limits.",
    },
    tags: ["JavaScript", "Gemini API", "ffmpeg.wasm"],
    links: [
      {
        label: { es: "Ver en vivo", en: "View live" },
        href: "https://aexapuntes.vercel.app",
      },
    ],
  },
  {
    name: "AexBOB",
    live: true,
    summary: {
      es: "Comparador de cotizaciones de dólar digital a bolivianos. Reúne datos de plataformas, considera comisiones y muestra precios efectivos de compra y venta como referencia.",
      en: "A comparator for digital-dollar exchange rates in Bolivian bolivianos. It brings together platform data, accounts for fees and displays indicative effective buy and sell prices.",
    },
    tags: ["TypeScript", "Next.js", "React"],
    links: [
      {
        label: { es: "Ver en vivo", en: "View live" },
        href: "https://aexbob.vercel.app",
      },
    ],
  },
  {
    name: "Exploraciones privadas",
    status: { es: "En exploración", en: "Exploratory work" },
    summary: {
      es: "Experimentos con bots de Telegram, automatización de análisis de mercados, herramientas con IA y prototipos blockchain. Son trabajos privados en distintas etapas de prueba.",
      en: "Experiments with Telegram bots, automated market analysis, AI tools and blockchain prototypes. These are private projects at different stages of experimentation.",
    },
    tags: ["Automatización", "IA", "Prototipos"],
    links: [],
  },
  {
    // Proyecto de equipo en Stellar Elite Bolivia; landing y repo ya son publicos.
    name: "Kosmovia",
    status: { es: "Proyecto de equipo · testnet", en: "Team project · testnet" },
    summary: {
      es: "Proyecto colaborativo de comunidades, chat, wallet y pagos sobre Stellar. Participé en producto, integración de wallet y pagos y despliegues. La aplicación continúa en desarrollo sobre testnet.",
      en: "A collaborative project combining communities, chat, a wallet and payments on Stellar. I contributed to product work, wallet and payment integration, and deployments. The app remains in development on testnet.",
    },
    tags: ["Stellar", "Next.js", "Integraciones"],
    links: [
      {
        label: { es: "Ver sitio", en: "View site" },
        href: "https://kosmovia.vercel.app",
      },
    ],
  },
  {
    name: "impetu-docs",
    summary: {
      es: "Documentación técnica de un producto web: arquitectura, sistema de diseño, accesibilidad, contenido y despliegue.",
      en: "Technical documentation for a web product: architecture, design system, accessibility, content and deployment.",
    },
    tags: ["Docs", "Design system", "A11y"],
    links: [
      {
        label: both("GitHub"),
        href: "https://github.com/latmontecinos-sketch/impetu-docs",
      },
    ],
  },
];

/**
 * Cifras duras del hero. Dos reglas mandan.
 *
 * Cada una lleva a su prueba: una afirmacion que no se puede verificar en un
 * clic pesa mucho menos que una que si.
 *
 * Y ninguna es de audiencia. Los suscriptores se ganaron enseñando airdrops y
 * DeFi, no construyendo, asi que arriba de todo dirian "creador de contenido"
 * justo donde la pagina tiene que decir "desarrollador". Esas cifras no se
 * borraron: viven en `community`, que es donde son recorrido y no logro.
 */
export const proof: { value: T; label: T; href?: string }[] = [
  {
    // Se cuenta solo sobre lo listado en Proyectos, para que se pueda
    // comprobar ahí mismo, y se calcula para que no quede desactualizado.
    value: { es: "Proyectos", en: "Projects" },
    label: {
      es: "Webs publicadas y prototipos",
      en: "Published websites and prototypes",
    },
    // ancla interna: la prueba de esta cifra esta en la misma pagina
    href: "#projects",
  },
  {
    value: both("2023"),
    label: { es: "en Ethereum Bolivia desde ese año", en: "with Ethereum Bolivia since then" },
    href: "https://www.linkedin.com/company/ethereumbo/",
  },
  {
    value: both("2026"),
    label: { es: "programa de Stellar Elite completado", en: "Stellar Elite program completed" },
    href: "#community",
  },
  {
    value: { es: "6ª ed.", en: "6th ed." },
    label: {
      es: "taller de DeFi en Cripto Conferencia",
      en: "DeFi workshop at Cripto Conferencia",
    },
    href: "https://criptoconferencia.net",
  },
];

export const community: CommunityItem[] = [
  {
    title: { es: "Programa de builders completado", en: "Builder program completed" },
    org: both("Stellar Elite Bolivia"),
    period: both("2026"),
    detail: {
      es: "Completé el programa y trabajé en prototipos sobre Stellar, además de participar en Kosmovia con mi equipo. Continúo aprendiendo y desarrollando estas ideas.",
      en: "I completed the program and worked on Stellar prototypes, as well as contributing to Kosmovia with my team. I continue learning and developing these ideas.",
    },
    href: "https://www.linkedin.com/feed/update/urn:li:activity:7501454699527684096/",
  },
  {
    title: both("Core team"),
    org: both("Ethereum Bolivia"),
    period: { es: "2023 — actualidad", en: "2023 — present" },
    detail: {
      es: "Comunidad Ethereum en Bolivia: eventos, ideathons y formación de nuevos builders.",
      en: "The Ethereum community in Bolivia: events, ideathons and onboarding new builders.",
    },
    href: "https://www.linkedin.com/company/ethereumbo/",
  },
  {
    title: { es: "Creador de contenido", en: "Content creator" },
    org: both("Alex Criptomonedas"),
    period: { es: "2020 — actualidad", en: "2020 — present" },
    // Las cifras de audiencia van aca y no en el hero: son reales, pero se
    // ganaron enseñando airdrops y DeFi, no construyendo. La ultima frase es la
    // que las hace pertinentes — explican para quien son las herramientas.
    detail: {
      es: "Comparto contenido educativo sobre cripto y DeFi. El contacto con esa comunidad también me ayuda a encontrar ideas para herramientas y automatizaciones.",
      en: "I share educational content about crypto and DeFi. Working with that community also helps me find ideas for tools and automation.",
    },
    href: socials.youtube,
  },
  {
    title: {
      es: "Taller avanzado de Finanzas Descentralizadas",
      en: "Advanced Decentralized Finance workshop",
    },
    org: { es: "Cripto Conferencia — 6ª edición", en: "Cripto Conferencia — 6th edition" },
    period: { es: "La Paz, dic 2025", en: "La Paz, Dec 2025" },
    detail: {
      es: "Participé como expositor y tallerista de DeFi en esta edición de la conferencia.",
      en: "I took part in this edition of the conference as a DeFi speaker and workshop lead.",
    },
    href: "https://criptoconferencia.net",
  },
  {
    title: { es: "Charlas universitarias", en: "University talks" },
    org: { es: "Universidades de La Paz", en: "Universities in La Paz" },
    period: { es: "2023 — actualidad", en: "2023 — present" },
    detail: {
      es: "DeFi e inteligencia artificial aplicada, para estudiantes que recién se acercan a blockchain.",
      en: "DeFi and applied AI, for students taking their first steps into blockchain.",
    },
  },
];

export const stackLearning: string[] = ["Stellar", "Soroban"];

export const howIWork: T[] = [
  { es: "Desarrollo con apoyo de herramientas de IA", en: "Development with the help of AI tools" },
  { es: "Integración, pruebas y revisión del resultado", en: "Integration, testing and reviewing the result" },
  {
    es: "Aprendizaje a partir de proyectos propios y de equipo",
    en: "Learning through personal and team projects",
  },
];

export const softSkills: T[] = [
  { es: "Aprendizaje autónomo", en: "Self-directed learning" },
  { es: "Comunicación", en: "Communication" },
  { es: "Trabajo en equipo", en: "Teamwork" },
];
