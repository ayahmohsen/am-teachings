import type { Metadata } from "next";
import AboutPageClient from "./AboutPageClient";

export const metadata: Metadata = {
  title: "About Aya Mohsen | AM Teachings",
  description:
    "Aya Mohsen teaches General English, conversation and IELTS preparation online. IELTS overall score 8.0 and a TEFL Training Certificate.",
  keywords:
    "Aya Mohsen, English teacher, IELTS preparation, English tutor, language learning",
};

export default function AboutPage() {
  return <AboutPageClient />;
}
