import type { Metadata } from "next";
import { RedesignDetailPage } from "@/components/redesign/redesign-detail-page";
import { redesignPages } from "@/data/redesign-pages";

export const metadata: Metadata = { title: redesignPages.agenda.metadataTitle, description: redesignPages.agenda.metadataDescription };

export default function AgendaRentablePage() {
  return <RedesignDetailPage page={redesignPages.agenda} />;
}
