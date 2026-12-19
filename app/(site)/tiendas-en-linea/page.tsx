import type { Metadata } from "next";
import { RedesignDetailPage } from "@/components/redesign/redesign-detail-page";
import { redesignPages } from "@/data/redesign-pages";

export const metadata: Metadata = { title: redesignPages.stores.metadataTitle, description: redesignPages.stores.metadataDescription };

export default function TiendasEnLineaPage() {
  return <RedesignDetailPage page={redesignPages.stores} />;
}
