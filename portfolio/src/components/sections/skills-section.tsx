import { useTranslations } from "next-intl";

import { Container } from "@/components/shared/container";
import { Badge } from "@/components/ui/badge";

type SkillGroup = {
  key: "frontend" | "backend" | "quality";
  tools: [string, ...string[]];
};

const groups = [
  {key: "frontend",tools: ["React","Next.js","TypeScript","Tailwind CSS",],},
  {key: "backend",tools: ["Python","Django","Django REST Framework","PostgreSQL",],},
  {key: "quality",tools: ["Postman","Git","GitHub",],},
] satisfies SkillGroup[];

export function SkillsSection() {
  const t = useTranslations("Skills");
  const nav = useTranslations("Navigation");

  return (
    <section id="skills" aria-labelledby="skills-title" className="scroll-mt-(--header-height) border-t py-14 lg:py-24">
      <Container>
        {/* Section title */}
        <h2 id="skills-title" className="text-3xl font-boldlg:text-4xl">{nav("skills")}</h2>
        {/* Skill groups */}
        <ul className="mt-8 divide-y border-y">
          {groups.map(({ key, tools }) => (
            <li key={key} className="grid gap-4 py-6 lg:grid-cols-[1fr_2fr_2fr] lg:items-center lg:gap-8">
                
              {/* Category */}
              <h3 className="font-semibold text-primary">{t(`${key}.title`)}</h3>

              {/* Practical example */}
              <p className="text-sm leading-7 text-foreground/80">{t(`${key}.example`)}</p>

              {/* Technologies */}
              <ul className="flex flex-wrap gap-2">
                {tools.map((tool) => (
                  <li key={tool}>
                    <Badge dir="ltr" variant="secondary" className="h-auto px-3 py-1">
                      {tool}
                    </Badge>
                  </li>
                ))}
              </ul>

            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}