import { ui, defaultLang } from "./ui";

export function getLangFromUrl(url: URL) {
  const [, lang] = url.pathname.split("/");
  if (lang in ui) return lang as keyof typeof ui;
  return defaultLang;
}

export function useTranslations(lang: keyof typeof ui) {
  return function t(key: keyof (typeof ui)[typeof defaultLang]) {
    return ui[lang][key] || ui[defaultLang][key];
  };
}

export function formatDate(
  date: string,
  lang: string = defaultLang,
  month: "long" | "short" = "long"
) {
  return new Date(date).toLocaleDateString(lang === "en" ? "en-GB" : "de-DE", {
    year: "numeric",
    month,
    day: "numeric",
  });
}

/** Shared by blog list and post, so the browser can match both titles. */
export function postTransitionName(url: string) {
  const slug = url.split("/").filter(Boolean).pop() ?? "";
  return `post-${slug.replace(/[^\w-]/g, "-")}`;
}
