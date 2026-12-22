import type { Metadata } from "next";
import { SitiosWebPage } from "@/components/stitch/pages/sitios-web-page";

export const metadata: Metadata = {
  title: "SITIOS WEB | Expándete Más",
};

export default function Page() {
  return <SitiosWebPage />;
}
