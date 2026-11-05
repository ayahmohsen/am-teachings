"use client";
import { useLocale, useTranslations } from "next-intl";
import { useRouter, usePathname } from "next/navigation";
import { Globe } from "lucide-react";
import { useTransition } from "react";

export default function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const t = useTranslations("refinement");
  const [pending, startTransition] = useTransition();
  return (
    <label className="language-select">
      <Globe size={15} aria-hidden="true" />
      <span className="sr-only">{t("changeLanguage")}</span>
      <select
        value={locale}
        disabled={pending}
        onChange={(event) => {
          const next = event.target.value;
          startTransition(() =>
            router.push(
              `/${next}${pathname.replace(/^\/(en|ar)(?=\/|$)/, "")}${window.location.search}${window.location.hash}`
            )
          );
        }}
      >
        <option value="en" lang="en">
          English
        </option>
        <option value="ar" lang="ar">
          العربية
        </option>
      </select>
    </label>
  );
}
