"use client";

import { useState, useRef, useEffect } from "react";
import { ArrowRight, ChevronDown, ChevronUp, Star, X } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { metaForLocale, quoted } from "@/lib/quotes";

interface Testimonial {
  _id: string;
  name: string;
  profilePictureUrl?: string;
  role?: string;
  score?: string;
  quote_en: string;
  quote_ar: string;
  rating: number;
  submittedAt: string;
  approvedAt?: string;
}

function Avatar({
  testimonial,
  size,
}: {
  testimonial: Testimonial;
  size: number;
}) {
  return (
    <span
      className="review-avatar"
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      {testimonial.profilePictureUrl ? (
        <Image
          src={testimonial.profilePictureUrl}
          alt=""
          fill
          className="object-cover"
          sizes={`${size}px`}
        />
      ) : (
        testimonial.name.charAt(0).toUpperCase()
      )}
    </span>
  );
}

function Rating({ rating, label }: { rating: number; label: string }) {
  return (
    <div className="review-rating" role="img" aria-label={label}>
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          size={14}
          aria-hidden="true"
          className={i < rating ? "is-filled" : undefined}
          fill="currentColor"
        />
      ))}
    </div>
  );
}

function ReviewMeta({
  testimonial,
  locale,
}: {
  testimonial: Testimonial;
  locale: string;
}) {
  const role = metaForLocale(testimonial.role, locale);
  const score = metaForLocale(testimonial.score, locale);
  return (
    <div className="review-person">
      <Avatar testimonial={testimonial} size={40} />
      <div>
        <p className="review-name">
          <bdi>{testimonial.name}</bdi>
        </p>
        {(role || score) && (
          <p className="review-role">
            {role && <bdi>{role}</bdi>}
            {role && score && " · "}
            {score && <bdi>{score}</bdi>}
          </p>
        )}
      </div>
    </div>
  );
}

