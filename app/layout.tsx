import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Suspense } from "react";
import { MetaPixel } from "@/components/analytics/meta-pixel";
import { META_PIXEL_ID } from "@/components/analytics/meta-pixel-config";
import "./globals.css";

export const metadata: Metadata = {
  title: "DESCUBRE — Expándete Más",
  description:
    "Marketing, gestión empresarial, capacitación y tecnología para acompañar a emprendedores y empresas en cada etapa de su desarrollo.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Sora:wght@600;700;800&display=swap"
          rel="stylesheet"
        />
        {/* eslint-disable-next-line @next/next/no-page-custom-font, @next/next/google-font-display */}
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=block"
          rel="stylesheet"
        />
      </head>
      <body
        id="top"
        className="bg-light-surface text-light-on-surface font-body antialiased selection:bg-[#164A87] selection:text-white"
      >
        {children}
        <Analytics />
        <Suspense fallback={null}>
          <MetaPixel />
        </Suspense>
        <noscript>
          {/* Meta requires a direct image request for browsers without JavaScript. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            src={`https://www.facebook.com/tr?id=${META_PIXEL_ID}&ev=PageView&noscript=1`}
            alt=""
          />
        </noscript>
      </body>
    </html>
  );
}
