import { getTranslations, setRequestLocale } from "next-intl/server";
import type { ClinicLocale } from "@/lib/config/clinic";

export default async function DashboardPage({
  params,
}: {
  params: Promise<{ locale: ClinicLocale }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("dashboard");

  return (
    <main className="mx-auto max-w-3xl px-6 py-20 sm:py-28">
      <h1 className="text-4xl font-semibold sm:text-5xl">{t("title")}</h1>
      <p className="mt-4 text-lg text-muted-foreground">{t("description")}</p>
    </main>
  );
}
