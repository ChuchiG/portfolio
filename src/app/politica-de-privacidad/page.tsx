import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Política de Privacidad | Jesús Gajate",
  description:
    "Información sobre el tratamiento de datos personales conforme al RGPD en jesusgajate.dev.",
};

export default function PoliticaDePrivacidadPage() {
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
              Política de Privacidad
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Tratamiento de datos personales conforme al Reglamento (UE) 2016/679 (RGPD) y la LOPDGDD
            </p>
          </header>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">
              1. Responsable del tratamiento
            </h2>
            <ul className="list-disc pl-5 space-y-1">
              <li>
                <strong>Responsable:</strong> Jesús Ángel Gajate Luna
              </li>
              <li>
                <strong>Ubicación:</strong> Salamanca, España
              </li>
              <li>
                <strong>Correo electrónico de contacto:</strong>{" "}
                <a
                  href="mailto:chuchigajate@hotmail.com"
                  className="text-[#2563EB] font-semibold underline"
                >
                  chuchigajate@hotmail.com
                </a>
              </li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">
              2. Finalidad del tratamiento
            </h2>
            <p>
              Los datos que facilites a través del formulario de diagnóstico o contacto (correo electrónico o teléfono, servicios de interés y URL opcional de tu web) se utilizan únicamente para atender tu consulta, analizar tu proyecto y responderte con un diagnóstico o propuesta. No se envían boletines comerciales ni se elaboran perfiles publicitarios.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">
              3. Base legal
            </h2>
            <p>
              La base jurídica que legitima el tratamiento es tu{" "}
              <strong>consentimiento expreso</strong> al marcar la casilla de aceptación y enviar el formulario, así como las medidas precontractuales solicitadas a petición tuya.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">
              4. Destinatarios y encargados del tratamiento
            </h2>
            <p>
              No se ceden datos personales a terceros con fines comerciales. Para gestionar el envío técnico de los avisos del formulario por correo electrónico se utiliza el proveedor transaccional <strong>Resend</strong>, exclusivamente como encargado técnico para hacer llegar tu solicitud.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">
              5. Plazo de conservación
            </h2>
            <p>
              Tus datos se conservarán únicamente durante el tiempo necesario para responder a tu consulta, realizar el seguimiento del proyecto solicitado o mientras no solicites su supresión.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">
              6. Tus derechos
            </h2>
            <p>
              Puedes ejercer en cualquier momento tus derechos de acceso, rectificación, supresión, limitación del tratamiento, oposición y portabilidad escribiendo a{" "}
              <a
                href="mailto:chuchigajate@hotmail.com"
                className="text-[#2563EB] font-semibold underline"
              >
                chuchigajate@hotmail.com
              </a>
              . Asimismo, tienes derecho a presentar una reclamación ante la{" "}
              <strong>Agencia Española de Protección de Datos (AEPD)</strong> si consideras que tus derechos no han sido atendidos adecuadamente.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">
              7. Cookies y analítica
            </h2>
            <p>
              Actualmente este sitio web no utiliza cookies publicitarias ni cookies de seguimiento comercial de terceros.
            </p>
          </section>
        </article>
      </div>
    </main>
  );
}
