import { useTranslations } from "next-intl";

import { Logo } from "@/components/layout/logo";
import { SiteNavigation } from "@/components/layout/site-navigation";
import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { ThemeSwitcher } from "@/components/layout/theme-switcher";
import { Container } from "@/components/shared/container";

export function Header() {
  const t = useTranslations("Navigation");
  return (
    <header className="sticky top-0 z-50 flex items-center min-h-(--header-height) border-b border-border 
            bg-background/35 backdrop-blur-xl"
    >
      {/* Accessibility shortcut */}
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:inset-s-4 
        focus:top-2 focus:z-50 focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        {t("skipToContent")}
      </a>

      <Container className="flex flex-col gap-1 py-1.5 md:flex-row md:justify-between md:items-center md:gap-3 md:py-3">
        <div className="flex items-center justify-between lg:contents">
            {/* Brand */}
            <Logo />
            {/* Main navigation */}
            <SiteNavigation />
        </div>
        {/* Global controls */}
        <div className="flex flex-nowrap items-center justify-between gap-2 sm:justify-end lg:gap-3">
            <LanguageSwitcher />
            <ThemeSwitcher />
        </div>
      </Container>

    </header>
  );
}
