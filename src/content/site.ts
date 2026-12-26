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

/** Trabajo en curso: se menciona qué es y cómo se construye, sin enlaces. */
export type InProgress = {
  name: T;
  what: T;
  how: T;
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
    es: "Desarrollador Full Stack · Web, IA y Web3",
    en: "Full Stack Developer · Web, AI and Web3",
  } satisfies T,
  location: both("La Paz, Bolivia"),
  tagline: {
    es: "Construyo webs, sistemas internos, automatizaciones, bots y aplicaciones con IA, para marcas, negocios y proyectos propios. También desarrollo en Web3: DeFi, perps y pagos.",
    en: "I build websites, internal systems, automations, bots and AI applications for brands, businesses and my own projects. I also work in Web3: DeFi, perps and payments.",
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
  es: `Soy desarrollador Full Stack. Construyo productos de punta a punta con React, Next.js y Node.js: webs, sistemas internos, automatizaciones, bots y aplicaciones con IA.

Trabajo con marcas y en proyectos propios. Parto del problema: qué hace falta ordenar, vender o automatizar, y qué herramienta lo resuelve sin complicarlo.

Me apoyo en IA para escribir y revisar código. Yo decido qué construir, integro las piezas y compruebo que el resultado funcione.

También desarrollo en Web3. Vengo de años como usuario de cripto y hoy construyo en Stellar, BNB Chain, Base y otras redes EVM, y participo en hackathons. En 2026 completé el programa de builders de Stellar Elite Bolivia, donde construí con mi equipo Kosmovia.

Soy parte del core team de Ethereum Bolivia desde 2023, creo contenido y doy talleres y charlas sobre DeFi e IA aplicada. Mi formación en Ingeniería Química me dio la versatilidad para resolver problemas.`,
  en: `I'm a Full Stack developer. I build products end to end with React, Next.js and Node.js: websites, internal systems, automations, bots and AI applications.

I work with brands and on my own projects. I start from the problem: what needs to be organized, sold or automated, and which tool solves it without overcomplicating things.

I use AI to help write and review code. I decide what to build, connect the pieces and check that the result works.

I also work in Web3. I come from years as a crypto user, and today I build on Stellar, BNB Chain, Base and other EVM networks and take part in hackathons. In 2026 I completed the Stellar Elite Bolivia builder program, where I built Kosmovia with my team.

I've been part of the Ethereum Bolivia core team since 2023, I create content, and I give workshops and talks on DeFi and applied AI. My Chemical Engineering background gave me the versatility to solve problems.`,
};

