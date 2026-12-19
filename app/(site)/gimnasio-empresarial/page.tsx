import type { Metadata } from "next";
import { RedesignDetailPage } from "@/components/redesign/redesign-detail-page";
import { redesignPages } from "@/data/redesign-pages";

export const metadata: Metadata = { title: redesignPages.gym.metadataTitle, description: redesignPages.gym.metadataDescription };

export default function GimnasioEmpresarialPage() {
  return <RedesignDetailPage page={redesignPages.gym} />;
}
