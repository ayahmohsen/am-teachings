"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { Check, MessageCircle } from "lucide-react";
import CTASection from "@/components/home/CTASection";
import { createTelegramUrl, TELEGRAM_MESSAGES } from "@/lib/constants";

function HeroSection() {
  const t = useTranslations("about");
  const copy = useTranslations("refinement");
  const locale = useLocale();

  return (
    <section className="services-intro about-intro">
      <div className="container about-intro-grid">
        <div>
          <p className="eyebrow">{copy("meetEyebrow")}</p>
          <h1>{t("title")}</h1>
          <p className="lead">{t("description")}</p>
          <div className="about-actions">
            <a
              href={createTelegramUrl(TELEGRAM_MESSAGES.ABOUT_INQUIRY)}
              target="_blank"
              rel="noopener noreferrer"
              className="button button-primary"
            >
              <MessageCircle size={18} aria-hidden="true" />
              {copy("talkToAya")}
            </a>
            <Link href="/contact" className="text-link">
              {copy("emailInstead")}
            </Link>
          </div>
        </div>
        <aside className="teacher-card" aria-label={copy("byline")}>
          <p className="teacher-card-name">{copy("byline")}</p>
          <p className="teacher-card-role">{copy("meetRole")}</p>
          <p className="teacher-card-note">{copy("cardNote")}</p>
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
      </div>
    </section>
  );
}

function QualificationsSection() {
  const t = useTranslations("about.qualifications");
  const qualifications = [
    {
      title: t("ieltsScore"),
      detail: t("ieltsInstitution"),
      tag: t("ieltsTag"),
    },
    {
      title: t("teachingLicense"),
      detail: t("teachingLicenseInstitution"),
      tag: "2021",
    },
    {
      title: t("americanDiploma"),
      detail: t("americanDiplomaInstitution"),
      tag: t("diplomaTag"),
    },
    {
      title: t("specialist"),
      detail: t("specialistInstitution"),
      tag: t("focusTag"),
    },
  ];

  return (
    <section className="section" aria-labelledby="qualifications-title">
      <div className="container">
        <div className="section-heading">
          <h2 id="qualifications-title" className="section-title">
            {t("title")}
          </h2>
          <p className="lead">{t("subtitle")}</p>
        </div>
        <ul className="qual-grid">
          {qualifications.map((q) => (
            <li key={q.title} className="qual-item">
              <span className="path-level">{q.tag}</span>
              <h3>{q.title}</h3>
              <p>{q.detail}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function ExperienceSection() {
  const t = useTranslations("about.experience");
  const steps = [
    ["studentsTitle", "studentsDescription"],
    ["successTitle", "successDescription"],
    ["yearsTitle", "yearsDescription"],
  ] as const;

  return (
    <section
      className="section meet-section"
      aria-labelledby="experience-title"
    >
      <div className="container about-steps-grid">
        <div>
          <h2 id="experience-title" className="section-title">
            {t("title")}
          </h2>
          <p className="lead about-steps-lead">{t("subtitle")}</p>
        </div>
        <ol className="approach-steps">
          {steps.map(([title, description], i) => (
            <li key={title}>
              <span className="step-number">0{i + 1}</span>
              <div>
                <h3 className="about-step-title">{t(title)}</h3>
                <p>{t(description)}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function PhilosophySection() {
  const t = useTranslations("about.philosophy");
  const blocks = [
    {
      title: t("personalizedTitle"),
      body: t("personalizedDescription"),
      listTitle: t("approachTitle"),
      items: [1, 2, 3, 4].map((n) => t(`approach${n}`)),
    },
    {
      title: t("confidenceTitle"),
      body: t("confidenceDescription"),
      listTitle: t("principlesTitle"),
      items: [1, 2, 3, 4].map((n) => t(`principle${n}`)),
    },
  ];

  return (
    <section className="section" aria-labelledby="philosophy-title">
      <div className="container">
        <div className="section-heading">
          <h2 id="philosophy-title" className="section-title">
            {t("title")}
          </h2>
          <p className="lead">{t("subtitle")}</p>
        </div>
        <div className="philosophy-grid">
          {blocks.map((block) => (
            <article key={block.title} className="philosophy-block">
              <h3>{block.title}</h3>
              <p>{block.body}</p>
              <h4>{block.listTitle}</h4>
              <ul>
                {block.items.map((item) => (
                  <li key={item}>
                    <Check size={16} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function AboutPageClient() {
  return (
    <>
      <HeroSection />
      <QualificationsSection />
      <ExperienceSection />
      <PhilosophySection />
      <CTASection />
    </>
  );
}