export const projects: Project[] = [
  {
    name: "Entrena tu IA",
    live: true,
    summary: {
      es: "Guía en español sobre el trabajo de grabar tareas cotidianas en video para entrenar modelos de IA y robots. Compara plataformas y tarifas según el país y la tarea.",
      en: "A guide in Spanish to the work of filming everyday tasks to train AI models and robots. It compares platforms and rates by country and task.",
    },
    tags: ["JavaScript", "HTML", "CSS"],
    image: {
      src: "/entrenatuia.png",
      alt: {
        es: "Inicio de Entrena tu IA: calculadora de ingresos estimados según el tiempo disponible.",
        en: "Entrena tu IA home page: a calculator of estimated earnings by available time.",
      },
      width: 1600,
      height: 1000,
    },
    caseStudy: [
      {
        heading: { es: "Qué resuelve", en: "What it solves" },
        body: {
          es: "Cada plataforma paga distinto según el país, la tarea y el idioma. La guía junta esa información en español y muestra qué conviene en cada caso, cómo empezar y cómo se cobra.",
          en: "Each platform pays differently depending on country, task and language. The guide brings that information together in Spanish and shows what suits each case, how to start and how payment works.",
        },
      },
      {
        heading: { es: "Cómo lo construyo", en: "How I build it" },
        body: {
          es: "HTML, CSS y JavaScript sin dependencias ni compilación. Las tarifas y las reglas por país viven en archivos de datos, así que actualizar una no obliga a tocar las páginas.",
          en: "HTML, CSS and JavaScript with no dependencies or build step. Rates and country rules live in data files, so updating one doesn't mean editing the pages.",
        },
      },
      {
        heading: { es: "Qué tener en cuenta", en: "Worth knowing" },
        body: {
          es: "Es un sitio independiente con enlaces de referido. Los montos son estimaciones a partir de las tarifas de cada plataforma, no ingresos garantizados.",
          en: "It is an independent site with referral links. The amounts are estimates based on each platform's rates, not guaranteed income.",
        },
      },
    ],
    links: [
      {
        label: { es: "Ver en vivo", en: "View live" },
        href: "https://entrenatuia.vercel.app",
      },
    ],
  },
  {
    name: "Ímpetu",
    live: true,
    summary: {
      es: "Sitio de productos de proteína vegetal con catálogo, recetas, calculadora de proteína e información de entregas. Los pedidos se coordinan por WhatsApp.",
      en: "A plant-protein product website with a catalog, recipes, a protein calculator and delivery information. Orders are arranged through WhatsApp.",
    },
    tags: ["Next.js", "React", "Tailwind"],
    links: [
      {
        label: { es: "Ver sitio", en: "View website" },
        href: "https://impetu-proteina-bol.vercel.app",
      },
      {
        label: { es: "Documentación", en: "Documentation" },
        href: "https://github.com/latmontecinos-sketch/impetu-docs",
      },
    ],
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
    name: "Aex Rebalancer",
    live: true,
    status: both("BNB Chain · testnet"),
    summary: {
      es: "Agente que mantiene un portafolio en equilibrio entre BNB y una stablecoin, haciendo los cambios en PancakeSwap. Está registrado en cadena como agente (ERC-8004) y lo hice para la campaña Set and Earn.",
      en: "An agent that keeps a portfolio balanced between BNB and a stablecoin, swapping on PancakeSwap. It is registered onchain as an agent (ERC-8004), and I built it for the Set and Earn campaign.",
    },
    tags: ["BNB Chain", "TypeScript", "ERC-8004"],
    links: [
      {
        label: { es: "Ver en vivo", en: "View live" },
        href: "https://aex-rebalancer.vercel.app",
      },
      {
        label: both("GitHub"),
        href: "https://github.com/latmontecinos-sketch/bnb-agent",
      },
    ],
  },
  {
    // Proyecto de equipo en Stellar Elite Bolivia; landing y repo ya son publicos.
    name: "Kosmovia",
    status: { es: "Proyecto de equipo · testnet", en: "Team project · testnet" },
    summary: {
      es: "Proyecto colaborativo de comunidades, chat, wallet y pagos sobre Stellar. Participé en producto, integración de wallet y pagos y despliegues. La aplicación continúa en desarrollo sobre testnet.",
      en: "A collaborative project combining communities, chat, a wallet and payments on Stellar. I contributed to product work, wallet and payment integration, and deployments. The app remains in development on testnet.",
    },
    tags: ["Stellar", "Next.js", "Wallet"],
    links: [
      {
        label: { es: "Ver sitio", en: "View site" },
        href: "https://kosmovia.vercel.app",
      },
    ],
  },
  {
    name: "Aex Stellar Lab",
    live: true,
    summary: {
      es: "Biblioteca y guía para construir en Stellar, semana a semana. Incluye Aex Pass, un contrato en Rust que vende pases para un evento y deja usar cada uno una sola vez, en testnet.",
      en: "A library and week-by-week guide to building on Stellar. It includes Aex Pass, a Rust contract that sells event passes and lets each one be used only once, on testnet.",
    },
    tags: ["Stellar", "Soroban", "Rust"],
    links: [
      {
        label: { es: "Ver en vivo", en: "View live" },
        href: "https://aex-stellar-lab.vercel.app",
      },
      {
        label: { es: "Contrato en GitHub", en: "Contract on GitHub" },
        href: "https://github.com/latmontecinos-sketch/aex-pass",
      },
    ],
  },
  {
    name: "Aexbitrage",
    status: { es: "Inactivo", en: "Inactive" },
    summary: {
      es: "Comparador del costo real de operar en 14 exchanges de futuros perpetuos: comisión, slippage y funding. Ya no está activo; el código sigue público.",
      en: "A comparator of the real cost of trading across 14 perpetual futures exchanges: fees, slippage and funding. It is no longer active; the code remains public.",
    },
    tags: ["TypeScript", "Next.js", "Perps"],
    links: [
      {
        label: both("GitHub"),
        href: "https://github.com/latmontecinos-sketch/aexbitrage",
      },
    ],
  },
];

