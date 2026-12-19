import type { Metadata } from "next";
import { RedesignDetailPage } from "@/components/redesign/redesign-detail-page";
import { redesignPages } from "@/data/redesign-pages";

export const metadata: Metadata = { title: redesignPages.websites.metadataTitle, description: redesignPages.websites.metadataDescription };

export default function SitiosWebPage() {
  return <RedesignDetailPage page={redesignPages.websites} />;
}
