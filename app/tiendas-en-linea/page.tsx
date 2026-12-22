import type { Metadata } from "next";
import { TiendasEnLineaPage } from "@/components/stitch/pages/tiendas-en-linea-page";

export const metadata: Metadata = {
  title: "TIENDAS EN LÍNEA | Expándete Más",
};

export default function Page() {
  return <TiendasEnLineaPage />;
}
