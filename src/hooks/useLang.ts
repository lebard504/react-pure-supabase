import { useEffect, useState } from "react";

export const LANG_ES = "es";
export const LANG_EN = "en";
export const SUPPORTED_LANGS = [LANG_ES, LANG_EN] as const;

export type Lang = typeof SUPPORTED_LANGS[number];

export function useLang() {
  const [lang, setLang] = useState<Lang>(() => {
    const saved = localStorage.getItem("lang") as Lang | null;
    return SUPPORTED_LANGS.includes(saved as Lang) ? (saved as Lang) : LANG_ES;
  });

  useEffect(() => {
    const handler = (e: Event) => {
      const detail = (e as CustomEvent).detail as Lang;
      if (SUPPORTED_LANGS.includes(detail)) {
        setLang(detail);
      }
    };
    window.addEventListener("app:lang", handler);
    return () => window.removeEventListener("app:lang", handler);
  }, []);

  return lang;
}

export function setAppLang(newLang: Lang) {
  if (!SUPPORTED_LANGS.includes(newLang)) return;
  localStorage.setItem("lang", newLang);
  window.dispatchEvent(new CustomEvent("app:lang", { detail: newLang }));
}