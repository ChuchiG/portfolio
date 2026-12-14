export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  highlight?: string;
}

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: "web-medida-vs-wordpress",
    question:
      "¿Por qué una web a medida funciona mejor para mi negocio que una plantilla de WordPress?",
    answer:
      "Muchas webs hechas con plantillas acumulan decenas de plugins que las vuelven lentas en móvil, se desconfiguran con las actualizaciones y acaban dando problemas de seguridad. Al desarrollar tu web a medida con tecnología moderna (Next.js), elimino todo el peso innecesario para que cargue al instante, transmita una imagen profesional y no tengas que estar arreglando plugins rotos.",
    highlight: "Sin plugins que se rompan ni cargas lentas",
  },
  {
    id: "presupuesto-a-medida",
    question: "¿Cómo se calcula el presupuesto de una web o una asesoría?",
    answer:
      "Cada negocio tiene necesidades distintas, por eso no trabajo con precios cerrados genéricos antes de ver tu caso. Primero reviso tu web actual o tu idea de forma gratuita y, en menos de 24 horas, te entrego una propuesta clara con alcance, plazo y presupuesto cerrado según la tarea concreta, sin sorpresas ni letras pequeñas.",
    highlight: "Diagnóstico gratuito y presupuesto cerrado antes de empezar",
  },
  {
    id: "editar-contenidos",
    question:
      "¿Podré cambiar textos, fotos o precios yo mismo sin saber programar?",
    answer:
      "Sí. Si tu negocio necesita actualizar tarifas, horarios, servicios o entradas con frecuencia, dejo preparada una forma sencilla para que edites tus contenidos sin tocar código. Y si prefieres una web corporativa estable que apenas cambia y quieres delegar cambios puntuales, también te doy soporte directo sin atarte a cuotas mensuales.",
    highlight: "Autonomía para editar o soporte puntual bajo demanda",
  },
  {
    id: "que-es-geo-ia",
    question:
      "¿Cómo consigues que mi negocio aparezca en Google y en ChatGPT o Perplexity?",
    answer:
      "Combino el SEO local tradicional (optimización técnica y sincronización con Google Maps para que te encuentren en tu ciudad) con optimización para motores de IA (GEO). Estructuro los datos de tu negocio de forma clara y verificable para que tanto Google como herramientas como ChatGPT o Perplexity entiendan exactamente qué haces, dónde trabajas y por qué recomendarte.",
    highlight: "Visible en Google Maps y en respuestas de IA",
  },
  {
    id: "plazos-y-tiempo-cliente",
    question:
      "¿Cuánto tarda un proyecto y cuánto tiempo mío va a requerir?",
    answer:
      "Una asesoría técnica suele resolverse en pocos días tras revisar tu situación, y un desarrollo web o migración habitual tarda entre 2 y 4 semanas. Me encargo de la parte técnica de principio a fin: contigo solo necesito una breve toma de contacto inicial y revisar los avances clave para que no pierdas horas de tu trabajo diario.",
    highlight: "Entrega habitual en 2–4 semanas con mínima fricción",
  },
  {
    id: "propiedad-y-cuotas",
    question:
      "¿Tendré que pagar cuotas mensuales obligatorias o depender siempre de alguien?",
    answer:
      "No. La web y su código son 100% tuyos desde el primer día. Al apoyarse en infraestructura cloud moderna, el alojamiento para la mayoría de webs de PYMEs y autónomos es gratuito o tiene un coste muy reducido (habitualmente menos de 15 €/mes solo si tu tráfico crece mucho), sin cuotas obligatorias de mantenimiento.",
    highlight: "Propiedad 100% tuya y cero permanencia",
  },
];
