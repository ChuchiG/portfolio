"use client";

import { useState } from "react";
import {
  SlidersHorizontal,
  AlertTriangle,
  CheckCircle2,
  Zap,
  Gauge,
  ShieldCheck,
  Search,
  Wrench,
} from "lucide-react";

export default function BeforeAfter() {
  const [sliderPosition, setSliderPosition] = useState(50);

  return (
    <section id="comparativa" className="py-16 md:py-24 relative bg-[#F8FAFC]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Cabecera */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-slate-100 border border-slate-200 mb-4 shadow-sm">
            <SlidersHorizontal className="w-3.5 h-3.5 text-[#2563EB]" />
            <span className="text-xs font-semibold text-slate-700 tracking-wide uppercase font-mono">
              Comparativa Práctica
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
            La diferencia entre mantener parches y tener una web sólida
          </h2>
          <p className="text-slate-600 text-base sm:text-lg mt-4 leading-relaxed">
            Desliza para comparar el día a día de una web genérica sobrecargada de plugins frente a una web construida a medida con Next.js.
          </p>
        </div>

        {/* Contenedor del Slider Interactivo (Grid sincronizado 100% responsive) */}
        <div className="relative w-full max-w-4xl mx-auto rounded-3xl overflow-hidden shadow-2xl border border-slate-200/90 bg-white grid">
          {/* Capa Base: LADO DERECHO -> Web a medida (Next.js) */}
          <div className="col-start-1 row-start-1 w-full p-6 sm:p-10 bg-white flex flex-col justify-between gap-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="w-3 h-3 rounded-full bg-[#10B981]" />
                <span className="text-base sm:text-lg font-extrabold text-slate-900 tracking-tight">
                  Web a Medida (Next.js)
                </span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold">
                  Recomendado
                </span>
              </div>
              <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-[#10B981] font-bold text-xs font-mono">
                <Zap className="w-3.5 h-3.5" />
                <span>Carga instantánea</span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 rounded-2xl bg-emerald-50/50 border border-emerald-100">
                <div className="flex items-center justify-between text-xs font-bold text-emerald-800 mb-1">
                  <span>Experiencia móvil</span>
                  <Gauge className="w-4 h-4 text-[#10B981]" />
                </div>
                <div className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                  Fluida
                </div>
                <p className="text-xs text-slate-600 mt-1 font-medium">
                  Abre rápido incluso con mala cobertura
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-emerald-50/50 border border-emerald-100">
                <div className="flex items-center justify-between text-xs font-bold text-emerald-800 mb-1">
                  <span>Google e IA</span>
                  <Search className="w-4 h-4 text-[#10B981]" />
                </div>
                <div className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                  Preparada
                </div>
                <p className="text-xs text-slate-600 mt-1 font-medium">
                  Datos claros para Google Maps y ChatGPT
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-emerald-50/50 border border-emerald-100">
                <div className="flex items-center justify-between text-xs font-bold text-emerald-800 mb-1">
                  <span>Mantenimiento</span>
                  <ShieldCheck className="w-4 h-4 text-[#10B981]" />
                </div>
                <div className="text-xl sm:text-2xl font-extrabold text-[#10B981] tracking-tight">
                  0 plugins
                </div>
                <p className="text-xs text-slate-600 mt-1 font-medium">
                  Sin roturas tras actualizaciones semanales
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-700 pt-4 border-t border-slate-100">
              <span className="flex items-center gap-1.5 text-slate-900">
                <CheckCircle2 className="w-4 h-4 text-[#10B981]" /> Código limpio y tuyo
              </span>
              <span className="flex items-center gap-1.5 text-slate-900">
                <CheckCircle2 className="w-4 h-4 text-[#10B981]" /> Sin cuotas mensuales forzosas
              </span>
              <span className="flex items-center gap-1.5 text-slate-900">
                <CheckCircle2 className="w-4 h-4 text-[#10B981]" /> Enfocada a generar contactos
              </span>
            </div>
          </div>

          {/* Capa Superpuesta: LADO IZQUIERDO -> Web Lenta (Plantilla WordPress) */}
          <div
            className="col-start-1 row-start-1 w-full p-6 sm:p-10 bg-slate-200 filter grayscale contrast-75 flex flex-col justify-between gap-6 select-none pointer-events-none z-10"
            style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="w-3 h-3 rounded-full bg-slate-500" />
                <span className="text-base sm:text-lg font-extrabold text-slate-700 tracking-tight line-through">
                  Web con Plantilla Pesada
                </span>
                <span className="px-2 py-0.5 rounded-full bg-slate-300 text-slate-700 text-xs font-bold">
                  Problemática
                </span>
              </div>
              <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-slate-300 text-slate-700 font-bold text-xs font-mono">
                <AlertTriangle className="w-3.5 h-3.5" />
                <span>Carga lenta</span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 rounded-2xl bg-slate-300/70 border border-slate-300">
                <div className="flex items-center justify-between text-xs font-bold text-slate-700 mb-1">
                  <span>Experiencia móvil</span>
                  <Gauge className="w-4 h-4 text-slate-500" />
                </div>
                <div className="text-xl sm:text-2xl font-extrabold text-slate-700 tracking-tight">
                  Pesada
                </div>
                <p className="text-xs text-slate-600 mt-1 font-medium">
                  El cliente cierra antes de ver tu servicio
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-300/70 border border-slate-300">
                <div className="flex items-center justify-between text-xs font-bold text-slate-700 mb-1">
                  <span>Google e IA</span>
                  <Search className="w-4 h-4 text-slate-500" />
                </div>
                <div className="text-xl sm:text-2xl font-extrabold text-slate-700 tracking-tight">
                  Limitada
                </div>
                <p className="text-xs text-slate-600 mt-1 font-medium">
                  Estructura genérica poco entendible para IA
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-300/70 border border-slate-300">
                <div className="flex items-center justify-between text-xs font-bold text-slate-700 mb-1">
                  <span>Mantenimiento</span>
                  <Wrench className="w-4 h-4 text-slate-600" />
                </div>
                <div className="text-xl sm:text-2xl font-extrabold text-slate-700 tracking-tight">
                  +30 plugins
                </div>
                <p className="text-xs text-slate-600 mt-1 font-medium">
                  Fallos tras actualizar y sustos de seguridad
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-600 pt-4 border-t border-slate-300">
              <span className="flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4 text-slate-600" /> Plugins que se rompen
              </span>
              <span className="flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4 text-slate-600" /> Dependencia de soporte mensual
              </span>
              <span className="flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4 text-slate-600" /> Imagen poco cuidada en móvil
              </span>
            </div>
          </div>

          {/* Línea divisoria y tirador del slider */}
          <div
            className="absolute top-0 bottom-0 z-20 pointer-events-none flex items-center justify-center -translate-x-1/2"
            style={{ left: `${sliderPosition}%` }}
          >
            <div className="w-1 h-full bg-white shadow-[0_0_12px_rgba(0,0,0,0.3)] relative">
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 left-1/2 w-10 h-10 rounded-full bg-slate-900 border-2 border-white shadow-xl flex items-center justify-center text-white cursor-ew-resize">
                <SlidersHorizontal className="w-4 h-4 text-white" />
              </div>
            </div>
          </div>

          {/* Control táctil y de ratón */}
          <input
            type="range"
            min="0"
            max="100"
            value={sliderPosition}
            onChange={(e) => setSliderPosition(Number(e.target.value))}
            className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-30"
            aria-label="Arrastrar para comparar una web con plantilla pesada frente a una web a medida"
          />
        </div>

        <p className="text-center text-xs font-medium text-slate-500 mt-4 flex items-center justify-center gap-1.5">
          <SlidersHorizontal className="w-3.5 h-3.5 text-slate-400" />
          <span>Arrastra el divisor central para comparar ambas opciones</span>
        </p>
      </div>
    </section>
  );
}
