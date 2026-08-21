import { ImageResponse } from "next/og";

import { projects } from "@/data/projects";
import { site } from "@/data/site";

export const alt = site.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Statik export icin derleme aninda bir kez uretilir.
export const dynamic = "force-static";

/**
 * Sosyal medya önizleme görseli.
 * Derleme sırasında bir kez üretilir ve statik PNG olarak yayınlanır.
 */
export default function OpengraphImage() {
  const names = projects.map((project) => project.name);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          backgroundColor: "#09090b",
          backgroundImage:
            "radial-gradient(ellipse 70% 60% at 50% 0%, rgba(139,92,246,0.40), transparent 70%), radial-gradient(ellipse 50% 50% at 8% 100%, rgba(34,211,238,0.26), transparent 70%), radial-gradient(ellipse 50% 50% at 95% 90%, rgba(217,70,239,0.24), transparent 70%)",
          fontFamily: "sans-serif",
        }}
      >
        {/* Üst: logo */}
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              gap: 7,
              width: 64,
              height: 64,
              borderRadius: 18,
              border: "2px solid rgba(139,92,246,0.75)",
              backgroundColor: "#0b0b10",
              padding: "0 14px",
            }}
          >
            <div style={{ width: 36, height: 7, borderRadius: 4, backgroundColor: "#22d3ee" }} />
            <div style={{ width: 24, height: 7, borderRadius: 4, backgroundColor: "#8b5cf6" }} />
            <div style={{ width: 36, height: 7, borderRadius: 4, backgroundColor: "#d946ef" }} />
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 38,
              fontWeight: 600,
              color: "#ffffff",
              letterSpacing: "-0.02em",
            }}
          >
            emoftware
          </div>
        </div>

        {/* Orta: başlık */}
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 82,
              fontWeight: 700,
              color: "#fafafa",
              lineHeight: 1.05,
              letterSpacing: "-0.045em",
            }}
          >
            <div style={{ display: "flex" }}>Dijital fikirlerin</div>
            <div style={{ display: "flex", color: "#c4b5fd" }}>koda dönüştüğü yer.</div>
          </div>

          <div
            style={{
              display: "flex",
              fontSize: 27,
              color: "#a1a1aa",
              maxWidth: 900,
              lineHeight: 1.4,
            }}
          >
            SaaS ürünleri, içerik platformları ve web uygulamaları geliştiren bağımsız yazılım
            stüdyosu.
          </div>
        </div>

        {/* Alt: projeler ve alan adı */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.12)",
            paddingTop: 30,
          }}
        >
          <div style={{ display: "flex", gap: 12 }}>
            {names.slice(0, 4).map((name) => (
              <div
                key={name}
                style={{
                  display: "flex",
                  fontSize: 21,
                  color: "#d4d4d8",
                  border: "1px solid rgba(255,255,255,0.14)",
                  backgroundColor: "rgba(255,255,255,0.04)",
                  borderRadius: 999,
                  padding: "10px 22px",
                }}
              >
                {name}
              </div>
            ))}
          </div>

          <div style={{ display: "flex", fontSize: 24, color: "#71717a" }}>emoftware.com</div>
        </div>
      </div>
    ),
    size,
  );
}
