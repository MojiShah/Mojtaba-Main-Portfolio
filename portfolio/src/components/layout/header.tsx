import { useTranslations } from "next-intl";

import { Logo } from "@/components/layout/logo";
import { SiteNavigation } from "@/components/layout/site-navigation";
import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { ThemeSwitcher } from "@/components/layout/theme-switcher";
import { Container } from "@/components/shared/container";

export function Header() {
  const t = useTranslations("Navigation");

  return (
    <header
      className="relative z-50 border-b border-border bg-background/85 backdrop-blur-xl lg:sticky lg:top-0">
      {/* Accessibility shortcut */}
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:inset-s-4 
        focus:top-2 focus:z-50 focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        {t("skipToContent")}
      </a>

      <Container className="grid grid-cols-[1fr_auto] items-center gap-3 py-3 lg:grid-cols-[auto_1fr_auto]">
        {/* Brand */}
        <Logo />
        {/* Main navigation */}
        <SiteNavigation />
        {/* Global controls */}
        <div className="col-span-2 flex flex-wrap items-center gap-2 lg:col-span-1 lg:justify-end">
            <LanguageSwitcher />
            <ThemeSwitcher />
        </div>
      </Container>
      
    </header>
  );
}
