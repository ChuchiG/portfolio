import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import { FAQ_ITEMS } from "@/data/faq";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://jesusgajate.dev"),
  title:
    "Jesús Gajate | Desarrollo Web y Asesoría Digital para PYMEs y Autónomos",
  description:
    "Desarrollo web a medida con Next.js, migraciones desde WordPress, asesoría técnica y posicionamiento en Google Maps e IA (GEO) para PYMEs y autónomos. Trato directo desde Salamanca a toda España.",
  keywords: [
    "Jesús Gajate",
    "Desarrollo web para PYMEs",
    "Webs para autónomos",
    "Asesoría técnica web",
    "Migración WordPress a Next.js",
    "SEO Local Salamanca",
    "GEO motores IA",
    "Next.js",
    "Consultoría digital negocios",
  ],
  authors: [{ name: "Jesús Ángel Gajate Luna", url: "https://jesusgajate.dev" }],
  creator: "Jesús Ángel Gajate Luna",
  publisher: "Jesús Ángel Gajate Luna",
  alternates: {
    canonical: "https://jesusgajate.dev",
  },
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: "https://jesusgajate.dev",
    siteName: "Jesús Gajate · Desarrollo Web y Asesoría Digital",
    title:
      "Jesús Gajate | Webs rápidas, migraciones y asesoría para PYMEs y autónomos",
    description:
      "Desarrollo web a medida, migraciones desde WordPress lento, asesoría digital y posicionamiento en Google e IA con trato directo.",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Jesús Gajate | Desarrollo Web y Asesoría Digital para PYMEs y Autónomos",
    description:
      "Webs rápidas en Next.js, migración desde WordPress, asesoría técnica y visibilidad en Google y motores de IA.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Modelado Ontológico Unificado bajo @graph (GEO & SEO Técnico)
  const jsonLdGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": "https://jesusgajate.dev/#website",
        "url": "https://jesusgajate.dev",
        "name": "Jesús Gajate · Desarrollo Web y Asesoría Digital",
        "description":
          "Desarrollo web a medida, migraciones desde WordPress, SEO local, optimización para motores de IA (GEO) y asesoría digital para PYMEs y autónomos.",
        "publisher": {
          "@id": "https://jesusgajate.dev/#person",
        },
        "inLanguage": "es-ES",
      },
      {
        "@type": "Person",
        "@id": "https://jesusgajate.dev/#person",
        "name": "Jesús Ángel Gajate Luna",
        "jobTitle": "Desarrollador Web Fullstack & Consultor Técnico (SEO / GEO)",
        "url": "https://jesusgajate.dev",
        "image": "https://jesusgajate.dev/hero-developer.jpg",
        "email": "mailto:chuchigajate@hotmail.com",
        "telephone": "+34 691 058 309",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Salamanca",
          "addressCountry": "ES",
        },
        "sameAs": [
          "https://github.com/ChuchiG",
          "https://www.linkedin.com/in/jesus-angel-gajate-luna",
        ],
        "knowsAbout": [
          "Next.js",
          "React & TypeScript",
          "Migración de WordPress a Next.js",
          "SEO Local y Google Maps",
          "Generative Engine Optimization (GEO)",
          "Asesoría Digital para PYMEs y Autónomos",
          "Core Web Vitals",
        ],
      },
      {
        "@type": "ProfessionalService",
        "@id": "https://jesusgajate.dev/#service",
        "name": "Jesús Gajate · Desarrollo Web, SEO/GEO y Asesoría para Negocios",
        "provider": {
          "@id": "https://jesusgajate.dev/#person",
        },
        "url": "https://jesusgajate.dev",
        "email": "chuchigajate@hotmail.com",
        "telephone": "+34 691 058 309",
        "areaServed": [
          {
            "@type": "City",
            "name": "Salamanca",
          },
          {
            "@type": "Country",
            "name": "España",
          },
        ],
        "serviceType": [
          "Web a Medida / Migración",
          "SEO Local y Posicionamiento IA",
          "Asesoría Digital y Técnica",
        ],
        "hasOfferCatalog": {
          "@type": "OfferCatalog",
          "@id": "https://jesusgajate.dev/#offers",
          "name": "Servicios para PYMEs y Autónomos",
          "itemListElement": [
            {
              "@type": "Offer",
              "@id": "https://jesusgajate.dev/#offer-web",
              "itemOffered": {
                "@type": "Service",
                "name": "Web a Medida y Migración desde WordPress",
                "description":
                  "Creación de webs rápidas desde cero y migración de webs en WordPress con plugins problemáticos hacia arquitectura moderna en Next.js.",
              },
            },
            {
              "@type": "Offer",
              "@id": "https://jesusgajate.dev/#offer-seo-geo",
              "itemOffered": {
                "@type": "Service",
                "name": "SEO Local y Posicionamiento en IA (GEO)",
                "description":
                  "Optimización técnica para Google Maps, búsquedas locales y recomendación en asistentes de IA como ChatGPT, Perplexity y Google AI Overviews.",
              },
            },
            {
              "@type": "Offer",
              "@id": "https://jesusgajate.dev/#offer-consulting",
              "itemOffered": {
                "@type": "Service",
                "name": "Asesoría Digital y Técnica para Negocios",
                "description":
                  "Auditoría honesta de webs existentes, planificación técnica antes de invertir, optimización de costes en herramientas/hosting y acompañamiento directo.",
              },
            },
          ],
        },
      },
      {
        "@type": "FAQPage",
        "@id": "https://jesusgajate.dev/#faq",
        "mainEntity": FAQ_ITEMS.map((item) => ({
          "@type": "Question",
          "name": item.question,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": item.answer,
          },
        })),
      },
      {
        "@type": "WebPage",
        "@id": "https://jesusgajate.dev/#webpage",
        "url": "https://jesusgajate.dev",
        "name":
          "Jesús Gajate | Desarrollo Web y Asesoría Digital para PYMEs y Autónomos",
        "isPartOf": {
          "@id": "https://jesusgajate.dev/#website",
        },
        "about": {
          "@id": "https://jesusgajate.dev/#person",
        },
        "description":
          "Webs rápidas a medida, migraciones desde WordPress y asesoría técnica para PYMEs y autónomos.",
        "inLanguage": "es-ES",
      },
    ],
  };

  return (
    <html
      lang="es"
      className={`${plusJakarta.variable} ${inter.variable} antialiased scroll-smooth`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdGraph) }}
        />
      </head>
      <body className="min-h-screen bg-[#F8FAFC] text-[#0F172A] selection:bg-[#0F172A] selection:text-[#F8FAFC] flex flex-col">
        {children}
      </body>
    </html>
  );
}
