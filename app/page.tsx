import type { Metadata } from "next";
import { InicioPage } from "@/components/stitch/pages/inicio-page";

export const metadata: Metadata = {
  title: "Descubre — Expándete Más",
};

export default function Page() {
  return <InicioPage />;
}
