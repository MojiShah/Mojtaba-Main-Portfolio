import Image from "next/image";
import { ArrowUpRight, GraduationCap } from "lucide-react";
import { useTranslations } from "next-intl";

import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/shared/container";
import { cn } from "@/lib/utils";

const technologies = [
  "React",
  "Next.js",
  "TypeScript",
  "Python",
  "Django REST",
  "PostgreSQL",
  "Git",
] as const;

export function HeroSection() {
  const t = useTranslations("Hero");

  return (
    <section aria-labelledby="hero-heading" 
      className="relative isolate flex items-center min-h-[calc(100dvh-var(--header-height))] overflow-clip">
      {/* Decorative background */}
      <div
        aria-hidden="true"
        className=" pointer-events-none absolute inset-s-0 top-24 -z-10 size-80 rounded-full bg-primary/10 blur-[120px]"
      />

      <Container className=" grid text-center [--hero-gap:1rem] [@media(max-height:44rem)]:[--hero-gap:0.5rem]
            gap-y-(--hero-gap) py-(--hero-gap)
            lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:grid-rows-[1fr_auto_auto_1fr] lg:gap-x-14 
            lg:gap-y-0 lg:py-8 lg:text-start"
      >
        
        {/* Introduction */}
        <div className="min-w-0 lg:col-start-1 lg:row-start-2">
          <Badge variant="outline"
            className="mb-1 h-auto max-w-full whitespace-normal border-primary/25 
            bg-primary/5 px-3 py-1 text-primary lg:mb-5"
          >
            {t("eyebrow")}
          </Badge>

          <p className=" text-base text-muted-foreground lg:mb-2 lg:text-xl">{t("greeting")}</p>
          <h1 id="hero-heading"
            className="text-[clamp(1.5rem,8vw,2.25rem)] font-bold leading-tight 
            text-foreground sm:text-5xl lg:text-6xl"
          >
            {t("name")}
          </h1>
          <p className="mt-1 text-xl font-semibold text-primary sm:text-2xl lg:mt-3 lg:text-3xl">{t("role")}</p>
        </div>

        {/* Portrait */}
        <div
          className="mx-auto w-[min(48vw,22dvh,14rem)] min-w-28 self-center
            max-sm:[@media(max-height:44rem)]:w-28
            lg:col-start-2 lg:row-span-4 lg:row-start-1 lg:w-full lg:max-w-[min(50dvh,24rem)]"
        >
          <div className="relative">
            {/* Decorative frame */}
            <div
              aria-hidden="true"
              className="absolute -inset-1.5 rounded-full bg-linear-to-br from-primary/25 via-muted to-transparent"
            />

            {/* Square image */}
            <div className="relative aspect-square overflow-hidden rounded-full bg-card shadow-lg ring-1 ring-border">
              <Image
                src="/images/mojtaba-portrait.png"
                alt={t("imageAlt")}
                fill
                preload
                sizes="(max-width: 1023px) min(48vw, 22vh, 224px), 384px"
                className="object-cover object-[50%_25%]"
              />
            </div>
          </div>
        </div>

        {/* Details */}
        <div className="min-w-0 lg:col-start-1 lg:row-start-3">
          {/* Description */}
          <p className="mx-auto max-w-xl text-[0.9375rem] leading-6 text-muted-foreground
              sm:text-base sm:leading-7 lg:mx-0 lg:mt-5 lg:text-lg lg:leading-8"
          >
            {t("description")}
          </p>

          {/* Education */}
          <div className="mt-(--hero-gap) flex items-start justify-center gap-2 lg:mt-5 lg:justify-start lg:gap-3">
            <GraduationCap size={24} className="mt-1 shrink-0 text-primary" aria-hidden="true"/>

            <div className="space-y-1">
              <p className="text-sm font-medium text-foreground">{t("education")}</p>
              <p className="text-sm text-muted-foreground">{t("specialization")}</p>
            </div>
          </div>

          {/* Actions */}
          <div className="mt-(--hero-gap) lg:mt-6">
            <a href="https://github.com/MojiShah" target="_blank" rel="noopener noreferrer"
              className={cn(
                buttonVariants({variant: "default",size: "lg",}),
                "h-11 gap-3 rounded-xl px-6 font-semibold lg:h-12",
              )}
            >
              {t("github")} <ArrowUpRight size={18} aria-hidden="true"/>
            </a>
          </div>

          {/* Technology stack */}
          <div className="mt-(--hero-gap) flex flex-wrap justify-center gap-1.5 lg:mt-7 lg:justify-start lg:gap-2">
            {technologies.map((technology) => (
              <Badge key={technology} variant="secondary" dir="ltr" className="h-auto rounded-full px-2.5 py-0.5lg:px-3 lg:py-1">
                {technology}
              </Badge>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}