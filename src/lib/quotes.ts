const EDGE_QUOTES = /^[\s"'“”‘’«»„]+|[\s"'“”‘’«»„]+$/g;

/** Normalise a review quote for display: trims stray quote marks and fixes missing spaces after sentences. */
export function cleanQuote(
  text: string,
  locale: string,
  name?: string
): string {
  let quote = (text ?? "").replace(EDGE_QUOTES, "");
  // Some imported reviews begin with the reviewer's own name; drop that prefix.
  if (name && quote.toLowerCase().startsWith(name.trim().toLowerCase())) {
    quote = quote.slice(name.trim().length).replace(/^[\s:,.-]+/, "");
  }
  if (locale !== "ar") {
    quote = quote.replace(/([a-z][.!?])(?=[A-Z])/g, "$1 ");
  } else {
    quote = quote.replace(/([.!?،؟])(?=[؀-ۿ])/g, "$1 ");
  }
  return quote.replace(/\s{2,}/g, " ");
}

/** Wrap a cleaned quote in the typographic marks used by the locale. */
export function quoted(text: string, locale: string, name?: string): string {
  const quote = cleanQuote(text, locale, name);
  return locale === "ar" ? `«${quote}»` : `“${quote}”`;
}

// Arabic labels for the course/role metadata stored in English on reviews.
// Generic labels ("Student") are dropped rather than given a gendered form.
const AR_META: Record<string, string | null> = {
  "conversation course": "دورة المحادثة",
  "interview preparation": "التحضير للمقابلات",
  "beginner student": "المستوى المبتدئ",
  "general english student": "الإنجليزية العامة",
  "ielts student": "الاستعداد للآيلتس",
  "higher intermediate level": "مستوى فوق المتوسط",
  parent: "ولي أمر",
  "parent/student": "ولي أمر",
  student: null,
};

/** Localise review metadata; on Arabic pages translate known labels and hide unknown English ones. */
export function metaForLocale(value: string | undefined, locale: string) {
  const text = value?.trim();
  if (!text) return undefined;
  if (locale !== "ar") return text;
  if (/[\u0600-\u06FF]/.test(text) || /\d/.test(text)) return text;
  return AR_META[text.toLowerCase()] ?? undefined;
}
