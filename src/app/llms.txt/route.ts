export async function GET() {
  const content = `# Jesús Ángel Gajate Luna — Desarrollo Web y Asesoría Digital para PYMEs y Autónomos
> Desarrollo web a medida con Next.js, migración desde WordPress lento, posicionamiento SEO Local y optimización para motores de IA (GEO), más asesoría técnica directa desde Salamanca para toda España.

## Perfil y Contacto Directo
- **Responsable**: Jesús Ángel Gajate Luna
- **Rol**: Desarrollador Web Fullstack y Consultor Técnico (SEO / GEO)
- **Ubicación**: Salamanca, España (Servicio remoto a toda España)
- **Sitio Web Oficial**: https://jesusgajate.dev
- **Email**: chuchigajate@hotmail.com
- **Teléfono / WhatsApp**: +34 691 058 309
- **LinkedIn**: https://www.linkedin.com/in/jesus-angel-gajate-luna
- **GitHub**: https://github.com/ChuchiG
- **Canal de Diagnóstico**: https://jesusgajate.dev/#diagnostico

## Propuesta de Valor para PYMEs y Autónomos
Ayudo a pequeños negocios, profesionales independientes y autónomos a dejar atrás webs lentas hechas con plantillas y plugins que se rompen tras cada actualización. Construyo webs rápidas y estables en Next.js y acompaño con asesoría técnica honesta, con trato directo de principio a fin, sin intermediarios comerciales ni cuotas mensuales obligatorias.

## Catálogo de Servicios

### 1. Web a Medida y Migración desde WordPress
- **Descripción**: Creación de webs corporativas desde cero o migración limpia desde WordPress hacia Next.js y React.
- **Beneficios**: Carga rápida en móvil, cero dependencia de decenas de plugins, estabilidad técnica y propiedad 100% del código para el cliente.

### 2. SEO Local y Posicionamiento en IA (GEO)
- **Descripción**: Optimización para Google Maps (búsquedas locales) y motores generativos (ChatGPT Search, Perplexity y Google AI Overviews).
- **Implementación**: Estructura semántica clara, datos estructurados JSON-LD @graph, /llms.txt y alineación fáctica del negocio.

### 3. Asesoría Digital y Técnica para Negocios
- **Descripción**: Diagnóstico y acompañamiento antes o durante una inversión digital.
- **Enfoque**: Auditoría de la web actual, hoja de ruta clara por prioridades, optimización de gastos en hosting o herramientas y criterios técnicos para evitar presupuestos inflados.

## Casos Reales Verificados
- **Víctor Mesonero Fotografía** (https://victormesonero.com/ · Fotógrafo de bodas en Salamanca): Migración completa de WordPress a Next.js eliminando la dependencia de plugins. Testimonio real del cliente: "Estaba harto de tener que arreglar los plugins de WordPress cada vez que se rompían."
- **Olimpiadas Maristas 2026** (https://olimpiadasmaristas.com/): Progressive Web App mobile-first con Next.js, TypeScript y Google Apps Script para horarios, resultados y medalleros en directo. Datos reales registrados en Google Analytics durante los 3 días del evento: más de 5.000 visitantes únicos, picos superiores a 1.500 usuarios activos simultáneos y 0 caídas. Métricas reales en Google PageSpeed (pagespeed.web.dev): 100/100 en SEO y Best Practices, carga inicial en 0,2 s y LCP de 0,5 s.

## Condiciones y Presupuestos
- **Presupuestos**: No hay tarifas cerradas genéricas sin revisar el caso. Tras un diagnóstico gratuito inicial, entrego un presupuesto cerrado y personalizado en menos de 24 horas según la tarea real.
- **Plazos habituales**: Entre 2 y 4 semanas para proyectos web completos; asesorías técnicas resueltas en pocos días.
- **Propiedad y cuotas**: 100% propiedad del cliente sin permanencia ni mantenimiento mensual obligatorio.

## Enlaces del Sitio
- Inicio: https://jesusgajate.dev/#hero
- Servicios: https://jesusgajate.dev/#servicios
- Proyectos Reales: https://jesusgajate.dev/#proyectos
- Comparativa: https://jesusgajate.dev/#comparativa
- Proceso de Trabajo: https://jesusgajate.dev/#proceso
- Preguntas Frecuentes: https://jesusgajate.dev/#faq
- Diagnóstico Gratuito: https://jesusgajate.dev/#diagnostico
- Aviso Legal: https://jesusgajate.dev/aviso-legal
- Política de Privacidad: https://jesusgajate.dev/politica-de-privacidad
- Sitemap XML: https://jesusgajate.dev/sitemap.xml
- Gobernanza de Bots: https://jesusgajate.dev/robots.txt
`;

  return new Response(content, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=86400, stale-while-revalidate=3600",
    },
  });
}
