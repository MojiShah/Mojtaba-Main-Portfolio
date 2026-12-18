import type { Metadata } from "next";
import type { ReactNode } from "react";

import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";

import { routing } from "@/i18n/routing";

import { ThemeProvider } from "@/components/providers/theme-provider";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { ScrollToTop } from "@/components/shared/scroll-to-top";


/* Local fonts */
import "@fontsource-variable/geist";
import "@fontsource-variable/geist-mono";
import "@fontsource-variable/vazirmatn";
import "@fontsource-variable/noto-sans-arabic";

import "../globals.css";

type TLayoutProps = Readonly<{
  children: ReactNode;
  params: Promise<{locale: string;}>;
}>;

export function generateStaticParams() {
  return routing.locales.map(locale => ({locale,}));
}

export async function generateMetadata({params,}: Pick<TLayoutProps, "params">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) 
    notFound();
  
  const t = await getTranslations({locale,namespace: "Metadata",});
  return {
    title: t("title"),
    description: t("description"),
  };
}

export default async function LocaleLayout({children,params,}: TLayoutProps) {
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
            <div id="page-top" tabIndex={-1} className="flex min-h-screen flex-col outline-none supports-[height:100dvh]:min-h-dvh">
              <Header />

              <main id="main-content" tabIndex={-1} className="flex flex-1 flex-col scroll-mt-24">
                {children}
              </main>
            </div>
            <Footer />
            <ScrollToTop />
          </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
