import type { Metadata } from "next";
import { RedesignDetailPage } from "@/components/redesign/redesign-detail-page";
import { redesignPages } from "@/data/redesign-pages";

export const metadata: Metadata = { title: redesignPages.resources.metadataTitle, description: redesignPages.resources.metadataDescription };

export default function RecursosGratisPage() {
  return <RedesignDetailPage page={redesignPages.resources} />;
}
