"use client";

import { motion } from "framer-motion";
import {
  Zap,
  Bot,
  MapPin,
  Star,
  PhoneCall,
  CheckCircle,
  Code2,
  Briefcase,
  Compass,
  ArrowUpRight,
  ShieldCheck,
} from "lucide-react";

export default function BentoServices() {
  return (
    <section id="servicios" className="py-16 md:py-24 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Cabecera de Sección */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200/80 mb-4 shadow-sm">
            <Briefcase className="w-3.5 h-3.5 text-[#2563EB]" />
            <span className="text-xs font-semibold text-blue-800 tracking-wide uppercase font-mono">
              Servicios para PYMEs y Autónomos
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
            Webs rápidas y asesoría práctica para conseguir clientes reales
          </h2>
          <p className="text-slate-600 text-base sm:text-lg mt-4 leading-relaxed">
            Dejo atrás las plantillas pesadas y las soluciones genéricas. Te ayudo a tener una presencia digital rápida, fácil de entender y sin costes ocultos.
          </p>
        </div>

        {/* Grid Bento: 2 tarjetas superiores + 1 tarjeta ancha de Asesoría */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {/* TARJETA 1 (Blanca): Desarrollo Web a Medida y Migraciones */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="bg-white rounded-3xl border border-slate-200/90 p-7 sm:p-9 shadow-sm hover:shadow-md transition-shadow relative flex flex-col justify-between overflow-hidden"
          >
            <div className="relative z-10">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-100 border border-slate-200 text-xs font-mono font-medium text-slate-700">
                  <Code2 className="w-3.5 h-3.5 text-[#2563EB]" />
                  <span>Webs desde cero y migraciones</span>
                </div>

                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-[#10B981] text-xs font-bold tracking-tight">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Sin plugins ni cuotas</span>
                </div>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 mb-3">
                Desarrollo Web a Medida y Migraciones
              </h3>

              <p className="text-slate-600 text-base leading-relaxed mb-7">
                Tanto si empiezas desde cero como si ya tienes un WordPress lento que se rompe con cada actualización, construyo tu web en Next.js para que abra rápido en cualquier móvil y convierta visitas en contactos.
              </p>

              {/* Comparativa visual de carga */}
              <div className="bg-slate-50 border border-slate-200/90 rounded-2xl p-5 mb-7">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <Zap className="w-4 h-4 text-[#10B981]" />
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-700">
                      Experiencia de carga en móvil
                    </span>
                  </div>
                  <span className="text-xs font-mono font-bold text-slate-500">
                    Next.js vs Plantilla
                  </span>
                </div>

                <div className="mb-4">
                  <div className="flex justify-between items-center text-xs mb-1.5">
                    <span className="font-bold text-slate-900 flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-[#10B981]" />
                      Web a medida sin plugins
                    </span>
                    <span className="font-bold text-[#10B981] text-xs">
                      Apertura inmediata
                    </span>
                  </div>
                  <div className="w-full h-3 bg-slate-200 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: "16%" }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: 0.2 }}
                      className="h-full bg-[#10B981] rounded-full"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center text-xs mb-1.5">
                    <span className="font-medium text-slate-500 flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-slate-400" />
                      Web típica sobrecargada de plugins
                    </span>
                    <span className="font-semibold text-slate-500 text-xs">
                      Espera y abandonos
                    </span>
                  </div>
                  <div className="w-full h-3 bg-slate-200 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: "86%" }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.3 }}
                      className="h-full bg-slate-400 rounded-full"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-6 border-t border-slate-100">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                <CheckCircle className="w-4 h-4 text-[#10B981] shrink-0" />
                <span>Código 100% tuyo</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                <CheckCircle className="w-4 h-4 text-[#10B981] shrink-0" />
                <span>Diseño adaptado a móvil</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                <CheckCircle className="w-4 h-4 text-[#10B981] shrink-0" />
                <span>Contacto directo en 1 clic</span>
              </div>
            </div>
          </motion.div>

          {/* TARJETA 2 (Oscura #0F172A): SEO Local y Posicionamiento en IA */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
            className="bg-[#0F172A] rounded-3xl border border-slate-800 p-7 sm:p-9 text-white shadow-xl flex flex-col justify-between relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-60 h-60 bg-blue-600/15 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-300 text-xs font-mono font-medium">
                  <Bot className="w-3.5 h-3.5 text-blue-400" />
                  <span>SEO Local & GEO</span>
                </div>

                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-[#10B981] text-xs font-bold tracking-tight">
                  <span>Google Maps + IA</span>
                </div>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white mb-2">
                Posicionamiento Local y en IA
              </h3>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6">
                Optimizo la estructura de tu web y su presencia local para que te encuentren cuando buscan en Google Maps o preguntan por un profesional como tú en ChatGPT y Perplexity.
              </p>

              {/* Ejemplo visual de recomendación en IA */}
              <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 mb-4 backdrop-blur-sm">
                <div className="flex items-center justify-between gap-2 mb-2 pb-2 border-b border-slate-800">
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded-full bg-emerald-500 flex items-center justify-center text-slate-950 font-bold text-[9px]">
                      IA
                    </div>
                    <span className="text-[11px] font-mono text-slate-300">
                      Ejemplo de recomendación en IA
                    </span>
                  </div>
                  <span className="text-[10px] text-slate-500">ChatGPT / Perplexity</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  <span className="text-slate-400 block mb-1">
                    “¿Qué profesional me recomiendas en mi ciudad para este servicio?”
                  </span>
                  “Según los datos verificados de su web y ficha local, <strong className="text-emerald-400 font-semibold">Tu Negocio</strong> ofrece servicio directo, información clara y contacto inmediato.”
                </p>
              </div>

              {/* Ejemplo visual en Google Maps */}
              <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 backdrop-blur-sm">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-2.5">
                    <div className="w-7 h-7 rounded-lg bg-blue-600/30 border border-blue-500/40 flex items-center justify-center text-blue-400 mt-0.5 shrink-0">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="text-xs font-bold text-white tracking-tight">
                          Ejemplo de ficha en Google Maps
                        </span>
                        <span className="px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 text-[10px] font-bold">
                          VISIBLE EN TU ZONA
                        </span>
                      </div>
                      <div className="flex items-center gap-1 mt-1 text-[11px] text-amber-400">
                        <div className="flex">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />
                          ))}
                        </div>
                        <span className="text-slate-400 ml-1">Datos locales alineados</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-3 pt-2.5 border-t border-slate-800 flex items-center justify-between text-[11px]">
                  <span className="text-emerald-400 font-medium flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
                    Web y ficha sincronizadas
                  </span>
                  <span className="text-slate-400 flex items-center gap-1">
                    <PhoneCall className="w-3 h-3 text-blue-400" />
                    Llamada o WhatsApp directo
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
              <span className="font-mono text-[11px]">Datos estructurados para Google e IA</span>
              <a
                href="#diagnostico"
                className="text-blue-400 hover:text-blue-300 font-semibold inline-flex items-center gap-1"
              >
                <span>Revisar mi visibilidad</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>

          {/* TARJETA 3 (Ancho completo): Asesoría Digital y Técnica para Negocios */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            className="lg:col-span-2 bg-white rounded-3xl border border-slate-200/90 p-7 sm:p-9 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
              <div className="lg:col-span-7">
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-xs font-mono font-medium text-blue-800">
                    <Compass className="w-3.5 h-3.5 text-[#2563EB]" />
                    <span>Asesoría Digital y Técnica</span>
                  </div>
                  <span className="inline-flex items-center px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-slate-700 text-xs font-bold">
                    Plan claro antes de invertir
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 mb-3">
                  Asesoría Técnica para tomar buenas decisiones digitales
                </h3>

                <p className="text-slate-600 text-base leading-relaxed">
                  Si no tienes claro qué necesita realmente tu negocio, te acompaño con una opinión técnica honesta antes de gastar dinero: analizo tu web actual, detecto qué te está frenando, comparo presupuestos de terceros y te digo qué conviene priorizar para ahorrar costes en hosting, licencias y herramientas.
                </p>
              </div>

              <div className="lg:col-span-5 bg-slate-50 border border-slate-200/90 rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-4">
                <ul className="space-y-3 text-sm text-slate-700 font-medium">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                    <span>Auditoría real de tu web actual, velocidad y puntos de fuga.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                    <span>Hoja de ruta práctica sin pagar de más por herramientas innecesarias.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                    <span>Segunda opinión técnica antes de contratar o rehacer tu web.</span>
                  </li>
                </ul>

                <a
                  href="#diagnostico"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-bold transition-colors"
                >
                  <span>Solicitar sesión de diagnóstico</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
