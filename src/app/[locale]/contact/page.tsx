import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import ContactPageClient from "./ContactPageClient";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return pageMetadata(locale, "contact");
}

export default function ContactPage() {
  return <ContactPageClient />;
}
