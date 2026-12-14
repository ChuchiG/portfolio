"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  FolderCheck,
  Quote,
  ExternalLink,
  CheckCircle2,
  ArrowUpRight,
} from "lucide-react";
import { CASE_STUDIES } from "@/data/projects";

export default function CaseStudies() {
  return (
    <section id="proyectos" className="py-16 md:py-24 relative bg-white/60 border-y border-slate-200/70">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Cabecera */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-50 border border-emerald-200/80 mb-4 shadow-sm">
            <FolderCheck className="w-3.5 h-3.5 text-[#10B981]" />
            <span className="text-xs font-semibold text-emerald-800 tracking-wide uppercase font-mono">
              Proyectos Reales
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
            Casos reales pensados para funcionar sin excusas
          </h2>
          <p className="text-slate-600 text-base sm:text-lg mt-4 leading-relaxed">
            Desde ayudar a un autónomo a dejar atrás los problemas de plugins en WordPress hasta dar soporte a miles de usuarios simultáneos en un evento real.
          </p>
        </div>

        {/* Grid de Casos */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {CASE_STUDIES.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.55, delay: index * 0.12, ease: "easeOut" }}
              className="bg-white rounded-3xl border border-slate-200/90 shadow-sm hover:shadow-md transition-shadow overflow-hidden flex flex-col justify-between"
            >
              <div className="flex-1 flex flex-col">
                {/* Captura del proyecto */}
                <div className="relative aspect-[16/10] w-full bg-slate-100 border-b border-slate-200/80 overflow-hidden shrink-0">
                  <Image
                    src={project.image}
                    alt={project.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 560px"
                    className="object-cover object-top"
                  />
                </div>

                {/* Contenido */}
                <div className="p-7 sm:p-8 flex-1 flex flex-col">
                  <div className="inline-flex items-center px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-xs font-mono font-semibold text-slate-700 mb-4">
                    {project.category}
                  </div>

                  <h3 className="text-2xl font-extrabold tracking-tight text-slate-900">
                    {project.title}
                  </h3>
                  <p className="text-sm font-medium text-slate-500 mt-1 mb-6">
                    {project.subtitle}
                  </p>

                  {/* Reto / Solución / Resultado */}
                  <div className="space-y-3 text-sm text-slate-600 leading-relaxed mb-6">
                    <p>
                      <strong className="text-slate-900">El reto:</strong>{" "}
                      {project.challenge}
                    </p>
                    <p>
                      <strong className="text-slate-900">La solución:</strong>{" "}
                      {project.solution}
                    </p>
                    <p className="flex items-start gap-2 text-slate-700 font-medium">
                      <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                      <span>
                        <strong className="text-slate-900">Resultado:</strong>{" "}
                        {project.outcome}
                      </span>
                    </p>
                  </div>

                  {/* Bloques de prueba alineados al fondo de la tarjeta */}
                  <div className="mt-auto space-y-4 pt-2">
                    {/* Métricas reales si aplica */}
                    {project.metrics && (
                      <div>
                        <div className="grid grid-cols-2 gap-3">
                          {project.metrics.map((metric) => (
                            <div
                              key={metric.label}
                              className="rounded-2xl bg-slate-50 border border-slate-200/80 p-3 text-center"
                            >
                              <div className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight">
                                {metric.value}
                              </div>
                              <div className="text-[11px] font-medium text-slate-500 mt-0.5 leading-snug">
                                {metric.label}
                              </div>
                            </div>
                          ))}
                        </div>
                        {project.metricsSource && (
                          <p className="text-[11px] text-slate-400 font-medium mt-2.5 text-center">
                            {project.metricsSource}
                          </p>
                        )}
                      </div>
                    )}

                    {/* Testimonio real si aplica */}
                    {project.quote && (
                      <blockquote className="rounded-2xl bg-blue-50/60 border border-blue-100 p-4 sm:p-5">
                        <div className="flex items-start gap-3">
                          <Quote className="w-5 h-5 text-[#2563EB] shrink-0 mt-0.5" />
                          <div>
                            <p className="text-sm font-medium text-slate-800 italic leading-relaxed">
                              “{project.quote.text}”
                            </p>
                            <footer className="text-xs font-bold text-slate-700 mt-2">
                              {project.quote.author}{" "}
                              <span className="font-medium text-slate-500">
                                · {project.quote.role}
                              </span>
                            </footer>
                          </div>
                        </div>
                      </blockquote>
                    )}
                  </div>
                </div>
              </div>

              {/* Pie de tarjeta */}
              <div className="px-7 sm:px-8 pb-7 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 text-[11px] font-semibold"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2563EB] hover:text-blue-700 transition-colors"
                  >
                    <span>{project.liveLabel || "Ver proyecto"}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                ) : (
                  <a
                    href="#diagnostico"
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#2563EB] hover:text-blue-700 transition-colors"
                  >
                    <span>Quiero algo similar</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
