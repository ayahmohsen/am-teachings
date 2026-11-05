import { Suspense } from "react";
import { useTranslations, useLocale } from "next-intl";
import TestimonialsList from "@/components/testimonials/TestimonialsList";

export default function TestimonialsSection({
  excludeLead,
}: {
  excludeLead?: string;
}) {
  const tTestimonials = useTranslations("testimonials");
  const locale = useLocale();
  const t = useTranslations("refinement");

  return (
    <section
      id="student-stories"
      className="section reviews-section"
      aria-labelledby="reviews-title"
    >
      <div className="container">
        <div className="section-heading">
          <div>
            <p className="eyebrow">{t("studentStoriesEyebrow")}</p>
            <h2 id="reviews-title" className="section-title">
              {tTestimonials("title")}
            </h2>
          </div>
          <p className="lead">{tTestimonials("subtitle")}</p>
        </div>
        <Suspense
          fallback={<p className="reviews-loading">{t("loadingReviews")}</p>}
        >
          <TestimonialsList locale={locale} excludeLead={excludeLead} />
        </Suspense>
      </div>
    </section>
  );
}
