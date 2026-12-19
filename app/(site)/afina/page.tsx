import type { Metadata } from "next";
import { AfinaContactForm } from "@/components/afina/afina-contact-form";
import { RedesignDetailPage } from "@/components/redesign/redesign-detail-page";
import { redesignPages } from "@/data/redesign-pages";

export const metadata: Metadata = { title: redesignPages.afina.metadataTitle, description: redesignPages.afina.metadataDescription };

export default function AfinaPage() {
  return <RedesignDetailPage page={redesignPages.afina} contactSlot={<AfinaContactForm />} />;
}
