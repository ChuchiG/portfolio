export interface CaseStudyMetric {
  value: string;
  label: string;
}

export interface CaseStudy {
  id: string;
  category: string;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  challenge: string;
  solution: string;
  outcome: string;
  tags: string[];
  metrics?: CaseStudyMetric[];
  metricsSource?: string;
  quote?: {
    text: string;
    author: string;
    role: string;
  };
  liveUrl?: string;
  liveLabel?: string;
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "victor-mesonero-fotografia",
    category: "Migración WordPress → Next.js · Autónomo",
    title: "Víctor Mesonero Fotografía",
    subtitle: "Web profesional para fotógrafo de bodas en Salamanca",
    image: "/projects/victor-mesonero.jpg",
    imageAlt:
      "Captura de la web de Víctor Mesonero, fotógrafo de bodas en Salamanca",
    challenge:
      "Su web anterior en WordPress dependía de múltiples plugins que se rompían tras las actualizaciones y requerían mantenimiento constante en lugar de centrarse en sus clientes.",
    solution:
      "Migré toda la web a Next.js desde cero, manteniendo su identidad visual editorial, optimizando las galerías fotográficas y eliminando por completo la dependencia de plugins.",
    outcome:
      "Web ligera, estable y sin caídas ni mantenimientos forzosos cada mes.",
    tags: ["Next.js", "Migración WordPress", "Galerías optimizadas", "Sin plugins"],
    metrics: [
      { value: "0 plugins", label: "Sin roturas ni mantenimiento forzoso" },
      { value: "100%", label: "Migración a medida en Next.js" },
    ],
    quote: {
      text: "Estaba harto de tener que arreglar los plugins de WordPress cada vez que se rompían.",
      author: "Víctor Mesonero",
      role: "Fotógrafo de bodas en Salamanca",
    },
    liveUrl: "https://victormesonero.com/",
    liveLabel: "Visitar victormesonero.com",
  },
  {
    id: "olimpiadas-maristas-2026",
    category: "Web App / PWA en tiempo real · Evento",
    title: "Olimpiadas Maristas 2026",
    subtitle: "Plataforma móvil para horarios, resultados y medalleros en directo",
    image: "/projects/olimpiadas-maristas.png",
    imageAlt:
      "Captura de la plataforma web de Olimpiadas Maristas 2026",
    challenge:
      "Familias y participantes necesitaban consultar horarios, sedes y clasificaciones desde el móvil durante los 3 días de competición sin saturaciones ni esperas.",
    solution:
      "Desarrollé una Progressive Web App (PWA) mobile-first con Next.js y TypeScript preparada para picos de tráfico altos y consulta fluida incluso con mala cobertura.",
    outcome:
      "Cero caídas en los momentos de mayor tráfico y rendimiento máximo auditado por Google: apertura inicial instantánea (0,2 s), contenido principal visible en 0,5 s y 100/100 en SEO y buenas prácticas para posicionar desde el primer día.",
    tags: ["Next.js", "TypeScript", "PWA", "Google Apps Script"],
    metrics: [
      { value: "+5.000", label: "Visitantes únicos en 3 días" },
      { value: "+1.500", label: "A la vez con 0 caídas" },
      { value: "0,5 s", label: "Carga principal (0,2 s al abrir)" },
      { value: "100/100", label: "SEO y Buenas Prácticas (Google)" },
    ],
    metricsSource:
      "Datos medidos con Google Analytics y Google PageSpeed.",
    liveUrl: "https://olimpiadasmaristas.com/",
    liveLabel: "Visitar olimpiadasmaristas.com",
  },
];
