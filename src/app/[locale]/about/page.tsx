import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import AboutPageClient from "./AboutPageClient";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return pageMetadata(locale, "about");
}

export default function AboutPage() {
  return <AboutPageClient />;
}
