import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { ThemeSwitcher } from "@/components/layout/theme-switcher";
import { HeroSection } from "@/components/sections/hero-section";
import { Container } from "@/components/shared/container";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Container className="flex flex-wrap items-center justify-end gap-3 pt-6">
        <LanguageSwitcher />
        <ThemeSwitcher />
      </Container>
      <HeroSection />
    </main>
  );
}
