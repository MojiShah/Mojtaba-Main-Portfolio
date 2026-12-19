import { Code2, Braces } from "lucide-react";
import { useTranslations } from "next-intl";

import { Container } from "@/components/shared/container";

const areas = [
  {key: "web",Icon: Code2,},
  {key: "electronics",Icon: Braces,},
] as const;

export function AboutSection() {
  const t = useTranslations("About");
  const nav = useTranslations("Navigation");

  return (
    <section id="about" aria-labelledby="about-title" className="scroll-mt-(--header-height) border-t bg-muted/30 py-14 lg:py-24">
      <Container className="grid gap-10 lg:grid-cols-2 lg:gap-16">
        {/* Introduction */}
        <div>
          <p className="mb-3 text-sm font-semibold text-primary">{nav("about")}</p>
          <h2 id="about-title" className="text-3xl font-bold leading-snug lg:text-4xl">{t("title")}</h2>
          <p className="mt-4 max-w-xl leading-8 text-foreground/80">{t("intro")}</p>
          <a href="#contact" className="mt-5 inline-block font-medium text-primary underline underline-offset-4">{t("contact")}</a>
        </div>

        {/* Professional background */}
        <div className="divide-y rounded-2xl border bg-card px-5 sm:px-7">
          {areas.map(({ key, Icon }) => (
            <div key={key} className="flex items-start gap-4 py-6">
              <Icon className="mt-1 size-5 shrink-0 text-primary" aria-hidden="true"/>
              <div>
                <h3 className="font-semibold">{t(`${key}.title`)}</h3>
                <p className="mt-2 text-sm leading-7 text-foreground/80">{t(`${key}.body`)}</p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}