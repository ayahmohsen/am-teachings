"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import {
  ArrowRight,
  Check,
  MessageCircle,
  PenLine,
  Star,
  X,
} from "lucide-react";
import { createTelegramUrl, TELEGRAM_MESSAGES } from "@/lib/constants";
import { cleanQuote } from "@/lib/quotes";

export interface HomeProof {
  count: number;
  average: number | null;
  featured: { name: string; quote_en: string; quote_ar: string } | null;
}

export default function HomePageClient({ proof }: { proof: HomeProof }) {
  const t = useTranslations("refinement");
  const services = useTranslations("servicesPreview");
  const locale = useLocale();
  const paths = [
    {
      key: "beginner",
      level: "A1–A2",
      href: { pathname: "/services" as const, hash: "beginner" },
    },
    {
      key: "intermediate",
      level: "B1–B2",
      href: { pathname: "/services" as const, hash: "intermediate" },
    },
    {
      key: "advanced",
      level: "C1–C2",
      href: { pathname: "/services" as const, hash: "advanced" },
    },
    {
      key: "ielts",
      level: "IELTS",
      href: { pathname: "/services" as const, hash: "ielts" },
    },
    {
      key: "conversation",
      level: "Speaking",
      href: { pathname: "/services" as const, hash: "conversation" },
    },
  ];
  return (
    <>
      <section className="home-hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <div className="teacher-byline">
              <span>
                {t("byline")}
                <small>{t("teacherRole")}</small>
              </span>
            </div>
            <h1 className="hero-title">
              {t("headline")} <em>{t("headlineAccent")}</em>
            </h1>
            <p className="hero-description">{t("description")}</p>
            <div className="hero-actions">
              <a
                href={createTelegramUrl(TELEGRAM_MESSAGES.HERO_CTA)}
                target="_blank"
                rel="noopener noreferrer"
                className="button button-primary"
              >
                <MessageCircle size={18} aria-hidden="true" />
                {t("talkToAya")}
                <ArrowRight
                  size={18}
                  className="direction-arrow"
                  aria-hidden="true"
                />
              </a>
              <Link href="/services" className="button button-outline">
                {t("exploreLessons")}
              </Link>
            </div>
            <p className="hero-note">{t("contactNote")}</p>
            <div className="hero-proof">
              <div>
                <strong dir="ltr">8.0</strong>
                <span>{t("ieltsCredential")}</span>
              </div>
              <div>
                <strong>TEFL</strong>
                <span>{t("teflCredential")}</span>
              </div>
              {proof.count > 0 && (
                <a
                  href="#student-stories"
                  aria-label={
                    proof.average !== null
                      ? t("ratingSummary", {
                          rating: proof.average.toFixed(1),
                          count: proof.count,
                        })
                      : t("reviewCount", { count: proof.count })
                  }
                >
                  <strong>
                    {proof.average !== null ? (
                      <>
                        <span dir="ltr">{proof.average.toFixed(1)}</span>
                        <Star
                          size={16}
                          fill="currentColor"
                          aria-hidden="true"
                        />
                      </>
                    ) : (
                      proof.count
                    )}
                  </strong>
                  <span>{t("reviewCount", { count: proof.count })}</span>
                </a>
              )}
            </div>
          </div>
          <LessonPreview proof={proof} className="hero-lesson" />
        </div>
      </section>
      <section className="section learning-paths" aria-labelledby="paths-title">
        <div className="container">
          <div className="section-heading">
            <div>
              <p className="eyebrow">{t("pathsEyebrow")}</p>
              <h2 id="paths-title" className="section-title">
                {t("pathsTitle")}
              </h2>
            </div>
            <p className="lead">{t("pathsDescription")}</p>
          </div>
          <div className="path-grid">
            {paths.map((path, i) => (
              <Link href={path.href} className="learning-path" key={path.key}>
                <div className="path-top">
                  <span className="path-number">0{i + 1}</span>
                  <span
                    className="path-level"
                    dir={
                      path.key === "conversation" && locale === "ar"
                        ? "rtl"
                        : "ltr"
                    }
                  >
                    {path.key === "conversation"
                      ? t("speakingLabel")
                      : path.level}
                  </span>
                </div>
                <h3>{services(`${path.key}Title`)}</h3>
                <p>{services(`${path.key}Description`)}</p>
                <span className="path-link">
                  <span className="path-link-text">{t("viewProgram")}</span>
                  <ArrowRight
                    size={18}
                    className="direction-arrow"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            ))}
          </div>
          <p className="path-help">
            {t("notSure")}{" "}
            <Link href="/contact">
              {t("findLevel")}
              <ArrowRight
                size={15}
                className="direction-arrow"
                aria-hidden="true"
              />
            </Link>
          </p>
          <LessonPreview proof={proof} className="paths-lesson" />
        </div>
      </section>
      <section className="section meet-section" aria-labelledby="meet-title">
        <div className="container meet-grid">
          <aside className="teacher-card" aria-label={t("byline")}>
            <div className="teacher-card-mark" aria-hidden="true">
              <span>AM</span>
            </div>
            <p className="teacher-card-name">{t("byline")}</p>
            <p className="teacher-card-role">
              <span className="role-long">{t("meetRole")}</span>
              <span className="role-short">{t("meetRoleShort")}</span>
            </p>
            <ul className="teacher-facts">
              <li>
                <strong dir="ltr">IELTS 8.0</strong>
                <span>{t("factIelts")}</span>
              </li>
              <li>
                <strong>TEFL</strong>
                <span>{t("factTefl")}</span>
              </li>
              <li>
                <strong>{t("factOnlineTitle")}</strong>
                <span>{t("factOnline")}</span>
              </li>
            </ul>
            <p className="teacher-card-note">{t("cardNote")}</p>
            <p
              className="teacher-card-sign"
              lang={locale}
              dir={locale === "ar" ? "rtl" : "ltr"}
              aria-hidden="true"
            >
              {locale === "ar" ? "آية" : "Aya"}
              <svg viewBox="0 0 120 12" fill="none">
                <path
                  d="M2 8c30-6 70-7 116-3"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
            </p>
          </aside>
          <div className="meet-copy">
            <p className="eyebrow">{t("meetEyebrow")}</p>
            <h2 id="meet-title" className="meet-title">
              {t("meetTitle")}
            </h2>
            <p className="meet-intro">{t("meetIntro")}</p>
            <h3 className="approach-heading">{t("approachHeading")}</h3>
            <ol className="approach-steps">
              {[1, 2, 3].map((n) => (
                <li key={n}>
                  <span className="step-number">0{n}</span>
                  <div>
                    <h4>{t(`step${n}Title`)}</h4>
                    <p>{t(`step${n}Description`)}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="meet-actions">
              <a
                href={createTelegramUrl(TELEGRAM_MESSAGES.ABOUT_INQUIRY)}
                target="_blank"
                rel="noopener noreferrer"
                className="button button-primary"
              >
                <MessageCircle size={18} aria-hidden="true" />
                {t("talkToAya")}
              </a>
              <Link href="/about" className="text-link">
                {t("meetAya")}
                <ArrowRight
                  size={17}
                  className="direction-arrow"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function LessonPreview({
  proof,
  className,
}: {
  proof: HomeProof;
  className: string;
}) {
  const t = useTranslations("refinement");
  const locale = useLocale();
  return (
    <div className={`lesson-preview ${className}`}>
      <div className="lesson-topline">
        <span>{t("lessonEyebrow")}</span>
        <span>AM Teachings</span>
      </div>
      <div className="lesson-sheet">
        <span className="lesson-subject">{t("lessonSubject")}</span>
        <p className="lesson-title">{t("lessonTitle")}</p>
        <p className="lesson-prompt">{t("lessonPrompt")}</p>
        <div className="lesson-correction" lang="en" dir="ltr">
          <p className="lesson-attempt">
            <span
              className="lesson-tag"
              lang={locale}
              dir={locale === "ar" ? "rtl" : "ltr"}
            >
              <X size={13} aria-hidden="true" />
              {t("lessonWrongLabel")}
            </span>
            <del>I am agree with you.</del>
          </p>
          <p className="lesson-sentence">
            <span
              className="lesson-tag is-right"
              lang={locale}
              dir={locale === "ar" ? "rtl" : "ltr"}
            >
              <Check size={13} aria-hidden="true" />
              {t("lessonRightLabel")}
            </span>
            I <span className="lesson-fix">agree</span> with you.
            <svg viewBox="0 0 260 15" fill="none" aria-hidden="true">
              <path
                d="M3 9c55-8 146-9 251-4M22 13c71-6 145-7 218-5"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </p>
        </div>
        <div className="teacher-note">
          <PenLine size={17} aria-hidden="true" />
          <p>
            {t.rich("teacherNote", {
              en: (chunks) => (
                <bdi lang="en" dir="ltr">
                  {chunks}
                </bdi>
              ),
              ex: (chunks) => (
                <span className="note-example" lang="en" dir="ltr">
                  {chunks}
                </span>
              ),
            })}
          </p>
        </div>
        <div className="lesson-signoff">
          <span>{t("practiceLabel")}</span>
          <span>{t("byline")}</span>
        </div>
      </div>
      {proof.featured && (
        <figure className="hero-testimonial">
          <div className="quote-mark" aria-hidden="true">
            “
          </div>
          <blockquote>
            {cleanQuote(
              locale === "ar"
                ? proof.featured.quote_ar
                : proof.featured.quote_en,
              locale,
              proof.featured.name
            )}
          </blockquote>
          <figcaption>
            <span>{proof.featured.name}</span>
            <a href="#student-stories">
              {t("readStories")}
              <ArrowRight
                size={14}
                className="direction-arrow"
                aria-hidden="true"
              />
            </a>
          </figcaption>
        </figure>
      )}
    </div>
  );
}
