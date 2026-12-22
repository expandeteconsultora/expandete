import type { Metadata } from "next";
import { RecursosGratisPage } from "@/components/stitch/pages/recursos-gratis-page";

export const metadata: Metadata = {
  title: "RECURSOS GRATIS | Expándete Más",
};

export default function Page() {
  return <RecursosGratisPage />;
}
