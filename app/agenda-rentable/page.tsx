import type { Metadata } from "next";
import { AgendaRentablePage } from "@/components/stitch/pages/agenda-rentable-page";

export const metadata: Metadata = {
  title: "AGENDA RENTABLE | Expándete Más",
};

export default function Page() {
  return <AgendaRentablePage />;
}
