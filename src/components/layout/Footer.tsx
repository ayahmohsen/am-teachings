"use client";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import {
  CONTACT_INFO,
  createTelegramUrl,
  TELEGRAM_MESSAGES,
} from "@/lib/constants";

export default function Footer() {
  const t = useTranslations("footer");
  const nav = useTranslations("navigation");
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div>
            <Link href="/" className="brand-link">
              <span className="monogram" aria-hidden="true">
                AM
              </span>
              <span>
                <span className="brand-name">{t("brandName")}</span>
                <span className="brand-tagline block">{t("brandTagline")}</span>
              </span>
            </Link>
            <p className="footer-description">{t("description")}</p>
          </div>
          <nav aria-label={t("navigation")}>
            <h2 className="footer-heading">{t("navigation")}</h2>
            <div className="footer-links">
              {(["about", "services", "blog", "contact"] as const).map(
                (key) => (
                  <Link key={key} href={`/${key}`}>
                    {nav(key)}
                  </Link>
                )
              )}
            </div>
          </nav>
          <div>
            <h2 className="footer-heading">{t("contact")}</h2>
            <div className="footer-contact">
              <a href={`mailto:${CONTACT_INFO.EMAIL}`} dir="ltr">
                {CONTACT_INFO.EMAIL}
              </a>
              <a
                href={createTelegramUrl(TELEGRAM_MESSAGES.GENERAL_INQUIRY)}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t("telegram")} · <bdi>@{CONTACT_INFO.TELEGRAM_DISPLAY}</bdi>
                <span className="sr-only"> {t("opensTelegram")}</span>
              </a>
              <span>{t("onlineLessons")}</span>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>{t("copyrightExtended", { year: new Date().getFullYear() })}</p>
          <nav aria-label={t("quickLinks")} className="footer-links">
            <Link href="/privacy">{t("privacyPolicy")}</Link>
            <Link href="/terms">{t("termsOfService")}</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
