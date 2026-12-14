import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Aviso Legal | Jesús Gajate",
  description:
    "Información legal y condiciones de uso de jesusgajate.dev, sitio web de Jesús Ángel Gajate Luna.",
};

export default function AvisoLegalPage() {
  // TODO: Añadir NIF y domicilio fiscal cuando tramites el alta de actividad
  return (
    <main className="min-h-screen bg-[#F8FAFC] py-12 sm:py-16 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-bold text-[#2563EB] hover:text-blue-700 mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Volver a la página principal</span>
        </Link>

        <article className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-7 sm:p-10 space-y-6 text-sm sm:text-base text-slate-600 leading-relaxed">
          <header className="border-b border-slate-100 pb-5">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Aviso Legal
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Información general sobre el titular del sitio web jesusgajate.dev
            </p>
          </header>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">
              1. Titular del sitio web
            </h2>
            <p>
              El presente sitio web (<strong>jesusgajate.dev</strong>) es un portfolio informativo y de contacto gestionado por{" "}
              <strong>Jesús Ángel Gajate Luna</strong>, ubicado en{" "}
              <strong>Salamanca, España</strong>.
            </p>
            <p>
              Para cualquier consulta o solicitud de información puedes escribir a{" "}
              <a
                href="mailto:chuchigajate@hotmail.com"
                className="text-[#2563EB] font-semibold underline"
              >
                chuchigajate@hotmail.com
              </a>{" "}
              o contactar en el teléfono <strong>+34 691 058 309</strong>.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">
              2. Objeto y condiciones de uso
            </h2>
            <p>
              Esta web tiene por finalidad presentar proyectos desarrollados y ofrecer información sobre servicios de desarrollo web y asesoría técnica. El acceso a este sitio es gratuito y el usuario se compromete a hacer un uso adecuado de sus contenidos y formularios, evitando cualquier utilización ilícita o que pueda dañar la disponibilidad del servicio.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">
              3. Propiedad intelectual
            </h2>
            <p>
              Los textos, diseño, estructura, código y elementos gráficos propios de este sitio pertenecen a su titular o se muestran con autorización en el contexto de proyectos realizados. Queda prohibida su reproducción o distribución no autorizada con fines comerciales.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">
              4. Enlaces externos y responsabilidad
            </h2>
            <p>
              Este sitio puede incluir enlaces a páginas de terceros (como proyectos publicados, LinkedIn o GitHub). El titular no se responsabiliza del contenido ni de las políticas de dichos sitios externos, ni garantiza la ausencia absoluta de incidencias técnicas ajenas a su control.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">
              5. Legislación aplicable
            </h2>
            <p>
              Las presentes condiciones se rigen por la normativa española vigente. Para cualquier cuestión derivada del acceso o uso del sitio web, las partes se someten a los juzgados y tribunales que correspondan conforme a derecho.
            </p>
          </section>
        </article>
      </div>
    </main>
  );
}
