import type { Metadata } from "next";
import { RedesignDetailPage } from "@/components/redesign/redesign-detail-page";
import { redesignPages } from "@/data/redesign-pages";

export const metadata: Metadata = { title: redesignPages.crea.metadataTitle, description: redesignPages.crea.metadataDescription };

export default function CreaPage() {
  return <RedesignDetailPage page={redesignPages.crea} />;
}
