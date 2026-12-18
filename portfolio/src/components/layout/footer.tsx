import { ArrowUpRight } from "lucide-react";
import { useTranslations } from "next-intl";

import { Logo } from "@/components/layout/logo";
import { Container } from "@/components/shared/container";
import { Separator } from "@/components/ui/separator";

export function Footer() {
  const t = useTranslations("Footer");

  return (
    <footer id="contact" className="scroll-mt-28 border-t border-border bg-card">
        <Container className="py-12">
            <div className="grid gap-10 sm:grid-cols-2">
                {/* Personal brand */}
                <div className="space-y-4">
                    <Logo />
                    <p className="max-w-sm text-sm leading-7 text-muted-foreground">{t("tagline")}</p>
                </div>
                {/* Contact */}
                <div className="space-y-4 sm:justify-self-end">
                    <h2 className="text-lg font-semibold text-foreground">{t("contactTitle")}</h2>
                    <p className="max-w-sm text-sm leading-7 text-muted-foreground">{t("contactDescription")}</p>
                    <a href="https://github.com/MojiShah" target="_blank" rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-md text-sm font-medium text-primary 
                        hover:underline focus-visible:outline-2 focus-visible:outline-ring" dir="ltr"
                    >
                        GitHub / MojiShah <ArrowUpRight size={16} aria-hidden="true"/>
                    </a>
                </div>

            </div>

            <Separator className="my-8" />

            {/* Copyright */}
            <div className="flex flex-col gap-3 text-xs leading-6 text-muted-foreground
                sm:flex-row sm:items-center sm:justify-between"
            >
                <p>© {new Date().getFullYear()} Moji.{" "}{t("copyright")}</p>
                <p>{t("credit")}</p>
            </div>
        </Container>
    </footer>
  );
}
