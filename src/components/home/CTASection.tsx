"use client";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { MessageCircle, ArrowRight } from "lucide-react";
import { createTelegramUrl, TELEGRAM_MESSAGES } from "@/lib/constants";
export default function CTASection() {
  const t = useTranslations("refinement");
  return (
    <section className="section contact-band">
      <div className="container contact-band-grid">
        <div>
          <p className="eyebrow">{t("contactEyebrow")}</p>
          <h2 className="section-title">{t("contactTitle")}</h2>
          <p className="lead">{t("contactDescription")}</p>
        </div>
        <div className="contact-band-actions">
          <a
            href={createTelegramUrl(TELEGRAM_MESSAGES.READY_TO_START)}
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
            <span className="sr-only"> {t("opensTelegram")}</span>
          </a>
          <Link href="/contact" className="text-link">
            {t("emailInstead")}
          </Link>
        </div>
      </div>
    </section>
  );
}
