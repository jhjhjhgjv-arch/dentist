import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { clinic } from "@/lib/config/clinic";
import "../globals.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return clinic.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(clinic.locales, locale)) notFound();

  setRequestLocale(locale);

  return (
    <html lang={locale} dir={clinic.direction[locale]}>
      <body>{children}</body>
    </html>
  );
}
