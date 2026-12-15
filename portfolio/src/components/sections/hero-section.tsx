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
        <section
            aria-labelledby="hero-heading"
            className="relative isolate overflow-hidden"
        >
            {/* Decorative background */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-s-0 top-24 -z-10 size-80 
                    rounded-full bg-primary/10 blur-[120px]"
            />

            <Container className="grid items-center gap-12 py-16 
                sm:py-24 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
                {/* Introduction */}
                <div className="text-start">
                    <Badge
                        variant="outline"
                        className="mb-6 max-w-full whitespace-normal border-primary/25 
                            bg-primary/5 px-4 py-2 text-primary"
                    >
                        {t("eyebrow")}
                    </Badge>

                    <p className="mb-3 text-xl text-muted-foreground">{t("greeting")}</p>
                    <h1
                        id="hero-heading"
                        className="text-4xl font-bold leading-tight text-foreground sm:text-5xl lg:text-6xl"
                    >
                        {t("name")}
                    </h1>

                    <p className="mt-4 text-2xl font-semibold text-primary sm:text-3xl">{t("role")}</p>
                    <p className="mt-6 max-w-xl text-base leading-8 text-muted-foreground sm:text-lg">{t("description")}</p>

                    {/* Education */}
                    <div className="mt-6 flex items-start gap-3">
                        <GraduationCap size={24} className="mt-1 shrink-0 text-primary" aria-hidden="true"/>

                        <div className="space-y-1">
                            <p className="text-sm font-medium text-foreground">{t("education")}</p>
                            <p className="text-sm text-muted-foreground">{t("specialization")}</p>
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="mt-8">
                        <a
                            href="https://github.com/MojiShah"
                            target="_blank"
                            rel="noopener noreferrer"
                            className={cn(
                                buttonVariants({
                                    variant: "default",
                                    size: "lg",
                                }),
                                "h-12 gap-3 rounded-xl px-6 font-semibold",
                            )}
                        >
                            {t("github")}
                            <ArrowUpRight size={18} aria-hidden="true"/>
                        </a>
                    </div>

                    {/* Technology stack */}
                    <div className="mt-10 flex flex-wrap gap-2">
                        {technologies.map((technology) => (
                            <Badge
                                key={technology}
                                variant="secondary"
                                dir="ltr"
                                className="rounded-full px-4 py-2"
                            >
                                {technology}
                            </Badge>
                        ))}
                    </div>
                </div>

                {/* Portrait */}
                <div className="mx-auto w-full max-w-sm lg:max-w-md">
                    <div className="relative">
                        <div
                            aria-hidden="true"
                            className="absolute -inset-2 rounded-[2rem] bg-linear-to-br from-primary/25 via-muted to-transparent"
                        />

                        <div className="relative aspect-4/5 overflow-hidden rounded-[1.75rem] border border-border bg-card shadow-xl">
                            <Image
                                src="/images/mojtaba-portrait.png"
                                alt={t("imageAlt")}
                                fill
                                sizes="(max-width: 640px) 90vw, (max-width: 1024px) 384px, 448px"
                                preload
                                className="object-cover"
                            />
                        </div>
                    </div>
                </div>
            </Container>
        </section>
    );
}
