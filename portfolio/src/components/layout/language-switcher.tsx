import { useLocale, useTranslations } from "next-intl";
import { Globe } from "lucide-react";

import { Link } from "@/i18n/navigation";
import { routing, type locale } from "@/i18n/routing";
import { cn } from "cn";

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
            className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-border bg-card p-1"
        >
            <Globe
                size={18}
                className="mx-2 hidden shrink-0 text-muted-foreground sm:block"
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
                        aria-label={languageNames[language]}
                        aria-current={isActive ? "page" : undefined}
                        className={cn(
                            "rounded-lg px-3 py-2 text-xs md:text-sm font-medium transition-colors",
                            "focus-visible:outline-2 focus-visible:outline-ring",
                            isActive
                                ? "bg-primary text-primary-foreground"
                                : "text-muted-foreground hover:bg-accent hover:text-accent-foreground",
                        )}
                    >
                        <span dir="ltr" className="sm:hidden">{language.toUpperCase()}</span>
                        <span className="hidden sm:inline">{languageNames[language]}</span>
                    </Link>
                );
            })}
        </nav>
    );
}