export const inProgress: InProgress[] = [
  {
    name: { es: "Sistema interno de Ímpetu", en: "Ímpetu internal system" },
    what: {
      es: "Aplicación para llevar los pedidos, el inventario, la producción y los gastos de la marca en un solo lugar.",
      en: "An application to manage the brand's orders, inventory, production and expenses in one place.",
    },
    how: {
      es: "React y TypeScript, con una API en Hono y una base de datos SQL.",
      en: "React and TypeScript, with a Hono API and a SQL database.",
    },
  },
  {
    name: both("Cerdovid"),
    what: {
      es: "Web para una marca boliviana de manteca de cerdo artesanal, con productos, recetas, puntos de entrega y un pedido que se envía por WhatsApp.",
      en: "A website for a Bolivian artisanal lard brand, with products, recipes, delivery points and an order that is sent through WhatsApp.",
    },
    how: {
      es: "Next.js, React y Tailwind, sin base de datos: el pedido se guarda en el navegador. La pruebo en tamaños de celular y reviso su accesibilidad.",
      en: "Next.js, React and Tailwind, with no database: the order is stored in the browser. I test it at phone sizes and check its accessibility.",
    },
  },
  {
    name: { es: "Estudio de video con IA", en: "AI video studio" },
    what: {
      es: "Lleva un video corto de la idea a la exportación: guion, voz, animación y subtítulos.",
      en: "Takes a short video from idea to export: script, voice, animation and subtitles.",
    },
    how: {
      es: "Python y JavaScript en mi propia computadora, con modelos de voz de código abierto y Claude para los guiones.",
      en: "Python and JavaScript on my own computer, with open-source voice models and Claude for the scripts.",
    },
  },
  {
    name: both("Aexoneer"),
    what: {
      es: "Panel para el arbitraje de comisiones entre perps. Compara precios y pagos de funding de cuatro exchanges y simula posiciones emparejadas: comprar en uno y vender en otro.",
      en: "A dashboard for funding-fee arbitrage between perps. It compares prices and funding payments on four exchanges and simulates paired positions: buying on one and selling on another.",
    },
    how: {
      es: "TypeScript sobre Node, con un conector por exchange, panel web y avisos por Telegram. El arbitraje corre primero en simulación.",
      en: "TypeScript on Node, with one connector per exchange, a web dashboard and Telegram alerts. The arbitrage runs in simulation first.",
    },
  },
  {
    name: both("AexEscalera"),
    what: {
      es: "Calculadora para planear entradas escalonadas en perps: reparte el tamaño, sugiere el stop y muestra la liquidación y el resultado posible antes de operar.",
      en: "A calculator for planning laddered entries in perps: it splits the size, suggests a stop and shows the liquidation price and possible result before trading.",
    },
    how: {
      es: "HTML y JavaScript sin dependencias; funciona sin conexión. Los cálculos van separados de la pantalla y tienen pruebas automáticas.",
      en: "HTML and JavaScript with no dependencies; it works offline. The math is kept apart from the interface and has automated tests.",
    },
  },
  {
    name: { es: "Bots de señales", en: "Signal bots" },
    what: {
      es: "Bots de Telegram que siguen el RSI, las divergencias y la tendencia en cripto, acciones y materias primas, y avisan cuando aparece una señal.",
      en: "Telegram bots that follow RSI, divergences and trend in crypto, stocks and commodities, and send an alert when a signal appears.",
    },
    how: {
      es: "Next.js, PostgreSQL y Telegraf, con revisiones programadas y un registro de cada señal para medir si la estrategia sirve.",
      en: "Next.js, PostgreSQL and Telegraf, with scheduled checks and a log of every signal to measure whether the strategy works.",
    },
  },
];

const liveCount = projects.filter((p) => p.live).length;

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
    value: { es: `${liveCount} en línea`, en: `${liveCount} live` },
    label: {
      es: `proyectos, y ${inProgress.length} más en construcción`,
      en: `projects, and ${inProgress.length} more in progress`,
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
  { es: "Liderazgo", en: "Leadership" },
  { es: "Ética profesional", en: "Professional ethics" },
  { es: "Comunicación", en: "Communication" },
  { es: "Trabajo en equipo", en: "Teamwork" },
  { es: "Resolución de problemas", en: "Problem solving" },
  { es: "Pensamiento crítico", en: "Critical thinking" },
  { es: "Versatilidad", en: "Versatility" },
  { es: "Aprendizaje autónomo", en: "Self-directed learning" },
];
