import type { Metadata } from "next";
import { ReactNode } from "react";
import "../globals.css";
import { routing } from "@/i18n/routing";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";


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
    description : t("description"),
  }
}

export default async function LocaleLayout({ children,params }: TLayoutProps) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale))
    notFound();

  const direction = locale === "en" ? "ltr" : "rtl";

  return (
    <html lang={locale} dir={direction}>
      <body className="min-h-screen antialiased">
        <NextIntlClientProvider>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}