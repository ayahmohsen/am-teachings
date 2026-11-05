"use client";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import {
  ArrowRight,
  Check,
  Headphones,
  BookOpen,
  PenLine,
  Mic,
  MessageCircle,
} from "lucide-react";
import CTASection from "@/components/home/CTASection";
import { createTelegramUrl, TELEGRAM_MESSAGES } from "@/lib/constants";

export default function ServicesPage() {
  const t = useTranslations("services");
  const copy = useTranslations("refinement");
  const courses = [
    { key: "beginner", level: "A1–A2" },
    { key: "intermediate", level: "B1–B2" },
    { key: "advanced", level: "C1–C2" },
  ];
  const modules = [
    { key: "listening", icon: Headphones },
    { key: "reading", icon: BookOpen },
    { key: "writing", icon: PenLine },
    { key: "speaking", icon: Mic },
  ];
  const specialized = ["business", "academic", "conversation"];
  return (
    <>
      <section className="services-intro">
        <div className="container services-intro-grid">
          <div>
            <p className="eyebrow">{copy("servicesEyebrow")}</p>
            <h1>{t("title")}</h1>
            <p className="lead">{t("subtitle")}</p>
            <p className="level-help-inline">
              {copy("levelHelpTitle")}{" "}
              <a
                href={createTelegramUrl(TELEGRAM_MESSAGES.SERVICES_INQUIRY)}
                target="_blank"
                rel="noopener noreferrer"
              >
                {copy("talkToAya")}
                <ArrowRight
                  size={15}
                  className="direction-arrow"
                  aria-hidden="true"
                />
              </a>
            </p>
          </div>
          <aside className="level-help" aria-labelledby="level-help-title">
            <p id="level-help-title" className="level-help-title">
              {copy("levelHelpTitle")}
            </p>
            <p>{copy("levelHelpText")}</p>
            <a
              href={createTelegramUrl(TELEGRAM_MESSAGES.SERVICES_INQUIRY)}
              target="_blank"
              rel="noopener noreferrer"
              className="button button-primary"
            >
              <MessageCircle size={18} aria-hidden="true" />
              {copy("talkToAya")}
            </a>
          </aside>
        </div>
        <div className="container">
          <nav className="course-jumps" aria-label={copy("chooseProgram")}>
            {courses.map((c) => (
              <a key={c.key} href={`#${c.key}`}>
                {t(`${c.key}Title`)}
                <ArrowRight
                  size={14}
                  className="direction-arrow"
                  aria-hidden="true"
                />
              </a>
            ))}
            <a href="#ielts">
              {t("ieltsPreparation")}
              <ArrowRight
                size={14}
                className="direction-arrow"
                aria-hidden="true"
              />
            </a>
            <a href="#conversation">
              {t("specialized.conversationTitle")}
              <ArrowRight
                size={14}
                className="direction-arrow"
                aria-hidden="true"
              />
            </a>
          </nav>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="section-heading">
            <h2 className="section-title">{t("englishLearningLevels")}</h2>
            <p className="lead">{t("structuredPrograms")}</p>
          </div>
          <div className="course-list">
            {courses.map((c) => (
              <article className="course" id={c.key} key={c.key}>
                <div className="course-overview">
                  <span className="path-level" dir="ltr">
                    {c.level}
                  </span>
                  <h3>{t(`${c.key}Title`)}</h3>
                  <p>{t(`${c.key}Description`)}</p>
                  <div className="course-duration">
                    {t("duration")}: {t(`${c.key}Duration`)}
                  </div>
                </div>
                <div className="course-body">
                  <div className="course-detail-grid">
                    <div>
                      <h4>{t("whatYoullLearn")}</h4>
                      <ul>
                        {(t.raw(`${c.key}Features`) as string[]).map((f) => (
                          <li key={f}>
                            <Check size={13} aria-hidden="true" />
                            {f}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4>{t("learningOutcomes")}</h4>
                      <ul>
                        {(t.raw(`${c.key}Outcomes`) as string[]).map((f) => (
                          <li key={f}>
                            <Check size={13} aria-hidden="true" />
                            {f}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <Link href="/contact" className="text-link">
                    {t("contactFor", { level: t(`${c.key}Title`) })}
                    <ArrowRight
                      size={16}
                      className="direction-arrow"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </article>
            ))}
          </div>
          <p className="path-help">{copy("servicesNote")}</p>
        </div>
      </section>
      <section id="ielts" className="section bg-gray-50">
        <div className="container ielts-grid">
          <div>
            <p className="eyebrow">IELTS</p>
            <h2 className="section-title">{t("ielts.title")}</h2>
            <p className="lead">{t("ielts.description")}</p>
            <p className="text-sm text-brand mb-6">
              <bdi>8.0</bdi> · {copy("ieltsCredential")}
            </p>
            <h3 className="text-sm font-semibold mb-3">
              {t("ielts.programIncludes")}
            </h3>
            <ul className="space-y-2 text-sm text-gray-600 mb-6">
              {(t.raw("ielts.programFeatures") as string[]).map((f) => (
                <li key={f} className="flex items-start gap-2">
                  <Check
                    size={15}
                    className="text-brand shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  {f}
                </li>
              ))}
            </ul>
            <Link href="/contact" className="button button-primary">
              {t("ielts.contactForIelts")}
              <ArrowRight
                size={16}
                className="direction-arrow"
                aria-hidden="true"
              />
            </Link>
          </div>
          <div className="ielts-modules">
            {modules.map((m) => (
              <article key={m.key} className="ielts-module">
                <m.icon size={22} className="text-brand" aria-hidden="true" />
                <h3>{t(`ielts.${m.key}Title`)}</h3>
                <p>{t(`ielts.${m.key}Description`)}</p>
                <ul>
                  {(t.raw(`ielts.${m.key}Skills`) as string[]).map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="section-heading">
            <h2 className="section-title">{t("specialized.title")}</h2>
            <p className="lead">{t("specialized.subtitle")}</p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {specialized.map((key, i) => (
              <article
                key={key}
                id={key}
                className="specialized-course rounded-xl border border-gray-200 p-6 flex flex-col"
              >
                <p className="path-number">0{i + 1}</p>
                <h3 className="text-xl font-semibold mt-4 mb-2">
                  {t(`specialized.${key}Title`)}
                </h3>
                <p className="text-sm text-gray-600">
                  {t(`specialized.${key}Description`)}
                </p>
                <ul className="text-sm text-gray-500 space-y-2 my-5">
                  {(t.raw(`specialized.${key}Features`) as string[]).map(
                    (f) => (
                      <li key={f}>{f}</li>
                    )
                  )}
                </ul>
                <Link href="/contact" className="text-link mt-auto">
                  {t("contactMe")}
                  <ArrowRight
                    size={16}
                    className="direction-arrow"
                    aria-hidden="true"
                  />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
      <CTASection />
    </>
  );
}
