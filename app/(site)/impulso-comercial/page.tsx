import type { Metadata } from "next";
import { RedesignDetailPage } from "@/components/redesign/redesign-detail-page";
import { redesignPages } from "@/data/redesign-pages";

export const metadata: Metadata = { title: redesignPages.impulso.metadataTitle, description: redesignPages.impulso.metadataDescription };

export default function ImpulsoComercialPage() {
  return <RedesignDetailPage page={redesignPages.impulso} />;
}