function TestimonialCard({
  testimonial,
  locale,
  onExpand,
  lead = false,
}: {
  testimonial: Testimonial;
  locale: string;
  onExpand: () => void;
  lead?: boolean;
}) {
  const quote = locale === "ar" ? testimonial.quote_ar : testimonial.quote_en;
  const t = useTranslations("refinement");
  const tTestimonials = useTranslations("testimonials");
  const quoteRef = useRef<HTMLQuoteElement>(null);
  // Start with the length heuristic for the server render, then measure the
  // rendered clamp so the expand control matches what is actually cut off.
  const [isClamped, setIsClamped] = useState(!lead && quote.length > 170);
  useEffect(() => {
    const element = quoteRef.current;
    if (!element) return;
    const measure = () =>
      setIsClamped(element.scrollHeight > element.clientHeight + 1);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, [quote]);

  return (
    <article className={lead ? "review-card is-lead" : "review-card"}>
      <ReviewMeta testimonial={testimonial} locale={locale} />
      <Rating
        rating={testimonial.rating}
        label={t("reviewRating", { rating: testimonial.rating })}
      />
      <blockquote ref={quoteRef} className="review-quote">
        {quoted(quote, locale, testimonial.name)}
      </blockquote>
      {isClamped && (
        <button
          type="button"
          onClick={onExpand}
          className="review-more"
          aria-haspopup="dialog"
        >
          {tTestimonials("readMore")}
          <span className="sr-only">: {testimonial.name}</span>
        </button>
      )}
    </article>
  );
}

function ExpandedCard({
  testimonial,
  locale,
  onClose,
}: {
  testimonial: Testimonial;
  locale: string;
  onClose: () => void;
}) {
  const quote = locale === "ar" ? testimonial.quote_ar : testimonial.quote_en;
  const t = useTranslations("refinement");
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const element = dialog.current;
    const previousOverflow = document.body.style.overflow;
    element?.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      element?.close();
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  return (
    <dialog
      ref={dialog}
      className="review-dialog"
      aria-label={testimonial.name}
      onCancel={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="review-dialog-body">
        <button
          type="button"
          onClick={onClose}
          aria-label={t("closeReview")}
          autoFocus
          className="review-close"
        >
          <X size={20} aria-hidden="true" />
        </button>
        <Rating
          rating={testimonial.rating}
          label={t("reviewRating", { rating: testimonial.rating })}
        />
        <blockquote className="review-quote is-full">
          {quoted(quote, locale, testimonial.name)}
        </blockquote>
        <ReviewMeta testimonial={testimonial} locale={locale} />
      </div>
    </dialog>
  );
}

export default function TestimonialsGrid({
  testimonials,
  locale,
  initialCount = 3,
  excludeLead,
}: {
  testimonials: Testimonial[];
  locale: string;
  initialCount?: number;
  excludeLead?: string;
}) {
  const t = useTranslations("testimonials");
  const copy = useTranslations("refinement");
  const [visibleCount, setVisibleCount] = useState(initialCount);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Lead with a concise review so the first one reads in full.
  const ordered = (() => {
    const lengthOf = (r: Testimonial) =>
      (locale === "ar" ? r.quote_ar : r.quote_en)?.length ?? 0;
    const lead = testimonials.findIndex(
      (r) =>
        r.rating === 5 &&
        r.name !== excludeLead &&
        lengthOf(r) >= 80 &&
        lengthOf(r) <= 200
    );
    if (lead <= 0) return testimonials;
    return [
      testimonials[lead],
      ...testimonials.slice(0, lead),
      ...testimonials.slice(lead + 1),
    ];
  })();
  const displayedTestimonials = ordered.slice(0, visibleCount);
  const hasMore = visibleCount < testimonials.length;
  const remainingCount = testimonials.length - visibleCount;
  const expandedTestimonial = testimonials.find((t) => t._id === expandedId);
  const shown = Math.min(visibleCount, testimonials.length);

  const handleCollapse = () => {
    setVisibleCount(initialCount);
    containerRef.current?.scrollIntoView({ block: "start" });
  };

  if (testimonials.length === 0) {
    return (
      <div className="reviews-empty">
        <p>{t("noTestimonials")}</p>
        <Link href="/testimonials" className="button button-outline">
          {t("shareYourStory")}
        </Link>
      </div>
    );
  }

  return (
    <>
      <div ref={containerRef}>
        <div className="review-grid">
          {displayedTestimonials.map((testimonial, index) => (
            <TestimonialCard
              lead={index === 0}
              key={testimonial._id}
              testimonial={testimonial}
              locale={locale}
              onExpand={() => setExpandedId(testimonial._id)}
            />
          ))}
        </div>

        <div className="review-controls">
          <p className="review-progress" aria-live="polite">
            {copy("reviewsShown", { shown, total: testimonials.length })}
          </p>
          <div className="review-actions">
            {testimonials.length > initialCount &&
              (hasMore ? (
                <button
                  type="button"
                  className="button button-outline"
                  onClick={() =>
                    setVisibleCount((count) =>
                      Math.min(count + 3, testimonials.length)
                    )
                  }
                >
                  {copy("moreReviews", { count: Math.min(3, remainingCount) })}
                  <ChevronDown size={16} aria-hidden="true" />
                </button>
              ) : (
                <button
                  type="button"
                  className="button button-outline"
                  onClick={handleCollapse}
                >
                  {t("showLess")}
                  <ChevronUp size={16} aria-hidden="true" />
                </button>
              ))}
            <Link href="/testimonials" className="text-link">
              {t("shareYourStory")}
              <ArrowRight
                size={16}
                className="direction-arrow"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </div>

      {expandedTestimonial && (
        <ExpandedCard
          testimonial={expandedTestimonial}
          locale={locale}
          onClose={() => setExpandedId(null)}
        />
      )}
    </>
  );
}
