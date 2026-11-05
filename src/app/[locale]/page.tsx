import type { Metadata } from "next";
import HomePageClient, { type HomeProof } from "./HomePageClient";
import TestimonialsSection from "@/components/testimonials/TestimonialsSection";
import CTASection from "@/components/home/CTASection";
import { client } from "@/lib/sanity/client";
import { CONTACT_INFO } from "@/lib/constants";

export const metadata: Metadata = {
  title: "English lessons & IELTS preparation with Aya Mohsen | AM Teachings",
  description:
    "Build confidence in English with Aya Mohsen. Explore General English, conversation practice and IELTS preparation, with lessons shaped around your goals.",
};

export default async function Home() {
  const reviews = await client.fetch<
    {
      name: string;
      quote_en: string;
      quote_ar: string;
      rating: number;
      role?: string;
    }[]
  >(
    '*[_type == "testimonial" && approved == true] | order(approvedAt desc) {name, quote_en, quote_ar, rating, role}',
    {},
    { next: { revalidate: 60 } }
  );
  const ratings = reviews
    .map((r) => r.rating)
    .filter((r) => Number.isFinite(r) && r >= 1 && r <= 5);
  const proof: HomeProof = {
    count: reviews.length,
    average: ratings.length
      ? ratings.reduce((a, b) => a + b, 0) / ratings.length
      : null,
    // Prefer a concise five-star review so the hero excerpt reads in full.
    featured:
      reviews.find(
        (r) =>
          r.quote_en &&
          r.quote_ar &&
          r.rating === 5 &&
          !/parent/i.test(r.role ?? "") &&
          r.quote_en.length >= 60 &&
          r.quote_en.length <= 170
      ) ??
      reviews.find((r) => r.quote_en && r.quote_ar) ??
      null,
  };
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: "AM Teachings",
    url: process.env.SITE_URL || "https://amteachings.ayamohsen.com",
    description: "English lessons and IELTS preparation with Aya Mohsen",
    email: CONTACT_INFO.EMAIL,
    founder: {
      "@type": "Person",
      name: "Aya Mohsen",
      jobTitle: "English teacher",
    },
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <HomePageClient proof={proof} />
      <TestimonialsSection excludeLead={proof.featured?.name} />
      <CTASection />
    </>
  );
}
