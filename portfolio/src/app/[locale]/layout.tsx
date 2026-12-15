import type { Metadata } from "next";
import { ReactNode } from "react";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";

import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations } from "next-intl/server";

/* Local fonts */
import "@fontsource-variable/geist";
import "@fontsource-variable/geist-mono";
import "@fontsource-variable/vazirmatn";
import "@fontsource-variable/noto-sans-arabic";

import "../globals.css";
import { ThemeProvider } from "@/components/providers/theme-provider";

type TLayoutProps = Readonly<{
  children: ReactNode;
  params: Promise<{ locale: string }>;
}>;

export function generateStaticParams() {
  return routing.locales.map(locale => ({ locale }));
}

export async function generateMetaData({ params }: Pick<TLayoutProps, "params">): Promise<Metadata> {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale))
    notFound();

  const t = await getTranslations({
    locale,
    namespace: "Metadata"
  });

  return {
    title: t("title"),
    description: t("description"),
  }
}

export default async function LocaleLayout({ children, params }: TLayoutProps) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale))
    notFound();

  const direction = locale === "en" ? "ltr" : "rtl";

  return (
    <html lang={locale} dir={direction} suppressHydrationWarning>
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        <NextIntlClientProvider>
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
            storageKey="moji-theme"
          >
            {children}
          </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}