import type { Metadata } from "next";
import { GestionEmpresarialCreaPage } from "@/components/stitch/pages/gestion-empresarial-crea-page";

export const metadata: Metadata = {
  title: "CREA – Construyendo empresas autónomas y escalables | Expándete Más",
};

export default function Page() {
  return <GestionEmpresarialCreaPage />;
}
