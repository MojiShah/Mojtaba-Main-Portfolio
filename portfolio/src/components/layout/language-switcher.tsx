import { useLocale, useTranslations } from "next-intl";
import { Globe } from "lucide-react";

import { Link } from "@/i18n/navigation";
import { routing, type locale } from "@/i18n/routing";

const languageNames: Record<locale, string> = {
    en: "English",
    fa: "فارسی",
    ar: "العربية",
};

export function LanguageSwitcher() {
    const locale = useLocale();
    const t = useTranslations("Language");

    return (
        <nav
            aria-label={t("label")}
            className="flex flex-wrap items-center gap-2"
        >
            <Globe
                size={18}
                className="text-zinc-400"
                aria-hidden="true"
            />

            {routing.locales.map((language) => {
                const isActive = language === locale;

                return (
                    <Link
                        key={language}
                        href="/"
                        locale={language}
                        lang={language}
                        hrefLang={language}
                        aria-current={isActive ? "page" : undefined}
                        className={`rounded-lg px-3 py-2 text-sm
                                        transition-colors focus-visible:outline-2
                                        focus-visible:outline-teal-400
                                        ${isActive
                                ? "bg-teal-400 font-semibold text-zinc-950"
                                : "text-zinc-400 hover:bg-zinc-800 hover:text-white"
                            }`}
                    >
                        {languageNames[language]}
                    </Link>
                );
            })}
        </nav>
    );
}
