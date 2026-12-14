"use client";

import { motion } from "framer-motion";
import {
  Workflow,
  SearchCheck,
  FileText,
  Code2,
  Rocket,
  MapPin,
  ArrowRight,
  UserCheck,
} from "lucide-react";

const STEPS = [
  {
    number: "01",
    title: "Diagnóstico gratuito en 24h",
    description:
      "Me cuentas qué necesitas o qué web tienes ahora. La reviso personalmente y detecto dónde estás perdiendo clientes o tiempo.",
    icon: SearchCheck,
  },
  {
    number: "02",
    title: "Propuesta cerrada a medida",
    description:
      "Según la tarea concreta, te entrego un plan claro con alcance, plazos y presupuesto cerrado antes de empezar. Sin sorpresas.",
    icon: FileText,
  },
  {
    number: "03",
    title: "Diseño y desarrollo directo",
    description:
      "Trabajo contigo sin intermediarios. En 2–4 semanas ves avances reales sobre un enlace de pruebas sin que tengas que perder horas.",
    icon: Code2,
  },
  {
    number: "04",
    title: "Lanzamiento y control total",
    description:
      "Publico tu web optimizada para móvil, Google y motores de IA. El código y el proyecto son 100% tuyos, sin permanencia.",
    icon: Rocket,
  },
];

export default function ProcessSection() {
  return (
    <section id="proceso" className="py-16 md:py-24 relative bg-white/60 border-y border-slate-200/70">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Cabecera */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-50 border border-blue-200/80 mb-4 shadow-sm">
            <Workflow className="w-3.5 h-3.5 text-[#2563EB]" />
            <span className="text-xs font-semibold text-blue-800 tracking-wide uppercase font-mono">
              Cómo Trabajo
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
            Un proceso simple para que no pierdas tiempo
          </h2>
          <p className="text-slate-600 text-base sm:text-lg mt-4 leading-relaxed">
            Sé que cuando llevas un negocio no te sobran las horas. Por eso me encargo de toda la parte técnica con comunicación clara en cada paso.
          </p>
        </div>

        {/* 4 Pasos */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {STEPS.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="bg-white rounded-3xl border border-slate-200/90 p-6 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-11 h-11 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center text-[#2563EB]">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-mono font-bold text-slate-400">
                      PASO {step.number}
                    </span>
                  </div>
                  <h3 className="text-lg font-extrabold text-slate-900 tracking-tight mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Quién hay detrás */}
        <div className="bg-[#0F172A] text-white rounded-3xl border border-slate-800 p-7 sm:p-9 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 shadow-xl">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-semibold text-blue-200 mb-3">
              <UserCheck className="w-3.5 h-3.5 text-[#10B981]" />
              <span>Quién hay detrás</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight mb-2">
              Jesús Gajate · Desarrollador web y consultor técnico
            </h3>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Trabajo directamente contigo desde Salamanca para autónomos y PYMEs de toda España. Sin comerciales de por medio, explicándote cada decisión en un idioma claro y buscando siempre la solución más rentable para tu negocio.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-3 shrink-0 w-full lg:w-auto">
            <span className="inline-flex items-center justify-center gap-1.5 text-xs font-medium text-slate-300">
              <MapPin className="w-3.5 h-3.5 text-[#10B981]" />
              Salamanca · Servicio en toda España
            </span>
            <a
              href="#diagnostico"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#2563EB] hover:bg-blue-700 text-white text-sm font-bold transition-colors shadow-lg shadow-blue-500/25"
            >
              <span>Hablemos de tu proyecto</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
