import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { HeroSection } from "@/components/sections/hero-section";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100">
      <div className="mx-auto flex max-w-7xl justify-end px-6 pt-6 sm:px-8">
        <LanguageSwitcher />
      </div>

      <HeroSection />
    </main>
  );
}
