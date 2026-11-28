import Link from "next/link";
import { locales, type Locale } from "@/lib/i18n";

export function LangSwitch({ lang, label, path = "" }: { lang: Locale; label: string; path?: string }) {
  return (
    <div className="flex items-center rounded-full border border-border p-0.5 text-xs" role="group" aria-label={label}>
      {locales.map((l) => (
        <Link
          key={l}
          href={`/${l}${path}`}
          hrefLang={l}
          aria-current={l === lang ? "true" : undefined}
          className={`rounded-full px-2.5 py-1 uppercase transition ${
            l === lang ? "bg-surface-2 font-semibold text-fg" : "text-muted hover:text-fg"
          }`}
        >
          {l}
        </Link>
      ))}
    </div>
  );
}
