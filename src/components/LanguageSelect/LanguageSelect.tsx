import { useEffect, useState } from "react";
import i18n from "@/i18n";

type Lang = "es" | "en";

export function LanguageSelect({ className }: { className?: string }) {
  const [lang, setLang] = useState<Lang>((i18n.language as Lang) || "en");

  useEffect(() => {
    i18n.changeLanguage(lang);
    localStorage.setItem("lang", lang);
    document.cookie = `lang=${lang}; path=/; max-age=31536000`;
  }, [lang]);

  return (
    <div className={["relative", className].filter(Boolean).join(" ")}>
      <select
        value={lang}
        onChange={(e) => setLang(e.target.value as Lang)}
        className="
          block w-full rounded-md border 
          border-gray-300 dark:border-gray-600
          bg-white dark:bg-gray-800
          py-2 pl-10 pr-3 text-sm
          text-gray-700 dark:text-gray-200
          shadow-sm 
          focus:border-deepNavy dark:focus:border-softSilver
          focus:ring-deepNavy dark:focus:ring-softSilver
          appearance-none
        "
      >
        <option value="es">Es</option>
        <option value="en">En</option>
      </select>

      <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-2">
        {lang === "es" ? (
          <img
            src="https://flagcdn.com/16x12/es.png"
            srcSet="https://flagcdn.com/32x24/es.png 2x, https://flagcdn.com/48x36/es.png 3x"
            width="20"
            height="15"
            alt="ES"
            className="rounded-sm"
          />
        ) : (
          <img
            src="https://flagcdn.com/16x12/us.png"
            srcSet="https://flagcdn.com/32x24/us.png 2x, https://flagcdn.com/48x36/us.png 3x"
            width="20"
            height="15"
            alt="EN"
            className="rounded-sm"
          />
        )}
      </span>
    </div>
  );
}