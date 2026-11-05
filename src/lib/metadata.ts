import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

type MetaKey = "home" | "about" | "services" | "contact";

/** Localised title and description for a page, with matching social previews. */
export async function pageMetadata(
  locale: string,
  key: MetaKey
): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: "meta" });
  const title = t(`${key}Title`);
  const description = t(`${key}Description`);
  return {
    title,
    description,
    openGraph: { title, description },
    twitter: { title, description },
  };
}
