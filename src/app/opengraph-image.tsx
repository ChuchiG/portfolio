import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt =
  "Jesús Gajate · Desarrollo Web y Asesoría Digital para PYMEs y Autónomos";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default async function Image() {
  const portraitBuffer = await readFile(
    join(process.cwd(), "public", "hero-developer.jpg")
  );
  const portraitSrc = `data:image/jpeg;base64,${portraitBuffer.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          backgroundColor: "#0F172A",
          backgroundImage:
            "radial-gradient(circle at 18% 20%, rgba(37, 99, 235, 0.25), transparent 45%), radial-gradient(circle at 85% 80%, rgba(16, 185, 129, 0.18), transparent 42%)",
          padding: "56px 64px",
          color: "#F8FAFC",
          fontFamily: "sans-serif",
        }}
      >
        {/* Columna izquierda */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: "700px",
            height: "460px",
          }}
        >
          {/* Pill superior */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              alignSelf: "flex-start",
              padding: "10px 20px",
              borderRadius: "9999px",
              backgroundColor: "rgba(37, 99, 235, 0.18)",
              border: "1px solid rgba(96, 165, 250, 0.35)",
              color: "#93C5FD",
              fontSize: "20px",
              fontWeight: 700,
            }}
          >
            <div
              style={{
                width: "10px",
                height: "10px",
                borderRadius: "9999px",
                backgroundColor: "#10B981",
              }}
            />
            <span>PYMEs y Autónomos · Trato directo</span>
          </div>

          {/* Titular y subtítulo */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "20px",
            }}
          >
            <div
              style={{
                display: "flex",
                fontSize: "54px",
                fontWeight: 800,
                lineHeight: 1.12,
                letterSpacing: "-0.02em",
                color: "#FFFFFF",
              }}
            >
              Webs rápidas y asesoría digital para tu negocio
            </div>

            <div
              style={{
                display: "flex",
                fontSize: "24px",
                fontWeight: 500,
                lineHeight: 1.4,
                color: "#CBD5E1",
              }}
            >
              Next.js a medida · Migración WordPress · SEO Local y GEO (IA)
            </div>
          </div>

          {/* Footer de tarjeta */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              borderTop: "1px solid rgba(148, 163, 184, 0.25)",
              paddingTop: "22px",
              fontSize: "21px",
              color: "#94A3B8",
              fontWeight: 600,
            }}
          >
            <span style={{ color: "#F8FAFC", fontWeight: 700 }}>
              jesusgajate.dev
            </span>
            <span style={{ color: "#10B981" }}>
              Salamanca y toda España
            </span>
          </div>
        </div>

        {/* Columna derecha: retrato */}
        <div
          style={{
            display: "flex",
            width: "330px",
            height: "430px",
            borderRadius: "28px",
            overflow: "hidden",
            border: "2px solid rgba(255, 255, 255, 0.18)",
            boxShadow: "0 24px 48px rgba(0, 0, 0, 0.45)",
            backgroundColor: "#1E293B",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={portraitSrc}
            alt="Jesús Gajate"
            width={330}
            height={430}
            style={{
              width: "330px",
              height: "430px",
              objectFit: "cover",
              objectPosition: "center top",
            }}
          />
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
