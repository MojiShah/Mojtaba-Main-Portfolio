import Image from "next/image";
import { ArrowUpRight, GraduationCap, SatelliteDish } from "lucide-react";
import { useTranslations } from "next-intl";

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
        <section aria-labelledby="hero-heading" className="relative isolate overflow-hidden">
            {/* Decorative background */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-s-0 top-24 -z-10 h-80 w-80
                    rounded-full bg-teal-500/10 blur-[120px]"
                    />

            <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-16
                sm:px-8 sm:py-24 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16"
            >
                {/* Introduction */}
                <div className="text-start">
                    <p className="mb-6 text-xs font-medium text-teal-400 sm:text-sm">{t("eyebrow")}</p>
                    <p className="mb-3 text-xl text-zinc-400">{t("greeting")}</p>
                    <h1 id="hero-heading" className="text-4xl font-bold leading-tight
                        text-zinc-100 sm:text-5xl lg:text-6xl">
                        {t("name")}
                    </h1>

                    <p className="mt-4 text-2xl font-semibold text-teal-400 sm:text-3xl">{t("role")}</p>
                    <p className="mt-6 max-w-xl text-base leading-8 text-zinc-400 sm:text-lg">{t("description")}</p>

                    {/* Education */}
                    <div className="mt-6 flex items-center gap-3 text-sm text-zinc-300">
                        <GraduationCap size={22} className="shrink-0 text-teal-400" aria-hidden="true"/>
                        <span>{t("education")}</span><br />
                        <SatelliteDish size={22} className="shrink-0 text-teal-400" aria-hidden="true"/>
                        <span>{t("specialization")}</span>
                    </div>

                    {/* Actions */}
                    <div className="mt-8">
                        <a
                            href="https://github.com/MojiShah"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-3 rounded-xl bg-teal-400 px-6 py-3
                                text-sm font-semibold text-zinc-950 transition-colors hover:bg-teal-300
                                focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-400"
                        >
                            {t("github")}
                            <ArrowUpRight size={18} aria-hidden="true"/>
                        </a>
                    </div>

                    {/* Technical stack */}
                    <div className="mt-10 flex flex-wrap gap-2">
                        {technologies.map((technology) => (
                            <span
                                key={technology}
                                dir="ltr"
                                className="rounded-full border
                                    border-zinc-800 bg-zinc-900/70
                                    px-4 py-2 text-xs text-zinc-400"
                            >
                                {technology}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Portrait */}
                <div className="mx-auto w-full max-w-sm lg:max-w-md">
                    <div className="relative">
                        <div
                            aria-hidden="true"
                            className="absolute -inset-2 rounded-4xl bg-linear-to-br 
                            from-teal-500/25 via-zinc-800/30 to-transparent"
                        />

                        <div className="relative aspect-4/5 overflow-hidden 
                            rounded-[1.75rem] border border-zinc-700"
                        >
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
            </div>
        </section>
    );
}
